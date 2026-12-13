import { Suspense } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiteMotion from "@/components/motion/SiteMotion";

/** Public pages: store header and footer around the page. */
export default function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      {/* Reads the current address (for re-running on navigation), so it waits behind Suspense like the menu. */}
      <Suspense fallback={null}>
        <SiteMotion />
      </Suspense>
    </>
  );
}
