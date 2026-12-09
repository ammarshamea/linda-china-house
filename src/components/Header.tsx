"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/data";

export const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/categories", label: "الفئات" },
  { href: "/about", label: "من نحن" },
  { href: "/visit", label: "زورونا" },
  { href: "/contact", label: "تواصل معنا" },
];

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-red-deep px-4 py-2 text-center text-[13px] text-white md:text-sm">
        أهلاً بكم في {site.name} · 欢迎光临 · سناك ومنتجات صينية أصلية
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-porcelain/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 py-3 md:px-12 md:py-4">
          <Link href="/" className="flex items-center gap-3 text-ink">
            <Image src="/brand/logo.svg" alt={`شعار ${site.name}`} width={56} height={56} className="size-10 md:size-14" priority />
            <span className="flex flex-col leading-tight">
              <span dir="ltr" className="font-display text-lg font-bold md:text-[22px]">
                {site.name}
              </span>
              <span className="hidden text-[13px] text-muted md:block">{site.nameAr}</span>
            </span>
          </Link>

          <nav aria-label="القائمة الرئيسية" className="hidden gap-7 text-base font-medium lg:flex">
            {navLinks.map((l) => {
              const on = isActive(path, l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={on ? "page" : undefined}
                  className={on ? "border-b-2 border-red pb-1 text-red" : "pb-1 text-ink hover:text-red"}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/visit"
              className="hidden rounded-full bg-red px-5 py-3 text-[15px] font-semibold text-white hover:bg-red-deep sm:inline-block"
            >
              موقع المتجر
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              className="flex size-11 items-center justify-center rounded-full border border-line-strong bg-white text-ink lg:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="قائمة الجوال" className="border-t border-line bg-porcelain px-5 pb-5 lg:hidden">
            <ul className="flex flex-col">
              {navLinks.map((l) => {
                const on = isActive(path, l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={on ? "page" : undefined}
                      className={`flex min-h-12 items-center justify-between border-b border-line text-lg font-semibold ${on ? "text-red" : "text-ink"}`}
                    >
                      {l.label}
                      <span aria-hidden="true" className="text-muted">←</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/visit" onClick={() => setOpen(false)} className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-red font-semibold text-white">
              موقع المتجر
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
