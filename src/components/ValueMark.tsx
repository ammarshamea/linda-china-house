import type { Lang } from "@/i18n/config";

export type ValueKind = "authentic" | "fresh" | "flavors" | "luck" | "choice" | "service";

// Chinese pages show a single character; Arabic pages show a drawn icon instead,
// so each language version contains only its own script.
const GLYPH: Record<ValueKind, string> = {
  authentic: "真",
  fresh: "新",
  flavors: "甜",
  luck: "福",
  choice: "选",
  service: "笑",
};

const ICON: Record<ValueKind, React.ReactNode> = {
  authentic: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </>
  ),
  fresh: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" />,
  flavors: (
    <path d="M12 21c-3.9 0-6-2.6-6-5.6 0-3.4 2.6-5.2 3.4-8.4 1.7 1.3 2.4 3 2.3 4.6 1-.7 1.7-1.8 1.9-3.2 2.4 2 4.4 4.3 4.4 7 0 3-2.1 5.6-6 5.6z" />
  ),
  luck: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />,
  choice: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  service: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.5c1 1.2 2.1 1.8 3.5 1.8s2.5-.6 3.5-1.8M9 9.5h.01M15 9.5h.01" />
    </>
  ),
};

/** Content of a round value badge: a Chinese character on Chinese pages, an icon on Arabic pages. */
export default function ValueMark({ kind, lang }: { kind: ValueKind; lang: Lang }) {
  if (lang === "zh") return <>{GLYPH[kind]}</>;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[55%]">
      {ICON[kind]}
    </svg>
  );
}
