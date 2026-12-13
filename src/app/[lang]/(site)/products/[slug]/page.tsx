import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import FlavorChoice, { FlavorProvider } from "@/components/products/FlavorChoice";
import FlavorPicker from "@/components/products/FlavorPicker";
import { MobileActionBar, ProductActions } from "@/components/products/ProductActions";
import ProductGallery from "@/components/products/ProductGallery";
import {
  relatedTo,
  specsFor,
  subtitleFor,
  variantsOf,
  whatsappMessage,
} from "@/components/products/productDetails";
import { localePath } from "@/i18n/config";
import { common } from "@/i18n/messages/common";
import { productTexts } from "@/i18n/messages/products";
import { getCatalog } from "@/i18n/server";
import JsonLd from "@/components/seo/JsonLd";
import { seo } from "@/i18n/messages/seo";
import { getActiveTheme, getStoreData } from "@/lib/db";
import { storeFacts } from "@/lib/seo/facts";
import { pageNode, productId, productNode } from "@/lib/seo/schema";
import { pageMeta } from "@/lib/seo/site";

/** The language comes from the parent [lang] layout; this only adds the slugs. */
export async function generateStaticParams() {
  const { products } = await getStoreData();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cat = await getCatalog();
  const product = cat.productBySlug(slug);
  if (!product) return {};
  const t = seo[cat.lang].product;
  return pageMeta({
    lang: cat.lang,
    path: `/products/${product.slug}`,
    title: t.title(product.name, product.categoryName),
    description: t.description(storeFacts(cat), product.name, product.desc, cat.formatPrice(product.price), product.inStock),
    image: `/og/product/${product.slug}`,
    imageAlt: product.name,
  });
}

/** The slug is read inside Suspense, so the page can be rebuilt (or shown first time) after a dashboard change. */
export default function ProductPage({ params }: PageProps<"/[lang]/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="mx-auto grid max-w-[1280px] gap-8 px-5 pb-16 pt-8 md:grid-cols-2 md:px-12" aria-busy="true">
      <div className="aspect-[4/5] animate-pulse rounded-[28px] bg-tile" />
      <div className="flex flex-col gap-4 pt-4">
        <div className="h-5 w-32 animate-pulse rounded-full bg-tile" />
        <div className="h-10 w-3/4 animate-pulse rounded-full bg-tile" />
        <div className="h-8 w-40 animate-pulse rounded-full bg-tile" />
        <div className="h-24 animate-pulse rounded-3xl bg-tile" />
      </div>
    </div>
  );
}

async function ProductDetails({ params }: Pick<PageProps<"/[lang]/products/[slug]">, "params">) {
  const { slug } = await params;
  const cat = await getCatalog();
  const { lang, categoryBySlug, productBySlug, formatPrice, whatsappLink } = cat;
  const theme = await getActiveTheme();
  const product = productBySlug(slug);
  if (!product) notFound();

  const c = common[lang];
  const t = productTexts[lang].product;
  const category = categoryBySlug(product.category);
  const variants = variantsOf(cat, product);
  const related = relatedTo(cat, product);
  const whatsappHref = whatsappLink(whatsappMessage(cat, product));
  const flavors = product.flavors.map((f) => ({ ...f, href: whatsappLink(whatsappMessage(cat, product, f.name)) }));
  const subtitle = subtitleFor(cat, product);
  const categoryHref = category && localePath(lang, `/categories/${category.slug}`);
  const path = `/products/${product.slug}`;
  const crumbs = [
    { name: c.nav.home, path: "/" },
    { name: c.nav.products, path: "/products" },
    ...(category ? [{ name: category.name, path: `/categories/${category.slug}` }] : []),
    { name: product.name, path },
  ];
  const crumbLink = "text-muted hover:text-red";

  return (
    <FlavorProvider options={flavors}>
      <JsonLd
        nodes={[
          pageNode({ lang, path, name: product.name, description: product.desc, type: "ItemPage", crumbs, mainEntity: productId(lang, product) }),
          productNode(cat, product),
        ]}
      />
      <div className="mx-auto max-w-[1280px] px-5 pb-8 pt-4 md:px-12 md:pb-24 md:pt-8">
        <nav aria-label={c.breadcrumb} className="mb-4 md:mb-8">
          <ol className="flex flex-wrap gap-1.5 text-[13px] text-muted md:gap-2 md:text-sm">
            <li>
              <Link href={localePath(lang)} className={crumbLink}>
                {c.nav.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={localePath(lang, "/products")} className={crumbLink}>
                {c.nav.products}
              </Link>
            </li>
            {category && categoryHref && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={categoryHref} className={crumbLink}>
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
          <ProductGallery lang={lang} product={product} badge={product.bestSeller ? t.bestSeller : undefined} />

          <div className="flex min-w-0 flex-col gap-4 md:gap-[22px] lg:flex-[1_1_440px] lg:pt-2">
            <div className="flex flex-col gap-2 md:gap-2.5">
              {category && categoryHref && (
                <Link
                  href={categoryHref}
                  className="self-start rounded-full bg-red-soft px-3 py-[5px] text-[13px] font-semibold text-red-deep hover:text-red md:px-3.5 md:py-1.5 md:text-sm"
                >
                  {category.name}
                </Link>
              )}
              <h1 className="font-display text-[30px] font-bold leading-[1.35] md:text-[44px] md:leading-[1.3]">{product.name}</h1>
              <p className="text-[15px] text-muted md:text-lg">
                {subtitle}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 md:justify-start">
              <span className="font-display text-[32px] font-bold text-red md:text-[40px]">{formatPrice(product.price)}</span>
              {product.inStock ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6B3A] md:gap-2 md:text-[15px]">
                  <span aria-hidden="true" className="size-2 rounded-full bg-[#1F6B3A]" />
                  {t.inStock}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-deep md:gap-2 md:text-[15px]">
                  <span aria-hidden="true" className="size-2 rounded-full bg-red-deep" />
                  {t.soldOut}
                </span>
              )}
            </div>

            <p className="text-[15px] leading-[1.85] text-body md:text-[17px] md:leading-[1.9]">{product.desc}</p>

            <FlavorChoice label={t.flavor} hint={t.flavorPick} />
            <FlavorPicker lang={lang} product={product} variants={variants} />

            <ProductActions lang={lang} whatsappHref={whatsappHref} />

            <dl className="mt-1 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-line bg-line md:mt-2 md:rounded-[20px]">
              {specsFor(cat, product).map((s) => (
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
              <span className="hidden text-[15px] font-semibold text-red md:block">
                {t.relatedEyebrow.text}
              </span>
              <h2 id="related-title" className="font-display text-2xl font-bold md:text-4xl">
                {t.relatedTitle}
              </h2>
            </div>
            <Link href={localePath(lang, "/products")} className="inline-flex min-h-11 items-center text-sm font-semibold text-red hover:text-red-deep md:text-base">
              <span className="md:hidden">{t.allShort}</span>
              <span className="hidden md:inline">
                {t.allProducts}{" "}
                <span aria-hidden="true" className="inline-block rtl:rotate-180">
                  →
                </span>
              </span>
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-[22px] md:grid-cols-4 md:gap-6">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} lang={lang} theme={theme} sizes="(min-width: 1280px) 280px, (min-width: 768px) 22vw, 45vw" />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <MobileActionBar lang={lang} whatsappHref={whatsappHref} />
    </FlavorProvider>
  );
}
