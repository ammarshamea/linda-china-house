import Link from "next/link";
import { btn } from "./ui";

export default function PageTitle({ title, text, action }: { title: string; text?: string; action?: { href: string; label: string } }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-[28px] font-bold md:text-[34px]">{title}</h1>
        {text && <p className="text-[15px] text-muted">{text}</p>}
      </div>
      {action && (
        <Link href={action.href} className={btn.primary}>
          + {action.label}
        </Link>
      )}
    </div>
  );
}
