import type { Metadata } from "next";
import { Suspense } from "react";
import ContactCta from "@/components/products/ContactCta";
import PageHero from "@/components/products/PageHero";
import ProductBrowser from "@/components/products/ProductBrowser";
import ProductBrowserFallback from "@/components/products/ProductBrowserFallback";
import { productTexts } from "@/i18n/messages/products";
import JsonLd from "@/components/seo/JsonLd";
import { common } from "@/i18n/messages/common";
import { seo } from "@/i18n/messages/seo";
import { getCatalog } from "@/i18n/server";
import { storeFacts } from "@/lib/seo/facts";
import { pageNode, productListNode } from "@/lib/seo/schema";
import { pageMeta } from "@/lib/seo/site";

export async function generateMetadata(): Promise<Metadata> {
  const cat = await getCatalog();
  const t = seo[cat.lang].products;
  // The filtered and paginated views (?category=, ?page=) all point here as their canonical address.
  return pageMeta({ lang: cat.lang, path: "/products", title: t.title, description: t.description(storeFacts(cat)) });
}

export default async function ProductsPage() {
  const cat = await getCatalog();
  const { lang } = cat;
  const t = productTexts[lang].productsPage;
  const crumbs = [
    { name: common[lang].nav.home, path: "/" },
    { name: t.crumb, path: "/products" },
  ];
  return (
    <>
      <JsonLd
        nodes={[
          pageNode({ lang, path: "/products", name: seo[lang].products.title, description: seo[lang].products.description(storeFacts(cat)), type: "CollectionPage", crumbs }),
          productListNode(lang, t.title, cat.products),
        ]}
      />
      <PageHero lang={lang} title={t.title} crumb={t.crumb} intro={t.intro} introShort={t.introShort} emoji="package" />
      <Suspense fallback={<ProductBrowserFallback lang={lang} />}>
        <ProductBrowser />
      </Suspense>
      <ContactCta lang={lang} />
    </>
  );
}
