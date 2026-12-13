// The three opening films. Each is plain SVG and markup driven by CSS keyframes in intro.css,
// so it plays from the first paint of the server HTML, before any script has loaded.
// Rule for every element: its CSS base style is its FINAL frame, the keyframes only describe how
// it gets there. That keeps reduced motion (animations off) a finished, composed picture.

import { useId, type CSSProperties } from "react";
import { introPaths } from "@/components/home/introPaths";
import type { Lang } from "@/i18n/config";
import { cnyConfig } from "@/themes/cny/config";
import { christmasCopy } from "@/themes/christmas/copy";
import { brushRing, burst, lightHelix, particles, petal, r2, rng, scallop, spatter, star } from "./procedural";

export type SceneText = { lang: Lang; name: string; localName: string; welcome: string; tagline: string };

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** The brand mark, drawn stroke by stroke then filled. `at` is when the first stroke starts (s). */
function Logo({ at, color, step = 0.055, sw = 4, transform }: { at: number; color: string; step?: number; sw?: number; transform: string }) {
  return (
    <g className="lci-logo" transform={transform} fillRule="evenodd" style={{ "--ink": color, "--sw": sw } as Vars}>
      {introPaths.map((p, i) => (
        <path key={i} d={p.d} pathLength={1} style={{ "--d": `${r2(at + i * step)}s` } as Vars} />
      ))}
    </g>
  );
}

/** The wordmark, letter by letter. */
function Word({ text, at, className = "" }: { text: string; at: number; className?: string }) {
  let i = 0;
  return (
    <div dir="ltr" className={`lci-word font-display ${className}`} aria-hidden="true">
      {text.split(" ").map((word, w) => (
        <span key={w} className="lci-word-w">
          {Array.from(word).map((ch) => (
            <span key={i} className="lci-ch" style={{ "--d": `${r2(at + i++ * 0.032)}s` } as Vars}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}

// ================================================================== Normal: Moon Gate (月门)

const INK = "#1E1210";
const RING = brushRing();
const DROP_SPLASH = spatter(RING.start.x, RING.start.y, 16, 70, 3);
const SEAL = { x: 792, y: 812 };
const SEAL_SPLASH = spatter(SEAL.x, SEAL.y, 12, 120, 9);

export function MoonGate({ text }: { text: SceneText }) {
  const mask = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const { x: sx, y: sy } = RING.start;
  return (
    <div className="lci-scene lci-moon">
      <div className="lci-stage">
        <svg viewBox="0 0 1000 1000" aria-hidden="true">
          <defs>
            <mask id={`${mask}m`} maskUnits="userSpaceOnUse" x="-100" y="-100" width="1200" height="1200">
              <path className="lci-moon-reveal" d={RING.spine} pathLength={1} fill="none" stroke="#fff" strokeWidth="170" />
            </mask>
          </defs>

          {/* An ink drop falls onto the paper where the brush will touch down. */}
          <ellipse className="lci-moon-drop" cx={sx} cy={sy} rx="12" ry="16" fill={INK} />
          <circle className="lci-moon-ripple" cx={sx} cy={sy} r="58" fill="none" stroke={INK} strokeWidth="2" />
          <g className="lci-moon-splash">
            {DROP_SPLASH.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={d.r * 0.7} fill={INK} style={{ "--dx": `${-d.dx}px`, "--dy": `${-d.dy}px` } as Vars} />
            ))}
          </g>

          {/* The moon gate: one loaded brush stroke, revealed along its own spine. */}
          <g mask={`url(#${mask}m)`}>
            <path d={RING.body} fill={INK} />
            {RING.hairs.map((h, i) => (
              <path key={i} d={h.d} fill="none" stroke={INK} strokeWidth={h.w} strokeDasharray={h.dash} strokeLinecap="round" opacity="0.85" />
            ))}
          </g>

          <g className="lci-moon-mark">
            <Logo at={1.45} color="#C8070A" transform="translate(500 500) scale(0.66) translate(-500 -500)" />
          </g>

          {/* The red seal stamps the signature corner and throws a little ink. */}
          <g className="lci-moon-sealsplash">
            {SEAL_SPLASH.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={d.r * 0.45} fill="#C8070A" style={{ "--dx": `${-d.dx}px`, "--dy": `${-d.dy}px` } as Vars} />
            ))}
          </g>
          <g transform={`translate(${SEAL.x} ${SEAL.y}) rotate(-5)`}>
            <g className="lci-moon-seal">
              <rect x="-74" y="-74" width="148" height="148" rx="14" fill="#C8070A" />
              <rect x="-62" y="-62" width="124" height="124" rx="8" fill="none" stroke="#FBF6EF" strokeWidth="4" />
              {text.lang === "zh" ? (
                <text className="font-display" fill="#FBF6EF" fontSize="50" fontWeight="700" textAnchor="middle">
                  <tspan x="0" y="-6">琳</tspan>
                  <tspan x="0" y="46">达</tspan>
                </text>
              ) : (
                <text className="font-display" fill="#FBF6EF" fontSize="44" fontWeight="800" textAnchor="middle" x="0" y="15" direction="rtl">
                  ليندا
                </text>
              )}
            </g>
          </g>
        </svg>
      </div>

      <div className="lci-copy lci-moon-copy">
        <Word text={text.name} at={3.05} className="text-[#2A1714]" />
        <div className="lci-rule">
          <span />
          <b>{text.welcome}</b>
          <span />
        </div>
        <p className="lci-sub font-display">
          {text.localName} · {text.tagline}
        </p>
      </div>
    </div>
  );
}

// ================================================================== Christmas: Starlight

const HELIX = lightHelix();
const APEX = { x: 500, y: 118 };
const BAUBLE = { x: 500, y: 616, r: 150 };
const SNOW = particles(56, 21);
const STARS = particles(46, 34, { top: 2, bottom: 58 });

export function Starlight({ text }: { text: SceneText }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const copy = christmasCopy[text.lang];
  return (
    <div className="lci-scene lci-xmas">
      <div className="lci-xmas-stars" aria-hidden="true">
        {STARS.map((s, i) => (
          <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, "--s": s.size, "--p": s.phase } as Vars} />
        ))}
      </div>
      <svg className="lci-xmas-hill" viewBox="0 0 1000 140" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}h`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#EAF2F7" />
            <stop offset="1" stopColor="#9FB7C8" />
          </linearGradient>
        </defs>
        <path d="M0 70C140 30 260 34 380 62S640 96 760 54 930 30 1000 44V140H0Z" fill={`url(#${id}h)`} opacity="0.92" />
        <path d="M0 104C180 76 330 92 520 104S860 80 1000 92V140H0Z" fill="#F7FBFD" />
      </svg>

      <div className="lci-stage">
        <svg viewBox="0 0 1000 1000" aria-hidden="true">
          <defs>
            <radialGradient id={`${id}g`}>
              <stop offset="0" stopColor="#FFF3C4" stopOpacity="0.95" />
              <stop offset="1" stopColor="#FFD27A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${id}b`} cx="0.38" cy="0.34" r="0.75">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="0.6" stopColor="#FBF4E9" />
              <stop offset="1" stopColor="#E6D3BA" />
            </radialGradient>
            <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#FFE9A8" stopOpacity="0" />
              <stop offset="1" stopColor="#FFF6D8" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Glow behind the tree, rising as the lights come on. */}
          <ellipse className="lci-xmas-aura" cx="500" cy="560" rx="380" ry="420" fill={`url(#${id}g)`} opacity="0.16" />

          {/* Light strand wound round an invisible cone: back strand dim, front strand bright. */}
          <path className="lci-xmas-strand" d={HELIX.back} pathLength={1} fill="none" stroke="#F6D47C" strokeOpacity="0.3" strokeWidth="2.4" />
          {HELIX.bulbs
            .filter((b) => !b.front)
            .map((b, i) => (
              <circle key={i} className="lci-bulb" cx={b.x} cy={b.y} r={b.r} fill={b.color} opacity="0.45" style={{ "--d": `${r2(0.95 + b.t * 1.25)}s` } as Vars} />
            ))}
          <path className="lci-xmas-strand" d={HELIX.front} pathLength={1} fill="none" stroke="#FCE7AE" strokeOpacity="0.8" strokeWidth="3" />
          {HELIX.bulbs
            .filter((b) => b.front)
            .map((b, i) => (
              <g key={i} className="lci-bulb lci-bulb-front" style={{ "--d": `${r2(0.95 + b.t * 1.25)}s`, "--p": `${r2((i * 0.37) % 1.9)}s` } as Vars}>
                <circle cx={b.x} cy={b.y} r={b.r * 3.2} fill={b.color} opacity="0.18" />
                <circle cx={b.x} cy={b.y} r={b.r} fill={b.color} />
                <circle cx={b.x - b.r * 0.3} cy={b.y - b.r * 0.35} r={b.r * 0.3} fill="#fff" opacity="0.8" />
              </g>
            ))}

          {/* The bauble swings in on its thread and carries the logo. */}
          <g className="lci-xmas-bauble">
            <line x1={BAUBLE.x} y1="300" x2={BAUBLE.x} y2={BAUBLE.y - BAUBLE.r - 26} stroke="#E9C46A" strokeWidth="2.5" />
            <circle cx={BAUBLE.x} cy={BAUBLE.y - BAUBLE.r - 22} r="10" fill="none" stroke="#E9C46A" strokeWidth="4" />
            <rect x={BAUBLE.x - 30} y={BAUBLE.y - BAUBLE.r - 14} width="60" height="24" rx="5" fill="#D4A13C" />
            <circle cx={BAUBLE.x} cy={BAUBLE.y} r={BAUBLE.r} fill={`url(#${id}b)`} />
            <circle cx={BAUBLE.x} cy={BAUBLE.y} r={BAUBLE.r - 3} fill="none" stroke="#D4A13C" strokeWidth="6" />
            <circle cx={BAUBLE.x} cy={BAUBLE.y} r={BAUBLE.r - 16} fill="none" stroke="#D4A13C" strokeWidth="1.5" strokeOpacity="0.6" />
            <Logo at={2.55} step={0.04} sw={10} color="#B3141C" transform={`translate(${BAUBLE.x - 104} ${BAUBLE.y - 104}) scale(0.208)`} />
            <ellipse cx={BAUBLE.x - 54} cy={BAUBLE.y - 70} rx="44" ry="22" transform={`rotate(-35 ${BAUBLE.x - 54} ${BAUBLE.y - 70})`} fill="#fff" opacity="0.55" />
          </g>

          {/* The shooting star lands as the topper and lights the strand. */}
          <circle className="lci-xmas-flash" cx={APEX.x} cy={APEX.y} r="90" fill={`url(#${id}g)`} />
          <g className="lci-xmas-star">
            <line x1={APEX.x + 34} y1={APEX.y - 20} x2={APEX.x + 330} y2={APEX.y - 196} stroke={`url(#${id}t)`} strokeWidth="7" strokeLinecap="round" className="lci-xmas-trail" />
            <circle cx={APEX.x} cy={APEX.y} r="58" fill={`url(#${id}g)`} opacity="0.7" />
            <path d={star(APEX.x, APEX.y, 44, 18)} fill="#FFD66B" stroke="#FFF3C4" strokeWidth="3" strokeLinejoin="round" />
          </g>
        </svg>
      </div>

      <div className="lci-xmas-snow" aria-hidden="true">
        {SNOW.map((f, i) => (
          <i key={i} style={{ left: `${f.x}%`, "--s": f.size, "--p": f.phase, "--x": f.drift } as Vars} />
        ))}
      </div>

      <div className="lci-copy lci-xmas-copy">
        <Word text={text.name} at={3.0} className="text-[#FFF6E2]" />
        <p className="lci-sub font-display">
          {copy.title}
          {text.lang === "zh" ? "" : " "}
          <b>{copy.accent}</b>
        </p>
      </div>
    </div>
  );
}

// ================================================================== Lunar New Year: Firecracker Night

const BURSTS = [
  { x: 18, y: 22, at: 0.7, size: 30, seed: 3 },
  { x: 82, y: 17, at: 1.0, size: 36, seed: 5 },
  { x: 86, y: 64, at: 1.35, size: 26, seed: 8 },
  { x: 13, y: 70, at: 3.15, size: 28, seed: 13 },
].map((b) => ({ ...b, rays: burst(26, b.seed) }));

const PETALS = Array.from({ length: 12 }, (_, i) => i * 30);
const DOTS = Array.from({ length: 36 }, (_, i) => i * 10);
const CRACKERS = Array.from({ length: 11 }, (_, i) => ({ y: 30 + i * 33, side: i % 2 ? 1 : -1 }));
const SPARKS = (() => {
  const rand = rng(77);
  return Array.from({ length: 14 }, () => ({ dx: r2((rand() - 0.5) * 120), dy: r2(-20 - rand() * 90), d: r2(rand() * 0.5) }));
})();

/** The paper-cut medallion: scalloped red disc, cut petals, gold rings, gold logo. */
function PaperCut({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}p`} cx="0.42" cy="0.38" r="0.8">
          <stop offset="0" stopColor="#E3222A" />
          <stop offset="1" stopColor="#B10F16" />
        </radialGradient>
      </defs>
      <path d={scallop(500, 500, 470, 24, 22)} fill={`url(#${id}p)`} stroke="#F2BF4F" strokeWidth="6" />
      <circle cx="500" cy="500" r="418" fill="none" stroke="#F2BF4F" strokeWidth="3" />
      {/* Cut-outs: the dark paper behind shows through the petals and dots. */}
      {PETALS.map((a) => (
        <path key={a} d={petal(500, 500, a + 15, 330, 405, 26)} fill="#6E0A0E" />
      ))}
      {DOTS.map((a) => (
        <circle key={a} cx={r2(500 + Math.cos((a * Math.PI) / 180) * 443)} cy={r2(500 + Math.sin((a * Math.PI) / 180) * 443)} r="7" fill="#6E0A0E" />
      ))}
      <circle cx="500" cy="500" r="318" fill="none" stroke="#F2BF4F" strokeWidth="5" />
      <circle cx="500" cy="500" r="304" fill="#9E0C12" />
      <Logo at={2.45} step={0.045} sw={5} color="#F6C65B" transform="translate(500 500) scale(0.56) translate(-500 -500)" />
    </svg>
  );
}

function Crackers({ side }: { side: "start" | "end" }) {
  return (
    <div className={`lci-cny-string lci-cny-string-${side}`} aria-hidden="true">
      <svg viewBox="0 0 60 420">
        <path d="M30 0V400" stroke="#F2BF4F" strokeWidth="2" />
        {CRACKERS.map((c, i) => (
          <g key={i} transform={`translate(${30 + c.side * 9} ${c.y}) rotate(${c.side * 14})`}>
            <rect x="-8" y="-16" width="16" height="32" rx="4" fill="#E3171F" />
            <rect x="-8" y="-16" width="16" height="5" rx="2" fill="#F2BF4F" />
            <rect x="-8" y="11" width="16" height="5" rx="2" fill="#F2BF4F" />
          </g>
        ))}
        <path d="M24 400h12l-6 16Z" fill="#F2BF4F" />
      </svg>
      <span className="lci-cny-sparks">
        {SPARKS.map((s, i) => (
          <i key={i} style={{ "--dx": `${s.dx}px`, "--dy": `${s.dy}px`, "--d": `${s.d}s` } as Vars} />
        ))}
      </span>
    </div>
  );
}

export function FirecrackerNight({ text }: { text: SceneText }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const copy = cnyConfig.copy[text.lang];
  return (
    <>
      {/* The red paper the scene is printed on. On exit it tears into strips that fall away. */}
      <div className="lci-cny-strips" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} style={{ "--i": i, "--o": Math.abs(i - 4.5) } as Vars} />
        ))}
      </div>
      <div className="lci-scene lci-cny">
        {BURSTS.map((b, k) => (
          <div key={k} className="lci-cny-firework" style={{ left: `${b.x}%`, top: `${b.y}%`, "--size": b.size, "--t": `${b.at}s` } as Vars} aria-hidden="true">
            <span className="lci-cny-rocket" />
            <svg viewBox="0 0 100 100">
              {b.rays.map((r, i) => (
                <line
                  key={i}
                  className="lci-ray"
                  x1="50"
                  y1="50"
                  x2={r.x2}
                  y2={r.y2}
                  pathLength={1}
                  stroke={r.warm ? "#FFD27A" : "#FF9A8B"}
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  style={{ "--l": `${r.lag}s` } as Vars}
                />
              ))}
              {b.rays.map((r, i) => (
                <circle key={`s${i}`} className="lci-spark" cx={r.x2} cy={r.y2} r="0.9" fill={r.warm ? "#FFF1C2" : "#FFD0C8"} style={{ "--l": `${r.lag}s` } as Vars} />
              ))}
            </svg>
          </div>
        ))}

        <Crackers side="start" />
        <Crackers side="end" />

        <div className="lci-stage lci-cny-stage">
          <div className="lci-cny-disc">
            <div className="lci-cny-half lci-cny-top">
              <PaperCut id={`${id}a`} />
            </div>
            <div className="lci-cny-half lci-cny-bottom">
              <PaperCut id={`${id}b`} />
              <span className="lci-cny-crease" />
            </div>
            <span className="lci-cny-shine" />
          </div>
        </div>

        <div className="lci-copy lci-cny-copy">
          <Word text={text.name} at={3.05} className="text-[#F6D47C]" />
          <p className="lci-sub font-display">
            {copy.title} · <b>{copy.accent}</b>
          </p>
        </div>
      </div>
    </>
  );
}
