import { useEffect } from "react";
import TopBar from "./components/TopBar";
import ArticleContent from "./components/ArticleContent";
import Sidebar from "./components/Sidebar";
import RelatedSection from "./components/RelatedSection";
import Footer from "./components/Footer";

export default function App() {
  // Back-to-top dynamic button or simple scroll restoration
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div 
      className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-foreground antialiased" 
      id="sprep-editorial-template-root"
    >
      
      {/* 1) Minimal top bar highlighting context metadata */}
      <TopBar />

      {/* 2) Layout — Two Column main structure */}
      <main className="max-w-[1280px] mx-auto px-6 sm:px-8 mt-10 md:mt-14" id="main-content-layout">
        <div className="grid grid-cols-12 gap-8 lg:gap-14">
          
          {/* Main Long-form Editorial Article */}
          <ArticleContent />

          {/* Sticky Editorial Sidebar */}
          <div className="col-span-12 lg:col-span-4" id="sidebar-container-column">
            <div className="lg:sticky lg:top-24 self-start space-y-8 pb-10">
              <Sidebar />
            </div>
          </div>

        </div>
      </main>

      {/* 3) Related Articles section (Full width grid of 4 cards) */}
      <RelatedSection />

      {/* 4) Footer containing newsletter sign-up, links columns, social vectors */}
      <Footer />

    </div>
  );
}
