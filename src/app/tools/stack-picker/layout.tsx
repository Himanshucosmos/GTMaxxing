import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free GTM Tech Stack Picker ($0, $250 & $1,500 Budgets) | GTMaxxing",
  description:
    "Compare beginner, solo GTM engineer, and agency outbound tech stacks with exact monthly tool costs for data enrichment, sequencers, n8n, and CRM.",
  alternates: { canonical: "/tools/stack-picker" },
};

export default function StackPickerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
