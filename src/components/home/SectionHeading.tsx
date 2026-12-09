export default function SectionHeading({ eyebrow, children, id }: { eyebrow: React.ReactNode; children: React.ReactNode; id?: string }) {
  return (
    <div className="flex flex-col gap-1 md:gap-2">
      <span className="text-[13px] font-semibold text-red md:text-[15px]">{eyebrow}</span>
      <h2 id={id} className="font-display text-[28px] font-bold leading-snug md:text-[42px]">
        {children}
      </h2>
    </div>
  );
}
