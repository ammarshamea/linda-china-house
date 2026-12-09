import type { Metadata } from "next";
import { Suspense } from "react";
import ContactCta from "@/components/products/ContactCta";
import PageHero from "@/components/products/PageHero";
import ProductBrowser from "@/components/products/ProductBrowser";
import ProductBrowserFallback from "@/components/products/ProductBrowserFallback";

export const metadata: Metadata = {
  title: "المنتجات",
  description: "تشكيلة مختارة من السناك والحلويات والمشروبات وزينة الحظ الصينية، اختر الفئة واكتشف المزيد.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="منتجاتنا"
        zh="产品"
        crumb="المنتجات"
        intro="تشكيلة مختارة من السناك والحلويات والمشروبات وزينة الحظ الصينية، اختر الفئة واكتشف المزيد."
        introShort="سناك وحلويات ومشروبات وزينة الحظ الصينية."
      />
      <Suspense fallback={<ProductBrowserFallback />}>
        <ProductBrowser />
      </Suspense>
      <ContactCta />
    </>
  );
}
