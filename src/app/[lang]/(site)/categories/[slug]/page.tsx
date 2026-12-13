import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ContactCta from "@/components/products/ContactCta";
import { PRODUCT_CARD_SIZES, PRODUCT_GRID } from "@/components/products/listing";
import JsonLd from "@/components/seo/JsonLd";
import { localePath } from "@/i18n/config";
import { common } from "@/i18n/messages/common";
import { seo } from "@/i18n/messages/seo";
import { getCatalog } from "@/i18n/server";
import { getActiveTheme, getStoreData } from "@/lib/db";
import { storeFacts } from "@/lib/seo/facts";
import { pageNode, productListNode } from "@/lib/seo/schema";
import { pageMeta } from "@/lib/seo/site";

/*
 * One page per category, e.g. /ar/categories/noodles: its name, what it is, where to find it and
 * every product in it. This is the address search engines and shared links use for a category;
 * the filter on /products (?category=) stays as the browsing tool and points its canonical at /products.
 */

/** The language comes from the parent [lang] layout; this only adds the slugs. */
export async function generateStaticParams() {
  const { categories } = await getStoreData();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cat = await getCatalog();
  const category = cat.categoryBySlug(slug);
  if (!category) return {};
  const t = seo[cat.lang].category;
  return pageMeta({
    lang: cat.lang,
    path: `/categories/${category.slug}`,
    title: t.title(category.name),
    description: t.description(storeFacts(cat), category.name, category.desc, category.count),
    image: `/og/category/${category.slug}`,
    imageAlt: category.name,
  });
}

/** The slug is read inside Suspense, so the page can be rebuilt (or shown first time) after a dashboard change. */
export default function CategoryPage({ params }: PageProps<"/[lang]/categories/[slug]">) {
  return (
    <Suspense fallback={<div className="mx-auto min-h-[60vh] max-w-[1280px] px-5 md:px-12" aria-busy="true" />}>
      <CategoryDetails params={params} />
    </Suspense>
  );
}

async function CategoryDetails({ params }: Pick<PageProps<"/[lang]/categories/[slug]">, "params">) {
  const { slug } = await params;
  const cat = await getCatalog();
  const { lang, categories, categoryBySlug, productsIn } = cat;
  const theme = await getActiveTheme();
  const category = categoryBySlug(slug);
  if (!category) notFound();

  const c = common[lang];
  const t = seo[lang].category;
  const facts = storeFacts(cat);
  const items = productsIn(category.slug);
  const others = categories.filter((x) => x.slug !== category.slug);
  const path = `/categories/${category.slug}`;
  const crumbLink = "text-muted hover:text-red";

  return (
    <>
      <JsonLd
        nodes={[
          pageNode({
            lang,
            path,
            name: t.title(category.name),
            description: category.desc,
            type: "CollectionPage",
            crumbs: [
              { name: c.nav.home, path: "/" },
              { name: c.nav.categories, path: "/categories" },
              { name: category.name, path },
            ],
          }),
          productListNode(lang, category.name, items),
        ]}
      />

      <section className="relative overflow-hidden bg-sand">
        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-2 px-5 pb-7 pt-6 md:gap-3.5 md:px-12 md:pb-14 md:pt-12">
          <nav aria-label={c.breadcrumb} className="lch-enter-up [--d:0s]">
            <ol className="flex flex-wrap gap-1.5 text-[13px] text-muted md:gap-2 md:text-sm">
              <li>
                <Link href={localePath(lang)} className={crumbLink}>
                  {c.nav.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={localePath(lang, "/categories")} className={crumbLink}>
                  {c.nav.categories}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-ink">
                {category.name}
              </li>
            </ol>
          </nav>
          <h1 className="font-display text-[34px] font-bold leading-[1.3] md:text-[52px]">
            <span className="lch-enter-line inline-block">{category.name}</span>
          </h1>
          <p className="lch-enter-up max-w-[680px] text-[15px] leading-[1.8] text-body md:text-lg">
            {category.desc} {t.where(facts)}
          </p>
          <p className="lch-enter-up text-sm font-semibold text-red-deep md:text-[15px]">{t.count(items.length)}</p>
        </div>
      </section>

      <section aria-label={t.listLabel(category.name)} className="mx-auto max-w-[1280px] px-5 pb-8 pt-6 md:px-12 md:pb-16 md:pt-12">
        {items.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-line-strong px-5 py-10 text-center text-body">{t.empty}</p>
        ) : (
          <ul data-reveal="stagger" className={PRODUCT_GRID}>
            {items.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} lang={lang} theme={theme} sizes={PRODUCT_CARD_SIZES} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <nav aria-labelledby="other-categories" className="mx-auto max-w-[1280px] px-5 pb-12 md:px-12 md:pb-20">
        <h2 id="other-categories" className="mb-4 font-display text-xl font-bold md:text-2xl">
          {t.others}
        </h2>
        <ul className="flex flex-wrap gap-2.5">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={localePath(lang, `/categories/${o.slug}`)}
                className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-line-strong bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-red hover:text-red md:text-[15px]"
              >
                {o.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href={localePath(lang, "/products")} className="inline-flex min-h-11 items-center rounded-full bg-red-soft px-4 text-sm font-semibold text-red-deep transition-colors hover:text-red md:text-[15px]">
              {t.all}
            </Link>
          </li>
          <li>
            <Link href={localePath(lang, "/visit")} className="inline-flex min-h-11 items-center rounded-full bg-red-soft px-4 text-sm font-semibold text-red-deep transition-colors hover:text-red md:text-[15px]">
              {t.visit}
            </Link>
          </li>
        </ul>
      </nav>

      <ContactCta lang={lang} />
    </>
  );
}
