import PageTitle from "@/components/admin/PageTitle";
import ProductForm from "@/components/admin/ProductForm";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCategories, adminProducts } from "@/lib/admin/data";

const PHOTO = /^products\/[a-zA-Z0-9-]+\.webp$/;

export default async function NewProduct({ searchParams }: PageProps<"/[lang]/admin/products/new">) {
  const [lang, query] = await Promise.all([getLang(), searchParams]);
  const photo = typeof query.photo === "string" && PHOTO.test(query.photo) ? query.photo : undefined;
  const db = await requireAdmin(lang);
  const [products, categories] = await Promise.all([adminProducts(db), adminCategories(db)]);
  const nextSort = products.reduce((m, p) => Math.max(m, p.sort), 0) + 1;
  return (
    <>
      <PageTitle title={admin[lang].products.new} />
      <ProductForm lang={lang} product={null} categories={categories} nextSort={nextSort} photo={photo} />
    </>
  );
}
