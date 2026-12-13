import type { ThemeId } from "@/themes/types";
import AnimatedEmoji from "./AnimatedEmoji";
import type { EmojiName } from "./emoji";

// Festive animated emoji for the active seasonal theme. Only the active theme's set renders, so only
// its animation files are ever downloaded. The normal theme has no seasonal banner, so it has none.
const SETS: Record<ThemeId, EmojiName[]> = {
  normal: [],
  christmas: ["gift", "snowman", "glowingStar"],
  cny: ["dragon", "fireworks"],
};

/** A small row of festive emoji for the seasonal banner's `action` slot. Each plays in turn, and again on hover or tap. */
export default function SeasonalEmoji({ theme }: { theme: ThemeId }) {
  const list = SETS[theme];
  if (!list.length) return null;
  return (
    <span className="mt-1 flex items-center gap-1.5 md:gap-2.5">
      {list.map((name, i) => (
        <span key={name} data-emoji-host className="grid size-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 md:size-14">
          <AnimatedEmoji name={name} play="once" delay={0.5 + i * 0.35} className="size-8 md:size-10" />
        </span>
      ))}
    </span>
  );
}
