"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Layers } from "lucide-react";
import { ShareOnXButton } from "@/components/ShareOnXButton";

type TierId = "starter" | "solo" | "agency";

interface StackTool {
  category: string;
  name: string;
  monthlyUsd: number;
  why: string;
  alternatives: string;
  goSlug?: string;
  setupOrder: number;
}

interface StackTier {
  id: TierId;
  badge: string;
  title: string;
  budgetLabel: string;
  targetSendVolume: string;
  summary: string;
  tools: StackTool[];
}

const STACK_TIERS: Record<TierId, StackTier> = {
  starter: {
    id: "starter",
    badge: "TIER 01 // LEARNING & FIRST 100 LEADS",
    title: "$0 to $35 Starter Stack",
    budgetLabel: "$0 to $35 / mo",
    targetSendVolume: "25 to 50 targeted emails / day",
    summary:
      "Built for juniors and solo founders learning Go-To-Market (GTM) engineering without burning cash. Focus on hyper-targeted lists and manual testing before paying for scale.",
    tools: [
      {
        category: "Data & Enrichment",
        name: "Zintlr (Free Tier) or Apollo.io (Free Tier)",
        monthlyUsd: 0,
        why: "Pull your first 50 to 100 Ideal Customer Profile (ICP) decision-makers with verified work emails.",
        alternatives: "Hunter.io free credits, LinkedIn manual research",
        goSlug: "zintlr-weekly",
        setupOrder: 1,
      },
      {
        category: "Email Verification",
        name: "MillionVerifier (Pay-as-you-go)",
        monthlyUsd: 5,
        why: "Never send to unverified emails. Keeps bounce rate under 2% from day one.",
        alternatives: "ZeroBounce free trial, BounceBan",
        goSlug: "millionverifier",
        setupOrder: 2,
      },
      {
        category: "Sending Domains & Inbox",
        name: "1 Secondary Domain (Porkbun) + 1 Google Workspace Inbox",
        monthlyUsd: 8,
        why: "Protects your primary company domain while you practice Domain Name System (DNS) setup.",
        alternatives: "Cloudflare Registrar + Microsoft 365",
        goSlug: "porkbun",
        setupOrder: 3,
      },
      {
        category: "Workflow Automation",
        name: "n8n (Self-Hosted Community Edition)",
        monthlyUsd: 0,
        why: "Connect webhooks, Application Programming Interfaces (APIs), and Slack reply alerts free.",
        alternatives: "Make.com free tier (1,000 ops/mo)",
        goSlug: "n8n",
        setupOrder: 4,
      },
      {
        category: "Customer Relationship Management (CRM)",
        name: "HubSpot Free CRM",
        monthlyUsd: 0,
        why: "Track positive replies, booked calls, and pipeline deals cleanly.",
        alternatives: "Attio Free, Folk, Google Sheets",
        goSlug: "hubspot",
        setupOrder: 5,
      },
    ],
  },
  solo: {
    id: "solo",
    badge: "TIER 02 // SOLO GTM ENGINEER",
    title: "$250 Solo Operator Stack",
    budgetLabel: "~$250 / mo",
    targetSendVolume: "300 to 500 emails / day",
    summary:
      "The sweet spot for a solo founder or in-house GTM engineer booking 10 to 25 qualified meetings per month with automated waterfall enrichment and inbox rotation.",
    tools: [
      {
        category: "Data & Waterfall Enrichment",
        name: "Clay Starter + Zintlr / Apollo",
        monthlyUsd: 134,
        why: "Chain multiple data providers in a waterfall so you find 80%+ valid emails plus buying signals.",
        alternatives: "Apollo Basic + Google Sheets + Zintlr",
        goSlug: "clay",
        setupOrder: 1,
      },
      {
        category: "Email Verification",
        name: "MillionVerifier (10k credits)",
        monthlyUsd: 15,
        why: "Automated catch-all and invalid filtering before contacts ever enter your sequencer.",
        alternatives: "Debounce, NeverBounce",
        goSlug: "millionverifier",
        setupOrder: 2,
      },
      {
        category: "Sending Sequencer",
        name: "Smartlead Basic or Instantly Growth",
        monthlyUsd: 39,
        why: "Unlimited warmup, automatic inbox rotation, and a unified Master Inbox for replies.",
        alternatives: "EmailBison, PlusVibe",
        goSlug: "smartlead",
        setupOrder: 3,
      },
      {
        category: "Sending Infrastructure",
        name: "4 Secondary Domains + 12 Reseller Inboxes",
        monthlyUsd: 42,
        why: "Spreads 360 daily sends across 12 inboxes (30/inbox/day) with zero spam throttling.",
        alternatives: "Direct Google Workspace + Microsoft 365 split",
        goSlug: "porkbun",
        setupOrder: 4,
      },
      {
        category: "Automation & CRM",
        name: "n8n Cloud Starter + HubSpot Free CRM",
        monthlyUsd: 20,
        why: "Routes positive replies to Slack and auto-creates CRM deals via webhook.",
        alternatives: "Make.com Core + Attio",
        goSlug: "n8n",
        setupOrder: 5,
      },
    ],
  },
  agency: {
    id: "agency",
    badge: "TIER 03 // MULTI-CLIENT AGENCY SCALE",
    title: "$1,500 Agency Scale Stack",
    budgetLabel: "~$1,500 / mo",
    targetSendVolume: "3,000 to 5,000 emails / day",
    summary:
      "Built for outbound agencies and high-growth B2B teams running multi-signal campaigns across 3 to 5 clients with dedicated infrastructure reserves.",
    tools: [
      {
        category: "Data & Signal Orchestration",
        name: "Clay Pro + Zintlr Team + Apollo Org",
        monthlyUsd: 650,
        why: "High-volume webhook tables, Claygent AI research, job-change alerts, and direct mobile dials.",
        alternatives: "Cargo + Persana + Ocean.io",
        goSlug: "clay",
        setupOrder: 1,
      },
      {
        category: "Email Verification",
        name: "MillionVerifier + BounceBan (Catch-All)",
        monthlyUsd: 90,
        why: "Double-layer verification unlocks catch-all enterprise domains safely under 1.5% bounce.",
        alternatives: "LeadMagic Verify + Scrubby",
        goSlug: "millionverifier",
        setupOrder: 2,
      },
      {
        category: "Multi-Client Sequencer",
        name: "Smartlead Pro (Whitelabel Client Portal)",
        monthlyUsd: 94,
        why: "Separate client workspaces, API webhook routing, and automatic inbox health alerts.",
        alternatives: "Instantly Hypergrowth, EmailBison",
        goSlug: "smartlead",
        setupOrder: 3,
      },
      {
        category: "Dedicated Sending Infra",
        name: "40 Secondary Domains + 160 Inboxes (Active + 25% Reserve)",
        monthlyUsd: 560,
        why: "Keeps warm backup domains ready so no client campaign ever pauses if a domain cools down.",
        alternatives: "ScaledMail, Maildoso, Zapmail",
        goSlug: "porkbun",
        setupOrder: 4,
      },
      {
        category: "Automation, AI & CRM",
        name: "n8n Pro + Claude API + HubSpot / Attio",
        monthlyUsd: 110,
        why: "Automated reply classification, positive-lead Slack routing, and weekly client ROI reporting.",
        alternatives: "Make.com Pro + Supabase",
        goSlug: "n8n",
        setupOrder: 5,
      },
    ],
  },
};

export default function StackPickerPage() {
  const [tierId, setTierId] = useState<TierId>("solo");
  const tier = STACK_TIERS[tierId];
  const monthlyTotal = tier.tools.reduce((sum, t) => sum + t.monthlyUsd, 0);

  return (
    <div className="orgo-container py-12">
      <div className="max-w-2xl border-b border-[#e4e4e7] pb-6 dark:border-[#1e293b]">
        <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
          <Layers className="h-3.5 w-3.5" />
          <span>Budget GTM Stack Picker</span>
        </div>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
          Pick the exact GTM stack for your budget
        </h1>
        <p className="mt-2 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Stop overpaying for bloated software on day one. Choose your budget tier to see the exact
          5-layer Go-To-Market (GTM) stack, setup order, monthly spend, and non-sponsor
          alternatives.
        </p>
      </div>

      {/* TIER SELECTOR */}
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {(["starter", "solo", "agency"] as TierId[]).map((id) => {
          const t = STACK_TIERS[id];
          const active = tierId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTierId(id)}
              className={`border p-5 text-left transition-colors duration-75 ${
                active
                  ? "border-[#0038c8] bg-[#eef3ff] dark:border-[#3b82f6] dark:bg-[#0f172a]"
                  : "border-[#e4e4e7] bg-white hover:border-[#0038c8]/50 dark:border-[#1e293b] dark:bg-[#0b1120]"
              }`}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                {t.badge}
              </p>
              <p className="mt-1.5 text-[18px] font-medium text-[#09090b] dark:text-white">
                {t.title}
              </p>
              <p className="mt-1 font-mono text-[12px] text-[#52525b] dark:text-[#94a3b8]">
                {t.targetSendVolume}
              </p>
            </button>
          );
        })}
      </div>

      {/* SUMMARY BAR */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-[#0038c8] bg-[#0038c8] p-5 text-white dark:border-[#2563eb] dark:bg-[#2563eb]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-white/80">
            Estimated Monthly Software &amp; Infra Spend
          </p>
          <p className="mt-1 font-mono text-3xl font-semibold tabular-nums">
            ${monthlyTotal.toLocaleString()} / mo
          </p>
        </div>
        <div className="max-w-lg text-[13px] leading-[20px] text-white/90">{tier.summary}</div>
      </div>

      {/* 5-LAYER STACK LIST */}
      <div className="mt-6 space-y-3">
        {tier.tools.map((tool) => (
          <div
            key={tool.category}
            className="flex flex-col justify-between gap-4 border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120] md:flex-row md:items-center"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                <span className="bg-[#eef3ff] px-2 py-0.5 font-semibold text-[#0038c8] dark:bg-[#0f172a] dark:text-[#60a5fa]">
                  STEP 0{tool.setupOrder}
                </span>
                <span className="text-[#71717a]">{tool.category}</span>
              </div>
              <h2 className="mt-2 text-[16px] font-medium text-[#09090b] dark:text-white">
                {tool.name}
              </h2>
              <p className="mt-1 text-[13px] leading-[19px] text-[#52525b] dark:text-[#94a3b8]">
                {tool.why}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[#71717a]">
                <Check className="h-3 w-3 text-[#0038c8] dark:text-[#60a5fa]" />
                Alternatives: {tool.alternatives}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <div className="text-right">
                <p className="font-mono text-[10px] uppercase text-[#71717a]">Est. Cost</p>
                <p className="font-mono text-[16px] font-semibold text-[#09090b] tabular-nums dark:text-white">
                  ${tool.monthlyUsd}/mo
                </p>
              </div>
              {tool.goSlug && (
                <a
                  href={`/api/go?slug=${tool.goSlug}&placement=stack-picker-${tierId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1 border border-[#0038c8] px-3 text-[12px] font-medium text-[#0038c8] hover:bg-[#eef3ff] dark:border-[#3b82f6] dark:text-[#60a5fa] dark:hover:bg-[#0f172a]"
                >
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
        <p className="text-[13px] text-[#52525b] dark:text-[#94a3b8]">
          Need exact domain counts and a 15-day warmup calendar for this stack?
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <ShareOnXButton
            label="Share Stack on X"
            text={`Building my B2B outbound stack with the ${tier.title} (~$${monthlyTotal}/mo, ${tier.targetSendVolume}) from GTMaxxing.\n\nPick your GTM stack free: https://gtmaxxing.org/tools/stack-picker`}
          />
          <Link
            href="/tools/infra-calculator"
            className="inline-flex h-9 items-center bg-[#0038c8] px-4 text-[12px] font-medium text-white hover:bg-[#002999] dark:bg-[#2563eb]"
          >
            Open Infra &amp; Warmup Planner
          </Link>
        </div>
      </div>
    </div>
  );
}
