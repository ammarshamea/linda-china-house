import { notFound } from "next/navigation";
import PageTitle from "@/components/admin/PageTitle";
import ProductForm from "@/components/admin/ProductForm";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCategories, adminProduct } from "@/lib/admin/data";

export default async function EditProduct({ params }: PageProps<"/[lang]/admin/products/[id]">) {
  const { id } = await params;
  const lang = await getLang();
  const db = await requireAdmin(lang);
  const [product, categories] = await Promise.all([adminProduct(db, Number(id)), adminCategories(db)]);
  if (!product) notFound();
  return (
    <>
      <PageTitle title={lang === "ar" ? product.name_ar : product.name_zh} text={admin[lang].products.editTitle} />
      <ProductForm key={product.id} lang={lang} product={product} categories={categories} nextSort={product.sort} />
    </>
  );
}
