import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://gtmaxxing.org";

export const metadata: Metadata = {
  title: "Free GTM Tech Stack Picker ($0, $250 & $1,500 Budgets) (2027)",
  description:
    "Compare beginner, solo GTM engineer, and agency outbound tech stacks with exact monthly tool costs for data enrichment, sequencers, n8n, and CRM.",
  alternates: { canonical: "/tools/stack-picker" },
  openGraph: {
    title: "Free GTM Tech Stack Picker (2027) | GTMaxxing",
    description:
      "Pick the exact B2B GTM tech stack for your budget across enrichment, sending infrastructure, automation, and CRM.",
    url: `${SITE_URL}/tools/stack-picker`,
  },
};

const TOOL_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "GTMaxxing GTM Tech Stack Picker",
      url: `${SITE_URL}/tools/stack-picker`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description:
        "Compare starter, solo GTM engineer, and agency outbound stacks with itemized monthly software budgets.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GTMaxxing", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
        { "@type": "ListItem", position: 3, name: "GTM Tech Stack Picker", item: `${SITE_URL}/tools/stack-picker` },
      ],
    },
  ],
};

export default function StackPickerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(TOOL_SCHEMA) }}
      />
      {children}
    </>
  );
}
