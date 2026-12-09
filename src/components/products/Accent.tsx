import { dir, htmlLang, otherLang, type Lang } from "@/i18n/config";

/** Decorative text in the other language (Chinese on Arabic pages, Arabic on Chinese pages). */
export default function Accent({ lang, children, className }: { lang: Lang; children: React.ReactNode; className?: string }) {
  const other = otherLang(lang);
  return (
    <span lang={htmlLang[other]} dir={dir(other)} className={className}>
      {children}
    </span>
  );
}
