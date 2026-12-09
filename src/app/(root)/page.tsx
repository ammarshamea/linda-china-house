import type { Metadata } from "next";
import { basePath, defaultLang, LANG_STORAGE_KEY, locales } from "@/i18n/config";

const target = `${basePath}/${defaultLang}/`;

export const metadata: Metadata = {
  title: "Linda China House",
  icons: { icon: `${basePath}/brand/logo.svg` },
};

// With JavaScript, honour a language the visitor picked before, otherwise Chinese.
const script = `(function(){try{var l=localStorage.getItem(${JSON.stringify(LANG_STORAGE_KEY)});
var ok=${JSON.stringify(locales)}.indexOf(l)>-1;location.replace(${JSON.stringify(basePath)}+"/"+(ok?l:${JSON.stringify(defaultLang)})+"/"+location.search);}
catch(e){location.replace(${JSON.stringify(target)});}})();`;

export default function RootRedirect() {
  return (
    <>
      {/* Without JavaScript, go to the default language (Chinese). React hoists this into <head>. */}
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <p style={{ fontFamily: "system-ui", padding: 24, textAlign: "center" }}>
        <a href={target}>Linda China House · 进入网站</a>
        {" · "}
        <a href={`${basePath}/ar/`}>الدخول إلى الموقع</a>
      </p>
    </>
  );
}
