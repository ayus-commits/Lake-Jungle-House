import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/lib/site-data";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://lakejunglehouse.com"),
  title: {
    default: `${site.name} | Luxury Boutique Homestay in Nainital`,
    template: `%s | ${site.name}`
  },
  description:
    "A tranquil luxury boutique homestay in Nainital with nature views, fine dining, intimate hospitality, and easy access to the lake and local attractions.",
  keywords: [
    "Lake Jungle House Nainital",
    "luxury homestay Nainital",
    "boutique hotel Nainital",
    "nature retreat Uttarakhand",
    "Nainital luxury stay"
  ],
  openGraph: {
    title: `${site.name} | Luxury Boutique Homestay in Nainital`,
    description: site.tagline,
    url: "https://lakejunglehouse.com",
    siteName: site.name,
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
