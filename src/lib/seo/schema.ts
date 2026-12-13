// Structured data (Schema.org JSON-LD). One business entity, #store, that every page points to,
// built from the same settings and catalog the visible pages use, so the two cannot disagree.
import { htmlLang, type Lang } from "@/i18n/config";
import { BRAND, type Catalog, type Category, type Product } from "@/lib/catalog";
import { STORE_LOCATION, STORE_MAP_URL } from "@/lib/store-settings";
import { abs, pageUrl, SITE_URL } from "./site";

export const STORE_ID = `${SITE_URL}/#store`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type Node = Record<string, unknown>;
/** The store's own names in each script (the logo reads "Linda's China House"). Search nicknames are not listed here. */
const ALT_NAMES = ["Linda's China House", "بيت ليندا الصيني", "琳达的中国之家"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const TEXT = {
  ar: {
    description: "متجر المنتجات الصينية في باب توما بدمشق: سناك وحلويات وموتشي ونودلز ومشروبات وزينة صينية أصلية بتغليفها الأصلي.",
    city: "دمشق",
    district: "باب توما",
    catalog: "منتجات المتجر",
  },
  zh: {
    description: "位于大马士革巴布图马的中国商品店：正宗中国零食、甜点、麻糬、方便面、饮料和节庆装饰，原装进口。",
    city: "大马士革",
    district: "巴布图马",
    catalog: "店内商品",
  },
};

/** The shop itself. Everything here is shown on the site too (address, phone, hours, map). */
export function storeNode(c: Catalog): Node {
  const { lang, site } = c;
  const t = TEXT[lang];
  return {
    "@type": "Store",
    "@id": STORE_ID,
    name: BRAND,
    alternateName: ALT_NAMES,
    description: t.description,
    url: SITE_URL,
    logo: abs("/icons/icon-512.png"),
    image: [abs("/brand/store.webp"), abs("/og/default-ar.png")],
    telephone: site.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: t.city,
      addressCountry: "SY",
    },
    geo: { "@type": "GeoCoordinates", latitude: STORE_LOCATION.lat, longitude: STORE_LOCATION.lng },
    hasMap: STORE_MAP_URL,
    containedInPlace: { "@type": "Place", name: t.district, address: { "@type": "PostalAddress", addressLocality: t.city, addressCountry: "SY" } },
    currenciesAccepted: "SYP",
    knowsLanguage: ["ar", "zh"],
    openingHoursSpecification: site.schedule.flatMap((h, d) =>
      h.closed ? [] : [{ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${DAYS[d]}`, opens: h.open, closes: h.close }],
    ),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: site.phoneE164,
        url: site.whatsappUrl,
        availableLanguage: ["Arabic", "Chinese"],
      },
    ],
    ...(site.profiles.length ? { sameAs: site.profiles } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.catalog,
      itemListElement: c.categories.map((cat) => ({ "@type": "OfferCatalog", name: cat.name, url: pageUrl(lang, `/categories/${cat.slug}`) })),
    },
  };
}

export const websiteNode = (): Node => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: BRAND,
  alternateName: ALT_NAMES,
  inLanguage: ["ar", "zh-CN"],
  publisher: { "@id": STORE_ID },
});

export type Crumb = { name: string; path: string };

/** Breadcrumb trail; the paths are the ones after the language ("/", "/products", …). */
export const breadcrumbNode = (lang: Lang, crumbs: Crumb[]): Node => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((cr, i) => ({ "@type": "ListItem", position: i + 1, name: cr.name, item: pageUrl(lang, cr.path) })),
});

type Page = { lang: Lang; path: string; name: string; description?: string; type?: string; crumbs?: Crumb[]; mainEntity?: string };

/** The page itself, tied to the website and the shop. */
export function pageNode({ lang, path, name, description, type = "WebPage", crumbs, mainEntity }: Page): Node {
  const url = pageUrl(lang, path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    ...(description ? { description } : {}),
    inLanguage: htmlLang[lang],
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": STORE_ID },
    ...(mainEntity ? { mainEntity: { "@id": mainEntity } } : {}),
    ...(crumbs ? { breadcrumb: breadcrumbNode(lang, crumbs) } : {}),
  };
}

export const productId = (lang: Lang, p: Product) => `${pageUrl(lang, `/products/${p.slug}`)}#product`;

/** One product. The offer is published only when a price is set, exactly as the page shows it. */
export function productNode(c: Catalog, p: Product): Node {
  const url = pageUrl(c.lang, `/products/${p.slug}`);
  return {
    "@type": "Product",
    "@id": productId(c.lang, p),
    name: p.name,
    ...(p.desc ? { description: p.desc } : {}),
    image: p.images.map(abs),
    sku: p.slug,
    category: p.categoryName,
    url,
    ...(p.origin ? { countryOfOrigin: { "@type": "Country", name: p.origin } } : {}),
    ...(p.price > 0
      ? {
          offers: {
            "@type": "Offer",
            url,
            price: p.price,
            priceCurrency: "SYP",
            availability: `https://schema.org/${p.inStock ? "InStock" : "OutOfStock"}`,
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@id": STORE_ID },
          },
        }
      : {}),
  };
}

/** A list of products, in the order the page shows them. */
export const productListNode = (lang: Lang, name: string, products: Product[]): Node => ({
  "@type": "ItemList",
  name,
  numberOfItems: products.length,
  itemListElement: products.slice(0, 60).map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: pageUrl(lang, `/products/${p.slug}`),
  })),
});

export const categoryListNode = (lang: Lang, name: string, categories: Category[]): Node => ({
  "@type": "ItemList",
  name,
  numberOfItems: categories.length,
  itemListElement: categories.map((cat, i) => ({ "@type": "ListItem", position: i + 1, name: cat.name, url: pageUrl(lang, `/categories/${cat.slug}`) })),
});

export const faqNode = (items: { q: string; a: string }[]): Node => ({
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
});
