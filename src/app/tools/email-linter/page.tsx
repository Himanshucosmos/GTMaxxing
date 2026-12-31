import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ColdEmailLinter } from "@/components/tools/ColdEmailLinter";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://gtmaxxing.org";

export const metadata: Metadata = {
  title: "Free Cold Email Linter, Spam Checker & Spintax Tester (2027)",
  description:
    "Audit B2B cold emails for word count, spam triggers, AI tells, CTA friction, and spintax uniqueness before launching your sequence.",
  alternates: { canonical: "/tools/email-linter" },
};

const TOOL_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "GTMaxxing Cold Email Linter & Spintax Tester",
      url: `${SITE_URL}/tools/email-linter`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description:
        "Audit cold emails for length, spam words, AI writing tells, soft CTAs, and live Spintax permutations.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GTMaxxing", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
        { "@type": "ListItem", position: 3, name: "Cold Email Linter", item: `${SITE_URL}/tools/email-linter` },
      ],
    },
  ],
};

export default function EmailLinterPage() {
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
          Cold Email Linter &amp; Spintax Tester
        </h1>
        <p className="mt-2 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Audit cold copy for length, deliverability red flags, Call to Action (CTA) friction, and
          spintax coverage. Companion tool to{" "}
          <Link
            href="/learn/offer-engineering"
            className="font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
          >
            Module 03: Offer Engineering &amp; Messaging
          </Link>
          .
        </p>
      </div>
      <div className="mt-8">
        <ColdEmailLinter />
      </div>

      {/* SEO BENCHMARK GUIDE */}
      <section className="mt-12 border-t border-[#e4e4e7] pt-8 dark:border-[#1e293b]">
        <h2 className="text-[20px] font-medium tracking-[-0.02em] text-[#09090b] dark:text-white">
          Cold Email Deliverability &amp; Copy Benchmarks
        </h2>
        <div className="mt-4 grid gap-6 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8] md:grid-cols-2">
          <div className="border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              The 25 to 60 Word Sweet Spot
            </h3>
            <p className="mt-2">
              Over 60% of B2B executives triage email on their phone. Keeping your message under
              60 words, plain-text only, with zero calendar links or HTML images increases primary
              inbox placement and makes it effortless for a busy buyer to reply in 5 seconds.
            </p>
          </div>
          <div className="border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              Why Spintax Matters at Scale
            </h3>
            <p className="mt-2">
              Google Workspace and Microsoft 365 fingerprint identical outbound strings. Wrapping
              greetings, verbs, and closing lines in natural Spin Syntax like{" "}
              <code className="font-mono text-[12px]">{"{Hey|Hi}"}</code> ensures every recipient
              receives a unique fingerprint while keeping your core offer sharp.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
