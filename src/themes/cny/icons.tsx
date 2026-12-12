/**
 * Chinese New Year icon set. Hand-built 64x64 vector art in one palette:
 * lucky red, lacquer crimson and warm gold. Every icon is decorative (aria-hidden),
 * takes `size` (default 64) and `className`, and works in Server and Client Components.
 */
import { Lin, polar, Rad, Svg, useSvgIds, type IconProps, type Stop } from "../svg";

export const cnyColors = {
  redHi: "#f25a45",
  red: "#d0121b",
  redDeep: "#8f0c10",
  lacquer: "#5c0708",
  goldHi: "#fff0b3",
  gold: "#f2bf4f",
  goldMid: "#d99a2b",
  goldDeep: "#a86a12",
  ink: "#3a0a08",
} as const;

const C = cnyColors;
const GOLD_V: Stop[] = [[0, C.goldHi], [0.45, C.gold], [1, C.goldDeep]];
const GOLD_H: Stop[] = [[0, C.goldDeep], [0.28, C.gold], [0.5, C.goldHi], [0.74, C.gold], [1, C.goldDeep]];
const RED_H: Stop[] = [[0, "#6e090b"], [0.22, C.red], [0.42, C.redHi], [0.62, C.red], [1, "#600709"]];
const RED_V: Stop[] = [[0, C.redHi], [0.5, C.red], [1, C.redDeep]];

/** Gold tassel hanging from (cx, top), `h` long. Needs gradient urls from the caller. */
function Tassel({ cx, top, h = 9, w = 5.6, red, gold }: { cx: number; top: number; h?: number; w?: number; red: string; gold: string }) {
  const half = w / 2;
  const threads = [-0.6, -0.2, 0.2, 0.6].map((k) => cx + k * (half + 0.6));
  return (
    <g>
      <path d={`M${cx - half} ${top + 1.4}h${w}l${w * 0.25} ${h}h-${w * 1.5}Z`} fill={red} />
      {threads.map((x) => (
        <path key={x} d={`M${x} ${top + 2}L${cx + (x - cx) * 1.45} ${top + h + 1}`} stroke={C.lacquer} strokeWidth="0.35" opacity="0.6" />
      ))}
      <rect x={cx - half - 0.3} y={top} width={w + 0.6} height="1.8" rx="0.7" fill={gold} />
    </g>
  );
}

export function Lantern(props: IconProps) {
  const { id, url } = useSvgIds();
  return (
    <Svg {...props}>
      <defs>
        <Rad id={id("body")} s={[[0, "#ff8a5c"], [0.35, "#ef3a2a"], [0.7, C.red], [1, "#6e090b"]]} cx={0.42} cy={0.42} r={0.62} />
        <Lin id={id("goldH")} s={GOLD_H} dir="h" />
        <Lin id={id("goldV")} s={GOLD_V} />
        <Lin id={id("red")} s={RED_V} />
        <Rad id={id("glow")} s={[[0, "#ffb36b", 0.55], [1, "#ff7a3d", 0]]} cx={0.5} cy={0.5} r={0.5} />
        <clipPath id={id("clip")}>
          <ellipse cx="32" cy="31" rx="21" ry="15.6" />
        </clipPath>
      </defs>
      <path d="M32 0v11" stroke={C.goldDeep} strokeWidth="1" />
      <circle cx="32" cy="31" r="29" fill={url("glow")} />
      <path d="M24.2 10.4h15.6l2 4.2H22.2Z" fill={url("goldV")} />
      <ellipse cx="32" cy="31" rx="21" ry="15.6" fill={url("body")} />
      <g clipPath={url("clip")} fill="none">
        {[16, 9.5, 3].map((rx) => (
          <ellipse key={rx} cx="32" cy="31" rx={rx} ry="15.6" stroke={C.redDeep} strokeWidth="0.9" opacity="0.55" />
        ))}
        {[19.4, 12.8, 6.2].map((rx) => (
          <ellipse key={rx} cx="32" cy="31" rx={rx} ry="15.6" stroke="#ffb08a" strokeWidth="0.45" opacity="0.4" />
        ))}
        <ellipse cx="22.5" cy="24.5" rx="3" ry="7.5" transform="rotate(18 22.5 24.5)" fill="#fff" opacity="0.18" />
      </g>
      <rect x="21" y="14" width="22" height="2.8" rx="1.2" fill={url("goldH")} />
      <rect x="21" y="45.3" width="22" height="2.8" rx="1.2" fill={url("goldH")} />
      <path d="M23.6 48h16.8l-1.9 3.7H25.5Z" fill={url("goldV")} />
      <path d="M32 51.6v2" stroke={C.goldDeep} strokeWidth="1" />
      <circle cx="32" cy="54.2" r="1.6" fill={url("goldV")} />
      <Tassel cx={32} top={55.2} h={7.8} red={url("red")} gold={url("goldH")} />
    </Svg>
  );
}

/**
 * The 福 diamond. `inverted` turns the character upside down, the custom that puns
 * 倒 (upside down) with 到 (has arrived). Only render it on Chinese pages.
 */
export function Fu({ inverted = false, ...props }: IconProps & { inverted?: boolean }) {
  const { id, url } = useSvgIds();
  return (
    <Svg {...props}>
      <defs>
        <Lin id={id("paper")} s={[[0, "#ef3b2c"], [0.55, C.red], [1, "#a00d13"]]} dir="d" />
        <Lin id={id("gold")} s={[[0, C.goldHi], [0.5, C.gold], [1, C.goldMid]]} />
        <Rad id={id("sheen")} s={[[0, "#fff", 0.22], [1, "#fff", 0]]} cx={0.3} cy={0.25} r={0.6} />
      </defs>
      <g transform="rotate(45 32 32)">
        <rect x="12.6" y="12.6" width="38.8" height="38.8" rx="3.4" fill={C.lacquer} opacity="0.25" transform="translate(1 1.2)" />
        <rect x="12.6" y="12.6" width="38.8" height="38.8" rx="3.4" fill={url("paper")} />
        <rect x="12.6" y="12.6" width="38.8" height="38.8" rx="3.4" fill={url("sheen")} />
        <rect x="15.2" y="15.2" width="33.6" height="33.6" rx="2" stroke={url("gold")} strokeWidth="1.1" />
        <rect x="17" y="17" width="30" height="30" rx="1.2" stroke={C.gold} strokeWidth="0.45" opacity="0.75" />
      </g>
      {[0, 90, 180, 270].map((a) => {
        const [x, y] = polar(32, 32, 19.6, a);
        return <path key={a} d={`M${x} ${y - 1.4}l1.4 1.4-1.4 1.4-1.4-1.4Z`} fill={C.gold} />;
      })}
      <g
        transform={inverted ? "rotate(180 32 32)" : undefined}
        style={{ fontFamily: "var(--font-noto-serif), 'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif" }}
        fontSize="25"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
      >
        <text x="32.7" y="33.2" fill={C.lacquer} opacity="0.45">
          福
        </text>
        <text x="32" y="32.3" fill={url("gold")}>
          福
        </text>
      </g>
    </Svg>
  );
}

const GOAT_BODY =
  "M17 29C23 26.5 33 27 39 27.5 41 26 42.5 23 43.5 20.5 44.5 17.5 47 16 50 16.2 52.5 16.4 54.5 18 56 20.5 57 22.2 57 23.8 55.6 24.6 54.2 25.4 52.4 25.2 51.2 25.6L52.5 30.4 49.4 27.4C48.5 28.6 47.5 30.6 47 33 46.5 36 45.5 39 44 41.2C44.2 43.6 44 45.8 43.9 48L44.2 52.6 44.6 54.2H42.2L42.1 52.6C42 51 41.9 49.6 41.8 48 41.6 46.4 41.3 44.8 40.9 43.4 40 43.8 39.2 43.9 38.4 43.9 38.5 45.4 38.6 46.6 38.6 48L38.8 52.6 39.2 54.2H36.8L36.6 52.6 36.4 48C36.2 46.6 36 45.4 35.6 44.1 31 44.4 26 44.3 22 43.9 21.8 45.2 21.6 46.6 21.6 48L21.8 52.6 22.2 54.2H19.8L19.6 52.6 19.4 48.4C19.3 46.6 19.1 44.9 18.9 43.4 18 42.8 17.2 42.2 16.4 41.4 15.8 43 15.4 44.8 15.6 46.5L16.2 52.6 16.6 54.2H14.2L13.8 52.6 13.2 46.8C13 43.8 13.1 41 13.4 38.2C13.2 35 13.7 32.4 15 30.6 13.5 29.5 11.6 28.2 10.6 26.3 12.8 26.6 15.4 27.6 17 29Z";
const GOAT_HORN = "M46.8 17.6C45 11 38 9.4 35.4 13.8 33.6 17 36.4 21.2 39.8 19.8 37.6 19.4 36.8 16.6 38.6 14.6 40.8 12.4 44.6 14.4 45 18.4Z";

/**
 * Zodiac goat (Year of the Goat, 2027), in red paper-cut style with gold horns.
 * Faces right; mirror it with `className="-scale-x-100"` (or `rtl:-scale-x-100`).
 */
export function Goat(props: IconProps) {
  const { id, url } = useSvgIds();
  return (
    <Svg {...props}>
      <defs>
        <Lin id={id("body")} s={[[0, "#e8352a"], [0.6, C.red], [1, "#9a0d12"]]} dir="d" />
        <Lin id={id("horn")} s={[[0, C.goldHi], [0.5, C.gold], [1, C.goldDeep]]} dir="d" />
        <Lin id={id("gold")} s={GOLD_V} />
        <clipPath id={id("clip")}>
          <path d={GOAT_BODY} />
        </clipPath>
      </defs>
      <ellipse cx="30" cy="56.6" rx="20" ry="1.6" fill="#000" opacity="0.12" />
      <path d={GOAT_BODY} fill={url("body")} />
      <g clipPath={url("clip")} stroke={url("gold")} strokeLinecap="round" fill="none">
        {/* paper-cut ornaments: cloud scroll on the haunch, waves along the flank, collar */}
        <path d="M17.2 39.6c-1.6-3.6 1-7.4 4.6-7 3 .3 4 3.8 2 5.2-1.6 1.1-3.6-.2-2.9-1.8" strokeWidth="1.1" />
        <path d="M27 36.2c1.6-1.6 3.4-1.6 5 0s3.4 1.6 5 0" strokeWidth="1" />
        <path d="M27 39.6c1.6-1.6 3.4-1.6 5 0s3.4 1.6 5 0" strokeWidth="1" opacity="0.75" />
        <path d="M41.4 26.6c1.8 1.2 4.2 1.4 6.2.6" strokeWidth="1.1" />
        <path d="M20 29.6c4-1.6 12-1.8 18.6-1.2" strokeWidth="0.6" strokeDasharray="0.1 1.8" />
      </g>
      <circle cx="45.4" cy="28.6" r="1.2" fill={url("gold")} />
      {[
        [13.95, 16.4],
        [19.65, 22.05],
        [36.65, 39.05],
        [42.05, 44.45],
      ].map(([a, b]) => (
        <path key={a} d={`M${a} 53H${b}L${b + 0.2} 54.4H${a - 0.1}Z`} fill={url("gold")} />
      ))}
      <path d="M49.4 27.4 52.5 30.4 51.2 25.6" fill={url("gold")} opacity="0.9" />
      <path d="M44.6 20.4c-2.5.5-5 2-5.8 3.8 2.3 0 4.8-1 6.6-2.4Z" fill="#a50d12" stroke={url("gold")} strokeWidth="0.5" />
      <path d={GOAT_HORN} fill={url("horn")} stroke={C.goldDeep} strokeWidth="0.5" strokeLinejoin="round" />
      <path d="M44.2 14.4l-1 1.3M41.4 12.6l-.4 1.6M38.4 12.6l.4 1.5M36 14.8l1.3.8" stroke={C.goldDeep} strokeWidth="0.6" strokeLinecap="round" />
      <path d="M49.4 19.4c.7-.6 1.7-.6 2.4 0-.7.7-1.7.7-2.4 0Z" fill={C.goldHi} stroke={C.ink} strokeWidth="0.4" />
      <circle cx="54.8" cy="22.4" r="0.45" fill={C.lacquer} />
    </Svg>
  );
}

export function FireCracker(props: IconProps) {
  const { id, url } = useSvgIds();
  return (
    <Svg {...props}>
      <defs>
        <Lin id={id("red")} s={RED_H} dir="h" />
        <Lin id={id("gold")} s={GOLD_H} dir="h" />
        <Rad id={id("spark")} s={[[0, "#fffbe0"], [0.3, "#ffd76a", 0.9], [1, "#ff8a3d", 0]]} cx={0.5} cy={0.5} r={0.5} />
      </defs>
      <g transform="rotate(-20 32 36)">
        <ellipse cx="32" cy="57.6" rx="10" ry="1.6" fill="#000" opacity="0.1" />
        <rect x="23" y="18" width="18" height="38" rx="2" fill={url("red")} />
        <rect x="22.4" y="17" width="19.2" height="5.2" rx="1.5" fill={url("gold")} />
        <rect x="22.4" y="51.6" width="19.2" height="5.2" rx="1.5" fill={url("gold")} />
        <path d="M23 25.4h18M23 48.4h18" stroke={url("gold")} strokeWidth="0.9" />
        <path d="M32 29.6l5.4 7.2-5.4 7.2-5.4-7.2Z" stroke={url("gold")} strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M32 33l2.8 3.8-2.8 3.8-2.8-3.8Z" fill={url("gold")} />
        <ellipse cx="32" cy="17.2" rx="9.6" ry="1.9" fill="#7a0a0c" />
        <ellipse cx="32" cy="17" rx="7" ry="1.2" fill={C.goldMid} />
        <path d="M32 17C32 12.4 36.2 11.4 37 6.8" stroke="#6b4421" strokeWidth="1.3" strokeLinecap="round" />
      </g>
      <g transform="translate(26.7 6.9)">
        <circle r="7" fill={url("spark")} />
        <g stroke="#ffd76a" strokeWidth="0.9" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const [x1, y1] = polar(0, 0, 2.4, a);
            const [x2, y2] = polar(0, 0, a % 90 ? 4.6 : 6.4, a);
            return <path key={a} d={`M${x1} ${y1}L${x2} ${y2}`} />;
          })}
        </g>
        <circle r="1.3" fill="#fffbe8" />
      </g>
      <circle cx="36.4" cy="4.6" r="0.9" fill={C.gold} />
      <circle cx="17.6" cy="3.2" r="0.7" fill={C.gold} />
      <circle cx="19.4" cy="14.6" r="0.6" fill={C.gold} opacity="0.8" />
      <circle cx="34.6" cy="13.2" r="0.5" fill={C.gold} opacity="0.7" />
    </Svg>
  );
}

const RUYI = "M32 12.2c-1.8-1.9-4.6-.6-4.1 1.6.3 1.6 2 2.2 3.2 1.4-.2 1.3.1 2.7.9 3.6.8-.9 1.1-2.3.9-3.6 1.2.8 2.9.2 3.2-1.4.5-2.2-2.3-3.5-4.1-1.6Z";

export function Coin(props: IconProps) {
  const { id, url } = useSvgIds();
  return (
    <Svg {...props}>
      <defs>
        <Rad id={id("face")} s={[[0, "#fff3c4"], [0.4, C.gold], [0.85, C.goldMid], [1, C.goldDeep]]} cx={0.36} cy={0.3} r={0.8} />
        <Lin id={id("rim")} s={[[0, C.goldHi], [0.5, C.goldMid], [1, "#8a5410"]]} dir="d" />
        <Lin id={id("emboss")} s={[[0, "#fff6d0"], [1, C.goldMid]]} dir="d" />
      </defs>
      <ellipse cx="32" cy="59.6" rx="18" ry="1.6" fill="#000" opacity="0.12" />
      <path fillRule="evenodd" d="M32 6a26 26 0 1 1 0 52 26 26 0 0 1 0-52ZM26.4 26.4v11.2h11.2V26.4Z" fill={url("face")} />
      <circle cx="32" cy="32" r="25.4" stroke={url("rim")} strokeWidth="1.2" />
      <circle cx="32" cy="32" r="21" stroke={C.goldDeep} strokeWidth="1.4" opacity="0.65" />
      <circle cx="32" cy="32" r="20" stroke={C.goldHi} strokeWidth="0.6" opacity="0.8" />
      <rect x="24.6" y="24.6" width="14.8" height="14.8" rx="0.6" stroke={C.goldDeep} strokeWidth="1.3" opacity="0.8" />
      <rect x="26.4" y="26.4" width="11.2" height="11.2" stroke="#8a5410" strokeWidth="0.7" />
      <path d="M25.2 38.8h13.6V25.2" stroke={C.goldHi} strokeWidth="0.5" opacity="0.8" />
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a} 32 32)`}>
          <path d={RUYI} fill={C.goldDeep} opacity="0.55" transform="translate(.4 .5)" />
          <path d={RUYI} fill={url("emboss")} />
        </g>
      ))}
      <path d="M14 22.4A21 21 0 0 1 25 12.6" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
    </Svg>
  );
}

export function Cloud(props: IconProps) {
  const { id, url } = useSvgIds();
  const line = { stroke: C.goldDeep, strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <Svg {...props}>
      <defs>
        <Lin id={id("fill")} s={[[0, C.goldHi], [0.55, C.gold], [1, C.goldMid]]} />
      </defs>
      <g fill={url("fill")} {...line}>
        <rect x="9" y="37" width="44" height="9" rx="4.5" />
        <circle cx="33" cy="29" r="11" />
        <circle cx="19.5" cy="35" r="7.5" />
        <circle cx="45.5" cy="34.5" r="8" />
      </g>
      <g fill="none" {...line}>
        <path d="M25.6 33.6a7.6 7.6 0 1 1 13.4 2.4M39 36a5 5 0 1 0-8.6-4.4 2.6 2.6 0 1 0 4.4 2.2" />
        <path d="M13.8 38.6a5.4 5.4 0 1 1 9.8 1.8M23.6 40.4a3.2 3.2 0 1 0-5.4-2.6 1.4 1.4 0 0 0 2.4 1.2" />
        <path d="M51.4 39a5.6 5.6 0 1 0-10.2.6M41.2 39.6a3.4 3.4 0 1 1 5.8-2.4 1.4 1.4 0 0 1-2.4 1" />
        <path d="M53 41.6c4.2.6 7.4-1.4 7.4-4.4 0-2.4-2.6-3.6-4.2-2-1.2 1.2-.4 3.2 1.2 3" />
        <path d="M12 46h-5.6c-2.4 0-3.6-2.6-2-4.2 1.2-1.2 3.2-.4 3 1.2" />
      </g>
      <path d="M26.4 21.4a10.6 10.6 0 0 1 8-3.2" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" opacity="0.6" />
    </Svg>
  );
}

/** Pan-chang (endless) knot with a gold bead and tassel. */
export function Knot(props: IconProps) {
  const { id, url } = useSvgIds();
  const lines = [20, 28, 36, 44];
  const cord = (d: string, key: string) => (
    <g key={key}>
      <path d={d} stroke={C.lacquer} strokeWidth="3.8" strokeLinecap="round" fill="none" />
      <path d={d} stroke={url("cord")} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d={d} stroke="#ff8a70" strokeWidth="0.6" strokeLinecap="round" fill="none" opacity="0.7" />
    </g>
  );
  return (
    <Svg {...props}>
      <defs>
        <Lin id={id("cord")} s={RED_V} />
        <Lin id={id("red")} s={RED_V} />
        <Lin id={id("goldH")} s={GOLD_H} dir="h" />
        <Rad id={id("bead")} s={[[0, "#fff3c4"], [0.5, C.gold], [1, C.goldDeep]]} />
      </defs>
      {cord("M32 1.2V15.4", "hang")}
      <circle cx="32" cy="6" r="1.9" fill={url("bead")} />
      <g transform="rotate(45 32 32)">
        {/* ear loops on each edge and the two side corners */}
        {cord("M28 20C28 14.6 36 14.6 36 20", "e1")}
        {cord("M44 28C49.4 28 49.4 36 44 36", "e2")}
        {cord("M36 44C36 49.4 28 49.4 28 44", "e3")}
        {cord("M20 36C14.6 36 14.6 28 20 28", "e4")}
        {cord("M40 20C40 15.5 42 13 45 13 48.5 13 51 15.5 51 19 51 22 48.5 24 44 24", "c1")}
        {cord("M24 44C24 48.5 22 51 19 51 15.5 51 13 48.5 13 45 13 42 15.5 40 20 40", "c2")}
        {lines.map((v) => cord(`M${v} 20V44`, `v${v}`))}
        {lines.map((h) => cord(`M20 ${h}H44`, `h${h}`))}
        {/* over-under weave: redraw verticals on top at alternate crossings */}
        {lines.flatMap((x, i) =>
          lines.filter((_, j) => (i + j) % 2 === 1).map((y) => cord(`M${x} ${y - 2.6}V${y + 2.6}`, `w${x}-${y}`)),
        )}
      </g>
      {cord("M32 48.6V54", "drop")}
      <ellipse cx="32" cy="56" rx="2.4" ry="2.9" fill={url("bead")} />
      <Tassel cx={32} top={58.6} h={4.4} w={4.8} red={url("red")} gold={url("goldH")} />
    </Svg>
  );
}
