import type { Metadata } from "next";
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
import Header from "./components/header";
import Footer from "@/components/Footer";
import { SiteTheme } from "@/components/Astryx";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://moistcorp.com"),
  title: {
    default: "Moist Corp | Clothing Manufacturer",
    template: "%s",
  },
  description:
    "Moist Corp is a clothing manufacturer helping apparel brands with product development, sourcing, manufacturing, quality assurance and logistics.",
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
      "Moist Corp is a clothing manufacturer helping apparel brands with product development, sourcing, manufacturing, quality assurance and logistics.",
    siteName: "Moist Corp",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moist Corp | Clothing Manufacturer",
    description:
      "Moist Corp is a clothing manufacturer helping apparel brands with product development, sourcing, manufacturing, quality assurance and logistics.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  additionalType: "https://schema.org/Manufacturer",
  name: "Moist Corp",
  url: "https://moistcorp.com",
  logo: "https://moistcorp.com/moist-wordmark.png",
  description:
    "Moist Corp is a clothing manufacturer helping apparel brands with product development, sourcing, manufacturing, quality assurance and logistics.",
  email: "info@moistcorp.com",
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
          <Header />
          {children}
          <Footer />
        </SiteTheme>
      </body>
    </html>
  );
}
