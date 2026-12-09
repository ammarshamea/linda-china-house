// Shared bits of the /products listing (used by the client browser and its server fallback).

export const PRODUCT_GRID =
  "grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-[repeat(auto-fill,minmax(210px,1fr))] md:gap-x-5 md:gap-y-9";

export const PRODUCT_CARD_SIZES = "(min-width: 1024px) 230px, (min-width: 768px) 30vw, 45vw";

export const PER_PAGE_WIDE = 10; // screens >= 768px
export const PER_PAGE_NARROW = 8;

/** Sort options in display order; their labels live in i18n/messages/products.ts. */
export const SORTS = ["default", "asc", "desc"] as const;
export type Sort = (typeof SORTS)[number];
