import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-night text-[#EADBC8]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-10 px-5 pb-8 pt-14 md:px-12 md:pt-16">
        <div className="flex max-w-[380px] flex-[1_1_320px] flex-col gap-4">
          <div className="flex items-center gap-3">
            <Image src="/brand/logo-white.png" alt="" width={52} height={52} className="size-12 object-contain" />
            <span dir="ltr" className="font-display text-[22px] font-bold text-white">
              {site.name}
            </span>
          </div>
          <p className="text-[15px] leading-8 text-night-text">{site.tagline}</p>
          <p className="text-sm leading-7 text-night-text">
            {site.address}، {site.area}
            <br />
            <span dir="ltr">{site.phone}</span>
          </p>
        </div>
        <nav aria-label="روابط التذييل" className="flex flex-wrap gap-16 text-[15px]">
          <div className="flex flex-col gap-3">
            <strong className="text-white">المتجر</strong>
            <Link href="/products" className="text-night-text hover:text-white">المنتجات</Link>
            <Link href="/categories" className="text-night-text hover:text-white">الفئات</Link>
            <Link href="/about" className="text-night-text hover:text-white">من نحن</Link>
          </div>
          <div className="flex flex-col gap-3">
            <strong className="text-white">تواصل</strong>
            <Link href="/visit" className="text-night-text hover:text-white">زورونا</Link>
            <Link href="/contact" className="text-night-text hover:text-white">تواصل معنا</Link>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-night-text hover:text-white">
              إنستغرام
            </a>
          </div>
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-3 border-t border-[#4A3530] px-5 pb-7 pt-5 text-[13px] text-[#B5A090] md:px-12">
        <span>© 2026 {site.name}. جميع الحقوق محفوظة.</span>
        <span>福 · 欢迎光临</span>
      </div>
    </footer>
  );
}
