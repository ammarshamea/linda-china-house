import Link from "next/link";
import { localePath } from "@/i18n/config";
import { common } from "@/i18n/messages/common";
import { getLang } from "@/i18n/server";

/** Small "home / current page" trail used at the top of the info pages. */
export default async function Breadcrumb({ current, className = "" }: { current: string; className?: string }) {
  const lang = await getLang();
  const t = common[lang];
  return (
    <nav aria-label={t.breadcrumb} className={`text-[13px] text-muted md:text-sm ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 md:gap-2">
        <li>
          <Link href={localePath(lang)} className="inline-flex min-h-6 items-center hover:text-red">
            {t.nav.home}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <span aria-current="page" className="font-semibold text-ink">
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}
