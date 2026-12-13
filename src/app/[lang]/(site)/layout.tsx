import { Suspense } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import InstallPrompt from "@/components/InstallPrompt";
import { installCaptureScript } from "@/components/installCapture";
import SiteMotion from "@/components/motion/SiteMotion";
import JsonLd from "@/components/seo/JsonLd";
import { getCatalog } from "@/i18n/server";
import { storeNode, websiteNode } from "@/lib/seo/schema";

/** The shop and the website as structured data, on every public page. Pages add their own nodes that point here. */
async function StoreJsonLd() {
  return <JsonLd nodes={[storeNode(await getCatalog()), websiteNode()]} />;
}

/** Public pages: store header and footer around the page. */
export default function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <>
      <StoreJsonLd />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      {/* Reads the current address (for re-running on navigation), so it waits behind Suspense like the menu. */}
      <Suspense fallback={null}>
        <SiteMotion />
      </Suspense>
      {/* Holds the browser's install offer until the invitation below is ready to show it. */}
      <script dangerouslySetInnerHTML={{ __html: installCaptureScript }} />
      <InstallPrompt />
    </>
  );
}
