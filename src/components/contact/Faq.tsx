"use client";

import { useId, useState } from "react";

export type FaqItem = { q: string; a: string };

export default function Faq({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number }) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="flex flex-col gap-2.5 md:gap-3.5">
      {items.map((item, i) => {
        const expanded = open === i;
        const btnId = `${id}-q${i}`;
        const panelId = `${id}-a${i}`;
        return (
          <div key={item.q} className="overflow-hidden rounded-2xl border border-line bg-white md:rounded-[20px]">
            <h3>
              <button
                type="button"
                id={btnId}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : i)}
                className="flex min-h-14 w-full items-center justify-between gap-2.5 px-4 py-3 text-right text-[15px] font-semibold text-ink hover:text-red focus-visible:outline-offset-[-3px] md:min-h-16 md:gap-3 md:px-[22px] md:text-[17px]"
              >
                {item.q}
                <span aria-hidden="true" className="flex size-[26px] flex-none items-center justify-center rounded-full bg-red-soft text-red md:size-7">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                    <path d="M5 12h14" />
                    {!expanded && <path d="M12 5v14" />}
                  </svg>
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!expanded}>
              <p className="px-4 pb-4 text-sm leading-[1.8] text-body md:px-[22px] md:pb-5 md:text-[15px]">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
