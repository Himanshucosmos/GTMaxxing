import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Weekly GTM Engineering Portfolio Projects for Beginners",
  description:
    "Build real GTM engineering portfolio projects every week: Clay waterfalls, webhook enrichment pipelines, deliverability audits, and AI outbound agents.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Weekly GTM Engineering Portfolio Projects | GTMaxxing",
    description:
      "Hands-on weekend and portfolio builds to prove your GTM engineering skills to hiring managers and clients.",
    url: "https://gtmaxxing.org/projects",
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
