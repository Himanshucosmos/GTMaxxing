import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, CheckCircle2 } from "lucide-react";
import { CURRICULUM } from "@/data/curriculum";
import { ZintlrSpotlight } from "@/components/ZintlrSpotlight";
import { CurriculumProgress } from "@/components/CurriculumProgress";
import { ContinueLearningBanner } from "@/components/ContinueLearningBanner";

export const metadata: Metadata = {
  title: "20-Module Zero-to-Pro GTM Engineering Curriculum",
  description:
    "Follow the complete 20-module Zero-to-Pro Go-To-Market (GTM) engineering syllabus on gtmaxxing.org covering Day 0 Foundations, Scraping & Ads Library, PQS/PVP, Reverse ETL, ABM + WhatsApp, Self-Cleaning CRM, and Cloudflare Command Center apps.",
  alternates: {
    canonical: "/curriculum",
  },
};

const PHASES = [
  {
    id: "Foundations" as const,
    badge: "START HERE · DAY 0 / ULTIMATE BEGINNER",
    note: "Brand new to GTM, sales, or tech? You only need these 4 lessons first to understand the entire game.",
  },
  {
    id: "Data & Tech" as const,
    badge: "LEVEL 2 · DATA & SIGNALS",
    note: "Pull real lists, build Clay waterfalls, spot Pain-Qualified Signals, and connect APIs & Reverse ETL.",
  },
  {
    id: "Execution" as const,
    badge: "LEVEL 3 · CAMPAIGN OPERATOR",
    note: "Set up domains, 15-day warmup, multichannel LinkedIn/RB2B flows, and Claude Code MCP.",
  },
  {
    id: "Scale & Career" as const,
    badge: "LEVEL 4 · SCALE & CAREER",
    note: "Ship speed-to-lead RevOps, AI SDR guardrails, capstones, and your proof-of-work hiring portfolio.",
  },
];

export default function CurriculumPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0038c8]">
          GTMaxxing Syllabus
        </p>
        <h1 className="mt-2 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-zinc-950 sm:text-4xl">
          The Complete GTM Engineering Build Order
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Twenty Zero-to-Pro modules designed to take you from absolute Day 0 to deploying
          custom scrapers, 100-account ABM signal radars, self-cleaning CRMs, and connected GTM
          command center web apps. Every module includes plain-English analogies, decoded acronyms,
          click-by-click setups, and open-source GitHub repositories.
        </p>
      </div>

      <div className="mt-8">
        <ContinueLearningBanner />
      </div>

      <CurriculumProgress
        moduleIds={CURRICULUM.map((m) => ({
          id: m.id,
          slug: m.slug,
          number: m.number,
          stepCount: m.buildTask?.steps.length ?? 0,
        }))}
      />

      <div className="mt-10 space-y-10">
        {PHASES.map((phase) => {
          const mods = CURRICULUM.filter((m) => m.phase === phase.id);
          const isStart = phase.id === "Foundations";
          return (
            <section key={phase.id}>
              <div
                className={`flex flex-wrap items-center justify-between gap-2 border-b pb-3 ${
                  isStart
                    ? "border-[#0038c8] dark:border-[#3b82f6]"
                    : "border-zinc-200 dark:border-[#1e293b]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
                      Phase // {phase.id}
                    </h2>
                    <span
                      className={`px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        isStart
                          ? "bg-[#0038c8] text-white dark:bg-[#2563eb]"
                          : "border border-[#e4e4e7] bg-[#eef3ff] text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]"
                      }`}
                    >
                      {phase.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-zinc-600 dark:text-[#94a3b8]">{phase.note}</p>
                </div>
                <span className="font-mono text-[11px] text-zinc-400">
                  {mods.length} modules
                </span>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {mods.map((mod) => {
                  const isLive = mod.status === "live";
                  const content = (
                    <div
                      className={`flex h-full flex-col justify-between rounded-xl border p-5 transition-all ${
                        isLive
                          ? "border-zinc-200 bg-white hover:border-[#0038c8]/50 hover:shadow-sm"
                          : "border-zinc-200/70 bg-zinc-50/70 opacity-80"
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#0038c8]">
                            MODULE {mod.number}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {mod.embeddedTool && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#c7d8ff] bg-[#eef3ff] px-2 py-0.5 font-mono text-[10px] font-medium text-[#002999]">
                                <Calculator className="h-2.5 w-2.5" />
                                Interactive Tool
                              </span>
                            )}
                            <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600">
                              {isLive ? `${mod.readTime} · Verified ${mod.lastVerified}` : "Coming Soon"}
                            </span>
                          </div>
                        </div>
                        <h3 className="mt-2.5 text-base font-semibold text-zinc-950">
                          {mod.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                          {mod.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs">
                        {isLive ? (
                          <>
                            <span className="inline-flex items-center gap-1 text-zinc-500">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#0038c8]" />
                              Includes hands-on build checklist
                            </span>
                            <span className="inline-flex items-center gap-1 font-semibold text-[#0038c8]">
                              <BookOpen className="h-3.5 w-3.5" />
                              Start
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </>
                        ) : (
                          <span className="font-mono text-[11px] text-zinc-400">
                            Scheduled for next monthly release
                          </span>
                        )}
                      </div>
                    </div>
                  );

                  return isLive ? (
                    <Link key={mod.id} href={`/learn/${mod.slug}`} className="block">
                      {content}
                    </Link>
                  ) : (
                    <div key={mod.id}>{content}</div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-14">
        <ZintlrSpotlight />
      </div>
    </div>
  );
}
