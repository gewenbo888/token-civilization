import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const TITLE_EN = "Token Civilization · Civilization compiles to tokens";
const TITLE_ZH = "Token 文明 · 文明被编译为 token";
const DESC =
  "A bilingual operating-system reading of how two different fields — AI and crypto — independently discovered the same primitive. Information tokens. Value tokens. One substrate.";

export const metadata: Metadata = {
  metadataBase: new URL("https://token-civilization.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "token", "tokens", "tokenization", "LLM", "transformer", "BPE",
    "embedding", "attention", "blockchain", "smart contract", "ERC-20",
    "stablecoin", "DeFi", "RWA", "AI agent", "DePIN", "Bittensor",
    "compute market", "civilization", "abstraction",
    "Token 文明", "token 化", "可编程价值", "可编程智能",
    "稳定币", "智能合约", "AI 智能体", "算力市场",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Token Civilization · Token 文明" }],
    title: TITLE_EN,
    description:
      "AI thinks in tokens. Markets think in tokens. Civilization is discovering one abstraction from two directions at once.",
    url: "https://token-civilization.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "AI thinks in tokens. Markets think in tokens. The substrate is the same word.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#04060c" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Spectral:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org", "@type": "WebSite",
              name: TITLE_EN, alternateName: TITLE_ZH, description: DESC,
              url: "https://token-civilization.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author:    { "@type": "Person",       name: "Gewenbo",  url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void text-ash">
        {children}
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
