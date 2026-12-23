import { useEffect } from "react";
import { track } from "@/lib/measurement";
import { useLocation } from "react-router-dom";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ScrollToTop } from "@/components/ScrollToTop";
import { UniqueNavigation } from "@/components/UniqueNavigation";
import { InquiryProvider } from "@/components/ContactDialog";
import { UniqueFooter } from "@/components/UniqueFooter";

export function UniquePublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const {pathname} = useLocation();
  useEffect(()=>{track("visit")},[pathname]);
  const flush = ["/", "/creative", "/creative/"].includes(useLocation().pathname);
  return (
    <ErrorBoundary>
      <InquiryProvider>
        <div onClickCapture={e=>{
          const el=(e.target as Element).closest("a,button");
          const href=el?.getAttribute("href")||"";
          if(href.endsWith(".pdf"))track("resume");
          else if(href.startsWith("https://github.com/"))track("github");
          else if(href.startsWith("mailto:"))track("email_draft");
          else if(href.includes("#experiment")||href.includes("#knowledge"))track("demo");
        }} id="home" className="min-h-screen bg-background">
          <ScrollToTop />
          <a
            href="#main-content"
            className="fixed left-6 top-4 z-[60] -translate-y-20 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
          >
            Skip to main content
          </a>
          <UniqueNavigation />

          <main
            id="main-content"
            tabIndex={-1}
            className={flush ? undefined : "pt-8 sm:pt-12"}
          >
            {children}
          </main>

          <UniqueFooter />
        </div>
      </InquiryProvider>
    </ErrorBoundary>
  );
}
