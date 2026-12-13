import Image from "next/image";
import Link from "next/link";
import { localePath } from "@/i18n/config";
import { common } from "@/i18n/messages/common";
import { seo } from "@/i18n/messages/seo";
import { getCatalog } from "@/i18n/server";

export default async function Footer() {
  const { lang, site } = await getCatalog();
  const t = common[lang];
  const nav = t.nav;
  const links = seo[lang].links;
  return (
    <footer className="bg-night text-[#EADBC8]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-10 px-5 pb-8 pt-14 md:px-12 md:pt-16">
        <div className="flex max-w-[380px] flex-[1_1_320px] flex-col gap-4">
          <div className="flex items-center gap-3">
            <Image src="/brand/logo-white.png" alt="" width={52} height={52} className="size-12 object-contain" />
            <span dir="ltr" className="font-display text-[22px] font-bold text-white">
              {site.name}
            </span>
          </div>
          <p className="text-[15px] leading-8 text-night-text">{site.tagline}</p>
          <p className="text-sm leading-7 text-night-text">
            {site.address}
            {lang === "ar" ? "، " : "，"}
            {site.area}
            <br />
            <a href={site.phoneHref} dir="ltr" className="inline-flex min-h-8 items-center text-white hover:underline">
              {site.phoneIntl}
            </a>
          </p>
        </div>
        <nav aria-label={t.footer.linksLabel} className="flex flex-wrap gap-16 text-[15px]">
          <div className="flex flex-col gap-3">
            <strong className="text-white">{t.footer.store}</strong>
            <Link href={localePath(lang, "/products")} className="text-night-text hover:text-white">{nav.products}</Link>
            <Link href={localePath(lang, "/categories")} className="text-night-text hover:text-white">{nav.categories}</Link>
            <Link href={localePath(lang, "/about")} className="text-night-text hover:text-white">{nav.about}</Link>
          </div>
          <div className="flex flex-col gap-3">
            <strong className="text-white">{t.footer.contact}</strong>
            <Link href={localePath(lang, "/visit")} className="text-night-text hover:text-white">{nav.visit}</Link>
            <Link href={localePath(lang, "/contact")} className="text-night-text hover:text-white">{nav.contact}</Link>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-night-text hover:text-white">
              {links.whatsapp}
            </a>
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="text-night-text hover:text-white">
              {links.map}
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-night-text hover:text-white">
              {t.footer.instagram}
            </a>
          </div>
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-3 border-t border-[#4A3530] px-5 pb-7 pt-5 text-[13px] text-[#B5A090] md:px-12">
        <span>
          © 2026 {site.name}. {t.footer.rights}
        </span>
        <span className="flex flex-wrap gap-x-3 gap-y-1">
          <span>{t.footer.welcome}</span>
          {/* Attribution required by the CC BY 4.0 license of the animated emoji */}
          <span>
            <a href="https://googlefonts.github.io/noto-emoji-animation/" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-white hover:underline">
              {t.footer.emojiCredit}
            </a>
            {" · "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-white hover:underline">
              {t.footer.license}
            </a>
          </span>
        </span>
      </div>
    </footer>
  );
}
