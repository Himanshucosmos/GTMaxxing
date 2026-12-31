import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GTM Engineering Knowledge Vault (49 Curated Playbooks)",
  description:
    "Browse 49 credited GTM engineering playbooks, Clay tutorials, cold email teardowns, AI workflows, and open GitHub resources from top operators.",
  alternates: { canonical: "/vault" },
  openGraph: {
    title: "GTM Engineering Knowledge Vault | GTMaxxing",
    description:
      "49 curated GTM engineering playbooks across Clay, cold email deliverability, AI agents, MCP servers, and RevOps.",
    url: "https://gtmaxxing.org/vault",
  },
};

export default function VaultLayout({ children }: { children: React.ReactNode }) {
  return children;
}
