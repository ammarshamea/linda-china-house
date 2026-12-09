import type { Metadata } from "next";
import { Suspense } from "react";
import ContactCta from "@/components/products/ContactCta";
import PageHero from "@/components/products/PageHero";
import ProductBrowser from "@/components/products/ProductBrowser";
import ProductBrowserFallback from "@/components/products/ProductBrowserFallback";
import { productTexts } from "@/i18n/messages/products";
import { getLang } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = productTexts[await getLang()].productsPage;
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function ProductsPage() {
  const lang = await getLang();
  const t = productTexts[lang].productsPage;
  return (
    <>
      <PageHero lang={lang} title={t.title} accent={t.accent} crumb={t.crumb} intro={t.intro} introShort={t.introShort} />
      <Suspense fallback={<ProductBrowserFallback lang={lang} />}>
        <ProductBrowser />
      </Suspense>
      <ContactCta lang={lang} />
    </>
  );
}
