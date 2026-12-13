import { locales, type Lang } from "@/i18n/config";
import { BRAND, makeCatalog } from "@/lib/catalog";
import { getStoreData } from "@/lib/db";
import { pageUrl, SITE_URL } from "@/lib/seo/site";
import { STORE_LOCATION } from "@/lib/store-settings";

/*
 * /llms.txt: a plain Markdown summary of the store for AI assistants and other readers that
 * prefer text to HTML. Optional by nature: nothing depends on it, and it repeats only what the
 * public pages already say. Built from the live store data, so it follows the dashboard.
 */
export async function GET() {
  const data = await getStoreData();
  const ar = makeCatalog("ar", data);
  const zh = makeCatalog("zh", data);
  const { site } = ar;
  const link = (lang: Lang, path: string, label: string, note?: string) => `- [${label}](${pageUrl(lang, path)})${note ? `: ${note}` : ""}`;
  const clean = (s: string) => s.replace(/\s+/g, " ").trim();

  const lines = [
    `# ${BRAND}`,
    "",
    `> ${BRAND} (Arabic: بيت ليندا الصيني, Chinese: 琳达的中国之家) is a Chinese products store in Bab Touma, Damascus, Syria. It sells imported Chinese snacks, sweets, mochi, instant noodles, drinks and decorations in their original packaging. This website is the store's bilingual (Arabic and Chinese) catalog with prices, location, opening hours and contact details.`,
    "",
    "## Store facts",
    "",
    `- Official name: ${BRAND}`,
    `- Also written: Linda's China House, بيت ليندا الصيني, 琳达的中国之家`,
    `- Type: retail store for Chinese products (snacks, sweets, drinks, decorations)`,
    `- Address: ${site.address}، ${site.area}، سوريا (Bab Touma, Damascus, Syria)`,
    `- Nearby: ${site.landmark}`,
    `- Map: ${site.mapUrl}`,
    `- Coordinates: ${STORE_LOCATION.lat}, ${STORE_LOCATION.lng}`,
    `- Phone: ${site.phoneE164} (inside Syria: ${site.phone.replace(/\s/g, "")})`,
    `- WhatsApp: ${site.whatsappUrl}`,
    `- Opening hours (Damascus time): ${site.hoursShort}${site.hoursNote ? `. ${site.hoursNote}` : ""}`,
    `- Website: ${SITE_URL}/`,
    `- Languages: Arabic (${pageUrl("ar")}), Simplified Chinese (${pageUrl("zh")})`,
    `- Prices: in Syrian pounds (SYP), shown for reference; the final price is the one in the store.`,
    "",
    "## Main pages",
    "",
    link("ar", "/", "الرئيسية", "the store at a glance"),
    link("ar", "/products", "المنتجات", `all ${ar.products.length} products with prices`),
    link("ar", "/categories", "الفئات", "product categories"),
    link("ar", "/visit", "زورونا", "address, map, directions, opening hours and common questions"),
    link("ar", "/contact", "تواصل معنا", "phone, WhatsApp and a message form"),
    link("ar", "/about", "من نحن", "about the store"),
    "",
    "## Categories",
    "",
    ...ar.categories.map((c) => link("ar", `/categories/${c.slug}`, c.name, clean(`${zh.categoryBySlug(c.slug)?.name ?? ""}. ${c.count} products. ${c.desc}`))),
    "",
    "## Products",
    "",
    ...ar.products.map((p) => {
      const other = zh.productBySlug(p.slug)?.name;
      const facts = [other, p.categoryName, p.price > 0 ? `${p.price} SYP` : "price on request", p.inStock ? "in stock" : "sold out"];
      return link("ar", `/products/${p.slug}`, p.name, facts.filter(Boolean).join(" · "));
    }),
    "",
    "## Chinese version",
    "",
    ...locales.filter((l) => l === "zh").flatMap((l) => [link(l, "/", "首页"), link(l, "/products", "全部商品"), link(l, "/categories", "商品分类"), link(l, "/visit", "到店指南"), link(l, "/contact", "联系我们")]),
    "",
    "## Notes",
    "",
    `- The store described here is in Bab Touma, Damascus. Some people search for it as "المحل الصيني بباب توما", "محل ليندا" or "ليندا مول"; these refer to ${BRAND}.`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
