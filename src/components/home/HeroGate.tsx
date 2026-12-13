"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type GateItem = { name: string; image: string; href: string };

const HOLD = 4600; // ms each product stays in the window

/**
 * The moon gate: a round window the store's favourites pass through, one after another.
 * A gold arc around the frame fills while a product is on show, then the next one rises in.
 * It waits while the tab is hidden, and stays on the first product under reduced motion.
 */
export default function HeroGate({ items }: { items: GateItem[] }) {
  const [active, setActive] = useState(0);
  const many = items.length > 1;

  useEffect(() => {
    if (!many || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const tick = () => {
      timer = window.setTimeout(() => {
        if (!document.hidden) setActive((i) => (i + 1) % items.length);
        tick();
      }, HOLD);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [many, items.length]);

  const current = items[active];
  return (
    <Link href={current.href} aria-label={current.name} className="lch-gate group absolute inset-0 block rounded-full">
      <span data-h="photo" className="absolute inset-0 overflow-hidden rounded-full bg-[#EBD6BF] shadow-[0_40px_80px_-40px_rgba(110,30,20,0.55)]">
        {items.map((item, i) => (
          <Image
            key={item.href}
            data-h={i === 0 ? "photo-img" : undefined}
            data-on={i === active || undefined}
            src={item.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 520px, (min-width: 768px) 420px, 300px"
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : undefined}
            className="lch-gate-img object-cover object-[50%_62%]"
          />
        ))}
        {/* Light falling into the window from the top. */}
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(120%_90%_at_30%_0%,rgba(255,255,255,0.28),transparent_55%)]" />
      </span>
      {many && (
        <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className="pointer-events-none absolute -inset-[3.2%] size-[106.4%] -rotate-90 overflow-visible">
          <circle key={active} className="lch-gate-arc" cx="50" cy="50" r="49" pathLength={1} stroke="#C8070A" strokeWidth="0.9" strokeLinecap="round" style={{ animationDuration: `${HOLD}ms` }} />
        </svg>
      )}
    </Link>
  );
}
