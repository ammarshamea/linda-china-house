"use client";

import { createContext, useContext, useState } from "react";

export type FlavorOption = { name: string; color: string; href: string };

const Ctx = createContext<{ picked: number; pick: (i: number) => void; options: FlavorOption[] } | null>(null);

/** Remembers which flavour the visitor picked, so the WhatsApp buttons can ask about it. */
export function FlavorProvider({ options, children }: { options: FlavorOption[]; children: React.ReactNode }) {
  const [picked, pick] = useState(-1);
  return <Ctx value={{ picked, pick, options }}>{children}</Ctx>;
}

/** The WhatsApp link for the picked flavour, or the product's own link when none is picked. */
export function useFlavorHref(fallback: string) {
  const c = useContext(Ctx);
  return c?.options[c.picked]?.href ?? fallback;
}

/** The flavours of one product as tappable chips. Tapping the picked one again clears it. */
export default function FlavorChoice({ label, hint }: { label: string; hint: string }) {
  const c = useContext(Ctx);
  if (!c || c.options.length === 0) return null;
  const current = c.options[c.picked];
  return (
    <div role="group" aria-labelledby="flavors-label" className="flex flex-col gap-2.5 md:gap-3">
      <span id="flavors-label" className="text-sm font-semibold md:text-[15px]">
        {label}
        <span className="font-medium text-muted">{current ? current.name : hint}</span>
      </span>
      <div className="flex flex-wrap gap-2 md:gap-2.5">
        {c.options.map((f, i) => {
          const on = i === c.picked;
          return (
            <button
              key={i}
              type="button"
              aria-pressed={on}
              onClick={() => c.pick(on ? -1 : i)}
              className={`lch-press inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] pe-3.5 ps-2 text-sm font-semibold text-ink transition-colors md:min-h-12 md:gap-2.5 md:pe-[18px] md:ps-2.5 md:text-[15px] ${
                on ? "border-red bg-red-soft" : "border-line-strong bg-white hover:border-red"
              }`}
            >
              <span aria-hidden="true" className="size-6 rounded-full border-2 border-white shadow-[0_0_0_1px_var(--color-line-strong)] md:size-7" style={{ background: f.color }} />
              {f.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
