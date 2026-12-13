"use client";

import { useEffect, useRef } from "react";

/**
 * A living sky of petals over the hero, drawn on one canvas.
 * - Petals ride a wind that breathes in gusts, tumble in 3D, and come in three depths.
 * - The pointer is a hand through the air: petals near it are swept along its path.
 * - Petals land on anything marked data-perch (the headline, the numbers ledge; the value is how far down the box the landing line is, 0 to 1), rest for a few
 *   seconds, then lift off again; a pass of the pointer blows them away early.
 * - The cast follows the dashboard theme: blossom, snow at Christmas, red and gold at New Year.
 * It sleeps when the hero is off screen or the tab is hidden. Reduced motion gets a still scatter.
 */

type Petal = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  z: number; // depth: 0.55 far … 1.35 near
  rot: number;
  vr: number;
  flip: number; // phase of the 3D tumble
  vflip: number;
  sway: number;
  color: string;
  kind: 0 | 1 | 2; // petal, leaf, snow
  perch: number; // index of the ledge it rests on, -1 while flying
  until: number;
};

const CASTS: Record<string, { colors: string[]; leaf: string[]; leafShare: number; kind: 0 | 2 }> = {
  normal: { colors: ["#F7B9C4", "#F29AAE", "#FBD5DC", "#EE7F97", "#FFE6EA"], leaf: ["#D8A64A", "#C8070A"], leafShare: 0.14, kind: 0 },
  cny: { colors: ["#E3222A", "#F0484E", "#C8070A", "#F7B9C4"], leaf: ["#F2BF4F", "#E0A93A"], leafShare: 0.3, kind: 0 },
  christmas: { colors: ["#FFFFFF", "#F4F8FB", "#E8F0F6"], leaf: ["#FFFFFF"], leafShare: 0, kind: 2 },
};

export default function PetalField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const cast = CASTS[document.documentElement.dataset.theme ?? "normal"] ?? CASTS.normal;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rtl = document.documentElement.dir === "rtl";
    const windDir = rtl ? -1 : 1; // the wind blows in reading direction
    let w = 0;
    let h = 0;
    let dpr = 1;
    let petals: Petal[] = [];
    let ledges: { l: number; r: number; t: number; n: number }[] = [];
    const pointer = { x: -999, y: -999, vx: 0, vy: 0, t: 0 };

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

    function spawn(p: Partial<Petal> = {}, anywhere = false): Petal {
      const z = rand(0.55, 1.35);
      const leaf = cast.kind === 0 && Math.random() < cast.leafShare;
      return {
        x: anywhere ? rand(0, w) : windDir > 0 ? rand(-0.25 * w, 0.8 * w) : rand(0.2 * w, 1.25 * w),
        y: anywhere ? rand(0, h) : rand(-60, -10),
        vx: 0,
        vy: rand(18, 40) * z,
        size: (cast.kind === 2 ? rand(2, 5) : rand(7, 13)) * z,
        z,
        rot: rand(0, Math.PI * 2),
        vr: rand(-1.4, 1.4),
        flip: rand(0, Math.PI * 2),
        vflip: rand(1.2, 3.2),
        sway: rand(0, Math.PI * 2),
        color: leaf ? pick(cast.leaf) : pick(cast.colors),
        kind: cast.kind === 2 ? 2 : leaf ? 1 : 0,
        perch: -1,
        until: 0,
        ...p,
      };
    }

    function measure() {
      const box = host!.getBoundingClientRect();
      w = box.width;
      h = box.height;
      dpr = Math.min(2, devicePixelRatio || 1);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      const target = Math.round(Math.min(64, Math.max(16, (w * h) / 21000)));
      if (petals.length > target) petals.length = target;
      while (petals.length < target) petals.push(spawn({}, true));
      measureLedges();
    }

    function measureLedges() {
      const box = host!.getBoundingClientRect();
      const before = ledges;
      ledges = Array.from(host!.querySelectorAll<HTMLElement>("[data-perch]")).map((el, i) => {
        const r = el.getBoundingClientRect();
        return { l: r.left - box.left + 6, r: r.right - box.left - 6, t: r.top - box.top + r.height * Number(el.dataset.perch || 0), n: before[i]?.n ?? 0 };
      });
    }

    function shape(p: Petal) {
      const s = p.size;
      ctx!.beginPath();
      if (p.kind === 2) {
        ctx!.arc(0, 0, s, 0, Math.PI * 2);
      } else if (p.kind === 1) {
        // A slim leaf with a pointed tip.
        ctx!.moveTo(0, -s * 1.25);
        ctx!.bezierCurveTo(s * 0.62, -s * 0.5, s * 0.5, s * 0.75, 0, s * 1.25);
        ctx!.bezierCurveTo(-s * 0.5, s * 0.75, -s * 0.62, -s * 0.5, 0, -s * 1.25);
      } else {
        // A blossom petal: round shoulders, a small notch at the tip.
        ctx!.moveTo(0, s);
        ctx!.bezierCurveTo(-s * 1.05, s * 0.35, -s * 0.85, -s * 0.9, -s * 0.16, -s * 0.92);
        ctx!.lineTo(0, -s * 0.72);
        ctx!.lineTo(s * 0.16, -s * 0.92);
        ctx!.bezierCurveTo(s * 0.85, -s * 0.9, s * 1.05, s * 0.35, 0, s);
      }
    }

    function draw(p: Petal) {
      const c = ctx!;
      const resting = p.perch >= 0;
      const tumble = resting ? 0.34 : Math.cos(p.flip);
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.rot);
      if (p.kind !== 2) c.scale(1, Math.abs(tumble) * 0.86 + 0.14);
      c.globalAlpha = p.kind === 2 ? 0.5 + p.z * 0.35 : Math.min(1, 0.42 + p.z * 0.5);
      c.fillStyle = p.color;
      shape(p);
      c.fill();
      if (p.kind !== 2) {
        // The underside catches less light; a vein runs down the middle.
        if (tumble < 0) {
          c.globalAlpha *= 0.22;
          c.fillStyle = "#5C0608";
          c.fill();
        }
        c.globalAlpha = 0.28;
        c.strokeStyle = "#FFFFFF";
        c.lineWidth = Math.max(0.5, p.size * 0.07);
        c.beginPath();
        c.moveTo(0, p.size * 0.8);
        c.lineTo(0, -p.size * 0.55);
        c.stroke();
      }
      c.restore();
    }

    function paint() {
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);
      // Far petals first, so near ones pass in front.
      for (const p of petals) if (p.z < 0.95) draw(p);
      for (const p of petals) if (p.z >= 0.95) draw(p);
    }

    let raf = 0;
    let last = 0;
    let frame = 0;
    let running = false;

    function step(now: number) {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      if (++frame % 45 === 0) measureLedges();
      const t = now / 1000;
      // The wind breathes: a steady drift plus slow gusts that travel across the hero.
      const gust = Math.max(0, Math.sin(t * 0.37) * 0.6 + Math.sin(t * 0.83 + 1.7) * 0.4);
      const handAlive = now - pointer.t < 140;

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const near = handAlive && dx * dx + dy * dy < 150 * 150;

        if (p.perch >= 0) {
          const speed = Math.hypot(pointer.vx, pointer.vy);
          if (now > p.until || (near && speed > 90) || !ledges[p.perch]) {
            if (ledges[p.perch]) ledges[p.perch].n--;
            p.perch = -1;
            p.vy = -rand(40, 110);
            p.vx = near ? pointer.vx * 0.5 : windDir * rand(60, 150);
            p.vr = rand(-4, 4);
          }
          continue;
        }

        const local = Math.sin(t * 0.6 + p.y * 0.006 + p.sway);
        const wind = windDir * (26 + gust * 95 * (0.6 + 0.4 * local)) * p.z;
        p.vx += (wind - p.vx) * dt * 1.6;
        p.vy += (rand(26, 44) * p.z - p.vy) * dt * 1.2;
        if (near) {
          // The hand drags the air with it and pushes petals out of its way.
          const d = Math.max(24, Math.hypot(dx, dy));
          const pull = (1 - d / 150) * 5.5;
          p.vx += (pointer.vx * 0.55 + (dx / d) * 160) * pull * dt;
          p.vy += (pointer.vy * 0.55 + (dy / d) * 160) * pull * dt;
          p.vflip = Math.min(9, p.vflip + 12 * dt);
        } else if (p.vflip > 3.2) {
          p.vflip -= 3 * dt;
        }
        const prevY = p.y;
        p.x += (p.vx + Math.sin(t * 1.7 + p.sway) * 16 * p.z) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.flip += p.vflip * dt;

        // Land on a ledge it has just crossed from above.
        if (p.vy > 0 && p.kind !== 2 && p.z > 0.8) {
          for (let k = 0; k < ledges.length; k++) {
            const g = ledges[k];
            if (prevY <= g.t && p.y > g.t && p.x > g.l && p.x < g.r && g.n < 5 && Math.random() < 0.5) {
              g.n++;
              p.perch = k;
              p.y = g.t - p.size * 0.12;
              p.rot = rand(-0.3, 0.3);
              p.until = now + rand(2600, 7000);
              p.vx = p.vy = 0;
              break;
            }
          }
        }

        if (p.y > h + 40 || p.x < -0.3 * w || p.x > 1.3 * w) petals[i] = spawn();
      }
      pointer.vx *= 0.9;
      pointer.vy *= 0.9;
      paint();
    }

    const start = () => {
      if (running || still) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      const box = host.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      const now = performance.now();
      const dt = Math.max(8, now - pointer.t) / 1000;
      if (now - pointer.t < 120) {
        pointer.vx = pointer.vx * 0.6 + ((x - pointer.x) / dt) * 0.4;
        pointer.vy = pointer.vy * 0.6 + ((y - pointer.y) / dt) * 0.4;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.t = now;
    };

    measure();
    if (still) {
      petals = petals.slice(0, 14);
      paint();
    }
    const resize = new ResizeObserver(() => {
      measure();
      if (still) paint();
    });
    resize.observe(host);
    let visible = true;
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    sight.observe(host);
    const onVisibility = () => (document.hidden || !visible ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    host.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      stop();
      resize.disconnect();
      sight.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" data-h="petals" className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
