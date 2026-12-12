import type { ComponentType } from "react";
import type { BannerCopySet } from "../banner";
import type { IconProps } from "../svg";
import { Goat } from "./icons";

export type ZodiacAnimal = "rat" | "ox" | "tiger" | "rabbit" | "dragon" | "snake" | "horse" | "goat" | "monkey" | "rooster" | "dog" | "pig";

/**
 * Everything that changes from one Lunar New Year to the next lives here.
 * Next year (2028, Monkey, 26 Jan 2028): draw a `Monkey` icon in ./icons.tsx, point `Zodiac`
 * at it, update the copy, and add the new window to `themes.cny.dates` in ../registry.ts.
 */
export const cnyConfig: {
  year: number;
  newYearDate: string;
  animal: ZodiacAnimal;
  /** The zodiac icon slot. Must face right (decorations mirror it when they need to). */
  Zodiac: ComponentType<IconProps>;
  copy: BannerCopySet;
} = {
  year: 2027,
  newYearDate: "2027-02-06",
  animal: "goat",
  Zodiac: Goat,
  copy: {
    ar: {
      eyebrow: "رأس السنة الصينية",
      title: "عام الماعز 2027",
      accent: "كل عام وأنتم بخير",
      sub: "نستقبل السنة القمرية الجديدة بحلويات العيد التقليدية وهدايا تحمل الحظ والبركة، ابتداءً من 6 فبراير.",
    },
    zh: {
      eyebrow: "2027 丁未羊年",
      title: "羊年大吉",
      accent: "三羊开泰",
      sub: "精选年货零食与新春礼盒，福气满满，陪您欢欢喜喜过大年。",
    },
  },
};
