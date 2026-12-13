import CameraAddButton from "@/components/admin/CameraCapture";
import PageTitle from "@/components/admin/PageTitle";
import ProductTable from "@/components/admin/ProductTable";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCategories, adminProducts } from "@/lib/admin/data";

export default async function ProductsAdmin() {
  const lang = await getLang();
  const t = admin[lang].products;
  const db = await requireAdmin(lang);
  const [products, categories] = await Promise.all([adminProducts(db), adminCategories(db)]);
  return (
    <>
      <PageTitle title={t.title} text={`${products.length}`} action={{ href: `/${lang}/admin/products/new`, label: t.add }}
        extra={<CameraAddButton lang={lang} />}
      />
      <ProductTable lang={lang} products={products} categories={categories} />
    </>
  );
}
