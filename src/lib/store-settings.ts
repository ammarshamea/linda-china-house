// Store settings edited from the dashboard (one JSON row in the `settings` table),
// plus helpers that turn them into the texts shown on the site. Safe on server and client.

import type { Lang } from "@/i18n/config";
import type { ThemeId } from "@/themes/types";

export type L = { ar: string; zh: string };

/** Opening hours for one weekday, times as "HH:MM" in the store's time zone. */
export type DayHours = { closed: boolean; open: string; close: string };

export type ThemeWindow = { theme: ThemeId; start: string; end: string }; // dates as YYYY-MM-DD, end inclusive

export type ThemeSettings = {
  /** "manual" always shows `manual`; "auto" shows the first schedule window that contains today. */
  mode: "manual" | "auto";
  manual: ThemeId;
  schedule: ThemeWindow[];
};

export type StoreSettings = {
  phone: string; // as written locally, e.g. "0952 395 600"
  whatsapp: string; // as written locally, e.g. "0952 395 600"
  instagram: string; // handle without @
  address: L;
  area: L;
  landmark: L;
  /** Index 0 is Sunday … 6 is Saturday. */
  hours: DayHours[];
  /** Optional extra line, e.g. holiday hours. Empty to hide. */
  hoursNote: L;
  theme: ThemeSettings;
};

export const STORE_TIME_ZONE = "Asia/Damascus";
/** The shop's exact spot (Bab Touma Square, Damascus), from the owner's Google Maps pin. Map links and the embedded map use it. */
export const STORE_LOCATION = { lat: 33.5145836, lng: 36.3156255 };
/** The owner's own Google Maps link to the shop (a dropped pin at STORE_LOCATION, not a business listing). */
export const STORE_MAP_URL = "https://maps.app.goo.gl/7NtFVTZ2vcdPFBAX7?g_st=ac";
export const COUNTRY_CODE = "963";
/** The Instagram handle the site first shipped with. Until the owner sets the real one it is not published as an official profile. */
export const PLACEHOLDER_INSTAGRAM = "linda.chinahouse";

const day = (open: string, close: string): DayHours => ({ closed: false, open, close });

export const defaultSettings: StoreSettings = {
  phone: "0952 395 600",
  whatsapp: "0952 395 600",
  instagram: "linda.chinahouse",
  address: { ar: "ساحة باب توما", zh: "巴布图马广场" },
  area: { ar: "دمشق", zh: "大马士革" },
  landmark: { ar: "على بُعد خطوات من باب توما الأثري، قرب نهر بردى", zh: "距古城多马门几步之遥，靠近巴拉达河" },
  hours: [
    day("10:00", "23:00"), // Sun
    day("10:00", "23:00"),
    day("10:00", "23:00"),
    day("10:00", "23:00"),
    day("10:00", "23:00"), // Thu
    day("16:00", "23:00"), // Fri
    day("10:00", "23:00"), // Sat
  ],
  hoursNote: { ar: "", zh: "" },
  theme: {
    mode: "auto",
    manual: "normal",
    schedule: [
      { theme: "christmas", start: "2026-12-15", end: "2027-01-07" },
      { theme: "cny", start: "2027-01-27", end: "2027-02-20" },
    ],
  },
};

/** Fills any missing keys from the defaults, so older rows keep working when fields are added. */
export function normalizeSettings(raw: unknown): StoreSettings {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<StoreSettings>;
  const l = (v: Partial<L> | undefined, d: L): L => ({ ar: v?.ar ?? d.ar, zh: v?.zh ?? d.zh });
  const hours = Array.isArray(r.hours) && r.hours.length === 7 ? r.hours : defaultSettings.hours;
  return {
    phone: r.phone ?? defaultSettings.phone,
    whatsapp: r.whatsapp ?? defaultSettings.whatsapp,
    instagram: (r.instagram ?? defaultSettings.instagram).replace(/^@/, ""),
    address: l(r.address, defaultSettings.address),
    area: l(r.area, defaultSettings.area),
    landmark: l(r.landmark, defaultSettings.landmark),
    hours: hours.map((h) => ({ closed: !!h.closed, open: h.open || "10:00", close: h.close || "22:00" })),
    hoursNote: l(r.hoursNote, defaultSettings.hoursNote),
    theme: {
      mode: r.theme?.mode === "manual" ? "manual" : "auto",
      manual: r.theme?.manual ?? "normal",
      schedule: Array.isArray(r.theme?.schedule) ? r.theme.schedule : defaultSettings.theme.schedule,
    },
  };
}

// ---------------------------------------------------------------- phone numbers

/** "0952 395 600" → "963952395600" (international, digits only). */
export function toInternational(local: string) {
  const digits = local.replace(/\D/g, "");
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith(COUNTRY_CODE)) return digits;
  return COUNTRY_CODE + digits.replace(/^0/, "");
}

/** "0952 395 600" → "+963 952 395 600", for showing the number to callers abroad. */
export function formatInternational(local: string) {
  const rest = toInternational(local).slice(COUNTRY_CODE.length);
  return `+${COUNTRY_CODE} ${rest.replace(/(\d{3})(?=\d)/g, "$1 ")}`.trim();
}

// ---------------------------------------------------------------- opening hours

const DAY_NAMES: Record<Lang, string[]> = {
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  zh: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
};
/** The week as shown on the site starts on Saturday. */
const WEEK_ORDER = [6, 0, 1, 2, 3, 4, 5];

export const dayName = (d: number, lang: Lang) => DAY_NAMES[lang][d];

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + (m || 0);
};

/** "16:00" → "4:00 م" in Arabic, "16:00" in Chinese. */
export function formatTime(t: string, lang: Lang, short = false) {
  if (lang === "zh") return t;
  const mins = toMinutes(t);
  const h24 = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const suffix = h24 < 12 ? "ص" : "م";
  return short && m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function timeRange(h: DayHours, lang: Lang, short = false) {
  if (h.closed) return lang === "ar" ? "مغلق" : "休息";
  const a = formatTime(h.open, lang, short);
  const b = formatTime(h.close, lang, short);
  return lang === "ar" ? `${a} إلى ${b}` : `${a} 至 ${b}`;
}

const sameHours = (a: DayHours, b: DayHours) =>
  a.closed === b.closed && (a.closed || (a.open === b.open && a.close === b.close));

/** Consecutive days with the same hours grouped together, week starting Saturday. */
export function hoursGroups(hours: DayHours[], lang: Lang) {
  const groups: { days: number[]; hours: DayHours }[] = [];
  for (const d of WEEK_ORDER) {
    const last = groups.at(-1);
    if (last && sameHours(last.hours, hours[d])) last.days.push(d);
    else groups.push({ days: [d], hours: hours[d] });
  }
  return groups.map((g) => {
    const first = dayName(g.days[0], lang);
    const lastDay = dayName(g.days.at(-1)!, lang);
    let days: string;
    if (g.days.length === 7) days = lang === "ar" ? "كل أيام الأسبوع" : "每天";
    else if (g.days.length === 1) days = first;
    else if (g.days.length === 2) days = lang === "ar" ? `${first} و${lastDay}` : `${first}、${lastDay}`;
    else days = lang === "ar" ? `من ${first} إلى ${lastDay}` : `${first}至${lastDay}`;
    return { days, time: timeRange(g.hours, lang) };
  });
}

/** One short line for compact places, e.g. "يومياً من 10 ص إلى 11 م". */
export function hoursShort(hours: DayHours[], lang: Lang) {
  const groups = hoursGroups(hours, lang);
  if (groups.length === 1) {
    const h = hours[0];
    if (h.closed) return timeRange(h, lang);
    return lang === "ar" ? `يومياً من ${timeRange(h, lang, true)}` : `每天 ${timeRange(h, lang)}`;
  }
  return groups.map((g) => `${g.days} ${g.time}`).join(lang === "ar" ? "، " : "；");
}

/** Whether the store is open at `now`, judged in the store's own time zone (not the visitor's). */
export function isOpenAt(hours: DayHours[], now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: STORE_TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const d = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const check = (h: DayHours | undefined, m: number) => {
    if (!h || h.closed) return false;
    const open = toMinutes(h.open);
    let close = toMinutes(h.close);
    if (close <= open) close += 24 * 60; // closes after midnight
    return m >= open && m < close;
  };
  // Also covers yesterday's hours running past midnight.
  return check(hours[d], minutes) || check(hours[(d + 6) % 7], minutes + 24 * 60);
}

// ---------------------------------------------------------------- themes

/** Today's date (YYYY-MM-DD) in the store's time zone. */
export function storeToday(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: STORE_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function resolveTheme(t: ThemeSettings, today: string): ThemeId {
  if (t.mode === "manual") return t.manual;
  const hit = t.schedule.find((w) => w.start <= today && today <= w.end);
  return hit?.theme ?? "normal";
}
