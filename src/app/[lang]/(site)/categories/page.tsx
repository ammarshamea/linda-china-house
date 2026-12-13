import type { Metadata } from "next";
import { CategoryCard, FeaturedCategoryCard } from "@/components/categories/CategoryCards";
import PaginatedList from "@/components/categories/PaginatedList";
import PageHero from "@/components/products/PageHero";
import { productTexts } from "@/i18n/messages/products";
import { getCatalog, getLang } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = productTexts[await getLang()].categoriesPage;
  return { title: t.metaTitle, description: t.metaDescription };
}

// The featured card plus six per page, so a typical store shows every category on one page.
const PER_PAGE = 6;

export default async function CategoriesPage() {
  const { lang, categories } = await getCatalog();
  const t = productTexts[lang].categoriesPage;
  const [featured, ...rest] = categories;
  if (!featured) return <PageHero lang={lang} title={t.title} crumb={t.crumb} intro={t.intro(0)} introShort={t.introShort} emoji="chopsticks" />;

  return (
    <>
      <PageHero lang={lang} title={t.title} crumb={t.crumb} intro={t.intro(categories.length)} introShort={t.introShort} emoji="chopsticks" />

      <section aria-label={t.featured} className="mx-auto max-w-[1280px] px-5 pb-2 pt-5 md:px-12 md:pb-6 md:pt-14">
        <FeaturedCategoryCard lang={lang} category={featured} />
      </section>

      <section data-reveal="stagger" aria-labelledby="all-categories" className="mx-auto max-w-[1280px] px-5 pb-10 pt-3 md:px-12 md:pb-[104px] md:pt-6">
        <h2 id="all-categories" className="sr-only">
          {t.restLabel}
        </h2>
        <PaginatedList
          label={t.restLabel}
          perPage={PER_PAGE}
          listClassName="grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:gap-6"
          items={rest.map((c) => ({ key: c.slug, node: <CategoryCard lang={lang} category={c} /> }))}
        />
      </section>
    </>
  );
}
