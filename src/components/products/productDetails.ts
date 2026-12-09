// Extra copy for the product detail page that is not part of the shared catalog in lib/data.ts.
import { categories, categoryBySlug, products, productsIn, site, type Product } from "@/lib/data";

/** Products that show the "most requested" badge on their page. Edit freely. */
const bestSellers = new Set(["strawberry-mochi", "cocoa-mochi", "chocolate-coffee-mochi"]);

/** Chinese name and short Arabic line shown under the title, per variant group. */
const groupSubtitles: Record<string, string> = {
  mochi: "流心麻糬 · موتشي بحشوة سائلة",
};

const storage: Record<string, string> = {
  "drinks-dairy": "يُقدَّم بارداً",
  decorations: "بعيداً عن الرطوبة",
};

export const isBestSeller = (p: Product) => bestSellers.has(p.slug);

export function subtitleFor(p: Product) {
  if (p.group && groupSubtitles[p.group]) return groupSubtitles[p.group];
  const cat = categoryBySlug(p.category);
  return `${cat?.zh ?? ""} · بتغليفها الأصلي`;
}

export function specsFor(p: Product) {
  return [
    { label: "بلد المنشأ", value: "الصين" },
    { label: "الوزن", value: p.weight },
    { label: "التغليف", value: p.category === "decorations" ? "تغليف أصلي" : "عبوة أصلية مختومة" },
    { label: "الحفظ", value: storage[p.category] ?? "مكان بارد وجاف" },
  ];
}

/** Flavor variants sharing the product's group (including itself), or an empty list. */
export const variantsOf = (p: Product) => (p.group ? products.filter((x) => x.group === p.group) : []);

/** Four suggestions: same category first, then one product from each following category. */
export function relatedTo(p: Product, count = 4) {
  const same = productsIn(p.category).filter((x) => x.id !== p.id && (!p.group || x.group !== p.group));
  const start = categories.findIndex((c) => c.slug === p.category);
  const others = categories
    .slice(start + 1)
    .concat(categories.slice(0, start))
    .flatMap((c) => productsIn(c.slug).slice(0, 1));
  return [...same, ...others].slice(0, count);
}

export const whatsappMessage = (p: Product) =>
  `مرحباً ${site.name}، أود السؤال عن توفّر «${p.name}» (${p.weight}).`;
