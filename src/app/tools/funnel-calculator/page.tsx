import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FunnelCalculator } from "@/components/tools/FunnelCalculator";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://gtmaxxing.org";

export const metadata: Metadata = {
  title: "Free Outbound Funnel & Contact-to-Lead (CTL) Calculator (2027)",
  description:
    "Forecast B2B cold email volume, positive replies, booked meetings, CAC, and ROI before buying domains or scaling outbound.",
  alternates: { canonical: "/tools/funnel-calculator" },
};

const TOOL_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "GTMaxxing Outbound Funnel & CTL Calculator",
      url: `${SITE_URL}/tools/funnel-calculator`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description:
        "Forecast outbound email send volume, Contact-to-Lead ratio, booked meetings, CAC, and monthly revenue.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GTMaxxing", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
        { "@type": "ListItem", position: 3, name: "Outbound Funnel Calculator", item: `${SITE_URL}/tools/funnel-calculator` },
      ],
    },
  ],
};

export default function FunnelCalculatorPage() {
  return (
    <div className="orgo-container py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(TOOL_SCHEMA) }}
      />
      <Link
        href="/tools"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#71717a] hover:text-[#0038c8] dark:hover:text-[#60a5fa]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All Interactive Tools
      </Link>
      <div className="mt-4 max-w-2xl">
        <h1 className="text-3xl font-medium tracking-[-0.03em] text-[#09090b] dark:text-white">
          Outbound Funnel &amp; Contact-to-Lead Calculator
        </h1>
        <p className="mt-2 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Forecast pipeline, booked meetings, Customer Acquisition Cost (CAC), and ROI before
          scaling send volume. Companion tool to{" "}
          <Link
            href="/learn/campaign-math"
            className="font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
          >
            Module 01: Campaign Math
          </Link>
          .
        </p>
      </div>
      <div className="mt-8">
        <FunnelCalculator />
      </div>

      {/* SEO BENCHMARK GUIDE */}
      <section className="mt-12 border-t border-[#e4e4e7] pt-8 dark:border-[#1e293b]">
        <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#09090b] dark:text-white">
          How Outbound Funnel Math Works (2026 Benchmarks)
        </h2>
        <div className="mt-4 grid gap-6 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8] md:grid-cols-2">
          <div className="border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              Contact-to-Lead Ratio (CTL)
            </h3>
            <p className="mt-2">
              Instead of guessing reply rates, GTM engineers measure how many unique prospects it
              takes to generate 1 genuinely interested reply. A healthy cold outbound campaign
              lands between 200:1 and 350:1. Signal-led campaigns (hiring triggers, tech installs,
              website visitors) routinely beat 100:1.
            </p>
          </div>
          <div className="border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              Why You Model Math Before Buying Domains
            </h3>
            <p className="mt-2">
              If your Average Contract Value (ACV) is $12,000 and your close rate is 20%, you need
              15 booked calls a month to add $36,000 in new annual revenue. Working backward tells
              you the exact daily send cap and inbox count required without overspending on
              infrastructure.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
