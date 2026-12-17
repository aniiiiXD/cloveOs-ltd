import type { Metadata } from "next";
import { Geist_Mono, Instrument_Sans } from "next/font/google";
import { BRAND_NAME, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import "./globals.css";

// Variable names are kept (--font-archivo / --font-roboto-mono) so every
// existing reference picks up the new faces.
const archivo = Instrument_Sans({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const robotoMono = Geist_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: BRAND_NAME,
  metadataBase: new URL("https://www.cloveos.com"),
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: BRAND_NAME,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${robotoMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
