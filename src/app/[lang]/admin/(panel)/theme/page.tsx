import PageTitle from "@/components/admin/PageTitle";
import ThemeForm from "@/components/admin/ThemeForm";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminSettings } from "@/lib/admin/data";
import { resolveTheme, storeToday } from "@/lib/store-settings";

export default async function ThemeAdmin() {
  const lang = await getLang();
  const t = admin[lang].theme;
  const db = await requireAdmin(lang);
  const { theme } = await adminSettings(db);
  return (
    <>
      <PageTitle title={t.title} text={t.text} />
      <ThemeForm lang={lang} initial={theme} active={resolveTheme(theme, storeToday())} />
    </>
  );
}
