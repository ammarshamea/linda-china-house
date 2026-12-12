/**
 * Christmas icon set. Hand-built 64x64 vector art in one palette:
 * holly red, warm gold, evergreen and snow. Every icon is decorative (aria-hidden),
 * takes `size` (default 64) and `className`, and works in Server and Client Components.
 */
import { Lin, polar, r2, Rad, Sparkle, Svg, useSvgIds, type IconProps, type Stop } from "../svg";

export const xmas = {
  redHi: "#ec5a5f",
  red: "#b3141c",
  redDeep: "#7c1016",
  goldHi: "#fff1c2",
  gold: "#e3b75a",
  goldDeep: "#a8741f",
  greenHi: "#5aa877",
  green: "#2a6b47",
  greenDeep: "#123d27",
  snow: "#ffffff",
  ice: "#b9cfe2",
} as const;

const GOLD_V: Stop[] = [[0, xmas.goldHi], [0.45, xmas.gold], [1, xmas.goldDeep]];
const GOLD_H: Stop[] = [[0, xmas.goldDeep], [0.3, xmas.gold], [0.5, xmas.goldHi], [0.72, xmas.gold], [1, xmas.goldDeep]];
const RED_BALL: Stop[] = [[0, "#f47c80"], [0.35, "#d32a31"], [0.75, xmas.red], [1, "#6a0a0f"]];
const GOLD_BALL: Stop[] = [[0, "#fff6d6"], [0.4, "#efc96f"], [0.8, "#c08a2c"], [1, "#8a5c16"]];
const LEAF: Stop[] = [[0, xmas.greenHi], [0.55, xmas.green], [1, xmas.greenDeep]];

/* ---------- shared pieces ---------- */

const HOLLY_LEAF =
  "M0 0Q1.2-2.4 3.5-3.2Q5.2-1.6 7.2-3.7Q8.7-1.8 10.8-3.1Q12-1.2 14 0Q12 1.2 10.8 3.1Q8.7 1.8 7.2 3.7Q5.2 1.6 3.5 3.2Q1.2 2.4 0 0Z";

/** Two holly leaves and three berries, drawn around (0,0). Place it with `transform`. */
export function HollySprig({ transform, berries = 3 }: { transform?: string; berries?: 0 | 2 | 3 }) {
  const { id, url } = useSvgIds();
  return (
    <g transform={transform}>
      <defs>
        <Lin id={id("leaf")} s={LEAF} dir="d" />
        <Rad id={id("berry")} s={RED_BALL} />
      </defs>
      {[-152, -28].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={HOLLY_LEAF} fill={url("leaf")} stroke={xmas.greenDeep} strokeWidth="0.5" strokeLinejoin="round" />
          <path d="M1 0H12.6" stroke={xmas.greenHi} strokeWidth="0.6" strokeLinecap="round" opacity="0.8" />
        </g>
      ))}
      {berries > 0 &&
        ([
          [-1.7, 0.6],
          [1.7, 0.6],
          [0, -1.6],
        ] as const)
          .slice(0, berries)
          .map(([x, y]) => (
            <g key={`${x}${y}`}>
              <circle cx={x} cy={y} r="2" fill={url("berry")} stroke={xmas.redDeep} strokeWidth="0.35" />
              <circle cx={x - 0.6} cy={y - 0.7} r="0.55" fill="#fff" opacity="0.85" />
            </g>
          ))}
    </g>
  );
}

/** Small glossy ball (bauble or light) for compositions. */
function Ball({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      <circle cx={r2(cx - r * 0.35)} cy={r2(cy - r * 0.38)} r={r2(r * 0.3)} fill="#fff" opacity="0.8" />
    </g>
  );
}

/** Five-point star outline. */
export function starPath(cx: number, cy: number, outer: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const [x, y] = polar(cx, cy, i % 2 ? inner : outer, i * 36);
    pts.push(`${x} ${y}`);
  }
  return `M${pts.join("L")}Z`;
}

/** Light and dark facets of a bevelled five-point star. */
function starFacets(cx: number, cy: number, outer: number, inner: number) {
  const light: string[] = [];
  const dark: string[] = [];
  for (let i = 0; i < 5; i++) {
    const [ox, oy] = polar(cx, cy, outer, i * 72);
    const [lx, ly] = polar(cx, cy, inner, i * 72 - 36);
    const [rx, ry] = polar(cx, cy, inner, i * 72 + 36);
    light.push(`M${cx} ${cy}L${lx} ${ly}L${ox} ${oy}Z`);
    dark.push(`M${cx} ${cy}L${ox} ${oy}L${rx} ${ry}Z`);
  }
  return { light: light.join(""), dark: dark.join("") };
}

/* ---------- icons ---------- */

const TIER_1 = "M32 8.5C30 13 26.5 19.5 20.5 25.5c2.3 1.4 4.8 1.4 7.2.2 2.7 1.4 5.9 1.4 8.6 0 2.4 1.2 4.9 1.2 7.2-.2C37.5 19.5 34 13 32 8.5Z";
const TIER_2 = "M32 14C29 20.5 23 30 15 37.5c2.7 1.6 5.8 1.7 8.6.3 2.6 1.7 5.6 1.8 8.4.3 2.8 1.5 5.8 1.4 8.4-.3 2.8 1.4 5.9 1.3 8.6-.3C41 30 35 20.5 32 14Z";
const TIER_3 = "M32 23C28.5 31 21 41.5 11.5 49.5c3 1.8 6.4 1.9 9.6.4 3.4 2 7.3 2.1 10.9.3 3.6 1.8 7.5 1.7 10.9-.3 3.2 1.5 6.6 1.4 9.6-.4C43 41.5 35.5 31 32 23Z";

export function Tree(props: IconProps) {
  const { id, url } = useSvgIds();
  const facets = starFacets(32, 6.6, 6.2, 2.6);
  return (
    <Svg {...props}>
      <defs>
        <Lin id={id("leaf")} s={[[0, xmas.greenHi], [0.5, xmas.green], [1, "#0f3322"]]} dir="h" />
        <Lin id={id("gold")} s={GOLD_V} />
        <Lin id={id("goldH")} s={GOLD_H} dir="h" />
        <Lin id={id("trunk")} s={[[0, "#8a5a34"], [1, "#4f2f1b"]]} dir="h" />
        <Lin id={id("pot")} s={[[0, "#d8383f"], [1, "#860d13"]]} />
        <Rad id={id("red")} s={RED_BALL} />
        <Rad id={id("ball")} s={GOLD_BALL} />
        <Rad id={id("glow")} s={[[0, "#fff4c8", 0.95], [0.35, "#ffe08a", 0.45], [1, "#ffd36b", 0]]} cx={0.5} cy={0.5} r={0.5} />
        <clipPath id={id("clip")}>
          <path d={TIER_3} />
          <path d={TIER_2} />
          <path d={TIER_1} />
        </clipPath>
      </defs>

      <ellipse cx="32" cy="62" rx="15" ry="1.6" fill="#000" opacity="0.12" />
      <rect x="29" y="48" width="6" height="7" rx="1" fill={url("trunk")} />
      <path d={TIER_3} fill={url("leaf")} />
      <path d={TIER_2} transform="translate(0 1.8)" fill="#08251a" opacity="0.35" />
      <path d={TIER_2} fill={url("leaf")} />
      <path d={TIER_1} transform="translate(0 1.6)" fill="#08251a" opacity="0.35" />
      <path d={TIER_1} fill={url("leaf")} />

      <g clipPath={url("clip")}>
        {/* snow dusting on the scalloped hems */}
        <path d="M12 49.4c3 1.6 6.3 1.7 9.1.4 3.4 2 7.3 2.1 10.9.3" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" opacity="0.75" />
        <path d="M15.4 37.4c2.6 1.5 5.6 1.6 8.2.4 2.6 1.7 5.6 1.8 8.4.3" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
        <path d="M20.9 25.4c2.2 1.3 4.6 1.3 6.8.3" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" opacity="0.65" />
        {/* beaded gold garlands */}
        {["M24 21.2Q33 24.6 40.5 18.2", "M19 32.2Q32.5 37.5 46 28.6", "M14.5 45.2Q33 51.6 50.2 41"].map((d) => (
          <g key={d}>
            <path d={d} stroke={xmas.goldDeep} strokeWidth="1.7" strokeLinecap="round" strokeDasharray="0 2.3" opacity="0.6" transform="translate(0 .35)" />
            <path d={d} stroke={url("gold")} strokeWidth="1.4" strokeLinecap="round" strokeDasharray="0 2.3" />
          </g>
        ))}
      </g>

      {/* fairy lights */}
      {[
        [28.4, 15.6],
        [36.6, 27.4],
        [23.2, 41.6],
        [41.8, 46.6],
        [31.2, 30.6],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="2.6" fill={url("glow")} />
          <circle cx={x} cy={y} r="0.75" fill="#fffbe8" />
        </g>
      ))}

      <Ball cx={34.6} cy={20.3} r={1.5} fill={url("red")} />
      <Ball cx={25.4} cy={31.2} r={1.9} fill={url("ball")} />
      <Ball cx={39.6} cy={34.6} r={2} fill={url("red")} />
      <Ball cx={30} cy={40.8} r={1.9} fill={url("red")} />
      <Ball cx={18.6} cy={46} r={1.9} fill={url("red")} />
      <Ball cx={36.4} cy={46.8} r={2.1} fill={url("ball")} />
      <Ball cx={47.2} cy={45.6} r={1.8} fill={url("ball")} />

      {/* pot */}
      <path d="M24 55.4h16l-1.5 6a1.6 1.6 0 0 1-1.55 1.2h-11.4a1.6 1.6 0 0 1-1.55-1.2Z" fill={url("pot")} />
      <rect x="22.6" y="53.6" width="18.8" height="3" rx="1.2" fill={url("goldH")} />

      {/* topper */}
      <circle cx="32" cy="6.6" r="7.5" fill={url("glow")} />
      <path d={facets.light} fill="#ffe9a3" />
      <path d={facets.dark} fill="#d29a35" />
      <path d={starPath(32, 6.6, 6.2, 2.6)} stroke="#8f6118" strokeWidth="0.45" strokeLinejoin="round" />
    </Svg>
  );
}

export function Star(props: IconProps) {
  const { id, url } = useSvgIds();
  const f = starFacets(32, 33.5, 27, 11);
  return (
    <Svg {...props}>
      <defs>
        <Lin id={id("light")} s={[[0, "#fff6d4"], [0.55, "#f6d47c"], [1, "#e0ac45"]]} dir="d" />
        <Lin id={id("dark")} s={[[0, "#e2ad48"], [0.6, "#c48a2a"], [1, "#8f6118"]]} dir="d" />
        <Rad id={id("glow")} s={[[0, "#fff1b8", 0.7], [0.5, "#ffe08a", 0.25], [1, "#ffd36b", 0]]} cx={0.5} cy={0.5} r={0.5} />
      </defs>
      <circle cx="32" cy="33" r="31" fill={url("glow")} />
      <path d={f.light} fill={url("light")} />
      <path d={f.dark} fill={url("dark")} />
      <path d={starPath(32, 33.5, 27, 11)} stroke="#8a5a14" strokeWidth="0.8" strokeLinejoin="round" />
      <circle cx="32" cy="33.5" r="1.4" fill="#fffbe8" />
      <Sparkle x={53} y={10} s={1.4} fill="#fff6d4" />
      <Sparkle x={10.5} y={52} s={1} fill="#fff6d4" opacity={0.9} />
      <Sparkle x={56} y={50} s={0.7} fill="#fff6d4" opacity={0.8} />
    </Svg>
  );
}

const RED_H: Stop[] = [[0, "#7c1016"], [0.3, "#c8222a"], [0.5, "#ec5a5f"], [0.72, "#c8222a"], [1, "#7c1016"]];
const RED_V: Stop[] = [[0, "#f07a7e"], [0.45, "#c8161f"], [1, "#7c1016"]];

const GIFT_TONES = {
  red: { box: ["#d8383f", "#8e0f15"], lid: ["#ec5a5f", "#b3141c"], ribbon: GOLD_H, bow: GOLD_V, knot: GOLD_BALL, edge: xmas.goldDeep },
  green: { box: ["#3d8a5c", "#14432b"], lid: ["#5aa877", "#24643f"], ribbon: RED_H, bow: RED_V, knot: RED_BALL, edge: "#6a0a0f" },
  gold: { box: ["#f1cd74", "#b07a22"], lid: ["#fde7a2", "#d4a444"], ribbon: RED_H, bow: RED_V, knot: RED_BALL, edge: "#6a0a0f" },
} as const;

export type XmasTone = keyof typeof GIFT_TONES;

export function Gift({ tone = "red", ...props }: IconProps & { tone?: XmasTone }) {
  const { id, url } = useSvgIds();
  const t = GIFT_TONES[tone];
  return (
    <Svg {...props}>
      <defs>
        <Lin id={id("box")} s={[[0, t.box[0]], [1, t.box[1]]]} />
        <Lin id={id("lid")} s={[[0, t.lid[0]], [1, t.lid[1]]]} />
        <Lin id={id("side")} s={[[0, "#000", 0], [0.7, "#000", 0], [1, "#000", 0.22]]} dir="h" />
        <Lin id={id("ribbon")} s={t.ribbon} dir="h" />
        <Lin id={id("bow")} s={t.bow} />
        <Rad id={id("knot")} s={t.knot} />
        <pattern id={id("dots")} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.55" fill="#fff" opacity="0.28" />
          <circle cx="4.5" cy="4.5" r="0.55" fill="#fff" opacity="0.18" />
        </pattern>
      </defs>
      <ellipse cx="32" cy="60.6" rx="21" ry="1.8" fill="#000" opacity="0.12" />
      <rect x="13" y="30" width="38" height="29" rx="2.4" fill={url("box")} />
      <rect x="13" y="30" width="38" height="29" rx="2.4" fill={url("dots")} />
      <rect x="13" y="30" width="38" height="29" rx="2.4" fill={url("side")} />
      <rect x="28" y="30" width="8" height="29" fill={url("ribbon")} />
      <rect x="13" y="31.5" width="38" height="2.4" fill="#000" opacity="0.2" />
      <rect x="10" y="23.2" width="44" height="9.4" rx="2.2" fill={url("lid")} />
      <rect x="10" y="23.2" width="44" height="9.4" rx="2.2" fill={url("dots")} />
      <rect x="28" y="23.2" width="8" height="9.4" fill={url("ribbon")} />
      <path d="M12 24.4h40" stroke="#fff" strokeWidth="0.8" strokeLinecap="round" opacity="0.35" />

      {/* bow */}
      <g fill={url("bow")} stroke={t.edge} strokeWidth="0.5" strokeLinejoin="round">
        <path d="M31 24c-2.5 3-5 5.5-8 7.5l3.8.4 1.2 3.4c1.6-3.3 3.2-7.3 4.6-10.7Z" />
        <path d="M33 24c2.5 3 5 5.5 8 7.5l-3.8.4-1.2 3.4c-1.6-3.3-3.2-7.3-4.6-10.7Z" />
        <path d="M32 23.5C27 14 15.5 12.5 16.2 18.6c.6 4.4 8.8 5.6 15.8 4.9Z" />
        <path d="M32 23.5C37 14 48.5 12.5 47.8 18.6c-.6 4.4-8.8 5.6-15.8 4.9Z" />
      </g>
      <path d="M32 23.5c-4-6-11-7.3-11.4-4.7 1 2.8 6.4 4.2 11.4 4.7Zm0 0c4-6 11-7.3 11.4-4.7-1 2.8-6.4 4.2-11.4 4.7Z" fill={t.edge} opacity="0.45" />
      <path d="M18.6 17.4c2-2 6-1.2 8.6 1.4M45.4 17.4c-2-2-6-1.2-8.6 1.4" stroke="#fff" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
      <ellipse cx="32" cy="23.6" rx="3.6" ry="3" fill={url("knot")} stroke={t.edge} strokeWidth="0.5" />
    </Svg>
  );
}

export function Bell(props: IconProps) {
  const { id, url } = useSvgIds();
  return (
    <Svg {...props}>
      <defs>
        <Lin id={id("body")} s={[[0, "#8f6118"], [0.22, xmas.gold], [0.4, xmas.goldHi], [0.62, "#dcaa4c"], [1, "#7d5313"]]} dir="h" />
        <Lin id={id("rim")} s={[[0, "#a8741f"], [0.35, "#f1cd78"], [1, "#6f4810"]]} dir="h" />
        <Rad id={id("clap")} s={GOLD_BALL} />
      </defs>
      <circle cx="32" cy="10.4" r="3" stroke={url("rim")} strokeWidth="1.8" />
      <circle cx="32" cy="53" r="3.8" fill={url("clap")} />
      <path
        d="M32 12.6c-9.5 0-12.5 8.6-12.8 17.6-.3 8.6-2.2 12.6-6.7 16.1-.9.7-.5 2.1.7 2.1h37.6c1.2 0 1.6-1.4.7-2.1-4.5-3.5-6.4-7.5-6.7-16.1-.3-9-3.3-17.6-12.8-17.6Z"
        fill={url("body")}
      />
      <path d="M20.2 36.6Q32 39.8 43.8 36.6M19.6 39.8Q32 43.2 44.4 39.8" stroke="#7d5313" strokeWidth="0.8" opacity="0.6" />
      <path d="M24.6 19.4c-2 4.6-2.2 12.4-2.9 18.4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
      <path d="M11.6 47.4Q32 52.6 52.4 47.4" stroke={url("rim")} strokeWidth="3.2" strokeLinecap="round" />
      <HollySprig transform="translate(32 14.4) scale(1.05)" />
    </Svg>
  );
}

const BALL_TONES: Record<XmasTone, Stop[]> = {
  red: [[0, "#f6858a"], [0.3, "#d9333a"], [0.7, xmas.red], [1, "#5e070c"]],
  green: [[0, "#9fdab2"], [0.3, "#3f9363"], [0.7, "#1f5a3d"], [1, "#0a2a1a"]],
  gold: [[0, "#fff6d6"], [0.3, "#f1cd74"], [0.7, "#c08a2c"], [1, "#6f4810"]],
};

export function Ornament({ tone = "red", ...props }: IconProps & { tone?: XmasTone }) {
  const { id, url } = useSvgIds();
  const bandStops: Stop[] = tone === "gold" ? RED_V : GOLD_V;
  const band = (x: number) => {
    const t = (x - 12) / 40;
    return r2(37.4 + 2 * t * (1 - t) * 7);
  };
  return (
    <Svg {...props}>
      <defs>
        <Rad id={id("ball")} s={BALL_TONES[tone]} cx={0.36} cy={0.3} r={0.8} />
        <Lin id={id("cap")} s={GOLD_H} dir="h" />
        <Lin id={id("gold")} s={bandStops} />
        <clipPath id={id("clip")}>
          <circle cx="32" cy="38" r="20" />
        </clipPath>
      </defs>
      <circle cx="32" cy="11.6" r="2.6" stroke={url("cap")} strokeWidth="1.3" />
      <circle cx="32" cy="38" r="20" fill={url("ball")} />
      <g clipPath={url("clip")}>
        <path d="M10 33.6Q32 40.6 54 33.6" stroke={url("gold")} strokeWidth="1.3" />
        <path d="M10 41.2Q32 48.2 54 41.2" stroke={url("gold")} strokeWidth="1.3" />
        {[17, 24.5, 32, 39.5, 47].map((x) => (
          <path key={x} d={`M${x} ${band(x) - 2.4}l2 2.4-2 2.4-2-2.4Z`} fill={url("gold")} />
        ))}
        {[20.75, 28.25, 35.75, 43.25].map((x) => (
          <circle key={x} cx={x} cy={band(x)} r="0.7" fill={tone === "gold" ? xmas.red : xmas.goldHi} />
        ))}
        <path d="M14 47c3 7.6 10 11 18 11" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity="0.18" />
      </g>
      <ellipse cx="24.4" cy="27.6" rx="6.4" ry="3.8" transform="rotate(-38 24.4 27.6)" fill="#fff" opacity="0.3" />
      <circle cx="21.6" cy="25.2" r="1.5" fill="#fff" opacity="0.85" />
      <rect x="26.5" y="14.6" width="11" height="5.6" rx="1.4" fill={url("cap")} />
      <path d="M29.2 15.4v4M32 15.4v4M34.8 15.4v4" stroke="#8f6118" strokeWidth="0.6" opacity="0.7" />
      <rect x="25.8" y="19.4" width="12.4" height="1.7" rx="0.85" fill="#8f6118" />
    </Svg>
  );
}

export function Snowflake(props: IconProps) {
  const arm = "M32 28.6V7M32 21.4l-5-4.8M32 21.4l5-4.8M32 14.4l-3.6-3.5M32 14.4l3.6-3.5";
  const twig = "M32 25.2v-3.6";
  const angles = [0, 60, 120, 180, 240, 300];
  return (
    <Svg {...props}>
      <g strokeLinecap="round" strokeLinejoin="round">
        {angles.map((a) => (
          <g key={a} transform={`rotate(${a} 32 32)`}>
            <path d={arm} stroke={xmas.ice} strokeWidth="3.6" />
            <path d={twig} transform="rotate(30 32 32)" stroke={xmas.ice} strokeWidth="2.6" />
          </g>
        ))}
        <circle cx="32" cy="32" r="4.6" fill={xmas.ice} />
        {angles.map((a) => (
          <g key={a} transform={`rotate(${a} 32 32)`}>
            <path d={arm} stroke="#fff" strokeWidth="1.8" />
            <path d={twig} transform="rotate(30 32 32)" stroke="#fff" strokeWidth="1.1" />
            <circle cx="32" cy="6.4" r="1.5" fill="#fff" />
          </g>
        ))}
        <path d="M32 28.4l3.1 1.8v3.6L32 35.6l-3.1-1.8v-3.6Z" fill="#fff" />
        <circle cx="32" cy="32" r="1" fill={xmas.ice} />
      </g>
    </Svg>
  );
}

export function CandyCane(props: IconProps) {
  const { id, url } = useSvgIds();
  const cane = "M39 58V22.5a7.5 7.5 0 0 0-15 0V27";
  return (
    <Svg {...props}>
      <defs>
        <pattern id={id("stripe")} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="7" height="7" fill="#fffaf3" />
          <rect width="2.9" height="7" fill="#c8161f" />
          <rect x="4.2" width="0.9" height="7" fill="#2a6b47" />
        </pattern>
      </defs>
      <path d={cane} stroke="#7c1016" strokeWidth="8.6" strokeLinecap="round" opacity="0.25" />
      <path d={cane} stroke={url("stripe")} strokeWidth="7.6" strokeLinecap="round" />
      <path d="M41.6 57V22.5a9.9 9.9 0 0 0-19.8 0V26.4" stroke="#000" strokeWidth="2.2" strokeLinecap="round" opacity="0.13" />
      <path d="M36.9 55V22.5a5.4 5.4 0 0 0-8.6-4.4" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
      <HollySprig transform="translate(39.4 25.6) rotate(18) scale(0.95)" />
    </Svg>
  );
}

export function Wreath(props: IconProps) {
  const { id, url } = useSvgIds();
  const leaf = "M0 0C3-2.6 7-2.6 10.5 0 7 2.6 3 2.6 0 0Z";
  const n = 26;
  const ring = (radius: number, offset: number, tilt: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (360 / n) * i + offset;
      const [x, y] = polar(32, 30.5, radius, a);
      return { x, y, rot: r2(a - 90 + tilt), key: `${radius}-${i}` };
    });
  return (
    <Svg {...props}>
      <defs>
        <Lin id={id("dark")} s={[[0, "#2f7a52"], [1, "#0d3020"]]} dir="h" />
        <Lin id={id("light")} s={[[0, "#6dbb88"], [1, xmas.green]]} dir="h" />
        <Lin id={id("bow")} s={[[0, "#ec5a5f"], [1, "#8e0f15"]]} />
        <Rad id={id("berry")} s={RED_BALL} />
        <Rad id={id("gold")} s={GOLD_BALL} />
      </defs>
      <circle cx="32" cy="30.5" r="18" stroke="#0d3020" strokeWidth="9" opacity="0.9" />
      {ring(20.5, 0, 58).map((l) => (
        <path key={l.key} d={leaf} transform={`translate(${l.x} ${l.y}) rotate(${l.rot})`} fill={url("dark")} />
      ))}
      {ring(15.8, 7, 62).map((l) => (
        <path key={l.key} d={leaf} transform={`translate(${l.x} ${l.y}) rotate(${l.rot})`} fill={url("dark")} />
      ))}
      {ring(18, 3.5, 60).map((l) => (
        <g key={l.key} transform={`translate(${l.x} ${l.y}) rotate(${l.rot})`}>
          <path d={leaf} fill={url("light")} />
          <path d="M1 0H9" stroke="#9fdab2" strokeWidth="0.35" opacity="0.7" />
        </g>
      ))}
      {[40, 105, 255, 320].map((a) => {
        const [x, y] = polar(32, 30.5, 18.4, a);
        return (
          <g key={a}>
            <Ball cx={r2(x - 1.6)} cy={r2(y + 0.8)} r={1.9} fill={url("berry")} />
            <Ball cx={r2(x + 1.6)} cy={r2(y + 0.8)} r={1.9} fill={url("berry")} />
            <Ball cx={x} cy={r2(y - 1.6)} r={1.9} fill={url("berry")} />
          </g>
        );
      })}
      {[0, 72, 150, 210, 288].map((a) => {
        const [x, y] = polar(32, 30.5, 18, a);
        return <Ball key={a} cx={x} cy={y} r={1.35} fill={url("gold")} />;
      })}
      <g fill={url("bow")} stroke={xmas.redDeep} strokeWidth="0.5" strokeLinejoin="round">
        <path d="M31 50.4 27 60l2.5-.7 1 2.3 2.3-10.2Z" />
        <path d="m33 50.4 4 9.6-2.5-.7-1 2.3-2.3-10.2Z" />
        <path d="M32 50C26 43.6 19 45.2 20.6 50.2c1 3 6.4 2 11.4-.2Z" />
        <path d="M32 50c6-6.4 13-4.8 11.4.2-1 3-6.4 2-11.4-.2Z" />
      </g>
      <path d="M22.4 48.2c1.6-1.4 4.2-1 6.4.6M41.6 48.2c-1.6-1.4-4.2-1-6.4.6" stroke="#fff" strokeWidth="0.7" strokeLinecap="round" opacity="0.5" />
      <ellipse cx="32" cy="50.2" rx="2.7" ry="2.4" fill={url("bow")} stroke={xmas.redDeep} strokeWidth="0.5" />
    </Svg>
  );
}
