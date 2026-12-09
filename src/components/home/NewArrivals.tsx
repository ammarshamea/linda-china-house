import Image from "next/image";
import Link from "next/link";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import { img } from "@/lib/data";
import { Eyebrow } from "./Accent";
import { newArrivalCategory, newArrivalIds } from "./content";

export default async function NewArrivals() {
  const { lang, productById } = await getCatalog();
  const t = home[lang].newArrivals;
  return (
    <section aria-labelledby="home-new" className="mx-auto max-w-[1280px] px-5 pb-4 pt-14 md:px-12 md:pb-8 md:pt-28">
      <div className="flex flex-col gap-3.5 rounded-3xl bg-sand px-5 py-7 md:p-10 lg:flex-row lg:items-center lg:gap-12 lg:rounded-[32px] lg:p-14">
        {/* Text column. On phones its children join the card so the button can sit under the photos. */}
        <div className="contents lg:flex lg:min-w-0 lg:flex-[1_1_380px] lg:flex-col lg:gap-4">
          <span className="text-[13px] font-semibold text-red md:text-[15px]">
            <Eyebrow lang={lang} {...t.eyebrow} />
          </span>
          <h2 id="home-new" className="font-display text-[26px] font-bold leading-[1.4] md:text-[38px] md:leading-[1.35]">
            {t.title}
          </h2>
          <p className="hidden text-[17px] leading-[1.8] text-body md:block">{t.text}</p>
          <Link
            href={localePath(lang, `/products?category=${newArrivalCategory}`)}
            className="order-last flex min-h-12 items-center justify-center rounded-full bg-red px-[26px] font-semibold text-white hover:bg-red-deep hover:text-white md:self-start lg:order-none"
          >
            {t.cta}
          </Link>
        </div>

        <ul className="grid min-w-0 grid-cols-3 gap-2 md:gap-4 lg:flex-[2_1_520px]">
          {newArrivalIds.map((id) => {
            const p = productById(id);
            return (
              <li key={id}>
                <Link
                  href={localePath(lang, `/products/${p.slug}`)}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-[14px] md:rounded-[20px]"
                >
                  <Image
                    src={img(id)}
                    alt={p.name}
                    fill
                    sizes="(min-width: 1024px) 240px, 30vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
