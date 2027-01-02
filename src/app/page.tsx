import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};
import { CURRICULUM } from "@/data/curriculum";
import { InteractiveLabTabs } from "@/components/InteractiveLabTabs";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { ContinueLearningBanner } from "@/components/ContinueLearningBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LivePulseStrip } from "@/components/LivePulseStrip";
import { LearnerNotesSection } from "@/components/LearnerNotesSection";
import { FAQ_ITEMS } from "@/data/faq";

const PHASES = [
  {
    id: "Foundations" as const,
    levelTag: "START HERE · ULTIMATE BEGINNER",
    audience:
      "Stepping into GTM from absolute zero? Just focus on these 4 lessons first. No coding or sales background needed.",
    isStartHere: true,
  },
  {
    id: "Data & Tech" as const,
    levelTag: "LEVEL 2 · DATA BUILDER",
    audience:
      "Ready to pull real leads, build Clay waterfalls, spot Pain-Qualified Signals, and wire APIs & Reverse ETL.",
    isStartHere: false,
  },
  {
    id: "Execution" as const,
    levelTag: "LEVEL 3 · CAMPAIGN OPERATOR",
    audience:
      "Launch live engines: secondary domains, 15-day warmup, multichannel LinkedIn/RB2B, and Claude Code MCP.",
    isStartHere: false,
  },
  {
    id: "Scale & Career" as const,
    levelTag: "LEVEL 4 · SCALE & HIRED",
    audience:
      "Build speed-to-lead RevOps, AI SDR guardrails, 50+ meeting capstones, and a proof-of-work hiring portfolio.",
    isStartHere: false,
  },
];

function WireframeIcon({ kind }: { kind: number }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="text-black dark:text-white"
      aria-hidden="true"
    >
      {kind === 0 && (
        <>
          <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.2" />
          <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.2" />
          <line x1="9" y1="9" x2="9" y2="21" stroke="currentColor" strokeWidth="1.2" />
        </>
      )}
      {kind === 1 && (
        <>
          <rect x="3" y="4" width="7" height="7" stroke="currentColor" strokeWidth="1.2" />
          <rect x="14" y="13" width="7" height="7" stroke="currentColor" strokeWidth="1.2" />
          <path d="M10 7.5H17.5V13" stroke="currentColor" strokeWidth="1.2" />
        </>
      )}
      {kind === 2 && (
        <>
          <polyline points="3,18 9,12 13,15 21,6" stroke="currentColor" strokeWidth="1.2" />
          <rect x="19" y="4" width="3" height="3" fill="currentColor" />
        </>
      )}
      {kind === 3 && (
        <>
          <rect x="3" y="4" width="18" height="4" stroke="currentColor" strokeWidth="1.2" />
          <rect x="3" y="10" width="18" height="4" stroke="currentColor" strokeWidth="1.2" />
          <rect x="3" y="16" width="18" height="4" stroke="currentColor" strokeWidth="1.2" />
        </>
      )}
      {kind === 4 && (
        <>
          <rect x="3" y="5" width="18" height="14" stroke="currentColor" strokeWidth="1.2" />
          <polyline points="3,6 12,13 21,6" stroke="currentColor" strokeWidth="1.2" />
        </>
      )}
      {kind === 5 && (
        <>
          <rect x="4" y="4" width="16" height="16" stroke="currentColor" strokeWidth="1.2" />
          <rect x="8" y="8" width="8" height="8" stroke="currentColor" strokeWidth="1.2" />
        </>
      )}
    </svg>
  );
}

function PhaseSchematic({ idx }: { idx: number }) {
  return (
    <svg
      viewBox="0 0 200 72"
      fill="none"
      className="h-16 w-full text-black dark:text-white"
      aria-hidden="true"
    >
      {idx === 0 && (
        <>
          <rect x="10" y="16" width="44" height="40" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="78" y="16" width="44" height="40" stroke="currentColor" strokeOpacity="0.75" />
          <rect x="146" y="16" width="44" height="40" stroke="currentColor" />
          <line x1="54" y1="36" x2="78" y2="36" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="122" y1="36" x2="146" y2="36" stroke="currentColor" strokeOpacity="0.5" />
        </>
      )}
      {idx === 1 && (
        <>
          <rect x="16" y="10" width="168" height="12" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="32" y="30" width="136" height="12" stroke="currentColor" strokeOpacity="0.7" />
          <rect x="52" y="50" width="96" height="12" stroke="currentColor" />
        </>
      )}
      {idx === 2 && (
        <>
          <line x1="20" y1="56" x2="180" y2="56" stroke="currentColor" strokeOpacity="0.3" />
          <rect x="28" y="42" width="16" height="14" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="58" y="34" width="16" height="22" stroke="currentColor" strokeOpacity="0.6" />
          <rect x="88" y="24" width="16" height="32" stroke="currentColor" strokeOpacity="0.75" />
          <rect x="118" y="16" width="16" height="40" stroke="currentColor" />
          <rect x="148" y="10" width="16" height="46" fill="currentColor" fillOpacity="0.2" stroke="currentColor" />
        </>
      )}
      {idx === 3 && (
        <>
          <circle cx="36" cy="36" r="14" stroke="currentColor" strokeOpacity="0.45" />
          <circle cx="100" cy="36" r="14" stroke="currentColor" strokeOpacity="0.75" />
          <circle cx="164" cy="36" r="14" stroke="currentColor" />
          <line x1="50" y1="36" x2="86" y2="36" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="114" y1="36" x2="150" y2="36" stroke="currentColor" strokeOpacity="0.5" />
        </>
      )}
    </svg>
  );
}

export default function HomePage() {
  const featuredFaqs = FAQ_ITEMS.filter((f) => f.featuredOnHome);
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: featuredFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <div className="w-full bg-[#fafafa] dark:bg-[#050914]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      {/* HERO WITH SUBTLE ARCHITECTURAL GRID */}
      <section className="orgo-perspective-grid border-b border-[#e4e4e7] pb-16 pt-14 text-center dark:border-[#1e293b] sm:pt-20">
        <div className="orgo-container">
        <Link
          href="/curriculum"
          className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] transition-colors duration-75 hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-[#60a5fa]"
        >
          <span className="h-2 w-2 bg-[#0038c8] dark:bg-[#60a5fa]" />
          <span>Open GTM Engineering Curriculum · Free Forever</span>
        </Link>

        <h1 className="mx-auto mt-5 max-w-3xl text-balance text-[clamp(2.35rem,6vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.035em] text-black dark:text-white">
          Learn GTM Engineering
          <br />
          From Zero to Pro
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-balance text-[17px] font-normal leading-[27px] text-[#5c5c5c] dark:text-[#a3a3a3] sm:text-[18px] sm:leading-[28px]">
          The free, hands-on curriculum for modern B2B sales and outbound systems. Master offers,
          data enrichment, deliverability, and AI workflows step by step.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/learn/what-is-gtm-engineering"
            className="inline-flex h-12 items-center gap-2 bg-[#0038c8] px-6 text-[15px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb] dark:hover:bg-[#3b82f6]"
          >
            Total Beginner: Start MOD 00
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/learn/data-engineering-enrichment"
            className="inline-flex h-12 items-center gap-2 border border-[#0038c8] bg-white px-6 text-[15px] font-medium text-[#0038c8] transition-transform duration-75 active:scale-[0.96] hover:bg-[#eef3ff] dark:border-[#334155] dark:bg-[#0b1120] dark:text-[#f8fafc] dark:hover:bg-[#0f172a]"
          >
            Already in GTM: Clay, AI &amp; MCP
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-3 text-[12px] text-[#71717a] dark:text-[#94a3b8]">
          All 20 lessons are 100% open with zero login wall.{" "}
          <Link href="/curriculum" className="font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]">
            Browse full syllabus -&gt;
          </Link>
        </p>

        <LivePulseStrip />

        {/* INTERACTIVE HERO CENTERPIECE (Exact Blue + White Instrument Frame) */}
        <div className="mt-10 text-left">
          <InteractiveLabTabs />
        </div>

        {/* MONOCHROME STACK STRIP */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[12px] uppercase tracking-[0.12em] text-[#737373] dark:text-[#787878]">
          <span>CLAY</span>
          <span>N8N</span>
          <span>ZINTLR</span>
          <span>APOLLO</span>
          <span>HUBSPOT</span>
          <span>SMARTLEAD</span>
          <span>POSTMAN</span>
        </div>
        </div>
      </section>

      {/* PICK UP WHERE YOU LEFT OFF + EMAIL CONTINUITY */}
      <section className="orgo-container pt-12">
        <ContinueLearningBanner />
      </section>

      {/* SECTION 1: 3x2 COLLAPSED 1px HAIRLINE GRID (Orgo "Built for computer use" pattern) */}
      <section className="orgo-container pt-20">
        <h2 className="text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-black dark:text-white">
          Built for true beginners
        </h2>

        <div className="mt-8 grid border-l border-t border-[#d9d9d9] dark:border-[#2e2e2e] sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Zero unexplained acronyms",
              desc: "Every term like ICP, TAM, SPF, or Webhook is spelled out in full and decoded inline.",
            },
            {
              title: "Click-by-click tool setups",
              desc: "Expandable setup walkthroughs for Zintlr, n8n, Clay, Apollo, HubSpot, and DNS records.",
            },
            {
              title: "Real campaign arithmetic",
              desc: "Forecast booked meetings, CAC, and ROI before spending a dollar on secondary domains.",
            },
            {
              title: "Qualify before enriching",
              desc: "Learn waterfall enrichment and verification habits that keep bounce rates under 3%.",
            },
            {
              title: "Deliverability engineered",
              desc: "Exact 15-day warmup ramps, reserve inbox math, and plain-text campaign defaults.",
            },
            {
              title: "90-day hiring portfolio",
              desc: "Ship three production workflows and dashboards that prove outcomes to hiring managers.",
            },
          ].map((item, idx) => (
            <div
              key={item.title}
              className="border-b border-r border-[#d9d9d9] p-7 dark:border-[#2e2e2e]"
            >
              <WireframeIcon kind={idx} />
              <h3 className="mt-5 text-[20px] font-medium leading-[28px] tracking-[-0.02em] text-black dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[21px] text-[#5c5c5c] dark:text-[#a3a3a3]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: 4-COLUMN ARCHITECTURAL CURRICULUM MATRIX (Orgo "The hard parts, built in" pattern) */}
      <section className="orgo-container pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-black dark:text-white">
            The complete 20-module Zero-to-Pro curriculum
          </h2>
          <Link
            href="/curriculum"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#5c5c5c] hover:text-black dark:text-[#a3a3a3] dark:hover:text-white"
          >
            Track your progress
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid border-l border-t border-[#d9d9d9] dark:border-[#2e2e2e] md:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((phase, pIdx) => {
            const mods = CURRICULUM.filter((m) => m.phase === phase.id);
            return (
              <div
                key={phase.id}
                className={`flex flex-col border-r border-[#d9d9d9] dark:border-[#2e2e2e] ${
                  phase.isStartHere ? "border-t-2 border-t-[#0038c8] dark:border-t-[#3b82f6]" : ""
                }`}
              >
                {/* Top schematic header cell with clear audience callout */}
                <div
                  className={`border-b border-[#d9d9d9] p-5 dark:border-[#2e2e2e] ${
                    phase.isStartHere ? "bg-[#eef3ff]/75 dark:bg-[#0f172a]" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#09090b] dark:text-white">
                      0{pIdx + 1} / {phase.id}
                    </p>
                  </div>
                  <span
                    className={`mt-2 inline-block px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider ${
                      phase.isStartHere
                        ? "bg-[#0038c8] text-white dark:bg-[#2563eb]"
                        : "border border-[#e4e4e7] bg-white text-[#52525b] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]"
                    }`}
                  >
                    {phase.levelTag}
                  </span>
                  <div className="mt-3">
                    <PhaseSchematic idx={pIdx} />
                  </div>
                  <p className="mt-2.5 text-[12px] leading-[17px] text-[#52525b] dark:text-[#94a3b8]">
                    {phase.audience}
                  </p>
                </div>

                {/* Module rows */}
                {mods.map((mod) => (
                  <Link
                    key={mod.id}
                    href={`/learn/${mod.slug}`}
                    className="group flex flex-1 flex-col justify-between border-b border-[#d9d9d9] p-5 transition-colors duration-75 hover:bg-[#f5f5f5] dark:border-[#2e2e2e] dark:hover:bg-[#111111]"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#737373] dark:text-[#8c8c8c]">
                        <span>MOD {mod.number}</span>
                        <span>{mod.readTime}</span>
                      </div>
                      <h3 className="mt-2 text-[15px] font-medium leading-[21px] text-black dark:text-white">
                        {mod.shortTitle}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-[19px] text-[#5c5c5c] dark:text-[#a3a3a3]">
                        {mod.summary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: WEEKLY ROTATING SPONSOR + OPEN WEEKLY SLOTS */}
      <section className="orgo-container pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-black dark:text-white">
            Free forever, funded by weekly sponsors
          </h2>
          <Link
            href="/sponsors"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold uppercase tracking-wider text-[#0038c8] hover:underline dark:text-[#60a5fa]"
          >
            $20 / week · 8 of 10 slots open
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 10-SLOT WEEKLY SPONSOR WALL (2 ROWS x 5 COLUMNS · $20/WK) */}
        <div className="mt-6 grid grid-cols-1 border-l border-t border-[#e4e4e7] dark:border-[#1e293b] sm:grid-cols-2 lg:grid-cols-5">
          {/* SLOT 01: ACTIVE WEEKLY SPONSOR */}
          <a
            href="/api/go?slug=zintlr-weekly&placement=home-slot-01"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between border-b border-r border-[#e4e4e7] bg-[#eef3ff]/70 p-5 transition-colors duration-75 hover:bg-[#eef3ff] dark:border-[#1e293b] dark:bg-[#0f172a] dark:hover:bg-[#131f3a]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="bg-[#0038c8] px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white dark:bg-[#2563eb]">
                SLOT 01 · SPONSOR
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0038c8] dark:text-[#60a5fa]" />
            </div>
            <div className="mt-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#c7d8ff] bg-white p-1 dark:border-[#1e3a8a]">
                  <img
                    src="/sponsors/zintlr.png"
                    alt="Zintlr symbol"
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                </span>
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#09090b] dark:text-white">
                  Zintlr
                </p>
              </div>
              <p className="mt-2 text-[12px] leading-[17px] text-[#52525b] dark:text-[#94a3b8]">
                B2B contact enrichment &amp; buyer intelligence.
              </p>
            </div>
          </a>

          {/* SLOT 02: ACTIVE WEEKLY SPONSOR */}
          <a
            href="/api/go?slug=ekoslabs&placement=home-slot-02"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between border-b border-r border-[#e4e4e7] bg-[#eef3ff]/70 p-5 transition-colors duration-75 hover:bg-[#eef3ff] dark:border-[#1e293b] dark:bg-[#0f172a] dark:hover:bg-[#131f3a]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="bg-[#0038c8] px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white dark:bg-[#2563eb]">
                SLOT 02 · SPONSOR
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0038c8] dark:text-[#60a5fa]" />
            </div>
            <div className="mt-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#c7d8ff] bg-white p-1 dark:border-[#1e3a8a]">
                  <img
                    src="/sponsors/ekoslabs.png"
                    alt="Ekos Labs symbol"
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                </span>
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#09090b] dark:text-white">
                  Ekos Labs
                </p>
              </div>
              <p className="mt-2 text-[12px] leading-[17px] text-[#52525b] dark:text-[#94a3b8]">
                AI-native GTM systems &amp; agentic workflows.
              </p>
            </div>
          </a>

          {/* SLOTS 03 TO 10: 8 OPEN $20/WEEK SPOTS */}
          {[
            {
              num: "03",
              title: "+ Your Company Here",
              copy: "Put your tool, agency, or project in front of GTM builders.",
            },
            {
              num: "04",
              title: "+ Claim This Spot",
              copy: "Sponsor your brand for 7 days. Open to anyone.",
            },
            {
              num: "05",
              title: "+ Feature Your Stack",
              copy: "Reach founders & outbound engineers picking tools today.",
            },
            {
              num: "06",
              title: "+ Go Live Today",
              copy: "Zero hoops. Drop your logo & link, go live in minutes.",
            },
            {
              num: "07",
              title: "+ Back Free GTM",
              copy: "Help keep GTMaxxing free forever for new builders.",
            },
            {
              num: "08",
              title: "+ Plug Your Product",
              copy: "SaaS, agency, solo founder, or creator. All welcome.",
            },
            {
              num: "09",
              title: "+ Grab This Tile",
              copy: "7 days on the homepage with verified click tracking.",
            },
            {
              num: "10",
              title: "+ Final Weekly Spot",
              copy: "Lock in the last tile on this week's board for $20.",
            },
          ].map((slot) => (
            <Link
              key={slot.num}
              href={`/sponsors?slot=slot-${slot.num}#apply`}
              className="group flex flex-col justify-between border-b border-r border-[#e4e4e7] bg-white p-5 transition-colors duration-75 hover:border-[#0038c8] hover:bg-[#eef3ff]/45 dark:border-[#1e293b] dark:bg-[#0b1120] dark:hover:bg-[#0f172a]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  SLOT {slot.num} · OPEN
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#0038c8] dark:text-[#60a5fa]">
                  $20/wk
                </span>
              </div>
              <div className="mt-4">
                <p className="text-[14px] font-medium text-[#09090b] group-hover:text-[#0038c8] dark:text-white dark:group-hover:text-[#60a5fa]">
                  {slot.title}
                </p>
                <p className="mt-1.5 text-[12px] leading-[17px] text-[#71717a] dark:text-[#94a3b8]">
                  {slot.copy}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* REAL COMMUNITY LEARNER NOTES WALL (ZERO FAKE REVIEWS) */}
      <LearnerNotesSection />

      {/* SECTION 3.5: FREQUENTLY ASKED QUESTIONS (AEO / SEO SNIPPETS) */}
      <section className="orgo-container pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              Common Questions Answered
            </p>
            <h2 className="mt-1 text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-black dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
          >
            View all {FAQ_ITEMS.length} FAQs
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8">
          <FaqAccordion items={featuredFaqs} />
        </div>
      </section>

      {/* SECTION 4: ORGO-STYLE CLOSING MONUMENTAL CTA BLOCK */}
      <section className="orgo-container pt-28">
        <div className="orgo-perspective-grid border border-[#d9d9d9] bg-[#fafafa] px-6 py-20 text-center dark:border-[#2e2e2e] dark:bg-[#080808] sm:px-12">
          <p className="text-[16px] text-[#5c5c5c] dark:text-[#a3a3a3]">Start shipping your first</p>
          <p className="mt-2 text-[clamp(3rem,8vw,5.75rem)] font-medium leading-[1.0] tracking-[-0.04em] text-black dark:text-white">
            Revenue Engine.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/learn/what-is-gtm-engineering"
              className="inline-flex h-12 items-center gap-2 bg-black px-6 text-[15px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#262626] dark:bg-white dark:text-black dark:hover:bg-[#d4d4d4]"
            >
              Start Module 00
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/glossary"
              className="inline-flex h-12 items-center border border-black bg-white px-6 text-[15px] font-medium text-black transition-transform duration-75 active:scale-[0.96] hover:bg-[#f5f5f5] dark:border-[#c4c4c4] dark:bg-black dark:text-white dark:hover:bg-[#111111]"
            >
              Open Glossary
            </Link>
          </div>

          <div className="mx-auto mt-10 max-w-md border-t border-[#d9d9d9] pt-8 text-left dark:border-[#2e2e2e]">
            <p className="mb-2.5 text-center font-mono text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8c8c8c]">
              Bi-Weekly GTM Changelog
            </p>
            <NewsletterSignup />
          </div>
        </div>
      </section>
    </div>
  );
}
