import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GTMaxxing Builder Certificate (20/20 Module Completion)",
  description:
    "Earn your verified GTMaxxing GTM Engineering Builder Certificate after completing all 20 hands-on build tasks and 20 mastery quizzes.",
  alternates: { canonical: "/certificate" },
  openGraph: {
    title: "GTMaxxing Builder Certificate | GTMaxxing",
    description:
      "Free verifiable GTM engineering completion certificate unlocked after finishing all 20 modules.",
    url: "https://gtmaxxing.org/certificate",
  },
};

export default function CertificateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
