import type { CSSProperties, ReactNode } from "react";
import { BannerShell, cx } from "../banner";
import { r2, Rad, Sparkle, useSvgIds } from "../svg";
import type { ThemeLang } from "../types";
import { christmasCopy } from "./copy";
import { Bell, CandyCane, Gift, Ornament, Snowflake, Tree, xmas } from "./icons";

type Props = { lang: ThemeLang; className?: string };

/* ---------- header garland ---------- */

const BULBS = [
  { x: 30, y: 8.4, c: "red" },
  { x: 60, y: 10.2, c: "gold" },
  { x: 90, y: 8.4, c: "green" },
] as const;

const BULB_COLORS = {
  red: { s: ["#ffb3b3", "#e8323a", "#8e0f15"], glow: "#ff6b6b" },
  gold: { s: ["#fff6d0", "#f3c95a", "#b07a22"], glow: "#ffd56b" },
  green: { s: ["#d7f5e0", "#43a96c", "#1a5a37"], glow: "#7fe0a0" },
} as const;

/** Evergreen swag with a string of lights, hanging just under the header's bottom border. */
export function XmasHeaderDecor({ className }: Props) {
  const { id, url } = useSvgIds();
  const swag = "M0 3Q60 17 120 3";
  return (
    <div aria-hidden="true" className={cx("pointer-events-none absolute inset-x-0 top-full -mt-[3px] h-[26px] overflow-hidden", className)}>
      <svg fill="none" width="100%" height="26" focusable="false" className="block">
        <defs>
          {Object.entries(BULB_COLORS).map(([k, v]) => (
            <g key={k}>
              <Rad id={id(`b-${k}`)} s={[[0, v.s[0]], [0.5, v.s[1]], [1, v.s[2]]]} cx={0.38} cy={0.3} r={0.8} />
              <Rad id={id(`g-${k}`)} s={[[0, v.glow, 0.55], [1, v.glow, 0]]} cx={0.5} cy={0.5} r={0.5} />
            </g>
          ))}
          <Rad id={id("bow")} s={[[0, "#f07a7e"], [0.5, "#c8161f"], [1, "#7c1016"]]} />
          <pattern id={id("swag")} width="120" height="26" patternUnits="userSpaceOnUse">
            <path d={swag} stroke="#000" strokeWidth="4.4" opacity="0.12" transform="translate(0 1.2)" />
            <path d={swag} stroke={xmas.greenDeep} strokeWidth="4.4" strokeLinecap="round" />
            <path d={swag} stroke={xmas.green} strokeWidth="4.4" strokeDasharray="0.9 1.3" />
            <path d={swag} stroke="#6fbf8c" strokeWidth="2" strokeDasharray="0.6 2.2" opacity="0.8" />
            <path d="M0 4.2Q60 15.6 120 4.2" stroke={xmas.gold} strokeWidth="0.8" />
            {BULBS.map((b) => (
              <g key={b.x}>
                <circle cx={b.x} cy={b.y + 5.4} r="7" fill={url(`g-${b.c}`)} />
                <rect x={b.x - 1.25} y={b.y - 0.4} width="2.5" height="2.6" rx="0.5" fill="#2e4a38" />
                <ellipse cx={b.x} cy={b.y + 5} rx="2.1" ry="3" fill={url(`b-${b.c}`)} />
                <ellipse cx={b.x - 0.65} cy={b.y + 4} rx="0.55" ry="1" fill="#fff" opacity="0.75" />
              </g>
            ))}
            {[0, 120].map((x) => (
              <g key={x} transform={`translate(${x} 3.4)`} fill={url("bow")} stroke="#6a0a0f" strokeWidth="0.35" strokeLinejoin="round">
                <path d="M-.6.4-2.8 7.4l1.5-.4.7 1.5L.6.6Z" />
                <path d="M.6.4 2.8 7.4l-1.5-.4-.7 1.5L-.6.6Z" />
                <path d="M0 0C-2.4-3.6-6.6-3-6.2.4-5.8 2.6-2.6 1.8 0 0Z" />
                <path d="M0 0C2.4-3.6 6.6-3 6.2.4 5.8 2.6 2.6 1.8 0 0Z" />
                <circle r="1.3" />
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="26" fill={url("swag")} />
      </svg>
    </div>
  );
}

/* ---------- product card ---------- */

/** A satin ribbon wrapped across the card's top-start corner, tied with a bow. Mirrors in RTL. */
export function XmasCardDecor({ className }: Props) {
  const { id, url } = useSvgIds();
  return (
    <svg
      fill="none"
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={cx("pointer-events-none absolute inset-s-0 top-0 z-10 size-[72px] rtl:-scale-x-100 md:size-[88px]", className)}
    >
      <defs>
        <linearGradient id={id("band")} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#7c1016" />
          <stop offset="0.45" stopColor="#d32a31" />
          <stop offset="0.55" stopColor="#e8474e" />
          <stop offset="1" stopColor="#9c1018" />
        </linearGradient>
        <Rad id={id("bow")} s={[[0, "#f07a7e"], [0.45, "#c8161f"], [1, "#6a0a0f"]]} cx={0.4} cy={0.3} r={0.9} />
      </defs>
      <path d="M0 27 27 0h10L0 37Z" fill="#000" opacity="0.18" transform="translate(.8 1.2)" />
      <path d="M0 26 26 0h10L0 36Z" fill={url("band")} />
      <path d="M0 27.4 27.4 0M0 34.6 34.6 0" stroke={xmas.gold} strokeWidth="0.8" />
      <g transform="translate(15.6 15.6) rotate(-45) scale(1.1)">
        <g fill={url("bow")} stroke="#6a0a0f" strokeWidth="0.45" strokeLinejoin="round">
          <path d="M-.5.6-3.6 9.4l2-.5.9 2L1 .9Z" />
          <path d="M.5.6 3.8 9.2l-2-.3-.6 2.1L-1 .9Z" />
          <path d="M0 0C-3-5-11-6.6-11.6-1.6-11.9 2.4-4.2 2.8 0 0Z" />
          <path d="M0 0C3-5 11-6.6 11.6-1.6 11.9 2.4 4.2 2.8 0 0Z" />
        </g>
        <path d="M-1 0C-3.6-3.2-8.2-4-8.8-1.8M1 0C3.6-3.2 8.2-4 8.8-1.8" stroke="#3d0306" strokeWidth="0.5" opacity="0.4" />
        <path d="M-9.8-2.6C-8.4-4.4-5.4-4-3.4-2.2M9.8-2.6C8.4-4.4 5.4-4 3.4-2.2" stroke="#fff" strokeWidth="0.6" strokeLinecap="round" opacity="0.55" />
        <ellipse rx="2.4" ry="2.1" fill={url("bow")} stroke="#6a0a0f" strokeWidth="0.45" />
      </g>
    </svg>
  );
}

/* ---------- snowfall ---------- */

type Flake = { x: number; size: number; dur: number; delay: number; drift: number; o: number; rest: number; crystal: boolean };

/** Deterministic pseudo-random layout so server and client markup match. */
function makeFlakes(count: number, seed: number): Flake[] {
  let s = seed;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  return Array.from({ length: count }, (_, i) => {
    const crystal = i % 6 === 0;
    return {
      x: r2(rnd() * 98),
      size: crystal ? r2(11 + rnd() * 6) : r2(3 + rnd() * 4.5),
      dur: r2(9 + rnd() * 9),
      delay: r2(-rnd() * 18),
      drift: r2(6 + rnd() * 14),
      o: r2(0.5 + rnd() * 0.45),
      rest: r2(8 + rnd() * 80),
      crystal,
    };
  });
}

const FLAKES = makeFlakes(30, 7);

/**
 * A few CSS-animated snowflakes over a positioned area (parent must be `relative`).
 * Pure CSS, no JS; holds still for prefers-reduced-motion.
 */
export function XmasSnowfall({ className, count = 18 }: Props & { count?: number }) {
  return (
    <div aria-hidden="true" className={cx("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {FLAKES.slice(0, Math.min(count, FLAKES.length)).map((f, i) => (
        <span
          key={i}
          className="lch-flake"
          style={
            {
              "--x": `${f.x}%`,
              "--size": `${f.size}px`,
              "--dur": `${f.dur}s`,
              "--delay": `${f.delay}s`,
              "--drift": `${f.drift}px`,
              "--o": f.o,
              "--rest": `${f.rest}%`,
            } as CSSProperties
          }
        >
          {f.crystal ? <Snowflake size="100%" /> : <span className="lch-flake-dot" />}
        </span>
      ))}
    </div>
  );
}

/* ---------- home banner ---------- */

/** A gold thread from above the frame down to `to`, swinging with whatever it holds. */
function Hang({ x, to, children, delay = 0 }: { x: number; to: number; children: ReactNode; delay?: number }) {
  return (
    <g className="lch-sway" style={{ "--sway-delay": `${delay}s`, "--sway-dur": "6s" } as CSSProperties}>
      <path d={`M${x} -12V${to}`} stroke="#e3b75a" strokeWidth="1" opacity="0.8" />
      {children}
    </g>
  );
}

function Twinkle({ x, y, s, delay }: { x: number; y: number; s: number; delay: number }) {
  return (
    <g className="lch-twinkle" style={{ "--twinkle-delay": `${delay}s` } as CSSProperties}>
      <Sparkle x={x} y={y} s={s} fill="#fff1c2" />
    </g>
  );
}

function XmasArt() {
  const { id, url } = useSvgIds();
  return (
    <svg fill="none" viewBox="0 0 520 300" preserveAspectRatio="xMidYMax meet" focusable="false" className="absolute inset-0 h-full w-full overflow-visible">
      <defs>
        <Rad id={id("halo")} s={[[0, "#ffe9b0", 0.42], [0.55, "#ffd27a", 0.12], [1, "#ffd27a", 0]]} cx={0.5} cy={0.5} r={0.5} />
      </defs>
      <circle cx="262" cy="130" r="160" fill={url("halo")} />
      <Tree size={240} x={142} y={38} />
      <CandyCane size={78} x={52} y={196} />
      <Gift size={86} x={82} y={198} />
      <Gift tone="green" size={76} x={338} y={203} />
      <Gift tone="gold" size={56} x={398} y={226} />
      <Hang x={63} to={33}>
        <Ornament tone="gold" size={46} x={40} y={26} />
      </Hang>
      <Hang x={137} to={42} delay={-1.2}>
        <Bell size={50} x={112} y={36} />
      </Hang>
      <Hang x={433} to={14} delay={-2}>
        <Ornament size={58} x={404} y={6} />
      </Hang>
      <Hang x={482} to={75} delay={-3.5}>
        <Ornament tone="green" size={36} x={464} y={70} />
      </Hang>
      <Twinkle x={124} y={128} s={1.4} delay={0} />
      <Twinkle x={384} y={128} s={1.2} delay={-1} />
      <Twinkle x={34} y={170} s={1} delay={-2} />
      <Twinkle x={346} y={60} s={0.9} delay={-1.6} />
      <Twinkle x={496} y={176} s={1} delay={-0.6} />
    </svg>
  );
}

export function XmasHeroBanner({ lang, className, action }: Props & { action?: ReactNode }) {
  const { id, url } = useSvgIds();
  return (
    <BannerShell
      copy={christmasCopy[lang]}
      className={className}
      action={action}
      eyebrowClass="border border-[#e3b75a]/50 bg-white/10 text-[#f6d47c]"
      accentClass="text-[#f6d47c]"
      backdrop={
        <>
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_140%_at_80%_0%,#c8262d_0%,#8e0f15_48%,#4f080b_100%)]" />
          <svg fill="none" aria-hidden="true" focusable="false" className="absolute inset-0 -z-10 h-full w-full opacity-[0.16]">
            <defs>
              <pattern id={id("dots")} width="64" height="64" patternUnits="userSpaceOnUse">
                <Sparkle x={14} y={14} s={0.9} fill="#f6d47c" />
                <circle cx="46" cy="44" r="1.2" fill="#f6d47c" />
                <circle cx="30" cy="52" r="0.7" fill="#f6d47c" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={url("dots")} />
          </svg>
          <div className="absolute inset-2.5 -z-10 rounded-[18px] border border-[#e3b75a]/35 md:inset-3.5 md:rounded-[24px]" />
          <svg
            fill="none"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
            className="absolute inset-x-0 bottom-0 -z-10 h-[34px] w-full sm:h-[44px] md:h-[58px]"
          >
            <defs>
              <linearGradient id={id("snow")} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="1" stopColor="#dde7ee" />
              </linearGradient>
            </defs>
            <path d="M0 100V34C120 8 260 18 400 30S700 4 840 20 960 30 1000 24V100Z" fill={url("snow")} opacity="0.55" />
            <path d="M0 100V52C140 30 300 44 470 50S760 30 1000 46V100Z" fill={url("snow")} />
            <path d="M0 100V78C200 62 420 72 600 76S860 64 1000 72V100Z" fill="#f6f9fb" />
          </svg>
        </>
      }
      art={<XmasArt />}
      overlay={<XmasSnowfall lang={lang} count={20} className="z-20" />}
    />
  );
}
