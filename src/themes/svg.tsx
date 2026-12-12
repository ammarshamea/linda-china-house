import { useId, type ReactNode, type SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children" | "width" | "height"> & {
  /** Rendered width and height (px number or any CSS length). A `size-*` class wins over it. Default 64. */
  size?: number | string;
  className?: string;
};

/**
 * Unique, URL-safe ids for gradients, clip paths and patterns. Built on React `useId`,
 * which works in Server and Client Components alike and matches across hydration.
 */
export function useSvgIds() {
  const base = `lch${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const id = (name: string) => `${base}-${name}`;
  const url = (name: string) => `url(#${base}-${name})`;
  return { id, url };
}

/** Decorative SVG root: hidden from assistive tech, sized by `size` or by CSS. */
export function Svg({
  size = 64,
  viewBox = "0 0 64 64",
  children,
  ...rest
}: IconProps & { viewBox?: string; children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Gradient stop list: [offset 0..1, color, opacity?]. */
export type Stop = readonly [number, string, number?];

function stops(list: readonly Stop[]) {
  return list.map(([offset, color, opacity], i) => (
    <stop key={i} offset={offset} stopColor={color} stopOpacity={opacity} />
  ));
}

/** Linear gradient. Vertical by default (top to bottom); `dir="h"` runs left to right. */
export function Lin({ id, s, dir = "v" }: { id: string; s: readonly Stop[]; dir?: "v" | "h" | "d" }) {
  const end = dir === "v" ? { x2: 0, y2: 1 } : dir === "h" ? { x2: 1, y2: 0 } : { x2: 1, y2: 1 };
  return (
    <linearGradient id={id} x1="0" y1="0" {...end}>
      {stops(s)}
    </linearGradient>
  );
}

/** Radial gradient, light source up-left by default. */
export function Rad({ id, s, cx = 0.36, cy = 0.32, r = 0.75 }: { id: string; s: readonly Stop[]; cx?: number; cy?: number; r?: number }) {
  return (
    <radialGradient id={id} cx={cx} cy={cy} r={r}>
      {stops(s)}
    </radialGradient>
  );
}

/** Round to 2 decimals so generated geometry stays short and stable between server and client. */
export const r2 = (n: number) => Math.round(n * 100) / 100;

/** Point on a circle, angle in degrees (0 = up, clockwise). */
export function polar(cx: number, cy: number, radius: number, deg: number): [number, number] {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r2(cx + radius * Math.cos(a)), r2(cy + radius * Math.sin(a))];
}

const SPARKLE = "M0-4C.35-.35.35-.35 4 0 .35.35.35.35 0 4-.35.35-.35.35-4 0-.35-.35-.35-.35 0-4Z";

/** Four-point twinkle centred on (x, y), for use inside an SVG. */
export function Sparkle({ x, y, s = 1, fill = "#fff", opacity = 1 }: { x: number; y: number; s?: number; fill?: string; opacity?: number }) {
  return <path d={SPARKLE} transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={opacity} />;
}
