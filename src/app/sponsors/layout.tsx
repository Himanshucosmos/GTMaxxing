import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sponsor GTMaxxing ($20/Week Sitewide Builder Wall)",
  description:
    "Put your B2B tool, startup, or agency in front of active GTM engineers, RevOps builders, and founders on gtmaxxing.org for $20 per week.",
  alternates: { canonical: "/sponsors" },
  openGraph: {
    title: "Sponsor GTMaxxing ($20/Week) | GTMaxxing",
    description:
      "Transparent weekly sponsorships keeping the 20-module GTMaxxing curriculum 100% free forever.",
    url: "https://gtmaxxing.org/sponsors",
  },
};

export default function SponsorsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
