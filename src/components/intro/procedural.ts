// Procedural geometry for the intro scenes. Everything is seeded and rounded to 2 decimals, so the
// server and the browser produce byte-identical SVG (no hydration mismatch) and every visit sees
// the same composed frame.

/** Mulberry32: a tiny seeded random generator. Same seed, same sequence, on every runtime. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Round for SVG output. */
export const r2 = (n: number) => Math.round(n * 100) / 100;
const TAU = Math.PI * 2;
const pt = (x: number, y: number) => `${r2(x)} ${r2(y)}`;

/** Smooth 1D noise: a few sines with seeded phases. Range about -1..1. */
function smoothNoise(seed: number) {
  const rand = rng(seed);
  const waves = [1, 2.3, 4.1, 7.7].map((f, i) => ({ f, p: rand() * TAU, a: 1 / (i + 1.4) }));
  const norm = waves.reduce((s, w) => s + w.a, 0);
  return (x: number) => waves.reduce((s, w) => s + Math.sin(x * w.f + w.p) * w.a, 0) / norm;
}

// ------------------------------------------------------------------ Moon gate (normal)

export type BrushRing = {
  /** The ink body: a closed outline whose width swells and lifts like a loaded brush. */
  body: string;
  /** The centre line the reveal mask follows, from brush entry to lift. */
  spine: string;
  /** Thin dry-brush hairs that split off where the ink runs out. */
  hairs: { d: string; w: number; dash: string }[];
  /** Where the brush first touches the paper. */
  start: { x: number; y: number };
};

/**
 * A brushed circle on a 1000 x 1000 canvas. It starts at `startDeg` (0 = 3 o'clock, clockwise),
 * presses in thick, runs nearly all the way round and lifts off thin, leaving a gap.
 */
export function brushRing({ cx = 500, cy = 500, radius = 430, width = 54, startDeg = -100, sweepDeg = 338, seed = 7 } = {}): BrushRing {
  const n = 220;
  const wobble = smoothNoise(seed);
  const swell = smoothNoise(seed + 1);
  const a0 = (startDeg * Math.PI) / 180;
  const sweep = (sweepDeg * Math.PI) / 180;
  const outer: string[] = [];
  const inner: string[] = [];
  const spine: string[] = [];
  const at = (i: number) => {
    const t = i / n;
    const a = a0 + sweep * t;
    // Press (thick start), steady body, lift (thin tail).
    const press = t < 0.06 ? 0.55 + (t / 0.06) * 0.65 : 1.2 - t * 0.25;
    const lift = t > 0.78 ? Math.max(0.08, 1 - ((t - 0.78) / 0.22) ** 1.4) : 1;
    const w = width * press * lift * (1 + swell(t * 9) * 0.16);
    const rr = radius + wobble(t * 6) * 6;
    return { a, w, rr, t };
  };
  for (let i = 0; i <= n; i++) {
    const { a, w, rr } = at(i);
    const c = Math.cos(a);
    const s = Math.sin(a);
    outer.push(pt(cx + c * (rr + w / 2), cy + s * (rr + w / 2)));
    inner.push(pt(cx + c * (rr - w / 2), cy + s * (rr - w / 2)));
    if (i % 4 === 0) spine.push(pt(cx + c * rr, cy + s * rr));
  }
  const body = `M${outer.join("L")}L${inner.reverse().join("L")}Z`;

  // Dry brush: hairs over the last third, each at its own offset, broken into dashes.
  const rand = rng(seed + 2);
  const hairs = Array.from({ length: 7 }, (_, k) => {
    const off = (k / 6 - 0.5) * width * 0.9;
    const from = Math.floor(n * (0.62 + rand() * 0.08));
    const to = Math.floor(n * (0.9 + rand() * 0.1));
    const d: string[] = [];
    for (let i = from; i <= to; i++) {
      const { a, rr } = at(i);
      d.push(pt(cx + Math.cos(a) * (rr + off), cy + Math.sin(a) * (rr + off)));
    }
    const dash = Array.from({ length: 6 }, () => `${Math.round(20 + rand() * 90)} ${Math.round(6 + rand() * 30)}`).join(" ");
    return { d: `M${d.join("L")}`, w: r2(1.2 + rand() * 2.6), dash };
  });

  const s0 = at(0);
  return { body, spine: `M${spine.join("L")}`, hairs, start: { x: r2(cx + Math.cos(s0.a) * s0.rr), y: r2(cy + Math.sin(s0.a) * s0.rr) } };
}

/** Ink spatter around a point: droplets thrown outward, bigger ones closer in. */
export function spatter(x: number, y: number, count: number, spread: number, seed: number) {
  const rand = rng(seed);
  return Array.from({ length: count }, () => {
    const a = rand() * TAU;
    const d = spread * (0.35 + rand() ** 1.6 * 0.9);
    const size = (1 - d / (spread * 1.3)) * 9 + rand() * 3;
    return { x: r2(x + Math.cos(a) * d), y: r2(y + Math.sin(a) * d), r: r2(Math.max(1.2, size)), dx: r2(Math.cos(a) * d * 0.25), dy: r2(Math.sin(a) * d * 0.25) };
  });
}

// ------------------------------------------------------------------ Starlight (christmas)

export type Helix = {
  back: string;
  front: string;
  bulbs: { x: number; y: number; r: number; front: boolean; color: string; t: number }[];
};

const BULB_COLORS = ["#F6D47C", "#FF5A5F", "#6BD69A", "#FFF4D6", "#F6D47C", "#FF8A4C"];

/**
 * A string of lights wound round an invisible cone and projected to 2D: the strand that passes
 * in front is bright, the strand behind is dim, so a few hundred points read as a lit tree.
 */
export function lightHelix({ apexX = 500, apexY = 150, baseY = 880, baseR = 310, turns = 5.6, bulbCount = 54, seed = 11 } = {}): Helix {
  const n = 520;
  const front: string[][] = [];
  const back: string[][] = [];
  let run: string[] = [];
  let side: boolean | null = null;
  const pos = (t: number) => {
    const th = t * turns * TAU + 0.6;
    const r = 14 + baseR * t;
    return { x: apexX + Math.sin(th) * r, y: apexY + (baseY - apexY) * t + Math.cos(th) * r * 0.12, depth: Math.cos(th) };
  };
  for (let i = 0; i <= n; i++) {
    const t = 0.02 + (i / n) * 0.98;
    const p = pos(t);
    const isFront = p.depth > 0;
    if (side !== null && isFront !== side) {
      run.push(pt(p.x, p.y));
      (side ? front : back).push(run);
      run = [];
    }
    side = isFront;
    run.push(pt(p.x, p.y));
  }
  if (run.length) (side ? front : back).push(run);
  const toD = (runs: string[][]) => runs.filter((r) => r.length > 1).map((r) => `M${r.join("L")}`).join("");

  const rand = rng(seed);
  const bulbs = Array.from({ length: bulbCount }, (_, i) => {
    // Even spacing along the strand: the cone widens, so later bulbs sit further apart in t.
    const t = 0.05 + Math.sqrt((i + 0.5) / bulbCount) * 0.93;
    const p = pos(t);
    const isFront = p.depth > 0;
    return {
      x: r2(p.x),
      y: r2(p.y),
      r: r2((isFront ? 7 : 4.5) + (p.depth + 1) * 2.2 + rand() * 1.2),
      front: isFront,
      color: BULB_COLORS[i % BULB_COLORS.length],
      t: r2(t),
    };
  });
  return { back: toD(back), front: toD(front), bulbs };
}

/** Snowflakes and stars for a full-screen layer, in percent of the layer. */
export function particles(count: number, seed: number, area: { top: number; bottom: number } = { top: 0, bottom: 100 }) {
  const rand = rng(seed);
  return Array.from({ length: count }, () => ({
    x: r2(rand() * 100),
    y: r2(area.top + rand() * (area.bottom - area.top)),
    size: r2(rand()),
    phase: r2(rand()),
    drift: r2(rand() * 2 - 1),
  }));
}

/** The classic 5-point star outline. */
export function star(cx: number, cy: number, outer: number, inner: number) {
  return (
    "M" +
    Array.from({ length: 10 }, (_, i) => {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? inner : outer;
      return pt(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }).join("L") +
    "Z"
  );
}

// ------------------------------------------------------------------ Firecracker night (cny)

/** A chrysanthemum firework: rays of uneven length, each ending in a glitter spark. */
export function burst(rays: number, seed: number, radius = 46) {
  const rand = rng(seed);
  return Array.from({ length: rays }, (_, i) => {
    const a = (i / rays) * TAU + (rand() - 0.5) * 0.18;
    const len = radius * (0.72 + rand() * 0.28);
    return {
      x2: r2(50 + Math.cos(a) * len),
      y2: r2(50 + Math.sin(a) * len),
      lag: r2(rand() * 0.12),
      warm: rand() > 0.35,
    };
  });
}

/** A scalloped disc outline (paper-cut edge): `lobes` bumps round a circle. */
export function scallop(cx: number, cy: number, r: number, lobes: number, depth: number) {
  const n = lobes * 12;
  return (
    "M" +
    Array.from({ length: n + 1 }, (_, i) => {
      const a = (i / n) * TAU;
      const rr = r - depth + depth * Math.abs(Math.cos((a * lobes) / 2));
      return pt(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }).join("L") +
    "Z"
  );
}

/** A pointed petal (vesica) from the centre outward, for the paper-cut ring. */
export function petal(cx: number, cy: number, angleDeg: number, from: number, to: number, width: number) {
  const a = (angleDeg * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const mid = (from + to) / 2;
  const nx = -uy * width;
  const ny = ux * width;
  const p0 = pt(cx + ux * from, cy + uy * from);
  const p1 = pt(cx + ux * to, cy + uy * to);
  const c1 = pt(cx + ux * mid + nx, cy + uy * mid + ny);
  const c2 = pt(cx + ux * mid - nx, cy + uy * mid - ny);
  return `M${p0}Q${c1} ${p1}Q${c2} ${p0}Z`;
}
