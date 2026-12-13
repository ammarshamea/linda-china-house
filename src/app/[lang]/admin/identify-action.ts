"use server";

import Anthropic from "@anthropic-ai/sdk";
import { adminClientOrNull } from "@/lib/admin/auth";
import { mediaUrl } from "@/lib/catalog";

export type IdentifyError = "notAllowed" | "noKey" | "busy" | "notProduct" | "identifyFailed";
export type ProductGuess = {
  name_ar: string;
  name_zh: string;
  desc_ar: string;
  desc_zh: string;
  category_id: number;
  made_in_china: boolean;
  origin_ar: string;
  origin_zh: string;
  flavor_ar: string;
  flavor_zh: string;
};
export type IdentifyResult = { ok: true; product: ProductGuess } | { ok: false; error: IdentifyError };

const SYSTEM = `You help the owner of Linda China House, a shop in Damascus that sells Chinese snacks, sweets, drinks, groceries and decorations, add products to the online store from a photo taken in the shop.

Look at the photo of one product (usually its package) and fill in the store listing:
- Read the text on the package (Chinese, English or any other language) to find the brand and the product. Never invent a brand, a flavour or a claim the package does not show.
- name_ar / name_zh: the short name a shop label would use, with the brand: "بوكي بالفراولة" / "百奇草莓味". Arabic: brand names written the usual way in Arabic letters. Chinese: the brand's own Chinese name. No weight, no size.
- desc_ar / desc_zh: one or two warm, simple sentences about what it is and how it tastes or is used, written for shoppers. No prices, no health claims, no weight.
- category_id: the best fitting category from the list.
- made_in_china: true when the package is a Chinese product or shows no other origin. Otherwise false, and write the country in origin_ar / origin_zh (Arabic and Simplified Chinese); leave them empty when made_in_china is true.
- flavor_ar / flavor_zh: the flavour when the package names one (for products sold in several flavours), otherwise empty.
- Arabic: Modern Standard Arabic, no diacritics. Chinese: Simplified Chinese with full-width punctuation.
- If the photo does not show a product you can identify (blurry, empty, a person, a room), set is_product to false and leave the other text fields empty.`;

/** Reads a product photo (already uploaded to storage) and proposes the listing fields with Claude. */
export async function identifyProduct(input: { path: string }): Promise<IdentifyResult> {
  const supabase = await adminClientOrNull();
  if (!supabase) return { ok: false, error: "notAllowed" };
  if (!process.env.ANTHROPIC_API_KEY) return { ok: false, error: "noKey" };

  const path = String(input.path ?? "");
  if (!/^products\/[a-zA-Z0-9-]+\.(webp|jpe?g|png)$/.test(path)) return { ok: false, error: "identifyFailed" };

  const { data: categories } = await supabase.from("categories").select("id, name_ar, name_zh").order("sort");
  if (!categories?.length) return { ok: false, error: "identifyFailed" };
  const ids = categories.map((c) => c.id as number);
  const list = categories.map((c) => `${c.id}: ${c.name_ar} / ${c.name_zh}`).join("\n");

  const text = { type: "string" } as const;
  const client = new Anthropic({ timeout: 90_000, maxRetries: 1 });
  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 6000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: {
        effort: "medium",
        format: {
          type: "json_schema",
          schema: {
            type: "object",
            properties: {
              is_product: { type: "boolean" },
              name_ar: text,
              name_zh: text,
              desc_ar: text,
              desc_zh: text,
              category_id: { type: "integer", enum: ids },
              made_in_china: { type: "boolean" },
              origin_ar: text,
              origin_zh: text,
              flavor_ar: text,
              flavor_zh: text,
            },
            required: ["is_product", "name_ar", "name_zh", "desc_ar", "desc_zh", "category_id", "made_in_china", "origin_ar", "origin_zh", "flavor_ar", "flavor_zh"],
            additionalProperties: false,
          },
        },
      },
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "url", url: mediaUrl(path) } },
            { type: "text", text: `Store categories (id: Arabic / Chinese):\n${list}\n\nFill in the listing for the product in this photo.` },
          ],
        },
      ],
    });
    if (response.stop_reason === "refusal" || response.stop_reason === "max_tokens") return { ok: false, error: "identifyFailed" };
    const block = response.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") return { ok: false, error: "identifyFailed" };
    const g = JSON.parse(block.text) as ProductGuess & { is_product: boolean };
    if (!g.is_product || !g.name_ar.trim() || !g.name_zh.trim()) return { ok: false, error: "notProduct" };
    const clean = (s: unknown, max: number) => String(s ?? "").trim().slice(0, max);
    return {
      ok: true,
      product: {
        name_ar: clean(g.name_ar, 200),
        name_zh: clean(g.name_zh, 200),
        desc_ar: clean(g.desc_ar, 2000),
        desc_zh: clean(g.desc_zh, 2000),
        category_id: ids.includes(g.category_id) ? g.category_id : ids[0],
        made_in_china: !!g.made_in_china,
        origin_ar: clean(g.origin_ar, 80),
        origin_zh: clean(g.origin_zh, 80),
        flavor_ar: clean(g.flavor_ar, 60),
        flavor_zh: clean(g.flavor_zh, 60),
      },
    };
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) return { ok: false, error: "noKey" };
    if (error instanceof Anthropic.RateLimitError || error instanceof Anthropic.InternalServerError || error instanceof Anthropic.APIConnectionError) {
      return { ok: false, error: "busy" };
    }
    console.error("identifyProduct failed", error);
    return { ok: false, error: "identifyFailed" };
  }
}
