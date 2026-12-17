import type { Metadata, Viewport } from "next";
import { Fraunces, Newsreader, Inter } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz"],
});

const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  // Every relative OpenGraph/Twitter image is resolved against this. Hardcoding
  // localhost meant social scrapers were handed http://localhost:3000/... URLs.
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Nexora — Modern Lifestyle, Travel & Living",
    template: "%s · Nexora",
  },
  description:
    "Nexora is a modern lifestyle magazine on travel, wellness, food, design, culture, and the art of living well.",
  keywords: ["lifestyle", "blog", "magazine", "travel", "wellness", "design", "culture", "food"],
  openGraph: {
    title: "Nexora — Modern Lifestyle, Travel & Living",
    description:
      "A modern lifestyle magazine on travel, wellness, food, design, culture, and the art of living well.",
    type: "website",
    siteName: "Nexora",
  },
  twitter: { card: "summary_large_image" },
};

/**
 * `viewportFit: "cover"` lets the page paint edge-to-edge on notched phones;
 * the safe-area insets baked into `.container-sojourn` and the header/menu
 * keep content clear of the notch and the home indicator. Pinch-zoom is left
 * enabled on purpose (blocking it is an accessibility failure).
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F3" },
    { media: "(prefers-color-scheme: dark)", color: "#FAF8F3" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${sans.variable}`}>
      <head>
        {/* Structured data — WebSite + Organization (SEO / rich results) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${siteUrl()}/#organization`,
                  name: "Nexora",
                  url: siteUrl(),
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl()}/#website`,
                  url: siteUrl(),
                  name: "Nexora",
                  description:
                    "A modern lifestyle magazine on travel, wellness, food, design, culture, and the art of living well.",
                  publisher: { "@id": `${siteUrl()}/#organization` },
                },
              ],
            }),
          }}
        />
        {/* Google AdSense — site verification + ad serving */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7160830121558952"
          crossOrigin="anonymous"
        />
        {/*
          Framer Motion serialises its `initial` state into the SSR markup, so
          every revealed section ships as opacity:0 and every headline word as
          translateY inside an overflow-hidden mask. With JS blocked or still
          loading on a slow mobile connection that content is invisible. This
          reveals it whenever scripts do not run.
        */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<style>
              [style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important}
              [data-animated-text] span{transform:none!important;clip-path:none!important}
            </style>`,
          }}
        />
      </head>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
