"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { createTeamMember, deleteTeamMember, type TeamMember } from "@/app/[lang]/admin/team-actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { STORE_TIME_ZONE } from "@/lib/store-settings";
import { Icon, icons } from "./Decor";
import { btn, Card, Field, inputClass, Status } from "./ui";

type Note = { kind: "ok" | "error"; text: string } | null;

/** Owner only: create dashboard accounts and delete other admins. */
export default function TeamManager({ lang, members }: { lang: Lang; members: TeamMember[] }) {
  const t = admin[lang];
  const m = t.team;
  const router = useRouter();
  const message = (code: string) => (m as Record<string, unknown>)[code] as string | undefined ?? t.common.error;

  // ---- create
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [note, setNote] = useState<Note>(null);
  const [creating, startCreate] = useTransition();

  function create(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setNote({ kind: "error", text: m.invalidEmail });
    if (password.length < 8) return setNote({ kind: "error", text: m.tooShort });
    setNote(null);
    startCreate(async () => {
      const res = await createTeamMember(email, password);
      if (res.ok) {
        setListNote("");
        setNote({ kind: "ok", text: m.created });
        setEmail("");
        setPassword("");
        router.refresh();
      } else setNote({ kind: "error", text: message(res.error) });
    });
  }

  // ---- delete
  const dialog = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<TeamMember | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [listNote, setListNote] = useState("");
  const [deleting, startDelete] = useTransition();

  function askDelete(member: TeamMember) {
    setTarget(member);
    setDeleteError("");
    dialog.current?.showModal();
  }

  function confirmDelete() {
    if (!target) return;
    startDelete(async () => {
      const res = await deleteTeamMember(target.id);
      if (res.ok) {
        dialog.current?.close();
        setNote(null);
        setListNote(m.deleted);
        router.refresh();
      } else setDeleteError(message(res.error));
    });
  }

  const when = (iso: string | null) =>
    iso
      ? new Intl.DateTimeFormat(lang === "ar" ? "ar-SY-u-nu-latn" : "zh-CN", {
          timeZone: STORE_TIME_ZONE,
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }).format(new Date(iso))
      : m.never;

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <Card title={m.add} text={m.addText}>
        <form onSubmit={create} method="post" className="flex flex-col gap-4" noValidate>
          <Field label={m.email} htmlFor="team-email">
            <input
              id="team-email"
              type="email"
              inputMode="email"
              autoComplete="off"
              dir="ltr"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          <Field label={m.password} hint={m.passwordHint} htmlFor="team-password">
            <span className="relative flex">
              <input
                id="team-password"
                type={show ? "text" : "password"}
                autoComplete="new-password"
                dir="ltr"
                className={`${inputClass} ${lang === "ar" ? "pr-12" : "pl-12"}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-pressed={show}
                aria-label={show ? t.login.hide : t.login.show}
                title={show ? t.login.hide : t.login.show}
                className="absolute inset-y-1.5 start-1.5 grid w-9 place-items-center rounded-lg text-muted hover:bg-black/5 hover:text-ink"
              >
                <Icon d={show ? icons.eyeOff : icons.eye} size={19} />
              </button>
            </span>
          </Field>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className={btn.primary} disabled={creating}>
              <Icon d={icons.plus} size={18} strokeWidth={2.4} />
              {creating ? m.creating : m.create}
            </button>
            {note && <Status kind={note.kind}>{note.text}</Status>}
          </div>
        </form>
      </Card>

      <Card title={m.list}>
        {listNote && (
          <div className="mb-4">
            <Status kind="ok">{listNote}</Status>
          </div>
        )}
        <ul className="flex flex-col gap-2.5">
          {members.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-[#FBF7F1] p-3.5">
              <span
                aria-hidden="true"
                className={`grid size-11 flex-none place-items-center rounded-full font-display text-lg font-bold uppercase ${
                  p.role === "owner" ? "bg-[#C8070A] text-white" : "bg-[#FBF1DD] text-[#8A6216]"
                }`}
              >
                {p.email.slice(0, 1)}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="flex flex-wrap items-center gap-2">
                  <strong dir="ltr" className="truncate text-[15px]">
                    {p.email}
                  </strong>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      p.role === "owner" ? "bg-red-soft text-red-deep" : "bg-white text-muted ring-1 ring-line"
                    }`}
                  >
                    {p.role === "owner" ? m.owner : m.admin}
                  </span>
                  {p.you && <span className="text-xs font-semibold text-muted">({m.you})</span>}
                </span>
                <span className="text-[13px] text-muted">
                  {m.lastSeen}: {when(p.lastSignIn)}
                </span>
              </span>
              {p.role !== "owner" && (
                <button type="button" className={`${btn.danger} min-h-10 px-4 text-sm`} onClick={() => askDelete(p)}>
                  {m.delete}
                </button>
              )}
            </li>
          ))}
        </ul>
      </Card>

      <dialog
        ref={dialog}
        onClose={() => setTarget(null)}
        className="m-auto w-[min(92vw,440px)] rounded-3xl border border-line bg-white p-0 text-ink backdrop:bg-black/40"
      >
        {target && (
          <div className="flex flex-col gap-4 p-6">
            <h2 className="font-display text-xl font-bold">{m.confirmTitle}</h2>
            <p dir="ltr" className="w-fit rounded-xl bg-[#FBF7F1] px-3 py-1.5 font-semibold">
              {target.email}
            </p>
            <p className="leading-7 text-body">{m.confirmText}</p>
            {deleteError && <Status kind="error">{deleteError}</Status>}
            <div className="flex flex-wrap gap-2.5">
              <button type="button" className={btn.primary} onClick={confirmDelete} disabled={deleting}>
                {deleting ? t.common.deleting : m.confirm}
              </button>
              <button type="button" className={btn.secondary} onClick={() => dialog.current?.close()}>
                {t.common.cancel}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
