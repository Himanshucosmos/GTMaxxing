import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bi-Weekly Curriculum Changelog & Release Notes",
  description:
    "Track every new GTM engineering module, interactive calculator upgrade, open-source repo, and creator playbook added to gtmaxxing.org.",
  alternates: { canonical: "/changelog" },
  openGraph: {
    title: "GTMaxxing Bi-Weekly Changelog | GTMaxxing",
    description:
      "Live release notes for the GTMaxxing GTM engineering curriculum and tool suite.",
    url: "https://gtmaxxing.org/changelog",
  },
};

export default function ChangelogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
