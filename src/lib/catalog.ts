// The store catalog as rows from the database, and `makeCatalog`, which resolves them to one
// language for the site. Pure functions, safe on the server and in the browser.

import type { Lang } from "@/i18n/config";
import { SUPABASE_URL } from "@/lib/supabase/env";
import {
  hoursGroups,
  hoursShort,
  normalizeSettings,
  toInternational,
  type StoreSettings,
  formatInternational,
  PLACEHOLDER_INSTAGRAM,
  STORE_MAP_URL,
} from "./store-settings";

export type CategoryRow = {
  /** When the row last changed (public reads only; the dashboard does not send it back). */
  updated_at?: string;
  id: number;
  slug: string;
  name_ar: string;
  name_zh: string;
  desc_ar: string;
  desc_zh: string;
  image: string | null;
  sort: number;
};

/** One flavour a product comes in. `color` is "#RRGGBB". */
export type Flavor = { ar: string; zh: string; color: string };

export type ProductRow = {
  updated_at?: string;
  id: number;
  slug: string;
  category_id: number;
  name_ar: string;
  name_zh: string;
  desc_ar: string;
  desc_zh: string;
  price: number;
  weight_ar: string;
  weight_zh: string;
  origin_ar: string;
  origin_zh: string;
  images: string[];
  in_stock: boolean;
  featured: boolean;
  is_new: boolean;
  best_seller: boolean;
  sort: number;
  variant_group: string | null;
  flavor_ar: string | null;
  flavor_zh: string | null;
  swatch: string | null;
  flavors: Flavor[];
};

/** Everything the public site needs, as loaded from the database. Serializable. */
export type StoreData = {
  settings: StoreSettings;
  /** When the store settings were last saved. */
  settingsUpdatedAt?: string | null;
  categories: CategoryRow[];
  products: ProductRow[];
};

export const BRAND = "Linda China House";
const FOUNDED = 2019;
const LOCAL_NAME = { ar: "بيت ليندا الصيني", zh: "琳达的中国之家" };
const TAGLINE = {
  ar: "سناك وحلويات ومشروبات وزينة صينية أصلية، بتغليفها الأصلي.",
  zh: "正宗中国零食、甜点、饮料与节庆装饰，原装进口。",
};
const PARKING = { ar: "مواقف مجانية قريبة", zh: "附近有免费停车位" };
const PLACEHOLDER = "/products/placeholder.svg";

/** Public URL of a picture: static files start with "/", the rest live in the "media" bucket. */
export function mediaUrl(path: string | null | undefined) {
  if (!path) return PLACEHOLDER;
  if (path.startsWith("/") || /^https?:\/\//.test(path)) return path;
  return `${SUPABASE_URL}/storage/v1/object/public/media/${path}`;
}

/** Prices are whole Syrian pounds: "1,250 ل.س" / "1,250 叙镑". A price of 0 means "not set". */
export function formatPrice(n: number, lang: Lang) {
  // No price set yet: invite the visitor to ask instead of showing a zero.
  if (!(n > 0)) return lang === "ar" ? "اسأل عن السعر" : "价格请咨询";
  const num = Math.round(n).toLocaleString("en-US");
  return lang === "ar" ? `${num} ل.س` : `${num} 叙镑`;
}

export function countLabel(n: number, lang: Lang) {
  if (lang === "zh") return `${n} 件商品`;
  if (n === 1) return "منتج واحد";
  if (n === 2) return "منتجان";
  if (n >= 3 && n <= 10) return `${n} منتجات`;
  return `${n} منتجاً`;
}

export function resolveSite(settings: StoreSettings, lang: Lang) {
  const s = normalizeSettings(settings);
  const whatsappNumber = toInternational(s.whatsapp);
  return {
    name: BRAND,
    localName: LOCAL_NAME[lang],
    tagline: TAGLINE[lang],
    address: s.address[lang],
    area: s.area[lang],
    landmark: s.landmark[lang],
    schedule: s.hours,
    hours: hoursGroups(s.hours, lang),
    hoursShort: hoursShort(s.hours, lang),
    hoursNote: s.hoursNote[lang],
    parking: PARKING[lang],
    phone: s.phone,
    /** "+963952395600": the form used in links and structured data. */
    phoneE164: `+${toInternational(s.phone)}`,
    /** "+963 952 395 600": the same number written for reading. */
    phoneIntl: formatInternational(s.phone),
    phoneHref: `tel:+${toInternational(s.phone)}`,
    whatsapp: s.whatsapp,
    whatsappNumber,
    whatsappUrl: `https://wa.me/${whatsappNumber}`,
    mapUrl: STORE_MAP_URL,
    /** Official profiles elsewhere on the web, for "same as" links. */
    profiles: s.instagram && s.instagram !== PLACEHOLDER_INSTAGRAM ? [`https://www.instagram.com/${s.instagram}`] : [],
    instagram: `@${s.instagram}`,
    instagramUrl: `https://instagram.com/${s.instagram}`,
    founded: FOUNDED,
  };
}

export type Site = ReturnType<typeof resolveSite>;

export type Category = {
  id: number;
  slug: string;
  name: string;
  desc: string;
  image: string; // URL of the category picture
  thumbs: string[]; // pictures of a few of its products
  count: number;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string; // category slug
  categoryId: number;
  categoryName: string;
  price: number;
  origin: string;
  desc: string;
  image: string; // main picture URL
  images: string[];
  inStock: boolean;
  featured: boolean;
  isNew: boolean;
  bestSeller: boolean;
  flavor?: string;
  swatch?: string;
  group?: string; // products sharing a group are shown as flavour variants of each other
  /** The flavours this product comes in, in the page's language. Empty for most products. */
  flavors: { name: string; color: string }[];
};

/** Everything in the catalog, resolved to one language. */
export function makeCatalog(lang: Lang, data: StoreData) {
  const site = resolveSite(data.settings, lang);
  const bySort = <T extends { sort: number; id: number }>(a: T, b: T) => a.sort - b.sort || a.id - b.id;
  const catRows = [...data.categories].sort(bySort);
  const slugOf = new Map(catRows.map((c) => [c.id, c.slug]));
  const nameOf = new Map(catRows.map((c) => [c.id, lang === "ar" ? c.name_ar : c.name_zh]));

  const products: Product[] = [...data.products]
    .filter((p) => slugOf.has(p.category_id))
    .sort(bySort)
    .map((p) => {
      const images = p.images.length ? p.images.map(mediaUrl) : [PLACEHOLDER];
      return {
        id: p.id,
        slug: p.slug,
        name: lang === "ar" ? p.name_ar : p.name_zh,
        category: slugOf.get(p.category_id)!,
        categoryId: p.category_id,
        categoryName: nameOf.get(p.category_id)!,
        price: p.price,
        origin: lang === "ar" ? p.origin_ar : p.origin_zh,
        desc: lang === "ar" ? p.desc_ar : p.desc_zh,
        image: images[0],
        images,
        inStock: p.in_stock,
        featured: p.featured,
        isNew: p.is_new,
        bestSeller: p.best_seller,
        flavor: (lang === "ar" ? p.flavor_ar : p.flavor_zh) || undefined,
        swatch: p.swatch || undefined,
        group: p.variant_group || undefined,
        flavors: (Array.isArray(p.flavors) ? p.flavors : [])
          .map((f) => ({ name: (lang === "ar" ? f.ar || f.zh : f.zh || f.ar) ?? "", color: f.color }))
          .filter((f) => f.name),
      };
    });

  const categories: Category[] = catRows.map((c) => {
    const items = products.filter((p) => p.categoryId === c.id);
    return {
      id: c.id,
      slug: c.slug,
      name: lang === "ar" ? c.name_ar : c.name_zh,
      desc: lang === "ar" ? c.desc_ar : c.desc_zh,
      image: c.image ? mediaUrl(c.image) : (items[0]?.image ?? PLACEHOLDER),
      thumbs: items.slice(0, 4).map((p) => p.image),
      count: items.length,
    };
  });

  return {
    lang,
    site,
    categories,
    products,
    productById: (id: number) => products.find((p) => p.id === id),
    productBySlug: (slug: string) => products.find((p) => p.slug === slug),
    categoryBySlug: (slug: string) => categories.find((c) => c.slug === slug),
    productsIn: (slug: string) => products.filter((p) => p.category === slug),
    countLabel: (n: number) => countLabel(n, lang),
    formatPrice: (n: number) => formatPrice(n, lang),
    whatsappLink: (text?: string) =>
      `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`,
  };
}

export type Catalog = ReturnType<typeof makeCatalog>;
