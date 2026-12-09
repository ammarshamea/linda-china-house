/** Eyebrow content. */
export function AccentPair({ text }: { text: { text: string } }) {
  return <>{text.text}</>;
}

/** Shows the short wording on phones and the longer one from md up. */
export function Fit({ text }: { text: { sm: string; md: string } }) {
  return (
    <>
      <span className="md:hidden">{text.sm}</span>
      <span className="hidden md:inline">{text.md}</span>
    </>
  );
}
