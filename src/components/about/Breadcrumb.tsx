import Link from "next/link";

/** Small "الرئيسية / current page" trail used at the top of the info pages. */
export default function Breadcrumb({ current, className = "" }: { current: string; className?: string }) {
  return (
    <nav aria-label="مسار التصفح" className={`text-[13px] text-muted md:text-sm ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 md:gap-2">
        <li>
          <Link href="/" className="inline-flex min-h-6 items-center hover:text-red">
            الرئيسية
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
