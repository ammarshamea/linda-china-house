import type { Metadata } from "next";
import { El_Messiri, IBM_Plex_Sans_Arabic, Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LangProvider } from "@/i18n/client";
import { basePath, dir, htmlLang, locales } from "@/i18n/config";
import { common } from "@/i18n/messages/common";
import { getCatalog, getLang } from "@/i18n/server";
import "../globals.css";

const messiri = El_Messiri({ variable: "--font-messiri", subsets: ["arabic", "latin"], weight: ["500", "600", "700"] });
const plex = IBM_Plex_Sans_Arabic({ variable: "--font-plex", subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"] });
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
    icons: { icon: `${basePath}/brand/logo.svg` },
    alternates: { languages: { "zh-CN": `${basePath}/zh/`, ar: `${basePath}/ar/` } },
  };
}

export default async function LangLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLang();
  const fonts = [messiri, plex, notoSans, notoSerif].map((f) => f.variable).join(" ");
  return (
    <html lang={htmlLang[lang]} dir={dir(lang)} className={`${fonts} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <LangProvider lang={lang}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
