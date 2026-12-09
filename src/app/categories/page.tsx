import type { Metadata } from "next";
import { CategoryCard, FeaturedCategoryCard } from "@/components/categories/CategoryCards";
import PaginatedList from "@/components/categories/PaginatedList";
import PageHero from "@/components/products/PageHero";
import { categories } from "@/lib/data";

export const metadata: Metadata = {
  title: "الفئات",
  description: "سبع فئات تجمع ما نحبّه من الصين: الحلو والحار والمالح، المشروبات، وزينة الحظ.",
};

const PER_PAGE = 4;

export default function CategoriesPage() {
  const [featured, ...rest] = categories;

  return (
    <>
      <PageHero
        title="الفئات"
        zh="分类"
        crumb="الفئات"
        intro="سبع فئات تجمع ما نحبّه من الصين: الحلو والحار والمالح، المشروبات، وزينة الحظ."
        introShort="الحلو والحار والمالح، المشروبات، وزينة الحظ."
      />

      <section aria-label="الفئة الأشهر" className="mx-auto max-w-[1280px] px-5 pb-2 pt-5 md:px-12 md:pb-6 md:pt-14">
        <FeaturedCategoryCard category={featured} />
      </section>

      <section aria-labelledby="all-categories" className="mx-auto max-w-[1280px] px-5 pb-10 pt-3 md:px-12 md:pb-[104px] md:pt-6">
        <h2 id="all-categories" className="sr-only">
          باقي الفئات
        </h2>
        <PaginatedList
          label="باقي الفئات"
          perPage={PER_PAGE}
          listClassName="grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:gap-6"
          items={rest.map((c) => ({ key: c.slug, node: <CategoryCard category={c} /> }))}
        />
      </section>
    </>
  );
}
