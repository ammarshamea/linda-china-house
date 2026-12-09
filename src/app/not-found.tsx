import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-5 px-5 py-24 text-center">
      <Image src="/brand/logo.svg" alt="" width={96} height={96} className="rotate-180 opacity-90" />
      <h1 className="font-display text-4xl font-bold">الصفحة غير موجودة</h1>
      <p className="text-lg leading-8 text-body">ربما نُقلت الصفحة أو لم تعد متوفرة. تصفّح منتجاتنا أو ارجع إلى الرئيسية.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/products" className="rounded-full bg-red px-6 py-3 font-semibold text-white hover:bg-red-deep">
          تصفّح المنتجات
        </Link>
        <Link href="/" className="rounded-full border-[1.5px] border-ink px-6 py-3 font-semibold text-ink hover:border-red hover:text-red">
          الرئيسية
        </Link>
      </div>
    </section>
  );
}
