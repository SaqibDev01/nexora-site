import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ScrollProgressBar from "@/components/motion/ScrollProgressBar";
import { getCategories } from "@/lib/api";

/**
 * Layout for the public-facing site: smooth scrolling, the reading-progress
 * bar, and the shared header + footer. The admin panel lives outside this
 * group so it gets its own chrome.
 */
export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = await getCategories();

  return (
    <>
      <ScrollProgressBar />
      <SmoothScroll>
        <Header categories={categories} />
        <main>{children}</main>
        <Footer categories={categories} />
      </SmoothScroll>
    </>
  );
}
