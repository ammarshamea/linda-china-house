// Plum blossom petals drifting down behind a section: a quiet wish for good fortune.
// Pure CSS (compositor-only transforms), a handful of petals, hidden for reduced motion.
// Put it as the first child of a `relative overflow-hidden` section.

const PETALS = [
  { left: "8%", size: 14, dur: 15, delay: -2, drift: 60, spin: 260, tone: "#F2BFC0" },
  { left: "27%", size: 10, dur: 19, delay: -11, drift: -40, spin: -320, tone: "#E8A6A8" },
  { left: "46%", size: 12, dur: 17, delay: -6, drift: 70, spin: 300, tone: "#F5D3CF" },
  { left: "68%", size: 9, dur: 21, delay: -15, drift: -55, spin: -240, tone: "#F2BFC0" },
  { left: "86%", size: 13, dur: 16, delay: -8, drift: 45, spin: 280, tone: "#E8A6A8" },
];

export default function Petals({ className = "", tone }: { className?: string; tone?: string }) {
  return (
    <div data-h="petals" aria-hidden="true" className={`lch-petals pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="lch-petal"
          style={
            {
              left: p.left,
              width: p.size,
              height: p.size,
              "--dur": `${p.dur}s`,
              "--delay": `${p.delay}s`,
              "--drift": `${p.drift}px`,
              "--spin": `${p.spin}deg`,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 20 20" className="size-full">
            <path d="M10 1c4 3 6 7 4.6 11.4C13.5 16 11.6 18.6 10 19c-1.6-.4-3.5-3-4.6-6.6C4 8 6 4 10 1z" fill={tone ?? p.tone} fillOpacity="0.85" />
          </svg>
        </span>
      ))}
    </div>
  );
}
