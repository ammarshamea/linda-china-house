import type { Lang } from "@/i18n/config";
import { info } from "@/i18n/messages/info";
import type { Site } from "@/lib/catalog";
import { STORE_LOCATION } from "@/lib/store-settings";

type Place = Pick<Site, "address" | "area">;

/** Full address string in the given language, used for map searches and the "copy address" button. */
export function fullAddress(site: Place, lang: Lang) {
  return site.area ? `${site.address}${info[lang].sep}${site.area}` : site.address;
}

const POINT = `${STORE_LOCATION.lat},${STORE_LOCATION.lng}`;
const hl = (lang: Lang) => (lang === "zh" ? "zh-CN" : "ar");

// Map links go to the shop's exact coordinates, not to a text search of the address, so they
// always land on the right door.

/** Opens the store's location in Google Maps (no API key needed). */
export const mapsSearchUrl = (lang: Lang) => `https://www.google.com/maps/search/?api=1&query=${POINT}&hl=${hl(lang)}`;

/** Opens Google Maps directions from the visitor's position to the store. */
export const mapsDirectionsUrl = (lang: Lang) => `https://www.google.com/maps/dir/?api=1&destination=${POINT}&hl=${hl(lang)}`;

/** A live Google map centred on the store, for an iframe (no API key needed). */
export const mapsEmbedUrl = (lang: Lang) => `https://maps.google.com/maps?q=${POINT}&z=17&hl=${hl(lang)}&output=embed`;
