import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import FlavorPicker from "@/components/products/FlavorPicker";
import { MobileActionBar, ProductActions } from "@/components/products/ProductActions";
import ProductGallery from "@/components/products/ProductGallery";
import {
  isBestSeller,
  relatedTo,
  specsFor,
  subtitleFor,
  variantsOf,
  whatsappMessage,
} from "@/components/products/productDetails";
import { categoryBySlug, formatPrice, productBySlug, products, whatsappLink } from "@/lib/data";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return {};
  return { title: product.name, description: product.desc };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();

  const category = categoryBySlug(product.category);
  const variants = variantsOf(product);
  const related = relatedTo(product);
  const whatsappHref = whatsappLink(whatsappMessage(product));
  const crumbLink = "text-muted hover:text-red";

  return (
    <div>
      <div className="mx-auto max-w-[1280px] px-5 pb-8 pt-4 md:px-12 md:pb-24 md:pt-8">
        <nav aria-label="مسار التصفح" className="mb-4 md:mb-8">
          <ol className="flex flex-wrap gap-1.5 text-[13px] text-muted md:gap-2 md:text-sm">
            <li>
              <Link href="/" className={crumbLink}>
                الرئيسية
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/products" className={crumbLink}>
                المنتجات
              </Link>
            </li>
            {category && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/products?category=${category.slug}`} className={crumbLink}>
                    {category.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-ink">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="flex flex-col gap-6 md:gap-12 lg:flex-row lg:items-start lg:gap-16">
          <ProductGallery product={product} variants={variants} badge={isBestSeller(product) ? "الأكثر طلباً" : undefined} />

          <div className="flex min-w-0 flex-col gap-4 md:gap-[22px] lg:flex-[1_1_440px] lg:pt-2">
            <div className="flex flex-col gap-2 md:gap-2.5">
              {category && (
                <Link
                  href={`/products?category=${category.slug}`}
                  className="self-start rounded-full bg-red-soft px-3 py-[5px] text-[13px] font-semibold text-red-deep hover:text-red md:px-3.5 md:py-1.5 md:text-sm"
                >
                  {category.name}
                </Link>
              )}
              <h1 className="font-display text-[30px] font-bold leading-[1.35] md:text-[44px] md:leading-[1.3]">{product.name}</h1>
              <p className="text-[15px] text-muted md:text-lg">{subtitleFor(product)}</p>
            </div>

            <div className="flex items-center justify-between gap-4 md:justify-start">
              <span dir="ltr" className="font-display text-[32px] font-bold text-red md:text-[40px]">
                {formatPrice(product.price)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6B3A] md:gap-2 md:text-[15px]">
                <span aria-hidden="true" className="size-2 rounded-full bg-[#1F6B3A]" />
                متوفر في المتجر
              </span>
            </div>

            <p className="text-[15px] leading-[1.85] text-body md:text-[17px] md:leading-[1.9]">{product.desc}</p>

            <FlavorPicker product={product} variants={variants} />

            <ProductActions whatsappHref={whatsappHref} />

            <dl className="mt-1 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-line bg-line md:mt-2 md:rounded-[20px]">
              {specsFor(product).map((s) => (
                <div key={s.label} className="bg-white px-3.5 py-3 md:px-5 md:py-4">
                  <dt className="text-xs text-muted md:text-[13px]">{s.label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold md:mt-1 md:text-base">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <section aria-labelledby="related-title" className="mt-11 md:mt-28">
          <div className="mb-[18px] flex flex-wrap items-end justify-between gap-4 md:mb-8">
            <div className="flex flex-col gap-2">
              <span className="hidden text-[15px] font-semibold text-red md:block">推荐 · اقتراحات</span>
              <h2 id="related-title" className="font-display text-2xl font-bold md:text-4xl">
                قد يعجبك أيضاً
              </h2>
            </div>
            <Link href="/products" className="inline-flex min-h-11 items-center text-sm font-semibold text-red hover:text-red-deep md:text-base">
              <span className="md:hidden">الكل</span>
              <span className="hidden md:inline">كل المنتجات ←</span>
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-[22px] md:grid-cols-4 md:gap-6">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} sizes="(min-width: 1280px) 280px, (min-width: 768px) 22vw, 45vw" />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <MobileActionBar whatsappHref={whatsappHref} />
    </div>
  );
}
