// Extra copy and helpers for the product detail page that are not part of the shared catalog (lib/catalog.ts).
// Texts live in i18n/messages/products.ts; the helpers take the catalog resolved to the page's language.
import { productTexts } from "@/i18n/messages/products";
import type { Catalog, Product } from "@/lib/catalog";

/** Categories that are not food: no "sealed pack" wording. */
const NOT_FOOD = ["decorations", "christmas-decor", "greeting-cards"];

/** Line under the title: the variant group's subtitle when there is one, otherwise "original pack". */
export function subtitleFor(c: Catalog, p: Product): string {
  const t = productTexts[c.lang].product;
  return (p.group && t.groupSubtitles[p.group]) || t.originalPack;
}

export function specsFor(c: Catalog, p: Product) {
  const t = productTexts[c.lang].product.specs;
  return [
    { label: t.origin, value: p.origin || t.originValue },
    { label: t.packaging, value: NOT_FOOD.includes(p.category) ? t.packagingOriginal : t.packagingSealed },
    { label: t.storage, value: t.storageByCategory[p.category] ?? t.storageDefault },
  ];
}

/** Flavor variants sharing the product's group (including itself), or an empty list. */
export const variantsOf = (c: Catalog, p: Product) => (p.group ? c.products.filter((x) => x.group === p.group) : []);

/** Four suggestions: same category first, then one product from each following category. */
export function relatedTo(c: Catalog, p: Product, count = 4) {
  const same = c.productsIn(p.category).filter((x) => x.id !== p.id && (!p.group || x.group !== p.group));
  const start = c.categories.findIndex((cat) => cat.slug === p.category);
  const others = c.categories
    .slice(start + 1)
    .concat(c.categories.slice(0, start))
    .flatMap((cat) => c.productsIn(cat.slug).slice(0, 1));
  return [...same, ...others].slice(0, count);
}

/** Prefilled WhatsApp message asking about a product, in the page's language. */
export const whatsappMessage = (c: Catalog, p: Product, flavor?: string) => {
  const t = productTexts[c.lang].product;
  return t.whatsappMessage(c.site.name, flavor ? t.withFlavor(p.name, flavor) : p.name);
};
