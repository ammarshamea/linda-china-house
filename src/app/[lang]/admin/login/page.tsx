import Image from "next/image";
import { Suspense } from "react";
import { AdminLangSwitch } from "@/components/admin/AdminNav";
import { CloudPattern, Icon, icons, lacquer } from "@/components/admin/Decor";
import LoginForm from "@/components/admin/LoginForm";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";
import { CnyIcons } from "@/themes";

export default async function LoginPage() {
  const lang = await getLang();
  const t = admin[lang].login;
  return (
    <main className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      {/* Brand panel */}
      <section className={`relative flex flex-col justify-between overflow-hidden px-6 pb-10 pt-6 text-white lg:px-14 lg:py-12 ${lacquer}`}>
        <CloudPattern opacity={0.16} />
        <div className="pointer-events-none absolute -bottom-24 -end-24 size-80 rounded-full border-[28px] border-[#F3C86B]/15" aria-hidden="true" />
        <CnyIcons.Lantern size={86} className="lch-sway pointer-events-none absolute end-8 top-0 hidden opacity-90 lg:block" />
        <CnyIcons.Lantern size={58} className="lch-sway pointer-events-none absolute end-32 top-0 hidden opacity-70 [--sway-delay:-1.2s] lg:block" />

        <div className="relative flex items-center gap-3">
          <span className="grid size-14 place-items-center rounded-full bg-white shadow-[0_0_0_4px_rgba(243,200,107,0.45)]">
            <Image src="/brand/logo.svg" alt="" width={44} height={44} />
          </span>
          <span className="flex flex-col leading-tight">
            <span dir="ltr" className="font-display text-xl font-bold">
              Linda China House
            </span>
            <span className="text-sm text-white/70">{admin[lang].title}</span>
          </span>
        </div>

        <div className="relative mt-10 hidden max-w-md flex-col gap-6 lg:flex">
          <h2 className="font-display text-[44px] font-bold leading-[1.15]">{t.tagline}</h2>
          <ul className="flex flex-col gap-3">
            {t.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[17px] text-white/90">
                <span className="grid size-8 place-items-center rounded-full bg-[#F3C86B] text-[#5C0608]">
                  <Icon d={icons.check} size={16} strokeWidth={2.6} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative mt-6 hidden text-sm text-white/55 lg:block" dir="ltr">
          © Linda China House
        </p>
      </section>

      {/* Form */}
      <section className="relative flex flex-col items-center justify-center bg-[#F7F1E8] px-5 py-10">
        <div className="absolute end-4 top-4">
          <Suspense>
            <AdminLangSwitch />
          </Suspense>
        </div>
        <div className="w-full max-w-sm">
          <div className="mb-7 flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-red-soft px-3 py-1 text-[13px] font-semibold text-red-deep">
              <Icon d={icons.spark} size={14} />
              {admin[lang].title}
            </span>
            <h1 className="font-display text-[34px] font-bold leading-tight">{t.title}</h1>
            <p className="text-[15px] text-muted">{t.text}</p>
          </div>
          <div className="rounded-[28px] border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(92,6,8,0.45)]">
            <LoginForm lang={lang} />
          </div>
        </div>
      </section>
    </main>
  );
}
