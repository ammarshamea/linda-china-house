import type { CSSProperties, ReactNode } from "react";
import { BannerShell, cx } from "../banner";
import { Rad, Sparkle, useSvgIds } from "../svg";
import type { ThemeLang } from "../types";
import { cnyConfig } from "./config";
import { Cloud, Coin, FireCracker, Fu, Knot, Lantern, cnyColors as C } from "./icons";

type Props = { lang: ThemeLang; className?: string };

const sway = (delay: number, dur = 5) => ({ "--sway-delay": `${delay}s`, "--sway-dur": `${dur}s` }) as CSSProperties;

/* ---------- header ---------- */

/** A hanging ornament under the header: a gold cord of `len` px, then the icon. */
function Pendant({ pos, len, delay, children }: { pos: string; len: number; delay: number; children: ReactNode }) {
  return (
    <span className={cx("lch-sway absolute top-[7px] flex flex-col items-center", pos)} style={sway(delay)}>
      <span className="block w-px bg-[#c8922a]" style={{ height: len }} />
      {children}
    </span>
  );
}

/**
 * A red and gold key-fret band along the header's bottom edge, with lanterns and a knot
 * hanging at both ends (the inline start and end, so it mirrors in RTL).
 */
export function CnyHeaderDecor({ className }: Props) {
  const { id, url } = useSvgIds();
  return (
    <div aria-hidden="true" className={cx("pointer-events-none absolute inset-x-0 top-full -mt-px", className)}>
      <svg fill="none" width="100%" height="8" focusable="false" className="block">
        <defs>
          <pattern id={id("fret")} width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#b30f17" />
            <path d="M0 6H6V2H2.6V4.4H4.4M6 6H8" stroke="#f2bf4f" strokeWidth="0.8" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="8" fill={url("fret")} />
        <rect width="100%" height="0.8" fill="#f2bf4f" />
        <rect y="7.2" width="100%" height="0.8" fill="#7a0a0c" />
      </svg>
      <Pendant pos="inset-s-2 md:inset-s-6" len={2} delay={0}>
        <Lantern className="size-[26px] md:size-[34px]" />
      </Pendant>
      <Pendant pos="hidden md:flex md:inset-s-16" len={14} delay={-1.8}>
        <Knot className="size-[30px]" />
      </Pendant>
      <Pendant pos="inset-e-2 md:inset-e-6" len={2} delay={-0.9}>
        <Lantern className="size-[26px] md:size-[34px]" />
      </Pendant>
      <Pendant pos="hidden md:flex md:inset-e-16" len={12} delay={-2.6}>
        <Lantern className="size-[24px]" />
      </Pendant>
    </div>
  );
}

/* ---------- product card ---------- */

/** A little 福 tag (Chinese pages) or a mini lantern (Arabic pages) hanging at the card's top-end corner. */
export function CnyCardDecor({ lang, className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cx("lch-sway pointer-events-none absolute inset-e-3 top-0 z-10 flex flex-col items-center md:inset-e-4", className)}
      style={sway(-1, 6)}
    >
      {lang === "zh" ? (
        <>
          <span className="block h-2.5 w-px bg-[#c8922a] md:h-3.5" />
          <Fu className="-mt-1 size-9 drop-shadow-[0_3px_4px_rgba(90,10,12,0.35)] md:size-11" />
        </>
      ) : (
        <Lantern className="size-10 drop-shadow-[0_3px_4px_rgba(90,10,12,0.35)] md:size-12" />
      )}
    </span>
  );
}

/* ---------- home banner ---------- */

/** A gold thread from above the frame down to `to`, swinging with whatever it holds. */
function Hang({ x, to, delay, children }: { x: number; to: number; delay: number; children: ReactNode }) {
  return (
    <g className="lch-sway" style={sway(delay, 6)}>
      <path d={`M${x} -12V${to}`} stroke="#f2bf4f" strokeWidth="1" opacity="0.85" />
      {children}
    </g>
  );
}

function CnyArt({ lang }: { lang: ThemeLang }) {
  const { id, url } = useSvgIds();
  const { Zodiac } = cnyConfig;
  return (
    <svg fill="none" viewBox="0 0 520 300" preserveAspectRatio="xMidYMax meet" focusable="false" className="absolute inset-0 h-full w-full overflow-visible">
      <defs>
        <Rad id={id("disc")} s={[[0, "#fff8e6"], [0.6, "#fbe6bd"], [1, "#efc47e"]]} cx={0.42} cy={0.36} r={0.75} />
        <Rad id={id("halo")} s={[[0, "#ffd27a", 0.4], [1, "#ffd27a", 0]]} cx={0.5} cy={0.5} r={0.5} />
      </defs>
      <circle cx="265" cy="168" r="150" fill={url("halo")} />
      <circle cx="265" cy="168" r="112" fill={url("disc")} />
      <circle cx="265" cy="168" r="112" stroke={C.gold} strokeWidth="3" />
      <circle cx="265" cy="168" r="103" stroke={C.goldMid} strokeWidth="1" strokeDasharray="1 5" strokeLinecap="round" />
      <Zodiac size={196} x={163} y={84} />
      <Hang x={90} to={16} delay={0}>
        <Lantern size={80} x={50} y={14} />
      </Hang>
      <Hang x={179} to={lang === "zh" ? 25 : 15} delay={-1.4}>
        {lang === "zh" ? <Fu size={58} x={150} y={20} /> : <Knot size={62} x={148} y={14} />}
      </Hang>
      <Hang x={403} to={2} delay={-2.2}>
        <Lantern size={94} x={356} y={0} />
      </Hang>
      <Hang x={479} to={86} delay={-3}>
        <Lantern size={46} x={456} y={84} />
      </Hang>
      <FireCracker size={74} x={372} y={166} />
      <Cloud size={138} x={36} y={188} />
      <g transform="translate(486 198) scale(-1 1)">
        <Cloud size={124} />
      </g>
      <Coin size={46} x={286} y={246} />
      <Coin size={34} x={324} y={262} />
      {[
        [142, 148, 1.4, 0],
        [380, 128, 1.1, -1],
        [236, 40, 0.9, -2],
        [318, 52, 1.2, -1.5],
        [28, 140, 1, -0.7],
      ].map(([x, y, s, d]) => (
        <g key={x} className="lch-twinkle" style={{ "--twinkle-delay": `${d}s` } as CSSProperties}>
          <Sparkle x={x} y={y} s={s} fill="#ffe7a0" />
        </g>
      ))}
    </svg>
  );
}

export function CnyHeroBanner({ lang, className, action }: Props & { action?: ReactNode }) {
  const { id, url } = useSvgIds();
  return (
    <BannerShell
      copy={cnyConfig.copy[lang]}
      className={className}
      action={action}
      eyebrowClass="border border-[#f2bf4f]/55 bg-[#5c0708]/30 text-[#ffd77a]"
      accentClass="text-[#ffd77a]"
      backdrop={
        <>
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_140%_at_78%_0%,#ea3a2c_0%,#b80f17_46%,#640a0c_100%)]" />
          <svg fill="none" aria-hidden="true" focusable="false" className="absolute inset-0 -z-10 h-full w-full opacity-[0.13]">
            <defs>
              <pattern id={id("clouds")} width="96" height="64" patternUnits="userSpaceOnUse">
                <path
                  d="M8 40h26a6 6 0 1 0-6-6 4 4 0 1 0 4 4M30 40a8 8 0 1 1 14-5 4.6 4.6 0 1 1-6 4.4M56 16h26a6 6 0 1 0-6-6 4 4 0 1 0 4 4M78 16a8 8 0 1 1 14-5"
                  stroke="#ffd77a"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={url("clouds")} />
          </svg>
          <div className="absolute inset-2.5 -z-10 rounded-[18px] border border-[#f2bf4f]/45 md:inset-3.5 md:rounded-[24px]" />
          <div className="absolute inset-[14px] -z-10 rounded-[15px] border border-[#f2bf4f]/20 md:inset-[19px] md:rounded-[20px]" />
        </>
      }
      art={<CnyArt lang={lang} />}
    />
  );
}
