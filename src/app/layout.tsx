import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/contexts/Providers";
import Chrome from "@/components/Chrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://the-human-library.psyverse.fun"),
  title: "The Human Library · 人类图书馆",
  description:
    "An interactive digital archive of human wisdom and experience — quotes, essays, journals, meditations across civilizations.",
  keywords: [
    "human wisdom",
    "philosophy archive",
    "interactive journal",
    "Stoic practice",
    "emotional intelligence",
    "bilingual philosophy",
    "人类智慧",
    "哲学",
    "冥想",
    "日记",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "The Human Library · 人类图书馆" }],
    title: "The Human Library",
    description:
      "A sanctuary of timeless wisdom and interactive practice — across civilizations, across centuries.",
    url: "https://the-human-library.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "The Human Library",
    description: "Wisdom, emotion, story, practice — bilingual & interactive.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#bd5208" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f1" },
    { media: "(prefers-color-scheme: dark)",  color: "#0a0805" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function(){try{
  var t=localStorage.getItem("thl.theme");
  var prefDark=window.matchMedia("(prefers-color-scheme: dark)").matches;
  var hr=new Date().getHours();
  var ev=hr>=18||hr<7;
  var dark = t? t==="dark" : (prefDark||ev);
  if(dark) document.documentElement.classList.add("dark");
  var l=localStorage.getItem("thl.lang");
  if(l==="zh"||l==="en") document.documentElement.lang = l==="zh"?"zh-CN":"en";
}catch(e){}})();
`,
          }}
        />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "The Human Library",
              description:
                "An interactive digital archive of human wisdom and experience.",
              url: "https://the-human-library.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: {
                "@type": "Person",
                name: "Gewenbo",
                url: "https://psyverse.fun/",
              },
              publisher: {
                "@type": "Organization",
                name: "Psyverse",
                url: "https://psyverse.fun/",
              },
            }),
          }}
        />
      </head>
      <body className="font-display">
        <Providers>
          <Chrome>{children}</Chrome>
        </Providers>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
