import Image from "next/image";
import Link from "next/link";
import { CloudPattern, Icon, icons, lacquer } from "@/components/admin/Decor";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCategories, adminProducts, adminSettings } from "@/lib/admin/data";
import { mediaUrl } from "@/lib/catalog";
import { isOpenAt, resolveTheme, STORE_TIME_ZONE, storeToday } from "@/lib/store-settings";
import { ChristmasIcons, CnyIcons } from "@/themes";
import { themes } from "@/themes/registry";
import type { ThemeId } from "@/themes/types";

function ThemeArt({ theme }: { theme: ThemeId }) {
  if (theme === "christmas") return <ChristmasIcons.Tree size={76} />;
  if (theme === "cny") return <CnyIcons.Lantern size={70} className="lch-sway" />;
  return <Image src="/brand/logo.svg" alt="" width={64} height={64} className="rounded-full bg-white p-1" />;
}

export default async function Overview() {
  const lang = await getLang();
  const t = admin[lang];
  const o = t.overview;
  const db = await requireAdmin(lang);
  const [products, categories, settings] = await Promise.all([adminProducts(db), adminCategories(db), adminSettings(db)]);

  const now = new Date();
  const hour = Number(new Intl.DateTimeFormat("en-US", { timeZone: STORE_TIME_ZONE, hour: "numeric", hourCycle: "h23" }).format(now));
  const greeting = hour < 12 ? o.morning : hour < 17 ? o.afternoon : o.evening;
  const dateText = new Intl.DateTimeFormat(lang === "ar" ? "ar-SY-u-nu-latn" : "zh-CN", {
    timeZone: STORE_TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(now);
  const open = isOpenAt(settings.hours, now);
  const theme = resolveTheme(settings.theme, storeToday());

  const name = (p: { name_ar: string; name_zh: string }) => (lang === "ar" ? p.name_ar : p.name_zh) || p.name_ar || p.name_zh;
  const inStock = products.filter((p) => p.in_stock).length;
  const share = products.length ? Math.round((inStock / products.length) * 100) : 0;
  const base = `/${lang}/admin`;

  const attention = products
    .map((p) => ({
      p,
      tags: [
        !p.in_stock && t.products.soldOut,
        p.images.length === 0 && o.noImage,
        (!p.name_ar || !p.name_zh || !p.desc_ar || !p.desc_zh) && o.missingText,
      ].filter(Boolean) as string[],
    }))
    .filter((x) => x.tags.length);

  const maxCount = Math.max(1, ...categories.map((c) => c.count));
  const featured = products.filter((p) => p.featured);
  const homeRows = [
    { label: o.featured, count: featured.length, items: featured },
    { label: o.isNew, count: products.filter((p) => p.is_new).length, items: products.filter((p) => p.is_new) },
    { label: o.bestSeller, count: products.filter((p) => p.best_seller).length, items: products.filter((p) => p.best_seller) },
  ];

  const stats = [
    { value: products.length, label: o.products, icon: icons.box, tone: "bg-[#FBE3E1] text-[#9E0A0D]", href: `${base}/products` },
    { value: categories.length, label: o.categories, icon: icons.grid, tone: "bg-[#FBF1DD] text-[#8A6216]", href: `${base}/categories` },
    { value: inStock, label: o.inStock, icon: icons.check, tone: "bg-[#E3F1E7] text-[#1F6B3A]", href: `${base}/products` },
    { value: products.length - inStock, label: o.soldOut, icon: icons.alert, tone: "bg-[#F1ECE6] text-[#6B5A4A]", href: `${base}/products` },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Greeting */}
      <section className={`relative overflow-hidden rounded-[32px] px-6 py-7 text-white shadow-[0_30px_60px_-30px_rgba(92,6,8,0.7)] md:px-10 md:py-9 ${lacquer}`}>
        <CloudPattern opacity={0.14} />
        <div aria-hidden="true" className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full border-[26px] border-[#F3C86B]/15" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-[#F3C86B]">{dateText}</p>
            <h1 className="font-display text-[34px] font-bold leading-tight md:text-[44px]">{greeting}</h1>
            <p className="max-w-md text-[15px] leading-7 text-white/80">{o.text}</p>
            <div className="mt-1 flex flex-wrap gap-2.5">
              <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ${open ? "bg-[#E3F1E7] text-[#1F6B3A]" : "bg-white/15 text-white"}`}>
                <span className={`size-2 rounded-full ${open ? "animate-pulse bg-[#1F8A4C]" : "bg-white/60"}`} />
                {open ? o.openNow : o.closedNow}
              </span>
              <Link href={`${base}/settings`} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold hover:bg-white/20">
                <Icon d={icons.clock} size={15} />
                {o.editSettings}
              </Link>
            </div>
          </div>
          <Link
            href={`${base}/theme`}
            className="group flex items-center gap-4 self-start rounded-3xl bg-[#FBF4E6] p-4 pe-6 text-ink shadow-[0_18px_30px_-18px_rgba(0,0,0,0.6)] transition-transform hover:-translate-y-0.5 md:self-auto"
          >
            <span className="grid size-20 place-items-center rounded-2xl" style={{ background: `${themes[theme].swatch}22` }}>
              <ThemeArt theme={theme} />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[13px] font-semibold text-muted">{o.theme}</span>
              <strong className="font-display text-xl">{themes[theme].label[lang]}</strong>
              <span className="text-[13px] font-semibold text-red group-hover:underline">{o.changeTheme}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 md:gap-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="group flex flex-col gap-3 rounded-3xl border border-line bg-white p-5 shadow-[0_18px_40px_-34px_rgba(92,6,8,0.35)] transition-all hover:-translate-y-0.5 hover:border-red/40">
            <span className={`grid size-11 place-items-center rounded-2xl ${s.tone}`}>
              <Icon d={s.icon} size={20} />
            </span>
            <span className="font-display text-[38px] font-bold leading-none" dir="ltr">
              {s.value}
            </span>
            <span className="text-sm font-semibold text-muted">{s.label}</span>
          </Link>
        ))}
      </div>

      {/* Quick actions + stock share */}
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_1.3fr] md:gap-4">
        <Link href={`${base}/products/new`} className="flex items-center gap-3 rounded-3xl bg-ink p-5 font-semibold text-white transition-colors hover:bg-[#3A2A26]">
          <span className="grid size-11 place-items-center rounded-2xl bg-[#C8070A]">
            <Icon d={icons.plus} size={20} strokeWidth={2.4} />
          </span>
          {o.addProduct}
        </Link>
        <Link href={`${base}/categories/new`} className="flex items-center gap-3 rounded-3xl border border-line bg-white p-5 font-semibold transition-colors hover:border-ink">
          <span className="grid size-11 place-items-center rounded-2xl bg-[#FBF1DD] text-[#8A6216]">
            <Icon d={icons.plus} size={20} strokeWidth={2.4} />
          </span>
          {o.addCategory}
        </Link>
        <div className="flex flex-col justify-center gap-2.5 rounded-3xl border border-line bg-white p-5">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-semibold">{o.inStockShare}</span>
            <span className="font-display text-2xl font-bold text-[#1F6B3A]" dir="ltr">
              {share}%
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#F1ECE6]">
            <div className="h-full rounded-full bg-gradient-to-r from-[#1F8A4C] to-[#7CC28F] rtl:bg-gradient-to-l" style={{ width: `${share}%` }} />
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        {/* Needs attention */}
        <section className="rounded-3xl border border-line bg-white p-5 md:p-6">
          <h2 className="mb-4 flex items-center gap-2.5 font-display text-xl font-bold">
            <span className="grid size-8 place-items-center rounded-xl bg-red-soft text-red-deep">
              <Icon d={icons.alert} size={16} />
            </span>
            {o.attention}
            {attention.length > 0 && (
              <span className="rounded-full bg-red px-2 py-0.5 text-xs font-bold text-white" dir="ltr">
                {attention.length}
              </span>
            )}
          </h2>
          {attention.length === 0 ? (
            <p className="flex items-center gap-3 rounded-2xl bg-[#E3F1E7] p-4 text-[15px] font-semibold text-[#1F6B3A]">
              <Icon d={icons.check} size={20} strokeWidth={2.4} />
              {o.allGood}
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {attention.slice(0, 6).map(({ p, tags }) => (
                <li key={p.id}>
                  <Link href={`${base}/products/${p.id}`} className="flex items-center gap-3 rounded-2xl p-2 hover:bg-[#FBF4E6]">
                    <span className="relative size-12 flex-none overflow-hidden rounded-xl bg-tile">
                      <Image src={mediaUrl(p.images[0])} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <strong className="truncate text-[15px]">{name(p)}</strong>
                      <span className="flex flex-wrap gap-1">
                        {tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-red-soft px-2 py-0.5 text-[11px] font-bold text-red-deep">
                            {tag}
                          </span>
                        ))}
                      </span>
                    </span>
                    <Icon d={icons.arrow} size={16} className="text-muted rtl:rotate-180" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* By category */}
        <section className="rounded-3xl border border-line bg-white p-5 md:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2.5 font-display text-xl font-bold">
              <span className="grid size-8 place-items-center rounded-xl bg-[#FBF1DD] text-[#8A6216]">
                <Icon d={icons.grid} size={16} />
              </span>
              {o.byCategory}
            </h2>
            <Link href={`${base}/categories`} className="text-sm font-semibold text-red hover:underline">
              {o.viewAll}
            </Link>
          </div>
          <ul className="flex flex-col gap-3">
            {categories.map((c, i) => (
              <li key={c.id} className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold">{lang === "ar" ? c.name_ar : c.name_zh}</span>
                  <span className="font-bold text-muted" dir="ltr">
                    {c.count}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#F4EEE6]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(4, (c.count / maxCount) * 100)}%`,
                      background: ["#C8070A", "#D4A13C", "#9E0A0D", "#E07A3F", "#1F8A4C", "#B5651D", "#7A0A0D"][i % 7],
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Home page now */}
      <section className="rounded-3xl border border-line bg-white p-5 md:p-6">
        <h2 className="mb-4 flex items-center gap-2.5 font-display text-xl font-bold">
          <span className="grid size-8 place-items-center rounded-xl bg-red-soft text-red-deep">
            <Icon d={icons.spark} size={16} />
          </span>
          {o.onHome}
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          {homeRows.map((row) => (
            <Link key={row.label} href={`${base}/products`} className="flex items-center justify-between gap-3 rounded-2xl bg-[#FBF7F1] p-4 hover:bg-[#FBF1DD]">
              <span className="flex flex-col">
                <span className="text-sm font-semibold text-muted">{row.label}</span>
                <span className="font-display text-3xl font-bold" dir="ltr">
                  {row.count}
                </span>
              </span>
              <span className="flex -space-x-3 rtl:space-x-reverse">
                {row.items.slice(0, 4).map((p) => (
                  <span key={p.id} className="relative size-11 overflow-hidden rounded-full border-2 border-white bg-tile">
                    <Image src={mediaUrl(p.images[0])} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                ))}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
