import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { productById } from "@/lib/data";
import { featuredIds } from "./content";
import SectionHeading from "./SectionHeading";

export default function Featured() {
  return (
    <section aria-labelledby="home-featured" className="mx-auto max-w-[1280px] px-5 pb-14 pt-10 md:px-12 md:pb-28 md:pt-[88px]">
      <div className="mb-5 flex items-end justify-between gap-4 md:mb-10">
        <SectionHeading eyebrow="精选 · مختارات" id="home-featured">
          الأكثر حباً<span className="hidden md:inline"> عند زبائننا</span>
        </SectionHeading>
        <Link
          href="/products"
          className="inline-flex min-h-11 items-center text-[15px] font-semibold text-red hover:text-red-deep md:rounded-full md:border-[1.5px] md:border-ink md:px-[22px] md:text-base md:text-ink md:hover:bg-ink md:hover:text-white"
        >
          عرض الكل
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-8 lg:grid-cols-4">
        {featuredIds.map((id, i) => (
          <li key={id} className={i >= 6 ? "hidden lg:block" : undefined}>
            <ProductCard product={productById(id)} sizes="(min-width: 1024px) 280px, (min-width: 768px) 30vw, 45vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}
