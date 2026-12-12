import CategoryForm from "@/components/admin/CategoryForm";
import PageTitle from "@/components/admin/PageTitle";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCategories } from "@/lib/admin/data";

export default async function NewCategory() {
  const lang = await getLang();
  const db = await requireAdmin(lang);
  const categories = await adminCategories(db);
  const nextSort = categories.reduce((m, c) => Math.max(m, c.sort), 0) + 1;
  return (
    <>
      <PageTitle title={admin[lang].categories.new} />
      <CategoryForm lang={lang} category={null} nextSort={nextSort} />
    </>
  );
}
