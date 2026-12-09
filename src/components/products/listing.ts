// Shared bits of the /products listing (used by the client browser and its server fallback).

export const PRODUCT_GRID =
  "grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-[repeat(auto-fill,minmax(210px,1fr))] md:gap-x-5 md:gap-y-9";

export const PRODUCT_CARD_SIZES = "(min-width: 1024px) 230px, (min-width: 768px) 30vw, 45vw";

export const PER_PAGE_WIDE = 10; // screens >= 768px
export const PER_PAGE_NARROW = 8;

export type Sort = "default" | "asc" | "desc";

export const SORTS: { value: Sort; label: string }[] = [
  { value: "default", label: "الأحدث" },
  { value: "asc", label: "السعر: من الأقل" },
  { value: "desc", label: "السعر: من الأعلى" },
];

/** Arabic count wording: `num` is empty for 1 and 2, where the word carries the number. */
export function productCount(n: number, genitive = false) {
  if (n === 1) return { num: "", word: "منتج واحد" };
  if (n === 2) return { num: "", word: genitive ? "منتجين" : "منتجان" };
  return { num: String(n), word: n >= 3 && n <= 10 ? "منتجات" : "منتجاً" };
}
