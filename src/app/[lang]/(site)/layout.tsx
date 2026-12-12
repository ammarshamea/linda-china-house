import Footer from "@/components/Footer";
import Header from "@/components/Header";

/** Public pages: store header and footer around the page. */
export default function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
