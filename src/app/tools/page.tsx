import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, Calculator, Layers, Server, Sparkles } from "lucide-react";
import { ZintlrSpotlight } from "@/components/ZintlrSpotlight";

export const metadata: Metadata = {
  title: "5 Free GTM Engineering & Cold Email Calculators (2027)",
  description:
    "Run free browser calculators for outbound funnel math, cold email spam and spintax linting, sending domain warmup capacity, campaign triage, and GTM tech stack budgeting.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "5 Free GTM Engineering & Cold Email Calculators (2027) | GTMaxxing",
    description:
      "Free interactive GTM engineering tools: outbound funnel calculator, cold email linter, warmup planner, metric diagnoser, and stack picker.",
    url: "https://gtmaxxing.org/tools",
  },
};

const TOOLS = [
  {
    href: "/tools/funnel-calculator",
    icon: Calculator,
    tag: "CAMPAIGN ARITHMETIC",
    title: "Outbound Funnel & Contact-to-Lead Calculator",
    desc: "Model daily sending volume, Contact-to-Lead Ratio (CTL), booked meetings, monthly revenue, Customer Acquisition Cost (CAC), and stack Return on Investment (ROI) before buying a single domain.",
  },
  {
    href: "/tools/email-linter",
    icon: Sparkles,
    tag: "COPY & SPINTAX",
    title: "Cold Email Linter & Spintax Tester",
    desc: "Score any cold email out of 100 for length, lowercase subject rules, em-dash tells, soft Calls to Action (CTAs), spam triggers, and live Spintax permutation count.",
  },
  {
    href: "/tools/infra-calculator",
    icon: Server,
    tag: "DELIVERABILITY INFRA",
    title: "Sending Infrastructure & 15-Day Warmup Planner",
    desc: "Size secondary domains, active plus reserve inboxes, reseller vs. direct Google economics, recommended sequencer tier, and a copyable warmup schedule.",
  },
  {
    href: "/tools/metric-diagnoser",
    icon: Activity,
    tag: "CAMPAIGN TRIAGE",
    title: "Campaign Triage & Metric Diagnoser",
    desc: "Plug in your bounce rate, reply rate, and Contact-to-Lead Ratio (CTL) to instantly diagnose whether deliverability, list, offer, or copy is broken.",
  },
  {
    href: "/tools/stack-picker",
    icon: Layers,
    tag: "BUDGET STACK BUILDER",
    title: "Budget GTM Stack Picker ($0 / $250 / $1,500)",
    desc: "Choose your monthly budget tier and get an exact 5-layer Go-To-Market (GTM) software stack, setup order, and non-sponsor alternatives.",
  },
];

export default function ToolsHubPage() {
  return (
    <div className="orgo-container py-12">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
          Free GTM Engineering Utilities
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
          Interactive Tools for Daily GTM Ops
        </h1>
        <p className="mt-3 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Every calculator runs client-side with zero signup walls. Bookmark them for campaign
          planning, client proposals, and weekly deliverability audits.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {TOOLS.map((t) => {
          const Icon = t.icon;
          return (
            <Link
              key={t.href}
              href={t.href}
              className="group flex flex-col justify-between border border-[#e4e4e7] bg-white p-6 transition-colors hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:hover:border-[#3b82f6]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center border border-[#c7d8ff] bg-[#eef3ff] text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#71717a]">
                    {t.tag}
                  </span>
                </div>
                <h2 className="mt-4 text-[16px] font-medium text-[#09090b] group-hover:text-[#0038c8] dark:text-white dark:group-hover:text-[#60a5fa]">
                  {t.title}
                </h2>
                <p className="mt-2 text-[13px] leading-[20px] text-[#52525b] dark:text-[#94a3b8]">
                  {t.desc}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#0038c8] dark:text-[#60a5fa]">
                Open tool
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-14">
        <ZintlrSpotlight />
      </div>
    </div>
  );
}
