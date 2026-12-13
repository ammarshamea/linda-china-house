import { home } from "@/i18n/messages/home";
import { getLang } from "@/i18n/server";
import ValueMark from "@/components/ValueMark";
import { features } from "./content";

export default async function Features() {
  const lang = await getLang();
  const t = home[lang].features;
  return (
    <section aria-label={t.label} className="border-b border-line bg-white">
      <ul data-reveal="stamps" className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-3 gap-y-[18px] px-5 py-6 md:gap-6 md:px-12 md:py-8 lg:grid-cols-4">
        {features.map((f) => (
          <li key={f.key} data-r="item" className="flex items-center gap-2.5 md:gap-3.5">
            <span
              data-r="seal"
              aria-hidden="true"
              className="flex size-10 flex-none items-center justify-center rounded-full bg-red-soft font-display text-lg font-bold text-red md:size-12 md:text-[22px]"
            >
              <ValueMark kind={f.icon} lang={lang} />
            </span>
            <span data-r="text" className="flex flex-col gap-0.5">
              <strong className="text-sm leading-snug md:text-base">{t[f.key].title}</strong>
              <span className="hidden text-sm text-muted md:block">{t[f.key].text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
