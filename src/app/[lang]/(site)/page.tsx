import type { Metadata } from "next";
import AboutBand from "@/components/home/AboutBand";
import BestSellers from "@/components/home/BestSellers";
import CategoryStrip from "@/components/home/CategoryStrip";
import Featured from "@/components/home/Featured";
import Features from "@/components/home/Features";
import Hero from "@/components/home/Hero";
import Intro from "@/components/intro/Intro";
import NewArrivals from "@/components/home/NewArrivals";
import VisitSection from "@/components/home/VisitSection";
import SeasonalEmoji from "@/components/motion/SeasonalEmoji";
import JsonLd from "@/components/seo/JsonLd";
import { seo } from "@/i18n/messages/seo";
import { getCatalog } from "@/i18n/server";
import { storeFacts } from "@/lib/seo/facts";
import { pageNode, STORE_ID } from "@/lib/seo/schema";
import { pageMeta } from "@/lib/seo/site";

export async function generateMetadata(): Promise<Metadata> {
  const cat = await getCatalog();
  const t = seo[cat.lang].home;
  return pageMeta({ lang: cat.lang, title: t.title, description: t.description(storeFacts(cat)), absoluteTitle: true });
}
import { getActiveTheme } from "@/lib/db";
import { HeroBanner } from "@/themes";

export default async function Home() {
  const [cat, theme] = await Promise.all([getCatalog(), getActiveTheme()]);
  const { lang } = cat;
  const t = seo[lang].home;
  return (
    <>
      <JsonLd nodes={[pageNode({ lang, path: "/", name: t.title, description: t.description(storeFacts(cat)), mainEntity: STORE_ID })]} />
      <Intro />
      <HeroBanner theme={theme} lang={lang} action={<SeasonalEmoji theme={theme} />} />
      <Hero />
      <Features />
      <CategoryStrip />
      <BestSellers />
      <Featured />
      <AboutBand />
      <NewArrivals />
      <VisitSection />
    </>
  );
}
