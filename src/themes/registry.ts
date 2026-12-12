import type { ThemeDefinition, ThemeId } from "./types";

export const themes: Record<ThemeId, ThemeDefinition> = {
  normal: {
    id: "normal",
    label: { ar: "عادي", zh: "常规" },
    swatch: "#c8070a",
  },
  christmas: {
    id: "christmas",
    label: { ar: "عيد الميلاد", zh: "圣诞节" },
    swatch: "linear-gradient(135deg, #b3141c 0 50%, #1f5a3d 50% 100%)",
    defaultSchedule: { start: "12-10", end: "01-07" },
  },
  cny: {
    id: "cny",
    label: { ar: "رأس السنة الصينية", zh: "春节" },
    swatch: "linear-gradient(135deg, #d0121b 0 60%, #f0b43c 60% 100%)",
    // Year of the Goat: New Year's Day is 6 Feb 2027, the Lantern Festival 20 Feb 2027.
    // Add next year's window here (and swap the zodiac in cny/config.ts).
    dates: [{ start: "2027-01-25", end: "2027-02-20" }],
  },
};

export const themeIds = Object.keys(themes) as ThemeId[];

export const isThemeId = (value: unknown): value is ThemeId =>
  typeof value === "string" && (themeIds as string[]).includes(value);

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The theme whose schedule covers `date` (local calendar day), or "normal".
 * Exact `dates` win over recurring `defaultSchedule`s.
 */
export function scheduledTheme(date: Date = new Date()): ThemeId {
  const md = `${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const ymd = `${date.getFullYear()}-${md}`;
  const list = themeIds.map((id) => themes[id]);

  const exact = list.find((t) => t.dates?.some((r) => r.start <= ymd && ymd <= r.end));
  if (exact) return exact.id;

  const yearly = list.find((t) => {
    const s = t.defaultSchedule;
    if (!s) return false;
    return s.start <= s.end ? s.start <= md && md <= s.end : md >= s.start || md <= s.end;
  });
  return yearly?.id ?? "normal";
}
