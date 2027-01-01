"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckSquare,
  Copy,
  Square,
  Wrench,
} from "lucide-react";
import { JUNIOR_PROJECTS, getCurrentWeekNumber, type JuniorProject } from "@/data/projects";
import { VaultSubNav } from "@/components/VaultSubNav";

const TIERS = ["All", "Starter (Weekend)", "Builder (Portfolio)", "Pro (Hire Magnet)"] as const;

export default function JuniorProjectsPage() {
  const [tier, setTier] = useState<string>("All");
  const [progress, setProgress] = useState<Record<string, boolean[]>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [weekNum, setWeekNum] = useState<number>(1);

  const featuredIdx = (weekNum - 1) % JUNIOR_PROJECTS.length;
  const featuredProject = JUNIOR_PROJECTS[featuredIdx];

  const previousWeeks = Array.from({ length: Math.min(5, JUNIOR_PROJECTS.length - 1) }, (_, offset) => {
    const stepsBack = offset + 1;
    const pastWeekNum = ((weekNum - 1 - stepsBack + 52) % 52) + 1;
    const projIdx = (featuredIdx - stepsBack + JUNIOR_PROJECTS.length) % JUNIOR_PROJECTS.length;
    return {
      pastWeekNum,
      weeksAgo: stepsBack,
      project: JUNIOR_PROJECTS[projIdx],
    };
  });

  const jumpToProject = (projId: string) => {
    setTier("All");
    setTimeout(() => {
      const el = document.getElementById(projId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };

  useEffect(() => {
    setWeekNum(getCurrentWeekNumber());
    const loaded: Record<string, boolean[]> = {};
    for (const p of JUNIOR_PROJECTS) {
      try {
        const raw = localStorage.getItem(`gtmaxxing_proj_${p.id}`);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length === p.steps.length) {
            loaded[p.id] = parsed;
            continue;
          }
        }
      } catch {
        // ignore
      }
      loaded[p.id] = p.steps.map(() => false);
    }
    setProgress(loaded);
  }, []);

  const toggleStep = (projId: string, stepIdx: number, total: number) => {
    setProgress((prev) => {
      const cur = prev[projId] ?? Array(total).fill(false);
      const nextArr = cur.map((v, i) => (i === stepIdx ? !v : v));
      try {
        localStorage.setItem(`gtmaxxing_proj_${projId}`, JSON.stringify(nextArr));
      } catch {
        // ignore
      }
      return { ...prev, [projId]: nextArr };
    });
  };

  const copyPost = (p: JuniorProject) => {
    navigator.clipboard.writeText(p.proofPostTemplate);
    setCopiedId(p.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const visible =
    tier === "All" ? JUNIOR_PROJECTS : JUNIOR_PROJECTS.filter((p) => p.tier === tier);

  return (
    <div className="orgo-container py-12">
      <VaultSubNav />
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-[#60a5fa]">
          <Wrench className="h-3.5 w-3.5" />
          <span>Weekly Rotating Build Lab · Week #{weekNum}</span>
        </div>
        <h1 className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
          Essential Projects Every Junior GTM Engineer Should Build
        </h1>
        <p className="mt-3 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Stop watching endless tutorials. Pick one project below, check off every step as you
          build using free-tier tools, and copy the Proof-of-Work post when you ship. A fresh
          featured build rotates to the top every Monday.
        </p>
      </div>

      {/* FEATURED PROJECT OF THE WEEK */}
      <section className="mt-8 border border-[#0038c8] bg-[#eef3ff]/65 p-6 dark:border-[#2563eb] dark:bg-[#0f172a]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
            <span className="bg-[#0038c8] px-2 py-0.5 text-white dark:bg-[#2563eb]">
              WEEK #{weekNum} CHALLENGE
            </span>
            <span>{featuredProject.tier}</span>
            <span>/</span>
            <span>{featuredProject.timeEstimate}</span>
          </div>
          <Link
            href={`/learn/${featuredProject.relatedModuleSlug}`}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0038c8] hover:underline dark:text-[#60a5fa]"
          >
            Read Companion Lesson
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <h2 className="mt-3 text-[22px] font-medium tracking-[-0.02em] text-[#09090b] dark:text-white">
          {featuredProject.title}
        </h2>
        <p className="mt-1.5 text-[14px] leading-[21px] text-[#52525b] dark:text-[#cbd5e1]">
          <strong className="font-medium text-[#09090b] dark:text-white">Problem: </strong>
          {featuredProject.businessProblem}
        </p>
        <p className="mt-1 text-[14px] leading-[21px] text-[#52525b] dark:text-[#cbd5e1]">
          <strong className="font-medium text-[#09090b] dark:text-white">What You Ship: </strong>
          {featuredProject.outcome}
        </p>
      </section>

      {/* PREVIOUS WEEKS ARCHIVE GLIMPSE */}
      <section className="mt-6 border border-[#e4e4e7] bg-white dark:border-[#1e293b] dark:bg-[#0b1120]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4e4e7] bg-[#fafafa] px-5 py-3 dark:border-[#1e293b] dark:bg-[#0f172a]">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#09090b] dark:text-white">
            <span className="h-2 w-2 bg-[#0038c8] dark:bg-[#60a5fa]" />
            <span>Previous Weeks Archive</span>
          </div>
          <span className="font-mono text-[11px] text-[#71717a] dark:text-[#94a3b8]">
            GLIMPSE OF LAST {previousWeeks.length} WEEKLY BUILDS
          </span>
        </div>

        <div className="grid divide-y divide-[#e4e4e7] dark:divide-[#1e293b] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5">
          {previousWeeks.map(({ pastWeekNum, weeksAgo, project }, idx) => {
            const pChecks = progress[project.id] ?? project.steps.map(() => false);
            const pDone = pChecks.filter(Boolean).length;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => jumpToProject(project.id)}
                className={`group flex flex-col justify-between p-4 text-left transition-colors duration-75 hover:bg-[#eef3ff]/60 dark:hover:bg-[#0f172a] ${
                  idx < previousWeeks.length - 1
                    ? "lg:border-r lg:border-[#e4e4e7] dark:lg:border-[#1e293b]"
                    : ""
                } ${idx % 2 === 0 ? "sm:border-r sm:border-[#e4e4e7] dark:sm:border-[#1e293b] lg:border-r" : ""} border-b border-[#e4e4e7] dark:border-[#1e293b] lg:border-b-0`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                    <span className="font-semibold text-[#0038c8] dark:text-[#60a5fa]">
                      WEEK #{pastWeekNum}
                    </span>
                    <span className="text-[#71717a] dark:text-[#94a3b8]">
                      {weeksAgo === 1 ? "LAST WK" : `${weeksAgo}W AGO`}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[13px] font-medium leading-[18px] text-[#09090b] group-hover:text-[#0038c8] dark:text-white dark:group-hover:text-[#60a5fa]">
                    {project.title}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-[17px] text-[#52525b] dark:text-[#94a3b8]">
                    {project.businessProblem}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#e4e4e7] pt-2.5 font-mono text-[10px] dark:border-[#1e293b]">
                  <span className="text-[#71717a] dark:text-[#94a3b8]">
                    {pDone}/{project.steps.length} DONE
                  </span>
                  <span className="font-semibold text-[#0038c8] group-hover:underline dark:text-[#60a5fa]">
                    Open Build -&gt;
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* TIER FILTERS */}
      <div className="mt-8 flex flex-wrap gap-1.5">
        {TIERS.map((t) => {
          const act = tier === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTier(t)}
              className={`border px-3 py-1.5 font-mono text-[11px] transition-colors duration-75 ${
                act
                  ? "border-[#0038c8] bg-[#0038c8] font-semibold text-white dark:border-[#2563eb] dark:bg-[#2563eb]"
                  : "border-[#e4e4e7] bg-white text-[#52525b] hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]"
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      {/* PROJECT CARDS */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {visible.map((proj) => {
          const checks = progress[proj.id] ?? proj.steps.map(() => false);
          const doneCount = checks.filter(Boolean).length;
          const allDone = doneCount === proj.steps.length;
          const isCopied = copiedId === proj.id;

          return (
            <article
              key={proj.id}
              id={proj.id}
              className="flex scroll-mt-24 flex-col justify-between border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                    SLOT #{proj.weekSlot} · {proj.tier} / {proj.timeEstimate}
                  </span>
                  <span
                    className={`px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      allDone
                        ? "bg-[#0038c8] text-white dark:bg-[#2563eb]"
                        : "bg-[#eef3ff] text-[#0038c8] dark:bg-[#0f172a] dark:text-[#60a5fa]"
                    }`}
                  >
                    {doneCount}/{proj.steps.length} STEPS
                  </span>
                </div>

                <h3 className="mt-2.5 text-[18px] font-medium leading-[24px] tracking-[-0.02em] text-[#09090b] dark:text-white">
                  {proj.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[19px] text-[#52525b] dark:text-[#94a3b8]">
                  {proj.outcome}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.freeStack.map((tool) => (
                    <span
                      key={tool}
                      className="border border-[#e4e4e7] bg-[#fafafa] px-2 py-0.5 font-mono text-[10px] text-[#52525b] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-[#94a3b8]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <ul className="mt-4 space-y-2 border-t border-[#e4e4e7] pt-4 dark:border-[#1e293b]">
                  {proj.steps.map((step, idx) => (
                    <li key={step}>
                      <button
                        type="button"
                        onClick={() => toggleStep(proj.id, idx, proj.steps.length)}
                        className="flex w-full items-start gap-2.5 text-left text-[13px] leading-[19px]"
                      >
                        {checks[idx] ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#71717a]" />
                        )}
                        <span
                          className={
                            checks[idx]
                              ? "text-[#71717a] line-through"
                              : "text-[#09090b] dark:text-[#e2e8f0]"
                          }
                        >
                          {step}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-start gap-2 border border-amber-200 bg-amber-50/70 p-3 text-[12px] leading-[18px] text-amber-950">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                  <span>
                    <strong className="font-semibold">Failure Mode: </strong>
                    {proj.failureMode}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e4e7] pt-4 dark:border-[#1e293b]">
                <button
                  type="button"
                  onClick={() => copyPost(proj)}
                  className="inline-flex h-8 items-center gap-1.5 bg-[#0038c8] px-3 font-mono text-[11px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb]"
                >
                  {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {isCopied ? "Copied Proof Post" : "Copy X / LinkedIn Proof Post"}
                </button>

                <Link
                  href={`/learn/${proj.relatedModuleSlug}`}
                  className="font-mono text-[11px] font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
                >
                  Open Lesson -&gt;
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
