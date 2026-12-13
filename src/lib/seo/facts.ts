import type { StoreFacts } from "@/i18n/messages/seo";
import type { Catalog } from "@/lib/catalog";

/** The store facts the search-facing texts are written around, from the settings and the catalog. */
export const storeFacts = (c: Catalog): StoreFacts => ({
  name: c.site.name,
  localName: c.site.localName,
  address: c.site.address,
  area: c.site.area,
  landmark: c.site.landmark,
  hours: c.site.hoursShort,
  hoursNote: c.site.hoursNote,
  phone: c.site.phone,
  phoneIntl: c.site.phoneIntl,
  categories: c.categories.map((cat) => cat.name),
  productCount: c.products.length,
});
