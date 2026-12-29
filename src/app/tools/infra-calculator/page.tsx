import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { InfraCalculator } from "@/components/tools/InfraCalculator";

export const metadata: Metadata = {
  title: "Free Cold Email Infrastructure, Domain & Warmup Calculator (2026)",
  description:
    "Calculate how many secondary domains, Google Workspace or Microsoft 365 inboxes, and reserve mailboxes you need for safe daily cold email volume.",
  alternates: { canonical: "/tools/infra-calculator" },
};

export default function InfraCalculatorPage() {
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
          Sending Infrastructure &amp; Warmup Planner
        </h1>
        <p className="mt-2 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Calculate exact secondary domains, Google and Microsoft inboxes, reserve pools, and your
          15-day warmup ramp. Companion tool to{" "}
          <Link
            href="/learn/sending-infrastructure"
            className="font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
          >
            Module 06: Sending Infrastructure
          </Link>
          .
        </p>
      </div>
      <div className="mt-8">
        <InfraCalculator />
      </div>

      {/* SEO BENCHMARK GUIDE */}
      <section className="mt-12 border-t border-[#e4e4e7] pt-8 dark:border-[#1e293b]">
        <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#09090b] dark:text-white">
          Safe Cold Email Domain &amp; Inbox Rules
        </h2>
        <div className="mt-4 grid gap-6 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8] md:grid-cols-2">
          <div className="border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              Never Send Cold Email From Your Primary Domain
            </h3>
            <p className="mt-2">
              Always isolate outbound traffic on lookalike secondary domains (such as{" "}
              <code className="font-mono text-[12px]">trycompany.com</code> or{" "}
              <code className="font-mono text-[12px]">getcompany.io</code>) with 301 redirects
              pointing back to your main website and complete SPF, DKIM, and DMARC records.
            </p>
          </div>
          <div className="border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              30 Emails Per Inbox + 20% Reserve Buffer
            </h3>
            <p className="mt-2">
              Cap each inbox at 25 to 30 cold sends per day (plus warmup volume) and keep 20% of
              your mailboxes warming in reserve. If a domain ever dips in placement, you rotate in
              fresh inboxes in minutes without halting pipeline.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
