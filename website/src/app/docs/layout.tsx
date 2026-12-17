import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import SidebarNav from "./sidebar-nav";
import Breadcrumb from "./breadcrumb";
import Pager from "./pager";

// The docs shell: the shared capsule header, a sticky grouped sidebar on
// desktop, a scrollable chip row on mobile, and a centred content column with
// breadcrumb and prev/next pager around the page body.
export const metadata: Metadata = {
  title: {
    default: "Clove OS docs",
    template: "%s | Clove OS docs",
  },
  description:
    "The Clove OS inference API: an OpenAI-shaped chat completions endpoint with per-key usage metering, streaming on the managed lane, and limits enforced server side.",
  robots: { index: false },
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-[1180px] items-stretch pt-2">
        <aside className="hidden w-64 flex-none border-r border-[var(--line)] lg:block">
          <div className="sticky top-[96px] h-[calc(100vh-96px)] overflow-y-auto">
            <SidebarNav variant="sidebar" />
          </div>
        </aside>

        <main id="main-content" className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-[800px] px-5 pb-24 pt-8 sm:px-8 sm:pt-10">
            <div className="mb-7 lg:hidden">
              <SidebarNav variant="chips" />
            </div>
            <p className="mono mb-6 text-[0.75rem] uppercase tracking-[0.08em] text-[var(--faint)]">
              <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--gold)] align-[1px]" aria-hidden />
              Early access · the API may change
            </p>
            <Breadcrumb />
            {children}
            <Pager />
          </div>
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
