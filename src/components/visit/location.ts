import type { Lang } from "@/i18n/config";
import { info } from "@/i18n/messages/info";
import { catalog } from "@/lib/data";

/** Full address string in the given language, used for map searches and the "copy address" button. */
export function fullAddress(lang: Lang) {
  const { site } = catalog(lang);
  return `${site.address}${info[lang].sep}${site.area}`;
}

/** Street name alone (first part of the address), for the label on the illustrated map. */
export function streetName(lang: Lang) {
  return catalog(lang).site.address.split(/[،，,]/)[0].trim();
}

/** Opens the store's location in Google Maps (no API key needed). */
export const mapsSearchUrl = (lang: Lang) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress(lang))}`;

/** Opens Google Maps directions from the visitor's position to the store. */
export const mapsDirectionsUrl = (lang: Lang) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress(lang))}`;

/**
 * Weekly opening schedule in store-local time, used for the "open now" badge.
 * Keep in sync with `site.hours` in src/lib/data.ts. Day 0 is Sunday, 5 is Friday.
 */
export const storeTimeZone = "Asia/Damascus";
export const weeklySchedule: Record<number, { open: number; close: number }> = {
  0: { open: 10 * 60, close: 23 * 60 },
  1: { open: 10 * 60, close: 23 * 60 },
  2: { open: 10 * 60, close: 23 * 60 },
  3: { open: 10 * 60, close: 23 * 60 },
  4: { open: 10 * 60, close: 23 * 60 },
  5: { open: 16 * 60, close: 23 * 60 },
  6: { open: 10 * 60, close: 23 * 60 },
};
