import type { Metadata } from "next";
import { CategoryCard, FeaturedCategoryCard } from "@/components/categories/CategoryCards";
import PaginatedList from "@/components/categories/PaginatedList";
import PageHero from "@/components/products/PageHero";
import { productTexts } from "@/i18n/messages/products";
import JsonLd from "@/components/seo/JsonLd";
import { common } from "@/i18n/messages/common";
import { seo } from "@/i18n/messages/seo";
import { getCatalog } from "@/i18n/server";
import { storeFacts } from "@/lib/seo/facts";
import { categoryListNode, pageNode } from "@/lib/seo/schema";
import { pageMeta } from "@/lib/seo/site";

export async function generateMetadata(): Promise<Metadata> {
  const cat = await getCatalog();
  const t = seo[cat.lang].categories;
  return pageMeta({ lang: cat.lang, path: "/categories", title: t.title, description: t.description(storeFacts(cat)) });
}

// The featured card plus six per page, so a typical store shows every category on one page.
const PER_PAGE = 6;

export default async function CategoriesPage() {
  const cat = await getCatalog();
  const { lang, categories } = cat;
  const t = productTexts[lang].categoriesPage;
  const jsonLd = (
    <JsonLd
      nodes={[
        pageNode({
          lang,
          path: "/categories",
          name: seo[lang].categories.title,
          description: seo[lang].categories.description(storeFacts(cat)),
          type: "CollectionPage",
          crumbs: [
            { name: common[lang].nav.home, path: "/" },
            { name: t.crumb, path: "/categories" },
          ],
        }),
        categoryListNode(lang, t.title, categories),
      ]}
    />
  );
  const [featured, ...rest] = categories;
  if (!featured) return <PageHero lang={lang} title={t.title} crumb={t.crumb} intro={t.intro(0)} introShort={t.introShort} emoji="chopsticks" />;

  return (
    <>
      {jsonLd}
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
