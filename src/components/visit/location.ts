import type { Lang } from "@/i18n/config";
import { info } from "@/i18n/messages/info";
import type { Site } from "@/lib/catalog";

type Place = Pick<Site, "address" | "area">;

/** Full address string in the given language, used for map searches and the "copy address" button. */
export function fullAddress(site: Place, lang: Lang) {
  return site.area ? `${site.address}${info[lang].sep}${site.area}` : site.address;
}

/** Street name alone (first part of the address), for the label on the illustrated map. */
export function streetName(site: Place) {
  return site.address.split(/[،，,]/)[0].trim();
}

/** Opens the store's location in Google Maps (no API key needed). */
export const mapsSearchUrl = (site: Place, lang: Lang) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress(site, lang))}`;

/** Opens Google Maps directions from the visitor's position to the store. */
export const mapsDirectionsUrl = (site: Place, lang: Lang) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress(site, lang))}`;
