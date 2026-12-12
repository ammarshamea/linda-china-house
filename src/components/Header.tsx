"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useCatalog, useLang, useTheme } from "@/i18n/client";
import { HeaderDecor } from "@/themes";
import { basePath, langLabel, LANG_STORAGE_KEY, localePath, otherLang, switchLangPath, type Lang } from "@/i18n/config";
import { common } from "@/i18n/messages/common";

const NAV = ["home", "products", "categories", "about", "visit", "contact"] as const;
const PATHS: Record<(typeof NAV)[number], string> = {
  home: "/",
  products: "/products",
  categories: "/categories",
  about: "/about",
  visit: "/visit",
  contact: "/contact",
};

const stripSlash = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

export default function Header() {
  const lang = useLang();
  const { site } = useCatalog();
  const theme = useTheme();
  const t = common[lang];
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-red-deep px-4 py-2 text-center text-[13px] text-white md:text-sm">{t.announcement}</div>
      <header className="sticky top-0 z-40 border-b border-line bg-porcelain/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3 md:gap-6 md:px-12 md:py-4">
          <Link href={localePath(lang)} className="flex min-w-0 items-center gap-2 text-ink sm:gap-3">
            <Image src="/brand/logo.svg" alt={t.logoAlt} width={56} height={56} className="size-10 md:size-14" priority />
            <span className="flex flex-col leading-tight">
              <span dir="ltr" className="whitespace-nowrap font-display text-[17px] font-bold sm:text-lg md:text-[22px]">
                {site.name}
              </span>
              <span className="hidden text-[13px] text-muted md:block">{site.localName}</span>
            </span>
          </Link>

          <nav aria-label={t.nav.label} className="hidden gap-7 text-base font-medium lg:flex">
            <Suspense fallback={<NavLinks lang={lang} path={null} variant="desktop" />}>
              <ActiveNavLinks lang={lang} variant="desktop" />
            </Suspense>
          </nav>

          <div className="flex flex-none items-center gap-2 md:gap-3">
            <Suspense fallback={<LangSwitchLink lang={lang} href={`${basePath}/${otherLang(lang)}`} label={t.nav.switchLanguage} />}>
              <LangSwitch lang={lang} label={t.nav.switchLanguage} />
            </Suspense>
            <Link
              href={localePath(lang, "/visit")}
              className="hidden rounded-full bg-red px-5 py-3 text-[15px] font-semibold text-white hover:bg-red-deep sm:inline-block"
            >
              {t.nav.storeLocation}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              className="flex size-11 items-center justify-center rounded-full border border-line-strong bg-white text-ink lg:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label={t.nav.mobileLabel} className="border-t border-line bg-porcelain px-5 pb-5 lg:hidden">
            <ul className="flex flex-col">
              <Suspense fallback={<NavLinks lang={lang} path={null} variant="mobile" onNavigate={() => setOpen(false)} />}>
                <ActiveNavLinks lang={lang} variant="mobile" onNavigate={() => setOpen(false)} />
              </Suspense>
            </ul>
            <Link
              href={localePath(lang, "/visit")}
              onClick={() => setOpen(false)}
              className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-red font-semibold text-white"
            >
              {t.nav.storeLocation}
            </Link>
          </nav>
        )}
        <HeaderDecor theme={theme} lang={lang} />
      </header>
    </>
  );
}

type NavProps = { lang: Lang; variant: "desktop" | "mobile"; onNavigate?: () => void };

/** The current address is only known per request, so the active link streams in behind Suspense. */
function ActiveNavLinks(props: NavProps) {
  return <NavLinks {...props} path={stripSlash(usePathname())} />;
}

function NavLinks({ lang, path, variant, onNavigate }: NavProps & { path: string | null }) {
  const t = common[lang];
  return NAV.map((key) => {
    const href = localePath(lang, PATHS[key]);
    const on = path !== null && (key === "home" ? path === href : path.startsWith(href));
    if (variant === "desktop")
      return (
        <Link
          key={key}
          href={href}
          aria-current={on ? "page" : undefined}
          className={on ? "border-b-2 border-red pb-1 text-red" : "pb-1 text-ink hover:text-red"}
        >
          {t.nav[key]}
        </Link>
      );
    return (
      <li key={key}>
        <Link
          href={href}
          onClick={onNavigate}
          aria-current={on ? "page" : undefined}
          className={`flex min-h-12 items-center justify-between border-b border-line text-lg font-semibold ${on ? "text-red" : "text-ink"}`}
        >
          {t.nav[key]}
          <span aria-hidden="true" className="text-muted rtl:rotate-180">
            →
          </span>
        </Link>
      </li>
    );
  });
}

/** Link to the same page in the other language. A full page load, because <html lang/dir> changes. */
function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const path = stripSlash(usePathname());
  const query = useSearchParams().toString();
  const target = switchLangPath(path, otherLang(lang));
  return <LangSwitchLink lang={lang} href={`${basePath}${target}${query ? `?${query}` : ""}`} label={label} />;
}

function LangSwitchLink({ lang, href, label }: { lang: Lang; href: string; label: string }) {
  const to = otherLang(lang);
  return (
    <a
      href={href}
      hrefLang={to === "zh" ? "zh-CN" : "ar"}
      lang={to === "zh" ? "zh-CN" : "ar"}
      aria-label={`${label}: ${langLabel[to]}`}
      onClick={() => {
        try {
          localStorage.setItem(LANG_STORAGE_KEY, to);
          document.cookie = `${LANG_STORAGE_KEY}=${to}; path=/; max-age=31536000; samesite=lax`;
        } catch {}
      }}
      className="flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-line-strong bg-white px-3 text-[15px] font-semibold text-ink hover:border-red hover:text-red sm:px-3.5"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className="hidden flex-none sm:block">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
      </svg>
      {langLabel[to]}
    </a>
  );
}
