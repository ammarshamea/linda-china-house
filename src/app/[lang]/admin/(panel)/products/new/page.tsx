import PageTitle from "@/components/admin/PageTitle";
import ProductForm from "@/components/admin/ProductForm";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCategories, adminProducts } from "@/lib/admin/data";

export default async function NewProduct() {
  const lang = await getLang();
  const db = await requireAdmin(lang);
  const [products, categories] = await Promise.all([adminProducts(db), adminCategories(db)]);
  const nextSort = products.reduce((m, p) => Math.max(m, p.sort), 0) + 1;
  return (
    <>
      <PageTitle title={admin[lang].products.new} />
      <ProductForm lang={lang} product={null} categories={categories} nextSort={nextSort} />
    </>
  );
}
