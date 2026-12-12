import { notFound } from "next/navigation";
import CategoryForm from "@/components/admin/CategoryForm";
import PageTitle from "@/components/admin/PageTitle";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminCategory } from "@/lib/admin/data";

export default async function EditCategory({ params }: PageProps<"/[lang]/admin/categories/[id]">) {
  const { id } = await params;
  const lang = await getLang();
  const db = await requireAdmin(lang);
  const category = await adminCategory(db, Number(id));
  if (!category) notFound();
  return (
    <>
      <PageTitle title={lang === "ar" ? category.name_ar : category.name_zh} text={admin[lang].categories.editTitle} />
      <CategoryForm key={category.id} lang={lang} category={category} nextSort={category.sort} />
    </>
  );
}
