import type { Metadata } from "next";
import { organizationId } from "@/lib/journal";
import localFont from "next/font/local";

const inter = localFont({
  src: "./fonts/Inter-400-600.woff2", weight: "400 600",
  variable: "--font-body", display: "swap",
});
const mono = localFont({
  src: [
    { path: "./fonts/IBM-Plex-Mono-400.woff2", weight: "400" },
    { path: "./fonts/IBM-Plex-Mono-500.woff2", weight: "500" },
  ],
  variable: "--font-mono", display: "swap", preload: false,
});
import { Traffic } from "@/components/Traffic";
import Header from "./components/header";
import Footer from "@/components/Footer";
import { SiteTheme } from "@/components/Astryx";
import "./globals.css";
import "./discovery.css";

export const metadata: Metadata = {
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : {},
  },
  metadataBase: new URL("https://moistcorp.com"),
  title: {
    default: "Moist Corp | Clothing Manufacturer",
    template: "%s",
  },
  description:
    "Moist Corp manufactures custom clothing for brands in Noida, India. Orders start at 100 pieces per style, from printed T-shirts to hoodies and trousers.",
  keywords: [
    "clothing manufacturer",
    "apparel manufacturer",
    "custom clothing manufacturing",
    "private label clothing manufacturer",
    "t-shirt manufacturer",
    "hoodie manufacturer",
  ],
  openGraph: {
    title: "Moist Corp | Clothing Manufacturer",
    description:
      "Moist Corp manufactures custom clothing for brands in Noida, India. Orders start at 100 pieces per style, from printed T-shirts to hoodies and trousers.",
    siteName: "Moist Corp",
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: "Moist Corp",
  url: "https://moistcorp.com",
  logo: "https://moistcorp.com/moist-wordmark.png",
  description:
    "Moist Corp manufactures custom clothing for brands in Noida, India. Orders start at 100 pieces per style, from printed T-shirts to hoodies and trousers.",
  email: "info@moistcorp.com",
  address: {"@type": "PostalAddress", "addressLocality": "Noida", "addressRegion": "Uttar Pradesh", "addressCountry": "IN"},
  areaServed: "Worldwide",
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "info@moistcorp.com", url: "https://moistcorp.com/contact" },
  sameAs: [
    "https://instagram.com/moist.corp",
    "https://linkedin.com/company/moist-corp",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${mono.variable}`}>
        <a className="skip-link" href="#main-content">Skip to content</a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        <SiteTheme>
          <Traffic />
          <Header />
          {children}
          <Footer />
        </SiteTheme>
      </body>
    </html>
  );
}
