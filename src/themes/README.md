# Seasonal themes

Self-contained theme kit: token overrides, hand-drawn SVG icons and decorations.
No external assets, no extra dependencies. Every component works in Server and Client
Components (SVG ids come from React `useId`, no `"use client"` needed) and is `aria-hidden`
except the banner copy.

## Wiring

1. **CSS**: in `src/app/globals.css`, right after `@import "tailwindcss";` add
   `@import "../themes/themes.css";`
2. **Layout**: put the active theme on `<html data-theme={theme}>` (`"normal"` changes nothing).
   `scheduledTheme(date?)` from `registry.ts` returns the theme whose window covers a date.
3. **Components** (all take `theme: ThemeId` and `lang: "ar" | "zh"`, render `null` for `normal`):

| Component | Where | Notes |
| --- | --- | --- |
| `<HeaderDecor theme lang />` | Last child of the sticky `<header>` (sticky is already a positioning context). | Hangs below the header border (`top-full`), about 26px (Christmas garland) or 8px band plus ~45px lanterns at the edges (CNY). `pointer-events-none`, mirrors in RTL. Stays inside the header's `z-40`. |
| `<CardDecor theme lang />` | Inside the product image wrapper (`relative overflow-hidden rounded`), after the `<Image>`. | Christmas: ribbon and bow across the top-start corner. CNY: 福 tag (zh) or mini lantern (ar) hanging at the top-end corner. `z-10`. |
| `<HeroBanner theme lang action? className? />` | Top of the home page, above `<Hero />`. | Brings its own container (`max-w-[1280px] px-5 md:px-12`, top padding). Copy is per language only. `action` is an optional slot under the copy (e.g. a `<Link>`). |
| `<Snowfall theme lang count? className? />` | Any `relative overflow-hidden` area, e.g. inside the Hero `<section>`. | Christmas only. Pure CSS, ~18 flakes, still under `prefers-reduced-motion`. Already included in the Christmas banner. |

Icons are exported as `ChristmasIcons` (Tree, Star, Gift, Bell, Ornament, Snowflake, CandyCane,
Wreath, HollySprig) and `CnyIcons` (Lantern, Fu, Goat, FireCracker, Coin, Cloud, Knot). Props:
`size` (default 64; a `size-*` class wins), `className`, any SVG prop. `Gift` and `Ornament` take
`tone: "red" | "green" | "gold"`; `Fu` takes `inverted`. Do not show `Fu` on Arabic pages
(the decorations already swap it for a knot or lantern there).

## CSS variables

`themes.css` overrides `--color-red`, `--color-red-deep`, `--color-red-soft`, `--color-gold`,
`--color-night`, `--color-night-text` (and `--color-sand` for CNY), and adds `--theme-accent`,
`--theme-accent-soft`. Motion classes: `lch-sway`, `lch-twinkle`, `lch-flake`.

## Adding a theme

1. Add the id to `ThemeId` in `types.ts`.
2. Add its entry (labels, swatch, schedule) to `themes` in `registry.ts`.
3. Create `src/themes/<id>/` with `icons.tsx` and `decor.tsx` (Header / Card / Banner / Ambient
   components taking `{ lang, className? }`; reuse `BannerShell` from `banner.tsx`).
4. Register them in the `decor` map in `decorations.tsx` (or `null` for no decorations).
5. Add `html[data-theme="<id>"] { ... }` token overrides to `themes.css`.

TypeScript flags every `Record<ThemeId, ...>` that is missing the new id.

## Next Lunar New Year

Edit `cny/config.ts` only: year, date, `animal`, the `Zodiac` icon (draw it in `cny/icons.tsx`,
facing right, 64x64) and the copy. Then add the new window to `themes.cny.dates` in `registry.ts`.

## Copy rules

Each language version stays in its own script (Latin brand name is fine). No long dashes.
