import type { Metadata } from "next";
import { basePath } from "@/i18n/config";
import "./globals.css";

// Shown for URLs that match no route at all (e.g. old links without a language prefix).
export const metadata: Metadata = {
  title: "404 · Linda China House",
  icons: { icon: `${basePath}/brand/logo.svg` },
};

export default function GlobalNotFound() {
  return (
    <html lang="zh-CN">
      <body className="flex min-h-screen items-center justify-center bg-porcelain p-6 text-ink" style={{ fontFamily: "system-ui, sans-serif" }}>
        <main className="flex max-w-lg flex-col items-center gap-5 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- standalone page outside the app layout */}
          <img src={`${basePath}/brand/logo.svg`} alt="" width={88} height={88} className="rotate-180" />
          <h1 className="text-3xl font-bold">页面不存在</h1>
          <p className="text-lg text-body" dir="rtl">الصفحة غير موجودة</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={`${basePath}/zh/`} className="rounded-full bg-red px-6 py-3 font-semibold text-white hover:bg-red-deep">
              返回首页
            </a>
            <a href={`${basePath}/ar/`} dir="rtl" className="rounded-full border-[1.5px] border-ink px-6 py-3 font-semibold hover:border-red hover:text-red">
              الصفحة الرئيسية
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
