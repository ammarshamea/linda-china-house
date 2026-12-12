/** Eyebrow content. */
export function AccentPair({ text }: { text: { text: string } }) {
  return <>{text.text}</>;
}

/**
 * One wording for every screen size. (Texts used to have a short phone version and a long
 * desktop version rendered side by side; now only the full one is rendered, so nothing repeats.)
 */
export function Fit({ text }: { text: { sm: string; md: string } }) {
  return <>{text.md}</>;
}
