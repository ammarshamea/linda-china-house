import Image from "next/image";
import Link from "next/link";
import HeroMotion from "@/components/motion/HeroMotion";
import PetalField from "@/components/motion/PetalField";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import HeroGate from "./HeroGate";

/*
 * The home hero, drawn entirely in code (no backdrop picture):
 *   - a moon gate the store's favourites pass through, ringed in gold, with ripples of gold around it;
 *   - a sky of petals on a canvas that ride the wind, follow the hand and land on the headline;
 *   - a lacquer ledge where the store's numbers roll into place like a shop counter;
 *   - red silk that never stops moving along the bottom edge.
 * Motion is in components/motion/HeroMotion (entrance, parallax) and globals.css (lch-hero-*).
 */

/** One sheet of silk: a smooth wave that repeats every 720 units, so it can slide forever. */
function wave(amp: number, phase: number, base: number, second = 0.35) {
  const pts: string[] = [];
  for (let x = 0; x <= 2880; x += 24) {
    const a = (x / 720) * Math.PI * 2;
    const y = base - Math.sin(a + phase) * amp - Math.sin(a * 2 + phase * 1.7) * amp * second;
    pts.push(`${x} ${Math.round(y * 10) / 10}`);
  }
  return `M${pts.join("L")}`;
}
const SILK = [
  { d: wave(26, 0.4, 78), fill: "#7E0609", edge: null, speed: "46s", opacity: 0.9 },
  { d: wave(34, 2.1, 104), fill: "#C8070A", edge: "#E9B85A", speed: "31s", opacity: 1 },
  { d: wave(22, 4.4, 138, 0.5), fill: "#A1080C", edge: null, speed: "22s", opacity: 1 },
];

function Silk() {
  return (
    <div data-h="silk" aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[96px] md:h-[150px] lg:h-[176px]">
      {SILK.map((s, i) => (
        <svg key={i} viewBox="0 0 2880 200" preserveAspectRatio="none" className="lch-hero-silk absolute bottom-0 left-0 h-full w-[200%] max-md:w-[400%]" style={{ animationDuration: s.speed, opacity: s.opacity }}>
          <path d={`${s.d}V200H0Z`} fill={s.fill} />
          {s.edge && <path d={s.d} fill="none" stroke={s.edge} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />}
        </svg>
      ))}
    </div>
  );
}

/** A number whose digits roll into place, like the counter on a shop till. */
function Roll({ value }: { value: string }) {
  let n = 0;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" dir="ltr" className="inline-flex">
        {Array.from(value).map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={i} className="lch-roll" style={{ "--d": Number(ch), "--i": n++ } as React.CSSProperties}>
              <span>
                {Array.from("0123456789").map((d) => (
                  <i key={d}>{d}</i>
                ))}
              </span>
            </span>
          ) : (
            <span key={i}>{ch}</span>
          ),
        )}
      </span>
    </>
  );
}

export default async function Hero() {
  const { lang, categories, products } = await getCatalog();
  const t = home[lang].hero;
  // The gate shows the most requested products first, then featured ones.
  const picks = [...products.filter((p) => p.bestSeller), ...products.filter((p) => p.featured), ...products]
    .filter((p, i, all) => !p.image.endsWith("placeholder.svg") && all.findIndex((x) => x.id === p.id) === i)
    .slice(0, 5)
    .map((p) => ({ name: p.name, image: p.image, href: localePath(lang, `/products/${p.slug}`) }));
  const stats = [
    { value: String(products.length), label: t.stats.products },
    { value: String(categories.length), label: t.stats.categories },
    { value: "100%", label: t.stats.original },
  ];
  // Where a petal can land on a headline line: the top of the letters, not of the line box.
  const perch = lang === "ar" ? "0.24" : "0.12";

  return (
    <HeroMotion className="lch-hero relative isolate overflow-hidden bg-linear-to-b from-[#FCF5EC] to-[#F3E1CC]">
      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col gap-7 px-5 pb-[132px] pt-9 md:px-12 md:pb-[200px] md:pt-14 lg:flex-row lg:items-center lg:gap-12 lg:pb-[236px] lg:pt-[72px]">
        {/* Text column. On phones its children join the outer column so the gate can sit between them. */}
        <div className="contents lg:flex lg:min-w-0 lg:flex-[1.08] lg:flex-col lg:gap-8">
          <div className="order-1 flex flex-col gap-5 lg:order-none lg:gap-7">
            <h1 className="font-display text-[40px] font-bold leading-[1.24] md:text-[58px] lg:text-[clamp(56px,5vw,72px)]">
              <span data-h="line" data-perch={perch} className="block w-fit">
                {t.title}
              </span>
              <span data-h="line" data-perch={perch} className="block w-fit text-red">
                {t.titleHighlight}
              </span>
            </h1>
            <p data-h="lead" className="max-w-[540px] text-base leading-[1.85] text-body md:text-[19px]">
              {t.leadLong}
            </p>
          </div>

          <div className="order-3 flex flex-col gap-2.5 md:flex-row md:flex-wrap md:gap-3.5 lg:order-none">
            <span data-h="cta" data-magnetic className="flex">
              <Link
                href={localePath(lang, "/products")}
                className="lch-press group flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-red px-8 text-base font-semibold text-white shadow-[0_16px_30px_-14px_rgba(200,7,10,0.85)] hover:bg-red-deep hover:text-white md:w-auto md:text-[17px]"
              >
                {t.browse}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="lch-nudge hidden md:block ltr:rotate-180">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </Link>
            </span>
            <span data-h="cta" className="flex">
              <a
                href="#visit"
                className="lch-press flex min-h-[54px] w-full items-center justify-center rounded-full border-[1.5px] border-ink px-7 text-base font-semibold text-ink hover:bg-ink hover:text-white md:w-auto md:text-[17px]"
              >
                {t.visit}
              </a>
            </span>
          </div>

          {/* The counter: a lacquer ledge the numbers roll onto. Petals land on its top edge. */}
          <dl data-h="ledge" data-perch="0" className="lch-hero-ledge order-4 grid max-w-[540px] grid-cols-3 lg:order-none">
            {stats.map((s) => (
              <div key={s.label} data-h="stat" className="flex flex-col-reverse items-center gap-1.5 px-2 py-4 text-center md:px-4 md:py-5">
                <dt className="text-[12px] leading-snug text-white/70 md:text-[14px]">{s.label}</dt>
                <dd className="font-display text-[28px] font-bold leading-none tabular-nums text-[#F6D47C] md:text-[40px]">
                  <Roll value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The moon gate. */}
        {picks.length > 0 && (
          <div className="relative order-2 flex justify-center py-6 lg:order-none lg:min-w-0 lg:flex-[0.92] lg:py-0">
            <div data-h="photo-wrap" className="relative aspect-square w-[min(74vw,310px)] md:w-[400px] lg:w-[min(38vw,500px)]">
              {/* Warm light behind the gate, and ripples of gold spreading from it. */}
              <div aria-hidden="true" className="absolute -inset-[34%] rounded-full bg-[radial-gradient(closest-side,rgba(255,236,200,0.95),rgba(246,205,150,0.35)_55%,transparent)]" />
              {[
                { size: 124, depth: "0.25", o: 0.5 },
                { size: 152, depth: "0.5", o: 0.3 },
                { size: 186, depth: "0.8", o: 0.16 },
              ].map((r, i) => (
                <div key={r.size} data-depth={r.depth} aria-hidden="true" className="absolute left-1/2 top-1/2" style={{ width: `${r.size}%`, height: `${r.size}%`, marginLeft: `-${r.size / 2}%`, marginTop: `-${r.size / 2}%` }}>
                  <span data-h="ripple" className="lch-hero-ripple block size-full rounded-full border border-[#B8862F]" style={{ opacity: r.o, animationDelay: `${i * -2.3}s` }} />
                </div>
              ))}
              <div data-depth="0.35" aria-hidden="true" className="absolute -inset-[3.2%]">
                <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" fill="none">
                  <circle data-h="ring" cx="50" cy="50" r="49" pathLength={1} className="lch-draw" stroke="#B8862F" strokeWidth="0.9" />
                </svg>
                <svg data-h="orbit" viewBox="0 0 100 100" className="absolute -inset-[6%] size-[112%] overflow-visible" fill="none">
                  <circle cx="50" cy="50" r="49" stroke="#B8862F" strokeOpacity="0.5" strokeWidth="0.3" strokeDasharray="0.6 2.4" />
                  {[0, 90, 180, 270].map((a) => (
                    <circle key={a} cx={50 + Math.round(49 * Math.cos((a * Math.PI) / 180))} cy={50 + Math.round(49 * Math.sin((a * Math.PI) / 180))} r="1" fill="#C8070A" />
                  ))}
                </svg>
              </div>
              <div data-depth="0.35" className="absolute inset-0">
                <HeroGate items={picks} />
              </div>
              <div data-depth="0.9" aria-hidden="true" className="absolute bottom-0 -inset-e-2.5 lg:bottom-3 lg:-inset-e-3">
                <div data-h="seal" className="flex size-[76px] items-center justify-center rounded-full bg-white shadow-[0_14px_30px_-12px_rgba(110,30,20,0.5)] lg:size-[116px]">
                  <Image src="/brand/logo.svg" alt="" width={84} height={84} className="size-14 object-contain lg:size-[84px]" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Silk />
      <PetalField className="z-20" />
    </HeroMotion>
  );
}
