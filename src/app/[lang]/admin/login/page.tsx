import Image from "next/image";
import { Suspense } from "react";
import LoginForm from "@/components/admin/LoginForm";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { AdminLangSwitch } from "@/components/admin/AdminNav";

export default async function LoginPage() {
  const lang = await getLang();
  const t = admin[lang].login;
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 py-12">
      <div className="absolute end-4 top-4">
        <Suspense>
          <AdminLangSwitch />
        </Suspense>
      </div>
      <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-[28px] border border-line bg-white px-6 py-9 text-center shadow-[0_24px_60px_-30px_rgba(110,30,20,0.35)]">
        <Image src="/brand/logo.svg" alt="" width={72} height={72} className="size-[72px]" />
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-2xl font-bold">{t.title}</h1>
          <p className="text-[15px] text-muted">{t.text}</p>
        </div>
        <LoginForm lang={lang} />
      </div>
      <p dir="ltr" className="text-sm text-muted">
        Linda China House
      </p>
    </main>
  );
}
