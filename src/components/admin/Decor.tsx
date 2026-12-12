// Decorative pieces for the dashboard: lacquer-red panels with a cloud (xiangyun) lattice.
import { useId } from "react";

/** Repeating auspicious-cloud and lattice pattern. Fill the parent (which must be `relative`). */
export function CloudPattern({ className = "", opacity = 0.12, color = "#F3C86B" }: { className?: string; opacity?: number; color?: string }) {
  const id = `cloud${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`} style={{ opacity }}>
      <defs>
        <pattern id={id} width="96" height="96" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round">
            {/* cloud curl */}
            <path d="M14 40c0-7 6-12 12-12 4 0 7 2 9 5 2-4 6-6 10-6 7 0 12 5 12 11" />
            <path d="M26 40c0-3 2-5 5-5s5 2 5 5" />
            <path d="M8 46h52" />
            {/* lattice corner */}
            <path d="M66 70h22v22M72 76h10v10M48 0v8M0 48h8" />
            <circle cx="77" cy="81" r="1.6" fill={color} stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Deep lacquer gradient used by the side bar, the sign-in panel and the greeting card. */
export const lacquer = "bg-[radial-gradient(120%_90%_at_100%_0%,#C8161B_0%,#9E0A0D_45%,#5C0608_100%)]";

/** Small square seal with a shop mark, echoing a carved name stamp. */
export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="36" height="36" rx="7" fill="#C8070A" />
      <rect x="5.5" y="5.5" width="29" height="29" rx="4.5" fill="none" stroke="#FBE7C2" strokeWidth="1.6" />
      <path d="M13 12v16h14M20 12v10M27 12v10" fill="none" stroke="#FBE7C2" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Round line icons used across the dashboard (24px grid, current colour). */
export const icons = {
  box: "M4 7.5 12 3l8 4.5v9L12 21l-8-4.5zM4 7.5l8 4.5 8-4.5M12 12v9",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  check: "M5 12.5 10 17 19 7",
  alert: "M12 3 2.5 20h19zM12 10v4.5M12 17.5v.2",
  image: "M4 5h16v14H4zM4 15l4.5-4.5 4 4 3-3L20 16M15.5 9.2v.1",
  language: "M4 6h9M8.5 4v2c0 4-2 7-5 8.5M6 10c1.5 2.5 4 4 6.5 4.5M13 20l4-9 4 9M14.5 17h5",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5V12l3 2",
  spark: "M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  plus: "M12 5v14M5 12h14",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2.5 20.5c.6-3.4 3.3-5.5 6.5-5.5s5.9 2.1 6.5 5.5M16 3.3a4 4 0 0 1 0 7.4M18.5 15.3c1.7.8 2.8 2.6 3 5.2",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  eyeOff: "M3 3l18 18M10.6 6.1A9.7 9.7 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-2.9 3.6M6.6 7.6A16.6 16.6 0 0 0 2.5 12S6 18 12 18c1.6 0 3-.4 4.3-1M9.9 9.9a3 3 0 0 0 4.2 4.2",
  home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  sliders: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4",
  palette: "M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8zM7.5 11.5v.1M10 7.5v.1M14.5 7.5v.1",
} as const;

export function Icon({ d, size = 20, className = "", strokeWidth = 1.8 }: { d: string; size?: number; className?: string; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${className}`}>
      <path d={d} />
    </svg>
  );
}
