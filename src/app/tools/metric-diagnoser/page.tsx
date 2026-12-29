import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MetricDiagnoser } from "@/components/tools/MetricDiagnoser";

export const metadata: Metadata = {
  title: "Free Cold Email Campaign Diagnoser & Outbound Triage Tool (2026)",
  description:
    "Diagnose broken B2B outbound campaigns instantly. Enter bounce rate, reply rate, and Contact-to-Lead ratio to isolate deliverability, list, or offer issues.",
  alternates: { canonical: "/tools/metric-diagnoser" },
};

export default function MetricDiagnoserPage() {
  return (
    <div className="orgo-container py-10">
      <Link
        href="/tools"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#71717a] hover:text-[#0038c8] dark:hover:text-[#60a5fa]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All Interactive Tools
      </Link>
      <div className="mt-4 max-w-2xl">
        <h1 className="text-3xl font-medium tracking-[-0.03em] text-[#09090b] dark:text-white">
          Campaign Triage &amp; Metric Diagnoser
        </h1>
        <p className="mt-2 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Enter your bounce rate, reply rate, and Contact-to-Lead Ratio (CTL) to instantly see
          whether you have a deliverability, list, offer, or copy problem. Companion tool to{" "}
          <Link
            href="/learn/campaign-operations"
            className="font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
          >
            Module 07: Campaign Operations
          </Link>
          .
        </p>
      </div>
      <div className="mt-8">
        <MetricDiagnoser />
      </div>

      {/* SEO BENCHMARK GUIDE */}
      <section className="mt-12 border-t border-[#e4e4e7] pt-8 dark:border-[#1e293b]">
        <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#09090b] dark:text-white">
          The 4-Layer Outbound Triage Framework
        </h2>
        <div className="mt-4 grid gap-6 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8] md:grid-cols-2">
          <div className="border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              Fix Bounces Before Touching Copy
            </h3>
            <p className="mt-2">
              If your hard bounce rate is above 3%, rewriting your subject line will not save the
              campaign. Pause immediately, re-verify catch-all addresses, and audit your enrichment
              waterfall before resuming volume.
            </p>
          </div>
          <div className="border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              High Replies + Low Positive Rate = Offer Mismatch
            </h3>
            <p className="mt-2">
              When prospects reply &quot;Not interested&quot; or &quot;Remove me&quot; at a high
              rate, your emails are landing in the primary inbox, which proves deliverability is
              fine. Tighten your Ideal Customer Profile (ICP) filter and test a lower-friction
              front-end offer.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
