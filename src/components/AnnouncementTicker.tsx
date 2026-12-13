"use client";

import { useEffect, useId, useRef } from "react";
import { useCatalog, useLang, useTheme } from "@/i18n/client";
import { common } from "@/i18n/messages/common";
import { christmasCopy, cnyConfig } from "@/themes";

/**
 * The lacquer-red announcement ticker above the header.
 *
 * Two identical copies of the messages sit side by side and slide by exactly one copy's width,
 * so the loop has no seam. It moves in the reading direction's natural way: in Arabic the
 * messages enter from the left and travel right, in Chinese the other way round. The motion is
 * a CSS animation (it stays smooth while the page is busy); script only sets its duration so the
 * speed is the same whatever the length of the messages.
 *
 * It pauses on hover and while anything in it has keyboard focus. With reduced motion it does not
 * move at all: the messages sit in a row that can be swiped.
 */

/** Pixels per second: slow enough to read in one pass. */
const SPEED = 40;

/** `text` leads in white, `gold` follows in gold; a `badge` message shows its text as a gold seal. */
type Message = { key: string; icon: IconName; text: string; gold: string; goldLtr?: boolean; badge?: boolean };

function useMessages(): Message[] {
  const lang = useLang();
  const theme = useTheme();
  const { site, categories } = useCatalog();
  const t = common[lang].ticker;

  const seasonal: Message[] = [];
  if (theme === "christmas") {
    const c = christmasCopy[lang];
    seasonal.push({ key: "season", icon: "gift", text: c.eyebrow, gold: `${c.title} ${c.accent}`, badge: true });
  } else if (theme === "cny") {
    const c = cnyConfig.copy[lang];
    seasonal.push({ key: "season", icon: "lantern", text: c.eyebrow, gold: `${c.title} ${c.accent}`, badge: true });
  }

  const shelves = categories
    .filter((c) => c.count > 0)
    .slice(0, 4)
    .map((c) => c.name)
    .join(" · ");

  return [
    ...seasonal,
    { key: "welcome", icon: "store", text: t.welcome, gold: site.name, goldLtr: true },
    { key: "authentic", icon: "verified", text: t.authentic, gold: t.authenticMore },
    ...(shelves ? [{ key: "shelves", icon: "basket" as const, text: t.shelves, gold: shelves }] : []),
    { key: "hours", icon: "clock", text: t.hours, gold: site.hoursShort },
    { key: "instagram", icon: "instagram", text: t.instagram, gold: site.instagram, goldLtr: true },
  ];
}

export default function AnnouncementTicker() {
  const lang = useLang();
  const t = common[lang].ticker;
  const messages = useMessages();
  const rootRef = useRef<HTMLElement>(null);
  const groupRef = useRef<HTMLUListElement>(null);
  const fretId = useId();

  useEffect(() => {
    const root = rootRef.current;
    const group = groupRef.current;
    if (!root || !group) return;
    // Duration from the width of one copy, so a long message list does not make it race.
    const size = () => root.style.setProperty("--ticker-dur", `${Math.max(18, group.offsetWidth / SPEED).toFixed(1)}s`);
    size();
    const resize = new ResizeObserver(size);
    resize.observe(group);
    // Scrolled out of view: stop the animation instead of running it unseen.
    const seen = new IntersectionObserver(([e]) => root.toggleAttribute("data-offscreen", !e.isIntersecting));
    seen.observe(root);
    return () => {
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  const row = messages.map((m) => (
      <li key={m.key} className="lch-ticker-item">
        <TickerIcon name={m.icon} />
        <span>
          {m.badge ? <span className="lch-ticker-badge">{m.text}</span> : m.text}{" "}
          <bdi dir={m.goldLtr ? "ltr" : undefined} className="font-bold text-[#F6D47C]">
            {m.gold}
          </bdi>
        </span>
        {/* Gold coin between messages; the last one also spaces the seam to the next copy. */}
        <Coin />
      </li>
    ));

  return (
    <section ref={rootRef} aria-label={t.label} className="lch-ticker">
      <div className="lch-ticker-viewport">
        <div className="lch-ticker-track">
          <ul ref={groupRef} className="lch-ticker-group">
            {row}
          </ul>
          {/* The second copy only completes the loop: hidden from screen readers and keyboard. */}
          <ul aria-hidden="true" inert className="lch-ticker-group lch-ticker-copy">
            {row}
          </ul>
        </div>
      </div>

      {/* Gold key-fret (回纹) edge where the bar meets the header. */}
      <svg aria-hidden="true" focusable="false" className="lch-ticker-fret">
        <defs>
          <pattern id={`${fretId}fret`} width="14" height="7" patternUnits="userSpaceOnUse">
            <path d="M0 6.5H14M2.5 6.5V1H10.5V4.6H6V2.8" fill="none" stroke="#E3B75A" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${fretId}fret)`} />
      </svg>
    </section>
  );
}

/** A gold Chinese coin (round, with a square hole) used as the separator. */
function Coin() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="lch-ticker-coin">
      <circle cx="8" cy="8" r="6.6" fill="none" stroke="#E3B75A" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="4.4" fill="none" stroke="#E3B75A" strokeWidth="0.6" strokeOpacity="0.6" />
      <rect x="6.2" y="6.2" width="3.6" height="3.6" fill="none" stroke="#E3B75A" strokeWidth="1.2" />
    </svg>
  );
}

type IconName = "store" | "verified" | "basket" | "clock" | "instagram" | "gift" | "lantern";

/** Line icons drawn on the same 24px grid, in gold on a small lacquer medallion. */
const PATHS: Record<Exclude<IconName, "instagram">, React.ReactNode> = {
  store: (
    <>
      <path d="M3.5 9.5 5 4.5h14l1.5 5" />
      <path d="M3.5 9.5a2.8 2.8 0 0 0 5.67 0 2.8 2.8 0 0 0 5.66 0 2.8 2.8 0 0 0 5.67 0" />
      <path d="M5 12.2V20h14v-7.8" />
      <path d="M10 20v-4.5h4V20" />
    </>
  ),
  verified: (
    <>
      <path d="M12 2.8 14.3 4.5l2.8-.1.9 2.7 2.3 1.6-.9 2.7.9 2.7-2.3 1.6-.9 2.7-2.8-.1L12 21.2l-2.3-1.7-2.8.1-.9-2.7-2.3-1.6.9-2.7-.9-2.7 2.3-1.6.9-2.7 2.8.1Z" />
      <path d="m8.8 12.2 2.2 2.2 4.3-4.6" />
    </>
  ),
  basket: (
    <>
      <path d="M3 10h18l-1.6 9.1a1.6 1.6 0 0 1-1.6 1.4H6.2a1.6 1.6 0 0 1-1.6-1.4Z" />
      <path d="m8 10 3-6.5M16 10l-3-6.5" />
      <path d="M9 14v3M12 14v3M15 14v3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  gift: (
    <>
      <rect x="3.5" y="8" width="17" height="4" rx="1" />
      <path d="M5 12v8h14v-8M12 8v12" />
      <path d="M12 8C10.6 5 7 4.4 7 6.6 7 8 9.6 8 12 8Zm0 0c1.4-3 5-3.6 5-1.4C17 8 14.4 8 12 8Z" />
    </>
  ),
  lantern: (
    <>
      <path d="M12 2.5v2.5M9.5 5h5" />
      <path d="M9.5 5C6 6 5 9 5 12s1 6 4.5 7h5c3.5-1 4.5-4 4.5-7s-1-6-4.5-7" />
      <path d="M12 5c-1.6 2-2.2 4.4-2.2 7s.6 5 2.2 7c1.6-2 2.2-4.4 2.2-7S13.6 7 12 5Z" />
      <path d="M12 19v2.5M10.5 21.5h3" />
    </>
  ),
};

function TickerIcon({ name }: { name: IconName }) {
  if (name === "instagram") {
    // The Instagram glyph on its brand gradient, drawn as Meta's brand guidelines show it.
    return (
      <span className="lch-ticker-icon lch-ticker-icon-ig" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false" fill="none" stroke="#fff" strokeWidth="2">
          <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5" />
          <circle cx="12" cy="12" r="3.9" />
          <circle cx="17" cy="7" r="1.15" fill="#fff" stroke="none" />
        </svg>
      </span>
    );
  }
  return (
    <span className="lch-ticker-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {PATHS[name]}
      </svg>
    </span>
  );
}
