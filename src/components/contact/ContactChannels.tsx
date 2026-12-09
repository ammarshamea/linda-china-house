import { site, whatsappLink } from "@/lib/data";

type Channel = {
  title: string;
  note: string;
  value: string;
  cta: string;
  href: string;
  external: boolean;
  primary: boolean;
  icon: string;
};

const channels: Channel[] = [
  {
    title: "واتساب",
    note: "الأسرع للرد على الاستفسارات",
    value: site.whatsapp,
    cta: "راسلنا على واتساب",
    href: whatsappLink(),
    external: true,
    primary: true,
    icon: "M4 20l1.3-3.9A8 8 0 1 1 8 19z",
  },
  {
    title: "اتصل بنا",
    note: "خلال ساعات العمل",
    value: site.phone,
    cta: "اتصل الآن",
    href: site.phoneHref,
    external: false,
    primary: false,
    icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  },
  {
    title: "إنستغرام",
    note: "جديد الرفوف والعروض أولاً بأول",
    value: site.instagram,
    cta: "تابعنا",
    href: site.instagramUrl,
    external: true,
    primary: false,
    icon: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01",
  },
];

/**
 * Each channel is one link: a compact row on phones, a tall card with a button-styled
 * call to action from md up.
 */
export default function ContactChannels() {
  return (
    <ul className="grid gap-3 md:grid-cols-3 md:gap-6">
      {channels.map((ch) => (
        <li key={ch.title}>
          <a
            href={ch.href}
            {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex h-full items-center gap-3.5 rounded-[20px] border border-line bg-white px-4 py-3.5 text-ink transition-colors hover:border-red md:flex-col md:items-start md:gap-4 md:rounded-[28px] md:p-7"
          >
            <span
              className={`flex size-[46px] flex-none items-center justify-center rounded-full md:size-14 ${
                ch.primary ? "bg-red text-white md:bg-red-soft md:text-red" : "bg-red-soft text-red"
              }`}
            >
              <svg className="size-[22px] md:size-[26px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={ch.icon} />
              </svg>
            </span>

            <span className="flex min-w-0 flex-1 flex-col gap-px md:flex-none md:gap-4">
              <span className="flex flex-col gap-1">
                <strong className="text-base md:font-display md:text-2xl">{ch.title}</strong>
                <span className="hidden text-[15px] text-muted md:block">{ch.note}</span>
              </span>
              <span dir="ltr" className="block text-right text-sm text-muted md:text-lg md:font-bold md:text-ink">
                {ch.value}
              </span>
            </span>

            <span
              className={`hidden min-h-[46px] items-center rounded-full border-[1.5px] px-[22px] text-[15px] font-semibold md:mt-auto md:inline-flex ${
                ch.primary
                  ? "border-red bg-red text-white group-hover:border-red-deep group-hover:bg-red-deep"
                  : "border-ink bg-white text-ink group-hover:border-red group-hover:text-red"
              }`}
            >
              {ch.cta}
            </span>

            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-red md:hidden">
              <path d="M15 6l-6 6 6 6" />
            </svg>
            {ch.external && <span className="sr-only">(يفتح في نافذة جديدة)</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
