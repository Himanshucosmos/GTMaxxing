import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Copy-Paste Claygent, Cold Email & GTM AI Prompt Library",
  description:
    "Production-tested AI prompts for Claygent account research, Pain-Qualified Segment (PQS) discovery, plain-text cold email rewrites, and CRM cleanup.",
  alternates: { canonical: "/prompts" },
  openGraph: {
    title: "GTM Engineering & Claygent Prompt Library | GTMaxxing",
    description:
      "Copy-paste Claygent, GPT, and Claude prompts engineered for B2B outbound qualification and enrichment.",
    url: "https://gtmaxxing.org/prompts",
  },
};

export default function PromptsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
