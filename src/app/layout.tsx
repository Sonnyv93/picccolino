import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import JsonLd from "@/components/JsonLd";
import { restaurantJsonLd, SITE_URL } from "@/lib/seo";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Piccolino Italian Kitchen | Italian Restaurant in Toms River, NJ",
    template: "%s | Piccolino Italian Kitchen",
  },
  description:
    "Family-owned Italian restaurant on Fischer Blvd in Toms River, NJ. Handmade pasta, seafood specials, lunch and dinner, catering and private parties for Ocean County and the Jersey Shore. Call (732) 270-2020.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Piccolino Italian Kitchen",
    title: "Piccolino Italian Kitchen | Italian Restaurant in Toms River, NJ",
    description:
      "Family-owned Italian restaurant at the Jersey Shore. Handmade pasta, seafood specials, catering and private parties in Toms River, NJ.",
    images: [
      {
        url: "/og/piccolino-storefront.jpg",
        width: 1200,
        height: 630,
        alt: "Piccolino Italian Kitchen storefront on Fischer Blvd in Toms River, New Jersey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Piccolino Italian Kitchen | Toms River, NJ",
    description:
      "Family-owned Italian restaurant at the Jersey Shore — handmade pasta, seafood specials, catering and private parties.",
    images: ["/og/piccolino-storefront.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "restaurant",
};

export const viewport: Viewport = {
  themeColor: "#0d120b",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
        <JsonLd data={restaurantJsonLd} />
      </body>
    </html>
  );
}
