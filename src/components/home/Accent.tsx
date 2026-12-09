import { dir, htmlLang, otherLang, type Lang } from "@/i18n/config";

/** A decorative word in the other language (Chinese on the Arabic page, Arabic on the Chinese page). */
export function Accent({ lang, children, className }: { lang: Lang; children: React.ReactNode; className?: string }) {
  const other = otherLang(lang);
  return (
    <span lang={htmlLang[other]} dir={dir(other)} className={className}>
      {children}
    </span>
  );
}

/**
 * Bilingual eyebrow label. The Arabic design leads with the Chinese accent ("精选 · مختارات");
 * the Chinese page leads with its own word and follows with the Arabic accent ("精选 · مختارات").
 */
export function Eyebrow({ lang, text, accent }: { lang: Lang; text: string; accent: string }) {
  return lang === "ar" ? (
    <>
      <Accent lang={lang}>{accent}</Accent> · {text}
    </>
  ) : (
    <>
      {text} · <Accent lang={lang}>{accent}</Accent>
    </>
  );
}
