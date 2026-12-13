import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { mediaUrl } from "@/lib/catalog";
import { getStoreData } from "@/lib/db";
import { abs, languageLinks, pageUrl } from "@/lib/seo/site";

/*
 * Every public page in both languages, with its translation linked.
 * Built from the same cached store data as the pages (tag "store"), so adding, renaming or deleting
 * a product or category in the dashboard updates the sitemap with it. Filtered and paginated
 * views (?category=, ?page=) and the dashboard are left out on purpose.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { categories, products, settingsUpdatedAt } = await getStoreData();
  const live = new Set(categories.map((c) => c.id));
  const items = products.filter((p) => live.has(p.category_id));
  const newest = (dates: (string | null | undefined)[]) => dates.filter((d): d is string => !!d).sort().at(-1);
  const catalogChanged = newest([...categories.map((c) => c.updated_at), ...items.map((p) => p.updated_at)]);
  const anyChange = newest([catalogChanged, settingsUpdatedAt]);

  type Page = { path: string; changed?: string | null; priority: number; freq: "daily" | "weekly" | "monthly"; images?: string[] };
  const pages: Page[] = [
    { path: "/", changed: anyChange, priority: 1, freq: "daily" },
    { path: "/products", changed: catalogChanged, priority: 0.9, freq: "daily" },
    { path: "/categories", changed: catalogChanged, priority: 0.8, freq: "weekly" },
    { path: "/visit", changed: settingsUpdatedAt, priority: 0.9, freq: "monthly" },
    { path: "/contact", changed: settingsUpdatedAt, priority: 0.8, freq: "monthly" },
    { path: "/about", priority: 0.6, freq: "monthly" },
    ...categories.map((c) => ({
      path: `/categories/${c.slug}`,
      changed: newest([c.updated_at, ...items.filter((p) => p.category_id === c.id).map((p) => p.updated_at)]),
      priority: 0.8,
      freq: "weekly" as const,
      images: c.image ? [abs(mediaUrl(c.image))] : undefined,
    })),
    ...items.map((p) => ({
      path: `/products/${p.slug}`,
      changed: p.updated_at,
      priority: 0.7,
      freq: "weekly" as const,
      images: p.images.slice(0, 5).map((i) => abs(mediaUrl(i))),
    })),
  ];

  return pages.flatMap((page) =>
    locales.map((lang) => ({
      url: pageUrl(lang, page.path),
      ...(page.changed ? { lastModified: page.changed } : {}),
      changeFrequency: page.freq,
      priority: lang === "ar" ? page.priority : Math.round(page.priority * 80) / 100,
      alternates: { languages: languageLinks(page.path) },
      ...(page.images?.length ? { images: page.images } : {}),
    })),
  );
}
