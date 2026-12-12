import PageTitle from "@/components/admin/PageTitle";
import PasswordForm from "@/components/admin/PasswordForm";
import SettingsForm from "@/components/admin/SettingsForm";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";
import { adminSettings } from "@/lib/admin/data";

export default async function SettingsAdmin() {
  const lang = await getLang();
  const t = admin[lang].settings;
  const db = await requireAdmin(lang);
  const { theme: _theme, ...settings } = await adminSettings(db);
  void _theme;
  return (
    <>
      <PageTitle title={t.title} text={t.text} />
      <div className="flex flex-col gap-8">
        <SettingsForm lang={lang} initial={settings} />
        <PasswordForm lang={lang} />
      </div>
    </>
  );
}
