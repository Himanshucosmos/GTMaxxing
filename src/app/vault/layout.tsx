import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GTM Engineering Knowledge Vault (64 Curated Playbooks)",
  description:
    "Browse 64 credited GTM engineering playbooks covering Sales & Offers fundamentals, SEO & AEO, Clay tutorials, cold email teardowns, AI workflows, and open GitHub resources.",
  alternates: { canonical: "/vault" },
  openGraph: {
    title: "GTM Engineering Knowledge Vault | GTMaxxing",
    description:
      "64 curated playbooks across Sales & Offers, SEO & AEO, Clay, cold email deliverability, AI agents, MCP servers, and RevOps.",
    url: "https://gtmaxxing.org/vault",
  },
};

export default function VaultLayout({ children }: { children: React.ReactNode }) {
  return children;
}
