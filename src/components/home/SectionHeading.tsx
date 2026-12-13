import AnimatedEmoji, { type EmojiPlay } from "@/components/motion/AnimatedEmoji";
import type { EmojiName } from "@/components/motion/emoji";

type Props = {
  eyebrow: React.ReactNode;
  children: React.ReactNode;
  id?: string;
  /** Animated emoji that belongs to the title (sits at its end and is stamped on with it). */
  emoji?: EmojiName;
  emojiPlay?: EmojiPlay;
};

/** Section heading. Its parts carry data-r hooks for the "heading" entrance in components/motion/SiteMotion. */
export default function SectionHeading({ eyebrow, children, id, emoji, emojiPlay = "once" }: Props) {
  return (
    <div data-reveal="heading" className="flex flex-col gap-1 md:gap-2">
      <span className="flex items-center gap-2.5">
        <span data-r="rule" aria-hidden="true" className="block h-[1.5px] w-6 bg-gold md:w-9" />
        <span data-r="eyebrow" className="text-[13px] font-semibold text-red md:text-[15px]">
          {eyebrow}
        </span>
      </span>
      <h2 id={id} className="font-display text-[28px] font-bold leading-snug md:text-[42px]">
        <span data-r="title" className="inline-block">
          {children}
          {/* Inside the title's line so it stays beside the last word when the title wraps */}
          {emoji && (
            <span data-r="emoji" className="ms-3 inline-flex align-middle">
              <AnimatedEmoji name={emoji} play={emojiPlay} delay={0.55} className="size-9 md:size-12" />
            </span>
          )}
        </span>
      </h2>
    </div>
  );
}
