import type { Metadata, Viewport } from "next";
import { Noto_Sans_SC, Noto_Serif_SC, Tajawal } from "next/font/google";
import { LangProvider } from "@/i18n/client";
import { basePath, dir, htmlLang, locales } from "@/i18n/config";
import { getCatalog, getLang } from "@/i18n/server";
import { getActiveTheme, getStoreData } from "@/lib/db";
import { GOOGLE_VERIFICATION, INDEXABLE, SITE_URL } from "@/lib/seo/site";
import { seo } from "@/i18n/messages/seo";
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
  const t = seo[lang].home;
  // Shared defaults. Every public page adds its own title, description, canonical link, hreflang
  // and link preview through pageMeta (lib/seo/site); the dashboard gets none and stays noindex.
  const google = GOOGLE_VERIFICATION;
  const bing = process.env.BING_SITE_VERIFICATION;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.title, template: `%s · ${site.name}` },
    description: site.tagline,
    applicationName: site.name,
    category: "shopping",
    // Preview deployments stay out of search results; only the production address is indexed.
    ...(INDEXABLE ? {} : { robots: { index: false, follow: false } }),
    // Ownership codes from Google Search Console and Bing Webmaster Tools, set as environment variables.
    ...(google || bing ? { verification: { ...(google ? { google } : {}), ...(bing ? { other: { "msvalidate.01": bing } } : {}) } } : {}),
    icons: { icon: `${basePath}/brand/logo.svg`, apple: `${basePath}/icons/apple-touch-icon.png` },
    appleWebApp: { capable: true, title: "Linda China", statusBarStyle: "default" },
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
