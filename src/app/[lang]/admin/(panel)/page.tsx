import Link from "next/link";
import PageTitle from "@/components/admin/PageTitle";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCategories, adminProducts, adminSettings } from "@/lib/admin/data";
import { resolveTheme, storeToday } from "@/lib/store-settings";
import { themes } from "@/themes/registry";

export default async function Overview() {
  const lang = await getLang();
  const t = admin[lang];
  const db = await requireAdmin(lang);
  const [products, categories, settings] = await Promise.all([adminProducts(db), adminCategories(db), adminSettings(db)]);
  const theme = resolveTheme(settings.theme, storeToday());
  const soldOut = products.filter((p) => !p.in_stock).length;
  const base = `/${lang}/admin`;
  const stat = (value: number | string, label: string, href: string) => (
    <Link href={href} className="flex flex-col gap-1 rounded-3xl border border-line bg-white p-5 text-ink hover:border-red">
      <span className="font-display text-4xl font-bold">{value}</span>
      <span className="text-[15px] text-muted">{label}</span>
    </Link>
  );
  return (
    <>
      <PageTitle title={t.overview.hello} text={t.overview.text} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stat(products.length, t.overview.products, `${base}/products`)}
        {stat(categories.length, t.overview.categories, `${base}/categories`)}
        {stat(soldOut, t.overview.soldOut, `${base}/products`)}
        <Link href={`${base}/theme`} className="flex flex-col gap-2 rounded-3xl border border-line bg-white p-5 text-ink hover:border-red">
          <span className="text-[15px] text-muted">{t.overview.theme}</span>
          <span className="flex items-center gap-2.5 font-display text-xl font-bold">
            <span aria-hidden="true" className="size-6 rounded-full" style={{ background: themes[theme].swatch }} />
            {themes[theme].label[lang]}
          </span>
        </Link>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`${base}/products/new`} className="inline-flex min-h-11 items-center rounded-full bg-red px-6 font-semibold text-white hover:bg-red-deep">
          + {t.overview.addProduct}
        </Link>
        <Link href={`${base}/categories/new`} className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-line-strong bg-white px-6 font-semibold hover:border-ink">
          + {t.overview.addCategory}
        </Link>
      </div>
    </>
  );
}
