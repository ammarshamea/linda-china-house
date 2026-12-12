import PageTitle from "@/components/admin/PageTitle";
import TeamManager from "@/components/admin/TeamManager";
import { Status } from "@/components/admin/ui";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { requireOwner } from "@/lib/admin/auth";
import { listTeam } from "../../team-actions";

/** Dashboard accounts. Only the owner gets here; other admins are sent back to the overview. */
export default async function TeamAdmin() {
  const lang = await getLang();
  const t = admin[lang].team;
  await requireOwner(lang);
  const res = await listTeam();
  return (
    <>
      <PageTitle title={t.title} text={t.text} />
      {res.ok ? <TeamManager lang={lang} members={res.admins ?? []} /> : <Status kind="error">{t.unavailable}</Status>}
    </>
  );
}
