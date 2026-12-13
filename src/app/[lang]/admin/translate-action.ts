"use server";

import Anthropic from "@anthropic-ai/sdk";
import { adminClientOrNull } from "@/lib/admin/auth";

export type TranslateError = "notAllowed" | "noKey" | "tooLong" | "busy" | "translateFailed";
export type TranslateResult = { ok: true; text: string } | { ok: false; error: TranslateError };

const MAX_CHARS = 2000;

const SYSTEM = `You translate the dashboard texts of Linda China House, a shop in Damascus that sells Chinese snacks, drinks and groceries. The Arabic text is read by Syrian customers; the Chinese text is read by Chinese speakers living in Syria.

Translate between Modern Standard Arabic and Simplified Chinese:
- Write what a native shop owner would write on a label or a shop website: natural, short and clear, never word for word.
- Keep the length and tone of the original. A product name stays a product name, a sentence stays a sentence.
- Keep brand names recognisable (Pocky, Lay's, Wang Wang): in Arabic write them the way they are usually written in Arabic letters; in Chinese use the brand's own Chinese name when it has one.
- Keep numbers, units, prices, phone numbers, @accounts and links exactly as written. Write units the usual way for the target language (غ / 克, مل / 毫升).
- Arabic: no diacritics, Western digits. Chinese: full-width Chinese punctuation.
- Return only the translation, with no notes, quotes or explanations.`;

/** Translates one dashboard field between Arabic and Chinese with Claude. */
export async function translateField(input: { text: string; from: "ar" | "zh"; field: string }): Promise<TranslateResult> {
  if (!(await adminClientOrNull())) return { ok: false, error: "notAllowed" };
  if (!process.env.ANTHROPIC_API_KEY) return { ok: false, error: "noKey" };

  const text = String(input.text ?? "").trim();
  if (!text) return { ok: true, text: "" };
  if (text.length > MAX_CHARS) return { ok: false, error: "tooLong" };
  const from = input.from === "zh" ? "Simplified Chinese" : "Arabic";
  const to = input.from === "zh" ? "Arabic" : "Simplified Chinese";
  const field = String(input.field ?? "").slice(0, 80);

  const client = new Anthropic({ timeout: 45_000, maxRetries: 1 });
  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: {
        effort: "low",
        format: {
          type: "json_schema",
          schema: {
            type: "object",
            properties: { translation: { type: "string" } },
            required: ["translation"],
            additionalProperties: false,
          },
        },
      },
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: `Field: ${field}\nTranslate this ${from} text into ${to}:\n<text>\n${text}\n</text>`,
        },
      ],
    });
    if (response.stop_reason === "refusal" || response.stop_reason === "max_tokens") return { ok: false, error: "translateFailed" };
    const block = response.content.find((b) => b.type === "text");
    if (!block || block.type !== "text") return { ok: false, error: "translateFailed" };
    const parsed = JSON.parse(block.text) as { translation?: unknown };
    const out = typeof parsed.translation === "string" ? parsed.translation.trim() : "";
    return out ? { ok: true, text: out } : { ok: false, error: "translateFailed" };
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) return { ok: false, error: "noKey" };
    if (error instanceof Anthropic.RateLimitError || error instanceof Anthropic.InternalServerError || error instanceof Anthropic.APIConnectionError) {
      return { ok: false, error: "busy" };
    }
    console.error("translateField failed", error);
    return { ok: false, error: "translateFailed" };
  }
}
