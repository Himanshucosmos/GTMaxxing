import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { CURRICULUM, getLessonBySlug } from "@/data/curriculum";
import { getGlossaryByIds } from "@/data/glossary";
import { TOOL_SETUPS } from "@/data/toolSetups";
import { MODULE_QUIZZES } from "@/data/quizzes";
import { MODULE_RESOURCES } from "@/data/moduleResources";
import { FunnelCalculator } from "@/components/tools/FunnelCalculator";
import { ColdEmailLinter } from "@/components/tools/ColdEmailLinter";
import { InfraCalculator } from "@/components/tools/InfraCalculator";
import { MetricDiagnoser } from "@/components/tools/MetricDiagnoser";
import { BuildTaskChecklist } from "@/components/BuildTaskChecklist";
import { GlossaryDecoder } from "@/components/GlossaryDecoder";
import { ToolSetupCard } from "@/components/ToolSetupCard";
import { LessonQuiz } from "@/components/LessonQuiz";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";
import { LessonVisitTracker } from "@/components/LessonVisitTracker";
import { MobileLessonSwitcher } from "@/components/MobileLessonSwitcher";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://gtmaxxing.org";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) {
    return { title: "Module Not Found" };
  }
  return {
    title: `Module ${lesson.number}: ${lesson.title}`,
    description: lesson.summary,
    alternates: {
      canonical: `/learn/${lesson.slug}`,
    },
    openGraph: {
      title: `Module ${lesson.number}: ${lesson.title} | GTMaxxing`,
      description: lesson.summary,
      url: `${SITE_URL}/learn/${lesson.slug}`,
      type: "article",
    },
  };
}

export function generateStaticParams() {
  return CURRICULUM.filter((m) => m.status === "live").map((m) => ({
    slug: m.slug,
  }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson || lesson.status !== "live") {
    notFound();
  }

  const liveModules = CURRICULUM.filter((m) => m.status === "live");
  const liveIdx = liveModules.findIndex((m) => m.slug === lesson.slug);
  const prevMod = liveIdx > 0 ? liveModules[liveIdx - 1] : null;
  const nextMod = liveIdx < liveModules.length - 1 ? liveModules[liveIdx + 1] : null;

  const glossaryTerms = getGlossaryByIds(lesson.glossaryTerms ?? []);
  const setupGuides = (lesson.setupGuideIds ?? [])
    .map((id) => TOOL_SETUPS[id])
    .filter(Boolean);
  const quizQuestions = MODULE_QUIZZES[lesson.id] ?? [];
  const moduleResources = MODULE_RESOURCES[lesson.id] ?? [];
  const lessonJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GTMaxxing", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Curriculum", item: `${SITE_URL}/curriculum` },
          {
            "@type": "ListItem",
            position: 3,
            name: `Module ${lesson.number}: ${lesson.shortTitle}`,
            item: `${SITE_URL}/learn/${lesson.slug}`,
          },
        ],
      },
      {
        "@type": "LearningResource",
        name: `Module ${lesson.number}: ${lesson.title}`,
        description: lesson.summary,
        url: `${SITE_URL}/learn/${lesson.slug}`,
        educationalLevel: "Beginner to Intermediate",
        isAccessibleForFree: true,
        provider: {
          "@type": "Organization",
          name: "GTMaxxing",
          url: SITE_URL,
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lessonJsonLd) }}
      />
      <LessonVisitTracker
        slug={lesson.slug}
        title={lesson.shortTitle}
        number={lesson.number}
      />
      <ReadingProgressBar />
      <div className="grid gap-10 lg:grid-cols-12">
        {/* LEFT SIDEBAR */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 space-y-6">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Curriculum
              </p>
              <nav className="mt-2.5 space-y-1">
                {CURRICULUM.map((m) => {
                  const active = m.slug === lesson.slug;
                  const live = m.status === "live";
                  if (!live) {
                    return (
                      <div
                        key={m.id}
                        className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs text-zinc-400"
                      >
                        <span className="truncate">
                          <span className="font-mono mr-1.5">{m.number}</span>
                          {m.shortTitle}
                        </span>
                        <span className="font-mono text-[9px]">SOON</span>
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={m.id}
                      href={`/learn/${m.slug}`}
                      className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "bg-[#eef3ff] text-[#002999]"
                          : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                      }`}
                    >
                      <span className="font-mono text-[11px] opacity-75">{m.number}</span>
                      <span className="truncate">{m.shortTitle}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="border border-[#d9d9d9] bg-white p-4 text-xs dark:border-[#262626] dark:bg-[#0a0a0a]">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#737373] dark:text-[#8c8c8c]">
                Learner Utilities
              </p>
              <div className="mt-2.5 flex flex-col gap-2">
                <Link
                  href="/prompts"
                  className="font-medium text-black hover:underline dark:text-white"
                >
                  Open Prompt &amp; SQL Vault
                </Link>
                <Link
                  href="/glossary"
                  className="font-medium text-black hover:underline dark:text-white"
                >
                  Open Zero-Jargon Glossary
                </Link>
                <Link
                  href="/tools"
                  className="font-medium text-black hover:underline dark:text-white"
                >
                  All 4 Interactive Tools
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN LESSON BODY */}
        <article className="min-w-0 lg:col-span-9">
          <MobileLessonSwitcher
            currentSlug={lesson.slug}
            modules={liveModules.map((m) => ({
              slug: m.slug,
              number: m.number,
              shortTitle: m.shortTitle,
              phase: m.phase,
            }))}
          />
          <div className="border-b border-zinc-200 pb-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              <span className="font-semibold text-[#0038c8]">MODULE {lesson.number}</span>
              <span>/</span>
              <span>{lesson.phase}</span>
              <span>/</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {lesson.readTime} read
              </span>
              <span>/</span>
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <ShieldCheck className="h-3 w-3" />
                Verified {lesson.lastVerified}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-zinc-950 sm:text-4xl">
              {lesson.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-zinc-600">{lesson.summary}</p>
          </div>

          <div className="mt-8 space-y-10">
            {/* PLAIN-ENGLISH ANALOGY */}
            {lesson.analogy && (
              <section className="rounded-xl border border-[#c7d8ff] bg-gradient-to-br from-[#eef3ff]/80 to-white p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[#0038c8]">
                  <Lightbulb className="h-4 w-4 shrink-0" />
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                    {lesson.analogy.title}
                  </p>
                </div>
                <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-800">
                  {lesson.analogy.body}
                </p>
              </section>
            )}

            {/* INTERACTIVE ACRONYM DECODER */}
            {glossaryTerms.length > 0 && <GlossaryDecoder terms={glossaryTerms} />}

            {/* DEEP LESSON SECTIONS */}
            {lesson.sections?.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-[15px] leading-relaxed text-zinc-700">
                    {p}
                  </p>
                ))}

                {sec.bullets && (
                  <ul className="space-y-2.5 rounded-xl border border-zinc-200 bg-white p-5">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0038c8]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.workedExample && (
                  <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8]">
                      Real Worked Example
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-zinc-950">
                      {sec.workedExample.title}
                    </h3>
                    <ol className="mt-3 space-y-2">
                      {sec.workedExample.steps.map((step, i) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 rounded-lg bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-700"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0038c8] font-mono text-[10px] font-bold text-white">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-950">
                      <strong className="font-semibold">Bottom Line: </strong>
                      {sec.workedExample.result}
                    </p>
                  </div>
                )}

                {sec.comparison && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-red-200/80 bg-red-50/40 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-red-800">
                        <ThumbsDown className="h-3.5 w-3.5" />
                        {sec.comparison.badTitle}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-red-950/90">
                        {sec.comparison.badText}
                      </p>
                    </div>
                    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                        <ThumbsUp className="h-3.5 w-3.5" />
                        {sec.comparison.goodTitle}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-emerald-950/90">
                        {sec.comparison.goodText}
                      </p>
                    </div>
                  </div>
                )}

                {sec.table && (
                  <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {sec.table.rows.map((row, idx) => (
                          <tr key={idx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 text-xs leading-relaxed ${
                                  cIdx === 0 ? "font-medium text-zinc-950" : "text-zinc-600"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sec.callout && (
                  <div
                    className={`rounded-xl border p-4 text-sm leading-relaxed ${
                      sec.callout.tone === "amber"
                        ? "border-amber-200 bg-amber-50/70 text-amber-950"
                        : "border-[#c7d8ff] bg-[#eef3ff]/60 text-[#00227a]"
                    }`}
                  >
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider">
                      {sec.callout.label}
                    </p>
                    <p className="mt-1">{sec.callout.text}</p>
                  </div>
                )}
              </section>
            ))}

            {/* EMBEDDED INTERACTIVE TOOL */}
            {lesson.embeddedTool === "funnel-calculator" && (
              <section className="pt-2">
                <FunnelCalculator />
              </section>
            )}
            {lesson.embeddedTool === "email-linter" && (
              <section className="pt-2">
                <ColdEmailLinter />
              </section>
            )}
            {lesson.embeddedTool === "infra-calculator" && (
              <section className="pt-2">
                <InfraCalculator />
              </section>
            )}
            {lesson.embeddedTool === "metric-diagnoser" && (
              <section className="pt-2">
                <MetricDiagnoser />
              </section>
            )}

            {/* ACTIVE RECALL MASTERY QUIZ */}
            {quizQuestions.length > 0 && (
              <section className="pt-2">
                <LessonQuiz moduleId={lesson.id} questions={quizQuestions} />
              </section>
            )}

            {/* BUILD TASK */}
            {lesson.buildTask && (
              <section className="pt-2">
                <BuildTaskChecklist
                  moduleId={lesson.id}
                  title={lesson.buildTask.title}
                  doneWhen={lesson.buildTask.doneWhen}
                  steps={lesson.buildTask.steps}
                />
              </section>
            )}

            {/* TOOLS FOR THIS STEP WITH CLICK-BY-CLICK SETUP GUIDES */}
            {setupGuides.length > 0 && (
              <section className="space-y-4 border-t border-zinc-200 pt-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8]">
                      Verified Stack + Setup Walkthroughs
                    </p>
                    <h2 className="text-lg font-semibold text-zinc-950">
                      How to Set Up the Tools in This Lesson
                    </h2>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">
                    PARTNERS LABELED · NON-SPONSOR ALTERNATIVES INCLUDED
                  </span>
                </div>

                <div className="space-y-3.5">
                  {setupGuides.map((guide, idx) => (
                    <ToolSetupCard key={guide.id} guide={guide} defaultOpen={idx === 0} />
                  ))}
                </div>
              </section>
            )}

            {/* OPEN-SOURCE GITHUB REPOS & REFERENCES */}
            {moduleResources.length > 0 && (
              <section className="space-y-4 border-t border-[#e4e4e7] pt-8 dark:border-[#1e293b]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                      Open-Source GitHub Repos &amp; References
                    </p>
                    <h2 className="text-lg font-medium text-[#09090b] dark:text-white">
                      Go Deeper: Verified Code, Docs &amp; Scrapers
                    </h2>
                  </div>
                  <span className="font-mono text-[10px] uppercase text-[#71717a]">
                    FREE &amp; OPEN-SOURCE FIRST
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {moduleResources.map((res) => {
                    const isExternal = res.url.startsWith("http");
                    const cardInner = (
                      <div className="flex h-full flex-col justify-between border border-[#e4e4e7] bg-white p-4 transition-colors hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:hover:border-[#3b82f6]">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="bg-[#eef3ff] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#0038c8] dark:bg-[#0f172a] dark:text-[#60a5fa]">
                              {res.kind}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a]" />
                          </div>
                          <p className="mt-2 font-mono text-[13px] font-semibold text-[#09090b] dark:text-white">
                            {res.title}
                          </p>
                          <p className="mt-1 text-[12px] leading-[18px] text-[#52525b] dark:text-[#94a3b8]">
                            {res.note}
                          </p>
                        </div>
                      </div>
                    );

                    return isExternal ? (
                      <a
                        key={res.title}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        {cardInner}
                      </a>
                    ) : (
                      <Link key={res.title} href={res.url} className="block">
                        {cardInner}
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            {/* CLASSY GOODWILL COFFEE STRIP (GITHUB SPONSORS · 0% FEE) */}
            <div className="flex flex-col items-start justify-between gap-3 border border-[#c7d8ff] bg-[#eef3ff]/60 px-4 py-3.5 dark:border-[#1e3a8a] dark:bg-[#0f172a] sm:flex-row sm:items-center">
              <p className="text-[13px] leading-[19px] text-[#27272a] dark:text-[#cbd5e1]">
                Saved you hours? GTMaxxing is free forever with zero paywalls.
              </p>
              <a
                href="/api/go?slug=github-sponsors&placement=lesson-end"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 border border-[#0038c8] bg-white px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] transition-colors hover:bg-[#0038c8] hover:text-white dark:border-[#3b82f6] dark:bg-[#0b1120] dark:text-[#60a5fa] dark:hover:bg-[#2563eb] dark:hover:text-white"
              >
                Buy Himanshu a Coffee (GitHub)
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* PREV / NEXT NAV */}
            <nav className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-8">
              {prevMod ? (
                <Link
                  href={`/learn/${prevMod.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 hover:border-[#0038c8]/50 hover:text-[#0038c8]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>
                    {prevMod.number}. {prevMod.shortTitle}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextMod ? (
                <Link
                  href={`/learn/${nextMod.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0038c8] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#002999]"
                >
                  <span>
                    Next: {nextMod.number}. {nextMod.shortTitle}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <Link
                  href="/curriculum"
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  Back to Curriculum
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </nav>
          </div>
        </article>
      </div>
    </div>
  );
}
