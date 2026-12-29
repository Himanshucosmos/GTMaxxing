"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { VaultSubNav } from "@/components/VaultSubNav";

interface PromptTemplate {
  id: string;
  tag: string;
  tool: string;
  title: string;
  whenToUse: string;
  buildBody: (vars: { company: string; icp: string; offer: string }) => string;
}

const PROMPTS: PromptTemplate[] = [
  {
    id: "icp-qualifier",
    tag: "QUALIFICATION",
    tool: "Claygent / GPT-4o-mini",
    title: "Strict ICP Website Qualifier (With UNKNOWN Guardrail)",
    whenToUse: "Run BEFORE spending enrichment credits so bad-fit accounts never enter your waterfall.",
    buildBody: ({ company, icp }) => `You are a strict B2B Go-To-Market (GTM) qualification analyst for ${company}.
Visit the provided company website and evaluate whether it matches our Ideal Customer Profile (ICP):
TARGET ICP: ${icp}
HARD DISQUALIFIERS: Solo freelancers, B2C consumer shops, agencies reselling generic services, or unreachable websites.

Rules:
1. Never invent facts. If the website is blank, parked, or unreachable, return "UNKNOWN".
2. Cite one concrete sentence from their homepage or pricing page to justify your verdict.

Return STRICT JSON only:
{
  "fit_verdict": "YES | NO | UNKNOWN",
  "fit_score_0_to_100": 0,
  "evidence_quote": "",
  "disqualifier_triggered": "none | reason"
}`,
  },
  {
    id: "zintlr-personality",
    tag: "MESSAGING",
    tool: "Zintlr zPersonality + Claude",
    title: "Buyer-Adaptive Cold Email Generator (DISC / OCEAN)",
    whenToUse: "Pair with Zintlr's zPersonality profile to match tone to direct vs. analytical decision-makers.",
    buildBody: ({ company, offer }) => `Write a plain-text cold email for ${company} pitching this front-end offer:
OFFER: ${offer}

Prospect Context:
- Name: {{first_name}}
- Company: {{company_name}}
- Zintlr zPersonality Profile: {{disc_type}} (e.g., High-D Direct Executive or High-C Analytical Buyer)

Strict Rules:
1. Length: 25 to 50 words total.
2. Subject line: 1 to 3 words, all lowercase, zero emojis.
3. No em dashes, no "hope this finds you well", no calendar links.
4. If High-D: lead with the concrete outcome in line 1. If High-C: lead with one benchmark number and offer a short proof asset.
5. Wrap greetings and verbs in Spin Syntax like {Hey|Hi} and {built|put together}.
6. End with a low-friction value Call to Action (CTA) like "Mind if I send it over?".`,
  },
  {
    id: "n8n-reply-router",
    tag: "REVOPS & N8N",
    tool: "n8n AI Node / JSON",
    title: "Sub-5-Minute Reply Intent Classifier",
    whenToUse: "Drop into your n8n webhook workflow to route interested replies to Slack in under 30 seconds.",
    buildBody: () => `Classify the incoming cold email reply below into exactly one category and draft a 3-sentence human follow-up if positive.

Categories:
- INTERESTED: asks for info, demo, sample, pricing, or expresses curiosity
- REFERRAL: points to another colleague
- OOO: automated out-of-office message
- NOT_INTERESTED: polite decline or opt-out keyword

Return STRICT JSON only:
{
  "intent": "INTERESTED | REFERRAL | OOO | NOT_INTERESTED",
  "urgency": "HIGH | NORMAL | NONE",
  "referred_person": "name or null",
  "suggested_reply": "short human reply proposing a specific day/time within 48 hours, or null"
}`,
  },
  {
    id: "claude-md-gtm",
    tag: "CLAUDE CODE + MCP",
    tool: "CLAUDE.md Context File",
    title: "Starter CLAUDE.md for MCP Prospecting Sessions",
    whenToUse: "Save this file in your local GTM folder so Claude Code + MCP starts every session with your exact ICP.",
    buildBody: ({ company, icp, offer }) => `# ${company} GTM Operations Context

## Ideal Customer Profile (ICP)
- Target Segment: ${icp}
- Front-End Offer: ${offer}

## Non-Negotiable Data Rules
1. Always deduplicate accounts on root domain before enriching contacts.
2. Never overwrite manually entered CRM fields.
3. Always save \`source\` and \`enriched_at\` columns on every exported CSV.
4. Keep hard bounce rate strictly under 3% by verifying emails before sequencing.
5. Start all CRM/MCP sessions with read-only lookups until outputs are verified on 15 sample rows.`,
  },
  {
    id: "sql-segment-counter",
    tag: "SQL ANALYTICS",
    tool: "Postgres / BigQuery",
    title: "ICP Segment & Verified Reachable TAM Query",
    whenToUse: "Count how many verified, high-fit accounts sit in each industry segment in under 1 second.",
    buildBody: () => `SELECT
  industry,
  COUNT(DISTINCT domain) AS qualified_companies,
  COUNT(CASE WHEN email_status = 'valid' THEN 1 END) AS verified_contacts,
  ROUND(
    100.0 * COUNT(CASE WHEN email_status = 'valid' THEN 1 END) / NULLIF(COUNT(*), 0),
    1
  ) AS valid_email_pct
FROM enriched_prospects
WHERE icp_fit_score >= 80
  AND employee_count BETWEEN 25 AND 250
GROUP BY industry
ORDER BY verified_contacts DESC;`,
  },
  {
    id: "spintax-4-variants",
    tag: "SPLIT TESTING",
    tool: "Claude / ChatGPT",
    title: "4-Angle Cold Email Split-Test Builder",
    whenToUse: "Generate 4 genuinely different campaign angles (Sample, Proof, Pain, Insight) ready for your Weekly Variant Audit.",
    buildBody: ({ company, icp, offer }) => `Create 4 distinct cold email variants for ${company} targeting: ${icp}.
Core Front-End Offer: ${offer}

Angles required:
- Variant A: Free Sample (value they can hold in 60 seconds)
- Variant B: Vertical Proof Asset (specific result for a similar company)
- Variant C: Sharp Pain Point + Simple Fix
- Variant D: Unique Market / Hiring Signal Insight

Constraints for ALL 4 variants:
- Under 50 words each, plain text, conversational coworker tone.
- Lowercase 1 to 3 word subject lines.
- Include at least 3 Spintax blocks per email (minimum 8 unique permutations).
- Zero em dashes, zero exclamation marks, zero hard calendar asks.`,
  },
];

export default function PromptsPage() {
  const [company, setCompany] = useState("Acme Cloud");
  const [icp, setIcp] = useState("US B2B SaaS, 25 to 200 employees, using HubSpot, actively hiring SDRs");
  const [offer, setOffer] = useState("Free verified list of 40 hiring target accounts with direct dials");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="orgo-container py-12">
      <VaultSubNav />
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8c8c8c]">
          <span className="h-2 w-2 bg-[#d8ff00]" />
          <span>Production Prompt &amp; SQL Vault</span>
        </div>
        <h1 className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-black dark:text-white sm:text-4xl">
          Copy-paste GTM prompts that update live to your ICP
        </h1>
        <p className="mt-3 text-[14px] leading-[22px] text-[#5c5c5c] dark:text-[#a3a3a3]">
          Type your company, Ideal Customer Profile (ICP), and front-end offer once below. Every
          production prompt for Claygent, Zintlr zPersonality, Claude Code, n8n, and SQL updates
          instantly.
        </p>
      </div>

      {/* LIVE VARIABLE SANDBOX */}
      <div className="mt-8 border border-[#d9d9d9] bg-[#f5f5f5] p-5 dark:border-[#2e2e2e] dark:bg-[#0a0a0a]">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#5c5c5c] dark:text-[#a3a3a3]">
          <Terminal className="h-3.5 w-3.5" />
          <span>Live Variable Sandbox (edits all 6 templates below in real time)</span>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#737373]">
              Your Company
            </span>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="mt-1.5 w-full border border-[#d9d9d9] bg-white px-3 py-2 text-[13px] text-black outline-none focus:border-black dark:border-[#2e2e2e] dark:bg-black dark:text-white dark:focus:border-[#c4c4c4]"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#737373]">
              Target ICP
            </span>
            <input
              type="text"
              value={icp}
              onChange={(e) => setIcp(e.target.value)}
              className="mt-1.5 w-full border border-[#d9d9d9] bg-white px-3 py-2 text-[13px] text-black outline-none focus:border-black dark:border-[#2e2e2e] dark:bg-black dark:text-white dark:focus:border-[#c4c4c4]"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#737373]">
              Front-End Offer
            </span>
            <input
              type="text"
              value={offer}
              onChange={(e) => setOffer(e.target.value)}
              className="mt-1.5 w-full border border-[#d9d9d9] bg-white px-3 py-2 text-[13px] text-black outline-none focus:border-black dark:border-[#2e2e2e] dark:bg-black dark:text-white dark:focus:border-[#c4c4c4]"
            />
          </label>
        </div>
      </div>

      {/* PROMPT GRID */}
      <div className="mt-8 space-y-6">
        {PROMPTS.map((p) => {
          const rendered = p.buildBody({ company, icp, offer });
          const isCopied = copiedId === p.id;
          return (
            <div
              key={p.id}
              className="border border-[#d9d9d9] bg-white dark:border-[#2e2e2e] dark:bg-black"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d9d9d9] px-5 py-4 dark:border-[#2e2e2e]">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#737373] dark:text-[#8c8c8c]">
                    <span>{p.tag}</span>
                    <span>/</span>
                    <span>{p.tool}</span>
                  </div>
                  <h2 className="mt-1 text-[17px] font-medium tracking-[-0.02em] text-black dark:text-white">
                    {p.title}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#5c5c5c] dark:text-[#a3a3a3]">
                    {p.whenToUse}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(p.id, rendered)}
                  className="inline-flex h-9 items-center gap-1.5 bg-black px-3.5 text-[12px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#262626] dark:bg-white dark:text-black dark:hover:bg-[#d4d4d4]"
                >
                  {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {isCopied ? "Copied" : "Copy Prompt"}
                </button>
              </div>

              <pre className="overflow-x-auto bg-[#f5f5f5] p-5 font-mono text-[12px] leading-[19px] text-black dark:bg-[#0a0a0a] dark:text-[#e5e5e5]">
                {rendered}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
