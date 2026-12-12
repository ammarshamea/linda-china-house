"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logout } from "@/app/[lang]/admin/actions";
import { useLang } from "@/i18n/client";
import { langLabel, otherLang, switchLangPath } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";

const ITEMS = [
  { key: "overview", path: "", icon: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
  { key: "products", path: "/products", icon: "M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10" },
  { key: "categories", path: "/categories", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { key: "settings", path: "/settings", icon: "M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4" },
  { key: "theme", path: "/theme", icon: "M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" },
] as const;

/** Link to the same dashboard page in the other language (full load: <html dir> changes). */
export function AdminLangSwitch() {
  const lang = useLang();
  const path = usePathname();
  const to = otherLang(lang);
  return (
    <a
      href={switchLangPath(path, to)}
      lang={to === "zh" ? "zh-CN" : "ar"}
      className="inline-flex min-h-10 items-center rounded-full border border-line-strong bg-white px-4 text-sm font-semibold text-ink hover:border-red hover:text-red"
    >
      {langLabel[to]}
    </a>
  );
}

export default function AdminNav() {
  const lang = useLang();
  const t = admin[lang].nav;
  const path = usePathname().replace(/\/$/, "");
  const base = `/${lang}/admin`;
  const [open, setOpen] = useState(false);

  const links = ITEMS.map((it) => {
    const href = base + it.path;
    const on = it.path ? path.startsWith(href) : path === base;
    return (
      <Link
        key={it.key}
        href={href}
        onClick={() => setOpen(false)}
        aria-current={on ? "page" : undefined}
        className={`flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-[15px] font-semibold transition-colors ${
          on ? "bg-red text-white" : "text-body hover:bg-black/5 hover:text-ink"
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d={it.icon} />
        </svg>
        {t[it.key]}
      </Link>
    );
  });

  const footer = (
    <div className="flex flex-col gap-2 border-t border-line pt-4">
      <a href={`/${lang}`} target="_blank" className="flex min-h-10 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold text-body hover:bg-black/5">
        {t.viewSite} ↗
      </a>
      <form action={logout.bind(null, lang)}>
        <button type="submit" className="flex min-h-10 w-full items-center rounded-xl px-3.5 text-sm font-semibold text-red-deep hover:bg-red-soft">
          {t.logout}
        </button>
      </form>
    </div>
  );

  return (
    <>
      {/* Phones: top bar with a menu */}
      <div className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-line bg-white/95 px-4 py-2.5 backdrop-blur md:hidden">
        <Link href={base} className="flex items-center gap-2 font-display font-bold">
          <Image src="/brand/logo.svg" alt="" width={32} height={32} />
          {admin[lang].title}
        </Link>
        <div className="flex items-center gap-2">
          <AdminLangSwitch />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="admin-menu"
            className="flex size-10 items-center justify-center rounded-full border border-line-strong bg-white"
          >
            <span className="sr-only">{t.menu}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="admin-menu" className="fixed inset-x-0 top-[61px] z-40 flex flex-col gap-1 border-b border-line bg-white p-3 shadow-lg md:hidden">
          {links}
          {footer}
        </nav>
      )}

      {/* Desktop: side bar */}
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 flex-col gap-6 border-e border-line bg-white px-4 py-6 md:flex">
        <Link href={base} className="flex items-center gap-2.5 px-2 font-display text-lg font-bold">
          <Image src="/brand/logo.svg" alt="" width={40} height={40} />
          <span className="flex flex-col leading-tight">
            <span dir="ltr">Linda China House</span>
            <span className="text-xs font-semibold text-muted">{admin[lang].title}</span>
          </span>
        </Link>
        <nav className="flex flex-1 flex-col gap-1">{links}</nav>
        <AdminLangSwitch />
        {footer}
      </aside>
    </>
  );
}
