import Image from "next/image";
import Link from "next/link";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import { Eyebrow } from "./Accent";

// Each photo drifts at its own depth while the panel scrolls past (percent of its height).
const DEPTH = ["5", "-4", "7"];

/*
 * New arrivals panel (the spicy cup noodles). Motion: sparkles stamp in with the eyebrow, the title is
 * unveiled with the signature fire burning beside it (it loops only while on screen), the photos
 * rise like curtains one after another and then drift at different depths.
 */
export default async function NewArrivals() {
  const { lang, products } = await getCatalog();
  const t = home[lang].newArrivals;
  const items = products.filter((p) => p.isNew).slice(0, 3);
  if (!items.length) return null;
  return (
    <section aria-labelledby="home-new" className="mx-auto max-w-[1280px] px-5 pb-4 pt-14 md:px-12 md:pb-8 md:pt-28">
      <div className="relative flex flex-col gap-3.5 overflow-hidden rounded-3xl bg-sand px-5 py-7 md:p-10 lg:flex-row lg:items-center lg:gap-12 lg:rounded-[32px] lg:p-14">
        {/* Text column. On phones its children join the card so the button can sit under the photos. */}
        <div className="contents lg:flex lg:min-w-0 lg:flex-[1_1_380px] lg:flex-col lg:gap-4">
          <div data-reveal="heading" className="flex flex-col gap-3.5 lg:gap-4">
            <span className="flex items-center gap-2 text-[13px] font-semibold text-red md:text-[15px]">
              <span data-r="rule" aria-hidden="true" className="block h-[1.5px] w-6 bg-gold md:w-9" />
              <span data-r="eyebrow" className="inline-flex items-center gap-1.5">
                <AnimatedEmoji name="sparkles" play="once" delay={0.3} className="size-5 md:size-6" />
                <Eyebrow {...t.eyebrow} />
              </span>
            </span>
            <h2 id="home-new" className="font-display text-[26px] font-bold leading-[1.4] md:text-[38px] md:leading-[1.35]">
              <span data-r="title" className="inline-block">
                {t.title}
                {/* Inside the title's line so it stays beside the last word when the title wraps */}
                <span data-r="emoji" className="relative ms-2.5 inline-flex align-middle">
                  <span aria-hidden="true" className="lch-glow absolute -inset-2 rounded-full bg-[radial-gradient(closest-side,rgba(255,150,60,0.45),transparent)]" />
                  <AnimatedEmoji name="fire" play="loop" className="relative size-9 md:size-12" />
                </span>
              </span>
            </h2>
          </div>
          <p data-reveal="fade" className="hidden text-[17px] leading-[1.8] text-body md:block">
            {t.text}
          </p>
          <Link
            href={localePath(lang, "/products")}
            className="lch-press group order-last flex min-h-12 items-center justify-center gap-2 rounded-full bg-red px-[26px] font-semibold text-white hover:bg-red-deep hover:text-white md:self-start lg:order-none"
          >
            {t.cta}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="lch-nudge ltr:rotate-180">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </Link>
        </div>

        <ul data-reveal="cards" className="grid min-w-0 grid-cols-3 gap-2 md:gap-4 lg:flex-[2_1_520px]">
          {items.map((p, i) => (
            <li key={p.id} data-r="item" className={i === 1 ? "md:translate-y-6" : undefined}>
              <Link
                data-r="media"
                href={localePath(lang, `/products/${p.slug}`)}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[14px] md:rounded-[20px]"
              >
                <span data-parallax={DEPTH[i % DEPTH.length]} className="absolute inset-x-0 -inset-y-[9%] block">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(min-width: 1024px) 240px, 30vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06]"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
