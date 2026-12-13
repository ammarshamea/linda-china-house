import Link from "next/link";
import { Icon, icons } from "./Decor";
import { btn } from "./ui";

export default function PageTitle({
  title,
  text,
  action,
  extra,
}: {
  title: string;
  text?: string;
  action?: { href: string; label: string };
  /** Shown before the main action, e.g. a second way to add. */
  extra?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="mt-2 h-9 w-1.5 flex-none rounded-full bg-gradient-to-b from-[#C8070A] to-[#D4A13C]"
        />
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-[28px] font-bold leading-tight md:text-[36px]">
            {title}
          </h1>
          {text && <p className="text-[15px] text-muted">{text}</p>}
        </div>
      </div>
      {(action || extra) && (
        <div className="flex flex-wrap items-start gap-3">
          {extra}
          {action && (
            <Link
              href={action.href}
              className={`${btn.primary} shadow-[0_12px_24px_-12px_rgba(200,7,10,0.7)]`}
            >
              <Icon d={icons.plus} size={18} strokeWidth={2.4} />
              {action.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
