import type { Metadata } from "next";
import LooksPage from "@/components/looks/LooksPage";
import { BRAND_NAME, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { url: "/", siteName: BRAND_NAME, type: "website", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default function Home() {
  return <LooksPage />;
}
