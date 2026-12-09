import { features } from "./content";

export default function Features() {
  return (
    <section aria-label="مزايا المتجر" className="border-b border-line bg-white">
      <ul className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-3 gap-y-[18px] px-5 py-6 md:gap-6 md:px-12 md:py-8 lg:grid-cols-4">
        {features.map((f) => (
          <li key={f.title} className="flex items-center gap-2.5 md:gap-3.5">
            <span
              aria-hidden="true"
              className="flex size-10 flex-none items-center justify-center rounded-full bg-red-soft font-display text-lg font-bold text-red md:size-12 md:text-[22px]"
            >
              {f.glyph}
            </span>
            <span className="flex flex-col gap-0.5">
              <strong className="text-sm leading-snug md:text-base">{f.title}</strong>
              <span className="hidden text-sm text-muted md:block">{f.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
