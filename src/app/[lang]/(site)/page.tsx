import AboutBand from "@/components/home/AboutBand";
import CategoryStrip from "@/components/home/CategoryStrip";
import Featured from "@/components/home/Featured";
import Features from "@/components/home/Features";
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import NewArrivals from "@/components/home/NewArrivals";
import VisitSection from "@/components/home/VisitSection";
import { getLang } from "@/i18n/server";
import { getActiveTheme } from "@/lib/db";
import { HeroBanner } from "@/themes";

export default async function Home() {
  const [lang, theme] = await Promise.all([getLang(), getActiveTheme()]);
  return (
    <>
      <Intro />
      <HeroBanner theme={theme} lang={lang} />
      <Hero />
      <Features />
      <CategoryStrip />
      <Featured />
      <AboutBand />
      <NewArrivals />
      <VisitSection />
    </>
  );
}
