/** Every seasonal theme the site knows. Add the new id here first; TypeScript then points at every map that needs an entry. */
export type ThemeId = "normal" | "christmas" | "cny";

/** Page languages. Same values as `Lang` in `@/i18n/config`, kept local so this kit has no app imports. */
export type ThemeLang = "ar" | "zh";

/** A yearly window, month-day only, e.g. `{ start: "12-10", end: "01-07" }`. The end may fall in the next year. */
export type MonthDayRange = { start: `${number}-${number}`; end: `${number}-${number}` };

/** An exact window for themes that move every year (lunar calendar). ISO dates, both ends inclusive. */
export type DateRange = { start: `${number}-${number}-${number}`; end: `${number}-${number}-${number}` };

export type ThemeDefinition = {
  id: ThemeId;
  /** Name shown in the admin picker, one per language. */
  label: { ar: string; zh: string };
  /** Preview color for the admin picker (any CSS color or gradient). */
  swatch: string;
  /** Recurring window, same dates every year. */
  defaultSchedule?: MonthDayRange;
  /** Exact windows for movable feasts. Checked before `defaultSchedule`. */
  dates?: DateRange[];
};

/** Props shared by every decoration component. */
export type DecorProps = { theme: ThemeId; lang: ThemeLang; className?: string };
