import type { ComponentType, ReactNode } from "react";
import { XmasCardDecor, XmasHeaderDecor, XmasHeroBanner, XmasSnowfall } from "./christmas/decor";
import { CnyCardDecor, CnyHeaderDecor, CnyHeroBanner } from "./cny/decor";
import type { DecorProps, ThemeId, ThemeLang } from "./types";

type Part = { lang: ThemeLang; className?: string };

/** What a theme can contribute. Every slot is optional; a missing slot renders nothing. */
export type ThemeDecor = {
  Header?: ComponentType<Part>;
  Card?: ComponentType<Part>;
  Banner?: ComponentType<Part & { action?: ReactNode }>;
  Ambient?: ComponentType<Part & { count?: number }>;
};

/** One entry per theme. A new theme adds its folder's components here. */
const decor: Record<ThemeId, ThemeDecor | null> = {
  normal: null,
  christmas: { Header: XmasHeaderDecor, Card: XmasCardDecor, Banner: XmasHeroBanner, Ambient: XmasSnowfall },
  cny: { Header: CnyHeaderDecor, Card: CnyCardDecor, Banner: CnyHeroBanner },
};

/**
 * Ornament strip hanging under the sticky header. Render it as the last child of the
 * `<header>` (which is `sticky`, so already a positioning context). pointer-events-none.
 */
export function HeaderDecor({ theme, lang, className }: DecorProps) {
  const C = decor[theme]?.Header;
  return C ? <C lang={lang} className={className} /> : null;
}

/**
 * Small corner ornament for a product card. Render it inside the image wrapper
 * (the `relative overflow-hidden` box), after the image. pointer-events-none.
 */
export function CardDecor({ theme, lang, className }: DecorProps) {
  const C = decor[theme]?.Card;
  return C ? <C lang={lang} className={className} /> : null;
}

/**
 * Seasonal promo panel for the top of the home page. Brings its own outer container
 * (max-w-[1280px], px-5 md:px-12, top padding). `action` is an optional slot under the copy, e.g. a link.
 */
export function HeroBanner({ theme, lang, className, action }: DecorProps & { action?: ReactNode }) {
  const C = decor[theme]?.Banner;
  return C ? <C lang={lang} className={className} action={action} /> : null;
}

/** Falling snow over any `relative` area (Christmas only). Pure CSS; still for reduced motion. */
export function Snowfall({ theme, lang, className, count }: DecorProps & { count?: number }) {
  const C = decor[theme]?.Ambient;
  return C ? <C lang={lang} className={className} count={count} /> : null;
}
