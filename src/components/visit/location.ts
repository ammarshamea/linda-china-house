import { site } from "@/lib/data";

/** Full address string used for map searches and the "copy address" button. */
export const fullAddress = `${site.address}، ${site.area}`;

const query = encodeURIComponent(fullAddress);

/** Opens the store's location in Google Maps (no API key needed). */
export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

/** Opens Google Maps directions from the visitor's position to the store. */
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;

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
