import AboutBand from "@/components/home/AboutBand";
import CategoryStrip from "@/components/home/CategoryStrip";
import Featured from "@/components/home/Featured";
import Features from "@/components/home/Features";
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import NewArrivals from "@/components/home/NewArrivals";
import VisitSection from "@/components/home/VisitSection";

export default function Home() {
  return (
    <>
      <Intro />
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
