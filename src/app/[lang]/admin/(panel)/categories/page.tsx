import CategoryList from "@/components/admin/CategoryList";
import PageTitle from "@/components/admin/PageTitle";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCategories, adminProducts } from "@/lib/admin/data";

export default async function CategoriesAdmin() {
  const lang = await getLang();
  const t = admin[lang].categories;
  const db = await requireAdmin(lang);
  const [categories, products] = await Promise.all([adminCategories(db), adminProducts(db)]);
  const rows = categories.map((c) => ({ ...c, cover: products.find((p) => p.category_id === c.id)?.images[0] ?? null }));
  return (
    <>
      <PageTitle title={t.title} action={{ href: `/${lang}/admin/categories/new`, label: t.add }} />
      <CategoryList lang={lang} categories={rows} />
    </>
  );
}
