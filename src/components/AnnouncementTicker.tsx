"use client";

import { useEffect, useId, useRef, useState } from "react";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import type { EmojiName } from "@/components/motion/emoji";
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
 * It pauses on hover, while anything in it has keyboard focus, and with the pause button
 * (WCAG 2.2.2). With reduced motion it does not move at all: the messages sit in a row that can
 * be swiped, and the button is hidden.
 */

/** Pixels per second: slow enough to read in one pass. */
const SPEED = 40;

/** `text` leads in white, `gold` follows in gold; a `badge` message shows its text as a gold seal. */
type Message = { key: string; emoji: EmojiName; text: string; gold: string; goldLtr?: boolean; badge?: boolean };

function useMessages(): Message[] {
  const lang = useLang();
  const theme = useTheme();
  const { site, categories } = useCatalog();
  const t = common[lang].ticker;

  const seasonal: Message[] = [];
  if (theme === "christmas") {
    const c = christmasCopy[lang];
    seasonal.push({ key: "season", emoji: "gift", text: c.eyebrow, gold: `${c.title} ${c.accent}`, badge: true });
  } else if (theme === "cny") {
    const c = cnyConfig.copy[lang];
    seasonal.push({ key: "season", emoji: "dragon", text: c.eyebrow, gold: `${c.title} ${c.accent}`, badge: true });
  }

  const shelves = categories
    .filter((c) => c.count > 0)
    .slice(0, 4)
    .map((c) => c.name)
    .join(" · ");

  return [
    ...seasonal,
    { key: "welcome", emoji: "wavingHand", text: t.welcome, gold: site.name, goldLtr: true },
    { key: "authentic", emoji: "chopsticks", text: t.authentic, gold: t.authenticMore },
    ...(shelves ? [{ key: "shelves", emoji: "dango" as const, text: t.shelves, gold: shelves }] : []),
    { key: "hours", emoji: "tea", text: t.hours, gold: site.hoursShort },
    { key: "instagram", emoji: "cameraFlash", text: t.instagram, gold: site.instagram, goldLtr: true },
  ];
}

export default function AnnouncementTicker() {
  const lang = useLang();
  const t = common[lang].ticker;
  const messages = useMessages();
  const [paused, setPaused] = useState(false);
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
        <AnimatedEmoji name={m.emoji} play="view" delay={0.15} className="size-[22px] md:size-6" />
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
    <section ref={rootRef} aria-label={t.label} data-paused={paused ? "" : undefined} className="lch-ticker">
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

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? t.play : t.pause}
        title={paused ? t.play : t.pause}
        className="lch-ticker-toggle"
      >
        <span className="lch-ticker-toggle-ring">
          {paused ? (
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
              <path d="M5 3.2v9.6c0 .5.5.8.9.5l7-4.8a.6.6 0 0 0 0-1l-7-4.8c-.4-.3-.9 0-.9.5Z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
              <rect x="3.5" y="3" width="3" height="10" rx="1" fill="currentColor" />
              <rect x="9.5" y="3" width="3" height="10" rx="1" fill="currentColor" />
            </svg>
          )}
        </span>
      </button>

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
