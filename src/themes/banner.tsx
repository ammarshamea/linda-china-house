import type { ReactNode } from "react";
import type { ThemeLang } from "./types";

/** Banner copy, one language at a time. `accent` is the second, highlighted headline line. */
export type BannerCopy = { eyebrow: string; title: string; accent: string; sub: string };
export type BannerCopySet = Record<ThemeLang, BannerCopy>;

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

/**
 * Shared frame of the seasonal home banner: rounded panel, text at the inline start,
 * illustration at the inline end (stacks under the text on phones).
 */
export function BannerShell({
  copy,
  backdrop,
  art,
  overlay,
  action,
  className,
  eyebrowClass,
  accentClass,
}: {
  copy: BannerCopy;
  backdrop: ReactNode;
  art: ReactNode;
  overlay?: ReactNode;
  action?: ReactNode;
  className?: string;
  eyebrowClass: string;
  accentClass: string;
}) {
  return (
    <section aria-label={`${copy.title} ${copy.accent}`} className={cx("mx-auto w-full max-w-[1280px] px-5 pt-5 md:px-12 md:pt-8", className)}>
      <div className="relative isolate overflow-hidden rounded-[24px] text-white shadow-[0_24px_50px_-28px_rgba(90,10,12,0.75)] md:rounded-[32px]">
        {backdrop}
        <div className="relative grid items-center md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-4">
          <div className="relative z-10 flex flex-col items-start gap-3 px-6 pt-8 md:gap-4 md:py-12 md:pe-0 md:ps-12 lg:ps-16">
            <span className={cx("rounded-full px-3.5 py-1 text-[13px] font-semibold md:text-sm", eyebrowClass)}>{copy.eyebrow}</span>
            <p className="font-display text-[30px] font-bold leading-[1.3] text-white md:text-[40px] lg:text-[50px]">
              {copy.title}
              <br />
              <span className={accentClass}>{copy.accent}</span>
            </p>
            <p className="max-w-[440px] text-[15px] leading-[1.85] text-white/85 md:text-[17px]">{copy.sub}</p>
            {action}
          </div>
          <div aria-hidden="true" className="relative h-[190px] self-end sm:h-[230px] md:h-[300px] lg:h-[340px]">
            {art}
          </div>
        </div>
        {overlay}
      </div>
    </section>
  );
}
