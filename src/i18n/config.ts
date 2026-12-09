export const locales = ["zh", "ar"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "zh";

export const isLang = (value: string): value is Lang => (locales as readonly string[]).includes(value);
export const dir = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
export const otherLang = (lang: Lang): Lang => (lang === "ar" ? "zh" : "ar");

/** Display name of each language in its own script, for the language switcher. */
export const langLabel: Record<Lang, string> = { zh: "中文", ar: "العربية" };

/** HTML lang attribute value. */
export const htmlLang: Record<Lang, string> = { zh: "zh-CN", ar: "ar" };

/** The site is deployed under a sub-path on GitHub Pages; next/link adds it, plain URLs need it. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Prefix an app path with the language, e.g. localePath("zh", "/products") → "/zh/products".
 * Use with next/link (which adds the base path itself).
 */
export function localePath(lang: Lang, path = "/") {
  return path === "/" ? `/${lang}` : `/${lang}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Swap the language segment of a pathname (without base path). */
export function switchLangPath(pathname: string, to: Lang) {
  const parts = pathname.split("/");
  if (parts[1] && isLang(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}

/** Remembered language choice (set by the switcher, read by the root redirect). */
export const LANG_STORAGE_KEY = "lch-lang";
