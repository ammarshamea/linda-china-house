import { dir, htmlLang, otherLang, type Lang } from "@/i18n/config";

/** Decorative word in the other language (Chinese on Arabic pages, Arabic on Chinese pages). */
export function Accent({ lang, children, className }: { lang: Lang; children: React.ReactNode; className?: string }) {
  const other = otherLang(lang);
  return (
    <span lang={htmlLang[other]} dir={dir(other)} className={className}>
      {children}
    </span>
  );
}

/** Eyebrow content: "accent · text", accent first as in the original design. */
export function AccentPair({ lang, text }: { lang: Lang; text: { text: string; accent: string } }) {
  return (
    <>
      <Accent lang={lang}>{text.accent}</Accent> · {text.text}
    </>
  );
}

/** Shows the short wording on phones and the longer one from md up. */
export function Fit({ text }: { text: { sm: string; md: string } }) {
  return (
    <>
      <span className="md:hidden">{text.sm}</span>
      <span className="hidden md:inline">{text.md}</span>
    </>
  );
}
