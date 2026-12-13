import type { Metadata, Viewport } from "next";
import { Noto_Sans_SC, Noto_Serif_SC, Tajawal } from "next/font/google";
import { LangProvider } from "@/i18n/client";
import { basePath, dir, htmlLang, locales } from "@/i18n/config";
import { common } from "@/i18n/messages/common";
import { getCatalog, getLang } from "@/i18n/server";
import { getActiveTheme, getStoreData } from "@/lib/db";
import "../globals.css";

const tajawal = Tajawal({ variable: "--font-tajawal", subsets: ["arabic", "latin"], weight: ["400", "500", "700"] });
// CJK fonts are split into many small files by Google Fonts; only the glyphs used get downloaded.
const notoSans = Noto_Sans_SC({ variable: "--font-noto-sans", subsets: ["latin"], weight: ["400", "500", "700"], preload: false });
const notoSerif = Noto_Serif_SC({ variable: "--font-noto-serif", subsets: ["latin"], weight: ["600", "700"], preload: false });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { lang, site } = await getCatalog();
  return {
    title: { default: `${site.name} · ${common[lang].meta.title}`, template: `%s · ${site.name}` },
    description: site.tagline,
    icons: { icon: `${basePath}/brand/logo.svg`, apple: `${basePath}/icons/apple-touch-icon.png` },
    appleWebApp: { capable: true, title: "Linda China", statusBarStyle: "default" },
    alternates: { languages: { ar: `${basePath}/ar`, "zh-CN": `${basePath}/zh` } },
  };
}

export const viewport: Viewport = { themeColor: "#C8070A" };

export default async function LangLayout({ children }: LayoutProps<"/[lang]">) {
  const [lang, data, theme] = await Promise.all([getLang(), getStoreData(), getActiveTheme()]);
  const fonts = [tajawal, notoSans, notoSerif].map((f) => f.variable).join(" ");
  return (
    <html lang={htmlLang[lang]} dir={dir(lang)} data-theme={theme} data-scroll-behavior="smooth" className={`${fonts} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <LangProvider lang={lang} data={data} theme={theme}>
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
