// Animated emoji the site uses: Google Noto Animated Emoji (CC BY 4.0), stored in /public/emoji.
// Each one has <codepoint>.json (Lottie animation) and <codepoint>.svg (still image for the first
// paint, reduced motion and load errors). Every file was checked against the official catalog
// (googlefonts.github.io/noto-emoji-animation) before it was added. To add one: download
// fonts.gstatic.com/s/e/notoemoji/latest/<codepoint>/lottie.json and /emoji.svg into /public/emoji.

export const EMOJI = {
  fire: "1f525",
  trophy: "1f3c6",
  glowingStar: "1f31f",
  sparkles: "2728",
  sparklingHeart: "1f496",
  goldMedal: "1f947",
  package: "1f4e6",
  dango: "1f361",
  potato: "1f954",
  steamingBowl: "1f35c",
  bubbleTea: "1f9cb",
  mango: "1f96d",
  dragon: "1f409",
  house: "1f3e0",
  alarmClock: "23f0",
  speechBubble: "1f4ac",
  cameraFlash: "1f4f8",
  cherryBlossom: "1f338",
  fireworks: "1f386",
  gift: "1f381",
  snowman: "26c4",
  chopsticks: "1f962",
  car: "1f697",
  wavingHand: "1f44b",
  tea: "1f375",
} as const;

export type EmojiName = keyof typeof EMOJI;

export const emojiSrc = (name: EmojiName) => {
  const code = EMOJI[name];
  return { lottie: `/emoji/${code}.json`, still: `/emoji/${code}.svg` };
};

/** Emoji for each store category (by slug). A category added later simply shows none. */
const CATEGORY_EMOJI: Record<string, EmojiName> = {
  "mochi-sweets": "dango",
  "chips-snacks": "potato",
  spicy: "fire",
  noodles: "steamingBowl",
  "drinks-dairy": "bubbleTea",
  "dried-fruit": "mango",
  decorations: "dragon",
  "christmas-decor": "snowman",
  "greeting-cards": "gift",
};

export const categoryEmoji = (slug: string | null | undefined): EmojiName | undefined =>
  slug ? CATEGORY_EMOJI[slug] : undefined;
