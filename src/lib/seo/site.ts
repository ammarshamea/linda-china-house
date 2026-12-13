// Where the site lives and how its pages describe themselves to search engines and link previews.
// One place for the production address: canonical links, the sitemap, robots.txt, llms.txt and the
// structured data all build their URLs from here.
import type { Metadata } from "next";
import { htmlLang, locales, type Lang } from "@/i18n/config";
import { BRAND } from "@/lib/catalog";

/** The production address. Preview and local builds still point their canonical links here. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://lindachina.vercel.app").replace(/\/+$/, "");

/** Vercel preview deployments must stay out of search results; production and local builds are open. */
export const INDEXABLE = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

/** Absolute production URL of a site path ("/ar/products") or of a picture that may already be absolute. */
export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);

/** Absolute URL of a page in one language: pageUrl("ar", "/visit"). */
export const pageUrl = (lang: Lang, path = "/") => `${SITE_URL}/${lang}${path === "/" ? "" : path}`;

const OG_LOCALE: Record<Lang, string> = { ar: "ar_SY", zh: "zh_CN" };
export const OG_SIZE = { width: 1200, height: 630 };

/** hreflang links of one page: both languages, and Arabic as the default for everyone else. */
export function languageLinks(path = "/") {
  return {
    ...Object.fromEntries(locales.map((l) => [htmlLang[l], pageUrl(l, path)])),
    "x-default": pageUrl("ar", path),
  };
}

type PageMeta = {
  lang: Lang;
  /** Path after the language, e.g. "/products/strawberry-mochi". "/" is the home page. */
  path?: string;
  title: string;
  description: string;
  /** Ignore the "… · Linda China House" template (the title already names the store). */
  absoluteTitle?: boolean;
  /** Link preview picture, 1200×630. Defaults to the store's branded card. */
  image?: string;
  imageAlt?: string;
};

const clip = (text: string, max: number) => {
  const t = text.replace(/\s+/g, " ").trim();
  return t.length <= max ? t : `${t.slice(0, max - 1).replace(/[\s،，,.]+\S*$/, "")}…`;
};

/** Title, description, canonical link, hreflang and link preview of one public page. */
export function pageMeta({ lang, path = "/", title, description, absoluteTitle, image, imageAlt }: PageMeta): Metadata {
  const url = pageUrl(lang, path);
  const desc = clip(description, 170);
  const social = absoluteTitle ? title : `${title} · ${BRAND}`;
  const images = [{ url: abs(image ?? `/og/default-${lang}.png`), ...OG_SIZE, alt: imageAlt ?? social }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: url, languages: languageLinks(path) },
    openGraph: {
      type: "website",
      siteName: BRAND,
      locale: OG_LOCALE[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      url,
      title: social,
      description: desc,
      images,
    },
    twitter: { card: "summary_large_image", title: social, description: desc, images: images.map((i) => i.url) },
  };
}

/** Google Search Console ownership code (public: it is printed in every page). An environment variable can replace it. */
export const GOOGLE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION || "ozHKezc5qopChbzW1KrUp6bfUNMoGcR73t2Nz-5nbis";
