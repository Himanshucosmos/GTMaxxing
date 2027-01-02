import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Terminal } from "lucide-react";

const QUICK_ROUTES = [
  {
    code: "01",
    label: "CLAY & DATA TRACK",
    title: "Data Engineering & Waterfalls",
    desc: "Jump straight into MOD 04 if you already know outbound basics.",
    href: "/learn/data-engineering-enrichment",
  },
  {
    code: "02",
    label: "AI & MCP LAYER",
    title: "Claude Code & MCP Workflows",
    desc: "Build live GTM agents, structured prompts, and automated loops.",
    href: "/learn/ai-layer-claude-mcp",
  },
  {
    code: "03",
    label: "FREE TOOLS",
    title: "5 Interactive Calculators",
    desc: "Funnel math, cold email linter, warmup planner, triage, and stack picker.",
    href: "/tools",
  },
  {
    code: "04",
    label: "CURATED LIBRARY",
    title: "Knowledge Vault & Glossary",
    desc: "70+ operator playbooks and 44 plain-English GTM definitions.",
    href: "/vault",
  },
];

export default function NotFound() {
  return (
    <section className="orgo-perspective-grid flex min-h-[calc(100vh-10rem)] w-full items-center bg-[#fafafa] py-16 dark:bg-[#050914] sm:py-24">
      <div className="orgo-container max-w-4xl">
        {/* Main Architectural Diagnostic Frame */}
        <div className="border border-[#0038c8]/25 bg-white dark:border-[#1e293b] dark:bg-[#0b1120]">
          {/* Top Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4e4e7] bg-[#f4f7ff] px-5 py-3 dark:border-[#1e293b] dark:bg-[#0f172a]">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              <span className="h-2 w-2 bg-[#0038c8] dark:bg-[#60a5fa]" />
              <span>HTTP 404 · HARD BOUNCE</span>
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#71717a] dark:text-[#94a3b8]">
              <Terminal className="h-3.5 w-3.5" />
              <span>ROUTE DIAGNOSTIC // GTMAXXING.ORG</span>
            </div>
          </div>

          {/* Center Editorial Display */}
          <div className="px-6 py-10 sm:px-10 sm:py-14">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#0038c8] dark:text-[#60a5fa]">
                  ERROR CODE
                </p>
                <p className="mt-1 font-mono text-[clamp(4.5rem,14vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.05em] text-[#0038c8] dark:text-[#60a5fa]">
                  404
                </p>
              </div>
              <div className="max-w-md sm:pb-2">
                <h1 className="text-2xl font-medium tracking-[-0.03em] text-black dark:text-white sm:text-3xl">
                  This route bounced.
                </h1>
                <p className="mt-2.5 text-[15px] leading-[24px] text-[#52525b] dark:text-[#94a3b8]">
                  No lesson, calculator, or playbook exists at this address. Pick a clean entry
                  point below or press{" "}
                  <kbd className="border border-[#d4d4d8] bg-[#fafafa] px-1.5 py-0.5 font-mono text-[11px] text-[#09090b] dark:border-[#334155] dark:bg-[#050914] dark:text-[#e2e8f0]">
                    ⌘K
                  </kbd>{" "}
                  to jump anywhere on the site.
                </p>
              </div>
            </div>

            {/* Primary 0px Action Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#e4e4e7] pt-7 dark:border-[#1e293b]">
              <Link
                href="/"
                className="inline-flex h-11 items-center gap-2 bg-[#0038c8] px-5 text-[14px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb] dark:hover:bg-[#3b82f6]"
              >
                Back to Home
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/curriculum"
                className="inline-flex h-11 items-center gap-2 border border-[#0038c8] bg-white px-5 text-[14px] font-medium text-[#0038c8] transition-transform duration-75 active:scale-[0.96] hover:bg-[#eef3ff] dark:border-[#334155] dark:bg-[#0b1120] dark:text-[#f8fafc] dark:hover:bg-[#0f172a]"
              >
                <Compass className="h-4 w-4" />
                Browse All 20 Modules
              </Link>
            </div>
          </div>

          {/* 4-Column Hairline Recovery Grid */}
          <div className="grid grid-cols-1 border-t border-[#e4e4e7] dark:border-[#1e293b] sm:grid-cols-2">
            {QUICK_ROUTES.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex flex-col justify-between p-5 transition-colors duration-75 hover:bg-[#f4f7ff] dark:hover:bg-[#0f172a] ${
                  idx % 2 === 0 ? "sm:border-r sm:border-[#e4e4e7] dark:sm:border-[#1e293b]" : ""
                } ${idx < 2 ? "border-b border-[#e4e4e7] dark:border-[#1e293b]" : idx === 2 ? "border-b border-[#e4e4e7] dark:border-[#1e293b] sm:border-b-0" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#71717a] dark:text-[#94a3b8]">
                    <span>
                      {item.code} / {item.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0038c8] transition-transform duration-75 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-[#60a5fa]" />
                  </div>
                  <p className="mt-2 text-[15px] font-medium tracking-[-0.015em] text-[#09090b] group-hover:text-[#0038c8] dark:text-white dark:group-hover:text-[#60a5fa]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-[20px] text-[#52525b] dark:text-[#94a3b8]">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
