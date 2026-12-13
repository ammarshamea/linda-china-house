"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logout } from "@/app/[lang]/admin/actions";
import { useLang } from "@/i18n/client";
import { langLabel, otherLang, switchLangPath } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { CloudPattern, Icon, icons, lacquer } from "./Decor";

const ITEMS = [
  { key: "overview", path: "", icon: icons.home },
  { key: "products", path: "/products", icon: icons.box },
  { key: "categories", path: "/categories", icon: icons.grid },
  { key: "settings", path: "/settings", icon: icons.sliders },
  { key: "theme", path: "/theme", icon: icons.palette },
  { key: "team", path: "/team", icon: icons.users, ownerOnly: true },
] as const;

/** Link to the same dashboard page in the other language (full load: <html dir> changes). */
export function AdminLangSwitch({ dark = false }: { dark?: boolean }) {
  const lang = useLang();
  const path = usePathname();
  const to = otherLang(lang);
  return (
    <a
      href={switchLangPath(path, to)}
      lang={to === "zh" ? "zh-CN" : "ar"}
      className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
        dark ? "bg-white/10 text-white hover:bg-white/20" : "border border-line-strong bg-white text-ink hover:border-red hover:text-red"
      }`}
    >
      <Icon d={icons.language} size={16} />
      {langLabel[to]}
    </a>
  );
}

/** Opens the public site in a new tab, to check changes as visitors see them. */
export function PreviewSiteButton() {
  const lang = useLang();
  return (
    <a
      href={`/${lang}`}
      target="_blank"
      rel="noopener"
      className="inline-flex min-h-10 items-center gap-2 rounded-full border-[1.5px] border-line-strong bg-white px-4 text-sm font-semibold text-ink shadow-sm transition-colors hover:border-red hover:text-red"
    >
      <Icon d={icons.eye} size={17} />
      {admin[lang].nav.preview}
    </a>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  const lang = useLang();
  return (
    <Link href={`/${lang}/admin`} className="flex items-center gap-3 text-white">
      <span className={`grid flex-none place-items-center rounded-full bg-white shadow-[0_0_0_3px_rgba(243,200,107,0.5)] ${compact ? "size-9" : "size-12"}`}>
        <Image src="/brand/logo.svg" alt="" width={compact ? 28 : 38} height={compact ? 28 : 38} />
      </span>
      <span className="flex flex-col leading-tight">
        <span dir="ltr" className={`whitespace-nowrap font-display font-bold ${compact ? "text-[15px]" : "text-base"}`}>
          Linda China House
        </span>
        <span className="text-xs font-semibold text-[#F3C86B]">{admin[lang].title}</span>
      </span>
    </Link>
  );
}

export default function AdminNav({ owner = false }: { owner?: boolean }) {
  const lang = useLang();
  const t = admin[lang].nav;
  const path = usePathname().replace(/\/$/, "");
  const base = `/${lang}/admin`;
  const [open, setOpen] = useState(false);

  const links = ITEMS.filter((it) => owner || !("ownerOnly" in it)).map((it) => {
    const href = base + it.path;
    const on = it.path ? path.startsWith(href) : path === base;
    return (
      <Link
        key={it.key}
        href={href}
        onClick={() => setOpen(false)}
        aria-current={on ? "page" : undefined}
        className={`group relative flex min-h-12 items-center gap-3 rounded-2xl px-4 text-[15px] font-semibold transition-colors ${
          on ? "bg-[#FBF4E6] text-[#7A0A0D] shadow-[0_10px_24px_-14px_rgba(0,0,0,0.6)]" : "text-white/80 hover:bg-white/10 hover:text-white"
        }`}
      >
        <span className={`grid size-8 place-items-center rounded-xl ${on ? "bg-[#C8070A] text-white" : "bg-white/10 text-[#F3C86B] group-hover:bg-white/15"}`}>
          <Icon d={it.icon} size={17} />
        </span>
        {t[it.key]}
        {on && <span aria-hidden="true" className="ms-auto size-1.5 rounded-full bg-[#D4A13C]" />}
      </Link>
    );
  });

  const footer = (
    <div className="flex flex-col gap-1.5 border-t border-white/15 pt-4">
      <a href={`/${lang}`} target="_blank" className="flex min-h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white">
        <Icon d={icons.arrow} size={16} className="-rotate-45 rtl:rotate-[-135deg]" />
        {t.viewSite}
      </a>
      <form action={logout.bind(null, lang)}>
        <button type="submit" className="flex min-h-10 w-full items-center rounded-xl px-4 text-sm font-semibold text-[#FFC9C0] hover:bg-white/10">
          {t.logout}
        </button>
      </form>
    </div>
  );

  return (
    <>
      {/* Phones: lacquer top bar with a menu */}
      <div className={`sticky top-0 z-40 flex items-center justify-between gap-3 overflow-hidden px-4 py-2.5 md:hidden ${lacquer}`}>
        <CloudPattern opacity={0.14} />
        <div className="relative">
          <Brand compact />
        </div>
        <div className="relative flex items-center gap-2">
          <AdminLangSwitch dark />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="admin-menu"
            className="grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <span className="sr-only">{t.menu}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="admin-menu" className={`fixed inset-x-0 top-[57px] z-40 flex flex-col gap-1 overflow-hidden p-3 shadow-2xl md:hidden ${lacquer}`}>
          <CloudPattern opacity={0.12} />
          <div className="relative flex flex-col gap-1">
            {links}
            {footer}
          </div>
        </nav>
      )}

      {/* Desktop: lacquer side bar */}
      <aside className={`fixed inset-y-0 start-0 z-30 hidden w-64 flex-col gap-7 overflow-hidden px-4 py-6 md:flex ${lacquer}`}>
        <CloudPattern opacity={0.12} />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -start-20 size-56 rounded-full border-[22px] border-[#F3C86B]/10" />
        <div className="relative px-1">
          <Brand />
        </div>
        <nav className="relative flex flex-1 flex-col gap-1.5">{links}</nav>
        <div className="relative flex flex-col gap-3">
          <AdminLangSwitch dark />
          {footer}
        </div>
      </aside>
    </>
  );
}
