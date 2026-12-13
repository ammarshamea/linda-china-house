"use server";

import { adminClientOrNull } from "@/lib/admin/auth";

export type TranslateError = "notAllowed" | "tooLong" | "busy" | "translateFailed";
export type TranslateResult = { ok: true; text: string } | { ok: false; error: TranslateError };

const MAX_CHARS = 2000;
const TIMEOUT_MS = 6000;
const CODE = { ar: "ar", zh: "zh-CN" } as const;
type Side = keyof typeof CODE;

/** Google Translate's public web endpoint: free, no key, answers in a fraction of a second. */
async function viaGoogle(text: string, from: Side, to: Side) {
  const body = new URLSearchParams({ client: "gtx", sl: CODE[from], tl: CODE[to], dt: "t", q: text });
  const res = await fetch("https://translate.googleapis.com/translate_a/single", {
    method: "POST",
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`google ${res.status}`);
  const data = (await res.json()) as [[string | null, ...unknown[]][] | null, ...unknown[]];
  // The answer comes back as a list of sentence pieces; joined, they are the whole translation.
  return (data[0] ?? []).map((piece) => piece[0] ?? "").join("");
}

/** MyMemory: a second free service, used when the first does not answer. It takes 500 characters at a time. */
async function viaMyMemory(text: string, from: Side, to: Side) {
  if (text.length > 500) throw new Error("mymemory: too long");
  const url = `https://api.mymemory.translated.net/get?${new URLSearchParams({ q: text, langpair: `${CODE[from]}|${CODE[to]}` })}`;
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`mymemory ${res.status}`);
  const data = (await res.json()) as { responseStatus?: number | string; responseData?: { translatedText?: string } };
  if (Number(data.responseStatus) !== 200) throw new Error(`mymemory status ${data.responseStatus}`);
  return data.responseData?.translatedText ?? "";
}

/** Arabic text for the shop: no diacritics. Chinese text: full-width punctuation after Chinese characters. */
function tidy(text: string, to: Side) {
  const t = text.replace(/[ \t]+\n/g, "\n").trim();
  if (to === "ar") return t.replace(/[ً-ْٰ]/g, "");
  return t.replace(/([一-鿿]) ?,/g, "$1，").replace(/([一-鿿]) ?!/g, "$1！").replace(/([一-鿿]) ?\?/g, "$1？");
}

/** Translates one dashboard field between Arabic and Chinese with a free translation service. */
export async function translateField(input: { text: string; from: Side }): Promise<TranslateResult> {
  if (!(await adminClientOrNull())) return { ok: false, error: "notAllowed" };

  const text = String(input.text ?? "").trim();
  if (!text) return { ok: true, text: "" };
  if (text.length > MAX_CHARS) return { ok: false, error: "tooLong" };
  const from: Side = input.from === "zh" ? "zh" : "ar";
  const to: Side = from === "zh" ? "ar" : "zh";

  for (const service of [viaGoogle, viaMyMemory]) {
    try {
      const out = tidy(await service(text, from, to), to);
      if (out) return { ok: true, text: out };
    } catch (error) {
      console.error("translateField:", error);
    }
  }
  return { ok: false, error: "busy" };
}
