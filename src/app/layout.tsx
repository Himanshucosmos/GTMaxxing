import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://gtmaxxing.org";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0038c8" },
    { media: "(prefers-color-scheme: dark)", color: "#050914" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "GTMaxxing",
  },
  title: {
    default: "GTMaxxing: Free GTM Engineering Curriculum & Tools",
    template: "%s | GTMaxxing",
  },
  description:
    "Free Go-To-Market (GTM) engineering curriculum: 20 Zero-to-Pro modules, 5 live calculators, 70+ operator playbooks, and 44 glossary guides. No login wall.",
  keywords: [
    "GTMaxxing",
    "GTM engineering",
    "Go-To-Market engineering",
    "learn GTM engineering free",
    "cold email linter",
    "outbound funnel calculator",
    "email deliverability warmup planner",
    "Clay enrichment tutorials",
    "B2B outbound curriculum",
    "gtmaxxing.org",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "GTMaxxing",
    title: "GTMaxxing: Free GTM Engineering Curriculum & Tools",
    description:
      "Free Go-To-Market (GTM) engineering curriculum: 20 Zero-to-Pro modules, 5 live calculators, 70+ operator playbooks, and 44 glossary guides.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GTMaxxing: Free GTM Engineering Curriculum & Tools",
    description:
      "Free Go-To-Market (GTM) engineering curriculum, 5 live calculators, Knowledge Vault, and weekly portfolio projects on gtmaxxing.org.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "GTMaxxing",
      alternateName: "GTMaxxing.org",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/icon-512.png`,
        contentUrl: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
        caption: "GTMaxxing Logo",
      },
      image: { "@id": `${SITE_URL}/#logo` },
      sameAs: ["https://github.com/Himanshucosmos/GTMaxxing"],
      description:
        "Free-forever, beginner-first Go-To-Market (GTM) engineering curriculum, 5 browser calculators, and open Knowledge Vault.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "GTMaxxing",
      alternateName: ["gtmaxxing.org", "GTMaxxing.org", "GTMaxxing Curriculum"],
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/faq?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Course",
      name: "GTMaxxing: Go-To-Market (GTM) Engineering Curriculum",
      url: `${SITE_URL}/curriculum`,
      description:
        "Free 20-module curriculum teaching outbound funnel math, custom scraping, Pain-Qualified Segments (PQS), Clay waterfalls, Reverse ETL, cold email deliverability, and AI/MCP workflows.",
      provider: { "@id": `${SITE_URL}/#organization` },
      isAccessibleForFree: true,
      educationalLevel: "Beginner to Advanced",
      numberOfLessons: 20,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        category: "Free",
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "online",
        courseWorkload: "PT20H",
      },
    },
    {
      "@type": "ItemList",
      name: "GTMaxxing Core Sections",
      itemListElement: [
        { "@type": "SiteNavigationElement", position: 1, name: "20-Module Curriculum", url: `${SITE_URL}/curriculum` },
        { "@type": "SiteNavigationElement", position: 2, name: "5 Free GTM Calculators", url: `${SITE_URL}/tools` },
        { "@type": "SiteNavigationElement", position: 3, name: "Knowledge Vault (70+ Playbooks)", url: `${SITE_URL}/vault` },
        { "@type": "SiteNavigationElement", position: 4, name: "GTM Glossary (44 Terms)", url: `${SITE_URL}/glossary` },
        { "@type": "SiteNavigationElement", position: 5, name: "Weekly Portfolio Projects", url: `${SITE_URL}/projects` },
      ],
    },
    {
      "@type": "WebApplication",
      name: "GTMaxxing Interactive GTM Engineering Suite",
      url: `${SITE_URL}/tools`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ],
};

/* Light Mode default (Crisp White + Electric Cobalt #0038C8), respects explicit dark preference */
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('gtmaxxing_theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#fafafa] text-[#09090b] dark:bg-[#050914] dark:text-[#f8fafc] selection:bg-[#0038c8]/15 selection:text-[#002999]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#0038c8] focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <CommandPalette />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBottomNav />

        {/* Sharp 0px quick-jump Glossary button (desktop only; mobile uses bottom bar + menu) */}
        <Link
          href="/glossary"
          className="fixed bottom-6 right-6 z-40 hidden h-10 items-center gap-2 border border-[#0038c8] bg-white px-4 text-[13px] font-medium text-[#0038c8] transition-transform duration-75 active:scale-[0.96] hover:bg-[#eef3ff] dark:border-[#2563eb] dark:bg-[#0b1120] dark:text-[#60a5fa] dark:hover:bg-[#0f172a] md:inline-flex"
        >
          <span className="h-1.5 w-1.5 bg-[#0038c8] dark:bg-[#60a5fa]" />
          Glossary
        </Link>
      </body>
    </html>
  );
}
