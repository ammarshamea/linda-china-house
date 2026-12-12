import Image from "next/image";
import { info } from "@/i18n/messages/info";
import { getCatalog } from "@/i18n/server";
import { fullAddress, mapsSearchUrl, streetName } from "./location";

// Illustrated street map in the brand palette. Purely decorative (no tiles, no API key);
// the real map opens in Google Maps through the link in the corner card.
const xs = [-20, 90, 260, 560, 730, 820];
const ys = [-20, 140, 270, 445, 610, 740, 820];
const MAIN_Y = 445; // Jasmine Street, where the store is
const park = { x0: 260, x1: 560, y0: 445, y1: 610 };

const blocks = xs.slice(0, -1).flatMap((x0, i) =>
  ys.slice(0, -1).map((y0, j) => {
    const x1 = xs[i + 1];
    const y1 = ys[j + 1];
    const padY0 = y0 === MAIN_Y ? 26 : 16;
    const padY1 = y1 === MAIN_Y ? 26 : 16;
    return { key: `${i}-${j}`, x: x0 + 16, y: y0 + padY0, w: x1 - x0 - 32, h: y1 - y0 - padY0 - padY1, isPark: x0 === park.x0 && y0 === park.y0 };
  }),
);

const trees: [number, number, number][] = [
  [300, 490, 13], [330, 520, 10], [295, 565, 12], [520, 488, 12], [490, 520, 9], [525, 570, 13], [355, 578, 9], [460, 582, 10], [410, 492, 8],
];

// The illustration itself is a map, so it keeps the same orientation in both languages;
// only the overlays (compass, info card) follow the reading direction.
export default async function StoreMap({ className = "" }: { className?: string }) {
  const { lang, site } = await getCatalog();
  const t = info[lang];
  return (
    <div id="map" className={`relative scroll-mt-28 overflow-hidden rounded-[22px] bg-[#EFE2D1] md:rounded-[28px] ${className}`}>
      <svg
        viewBox="0 0 800 800"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={t.visit.map.label(site.address, site.landmark)}
        className="absolute inset-0 size-full"
      >
        <rect width="800" height="800" fill="#EFE2D1" />

        {/* City blocks */}
        {blocks.map((b) =>
          b.isPark ? null : <rect key={b.key} x={b.x} y={b.y} width={b.w} height={b.h} rx="12" fill="#F6ECDF" />,
        )}

        {/* Park opposite the store */}
        <rect x={park.x0 + 16} y={park.y0 + 26} width={park.x1 - park.x0 - 32} height={park.y1 - park.y0 - 42} rx="18" fill="#DDE4C6" />
        <path d="M282 590 C 340 540, 400 600, 460 545 S 530 500, 540 485" fill="none" stroke="#EEF1E0" strokeWidth="8" strokeLinecap="round" />
        {trees.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#C6D2A6" />
        ))}

        {/* Side streets */}
        <g stroke="#FBF6EF" strokeWidth="18" strokeLinecap="square">
          {xs.slice(1, -1).map((x) => (
            <line key={`v${x}`} x1={x} y1="-20" x2={x} y2="820" />
          ))}
          {ys.slice(1, -1).filter((y) => y !== MAIN_Y).map((y) => (
            <line key={`h${y}`} x1="-20" y1={y} x2="820" y2={y} />
          ))}
        </g>

        {/* Diagonal avenue */}
        <line x1="-20" y1="600" x2="420" y2="-20" stroke="#FFFFFF" strokeWidth="24" />

        {/* Main street */}
        <line x1="-20" y1={MAIN_Y} x2="820" y2={MAIN_Y} stroke="#FFFFFF" strokeWidth="36" />
        <line x1="-20" y1={MAIN_Y} x2="820" y2={MAIN_Y} stroke="#EADBC8" strokeWidth="2" strokeDasharray="14 12" />

        {/* Store building */}
        <rect x="336" y="352" width="128" height="62" rx="10" fill="#F6D4CB" stroke="#E7AEA2" strokeWidth="2" />

        {/* Labels */}
        <g fontWeight="600" textAnchor="middle">
          <text x="640" y={MAIN_Y + 6} fontSize="17" fill="#8F7A6C">
            {streetName(site)}
          </text>
          <text x="410" y="545" fontSize="16" fill="#6F7F4E">
            {t.visit.map.park}
          </text>
        </g>
      </svg>

      {/* Pin (centered with physical offsets on purpose: it marks a point on the map) */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2">
        <span className="absolute -left-3 -top-3 size-6 animate-ping rounded-full bg-red/30" />
        <span className="absolute -left-[7px] -top-[7px] size-3.5 rounded-full border-2 border-white bg-red shadow" />
        <span className="absolute -top-16 left-0 flex -translate-x-1/2 flex-col items-center drop-shadow-[0_10px_14px_rgba(110,30,20,0.35)]">
          <span className="flex size-14 items-center justify-center rounded-full border-[3px] border-white bg-red">
            <Image src="/brand/logo-white.png" alt="" width={40} height={40} className="size-9 object-contain" />
          </span>
          <span className="-mt-1 h-0 w-0 border-x-[9px] border-t-[12px] border-x-transparent border-t-red" />
        </span>
      </div>

      {/* Compass */}
      <span
        aria-hidden="true"
        className="absolute end-3 top-3 flex size-10 flex-col items-center justify-center rounded-full bg-white/90 text-[11px] font-bold leading-none text-ink shadow-sm md:end-5 md:top-5 md:size-11"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true" className="text-red">
          <path d="M12 2l5 12h-10z" fill="currentColor" />
        </svg>
        N
      </span>

      {/* Info card + Google Maps link */}
      <div className="absolute inset-x-3 bottom-3 flex md:inset-x-6 md:bottom-6">
        <div className="flex items-center gap-4 md:max-w-[440px] md:rounded-[20px] md:bg-white md:p-4 md:shadow-[0_16px_40px_-16px_rgba(40,10,5,0.45)]">
          <div className="hidden min-w-0 flex-1 items-center gap-3 md:flex">
            <Image src="/brand/logo.svg" alt="" width={44} height={44} className="size-11 flex-none object-contain" />
            <div className="flex min-w-0 flex-col">
              <strong dir="ltr" className="text-start font-display text-lg font-bold leading-tight rtl:text-right">
                {site.name}
              </strong>
              <span className="text-sm leading-6 text-body">{fullAddress(site, lang)}</span>
            </div>
          </div>
          <a
            href={mapsSearchUrl(site, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-none items-center gap-2 rounded-full bg-red px-4 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(110,30,20,0.6)] hover:bg-red-deep md:px-5"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
            </svg>
            {t.visit.map.open}
            <span className="sr-only">{t.newWindow}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
