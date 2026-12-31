import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GTM Engineering Glossary: 44 Terms Explained in Plain English",
  description:
    "Zero-jargon definitions and real B2B examples for 44 Go-To-Market engineering terms including ICP, TAM, PQS, CTL, SPF, DKIM, DMARC, Clay waterfalls, and MCP.",
  alternates: { canonical: "/glossary" },
  openGraph: {
    title: "GTM Engineering Glossary (44 Plain-English Terms) | GTMaxxing",
    description:
      "Every Go-To-Market engineering, outbound deliverability, and RevOps acronym decoded with real examples.",
    url: "https://gtmaxxing.org/glossary",
  },
};

export default function GlossaryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
