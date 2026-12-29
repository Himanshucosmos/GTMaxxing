import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { FaqExplorer } from "@/components/FaqExplorer";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) | GTM Engineering Answers",
  description:
    "Direct, zero-jargon answers to the most common questions about learning Go-To-Market (GTM) engineering, starter budgets, cold email deliverability, saving progress, and GTMaxxing.",
  alternates: {
    canonical: "/faq",
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <div className="orgo-container py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      <div className="max-w-2xl border-b border-[#e4e4e7] pb-6 dark:border-[#1e293b]">
        <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
          <HelpCircle className="h-3.5 w-3.5" />
          <span>Frequently Asked Questions</span>
        </div>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
          Everything beginners ask about GTM engineering &amp; GTMaxxing
        </h1>
        <p className="mt-2.5 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Direct, plain-English answers covering budgets, coding requirements, cold email
          benchmarks, saving your learning progress across devices, and how GTMaxxing stays free
          forever.
        </p>
      </div>

      <div className="mt-8">
        <FaqExplorer items={FAQ_ITEMS} />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-[#0038c8] bg-[#eef3ff] p-6 dark:border-[#2563eb] dark:bg-[#0f172a]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
            Ready to build?
          </p>
          <p className="mt-1 text-[16px] font-medium text-[#09090b] dark:text-white">
            Start Module 00 in 5 minutes with zero signup walls.
          </p>
        </div>
        <Link
          href="/learn/what-is-gtm-engineering"
          className="inline-flex h-10 items-center gap-2 bg-[#0038c8] px-5 text-[13px] font-medium text-white hover:bg-[#002999] dark:bg-[#2563eb]"
        >
          Start Module 00
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
