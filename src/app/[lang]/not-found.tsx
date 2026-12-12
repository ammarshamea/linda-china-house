import Image from "next/image";
import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { defaultLang, isLang, localePath } from "@/i18n/config";
import { common } from "@/i18n/messages/common";

export default async function NotFound() {
  const value = await rootLang();
  const lang = value && isLang(value) ? value : defaultLang;
  const t = common[lang].notFound;
  return (
    <>
    <Header />
    <main className="flex-1">
    <section className="mx-auto flex max-w-xl flex-col items-center gap-5 px-5 py-24 text-center">
      <Image src="/brand/logo.svg" alt="" width={96} height={96} className="rotate-180 opacity-90" />
      <h1 className="font-display text-4xl font-bold">{t.title}</h1>
      <p className="text-lg leading-8 text-body">{t.text}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href={localePath(lang, "/products")} className="rounded-full bg-red px-6 py-3 font-semibold text-white hover:bg-red-deep">
          {t.browse}
        </Link>
        <Link href={localePath(lang)} className="rounded-full border-[1.5px] border-ink px-6 py-3 font-semibold text-ink hover:border-red hover:text-red">
          {t.home}
        </Link>
      </div>
    </section>
    </main>
    <Footer />
    </>
  );
}
