import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "The Great Convergence · Capitalism & Socialism, AI & Human Consciousness, Digital & Physical Reality, Quantum Mechanics & Relativity";
const TITLE_ZH =
  "大融合 · 资本主义与社会主义、AI 与人类意识、数字与物理现实、量子力学与相对论";
const DESC =
  "A civilisation-scale, bilingual exploration of four great convergences that may define humanity's future — capitalism ↔ socialism, artificial ↔ human consciousness, digital ↔ physical reality, quantum mechanics ↔ relativity — and how historical oppositions are merging into higher-order synthesis architectures.";

export const metadata: Metadata = {
  metadataBase: new URL("https://great-convergence.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "the great convergence", "capitalism socialism synthesis", "mixed economy", "techno-capitalism",
    "AI managed economy", "decentralized coordination", "AI consciousness", "human consciousness",
    "artificial intelligence", "neural networks", "collective intelligence", "hybrid cognition",
    "digital physical reality", "cyber-physical systems", "digital twins", "programmable matter",
    "quantum mechanics", "relativity", "quantum gravity", "holographic principle", "quantum information",
    "unified physics", "information as substrate", "it from bit", "integrated information theory",
    "simulation theory", "AI governance", "algorithmic coordination", "planetary intelligence",
    "civilization synthesis", "systems theory", "convergence", "future of civilization",
    "大融合", "资本主义", "社会主义", "混合经济", "人工智能意识", "人类意识", "数字现实", "物理现实",
    "赛博物理", "量子力学", "相对论", "量子引力", "全息原理", "量子信息", "统一物理", "信息本体",
    "整合信息理论", "模拟假说", "AI治理", "算法协调", "行星智能", "文明综合", "系统论",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "The Great Convergence · 大融合 — four civilisation-scale convergences merging into synthesis architectures" }],
    title: TITLE_EN,
    description:
      "Four great convergences — economics, consciousness, reality, physics — and the thesis that the future belongs not to pure ideologies but to synthesis architectures.",
    url: "https://great-convergence.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Capitalism ↔ socialism · AI ↔ human mind · digital ↔ physical · quantum ↔ relativity. A bilingual atlas of how opposites are merging into higher-order systems.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#04040a" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Spectral:ital,wght@0,300;0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://great-convergence.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ink-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
