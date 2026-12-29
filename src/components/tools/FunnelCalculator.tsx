"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Calculator, RotateCcw } from "lucide-react";
import { ShareOnXButton } from "@/components/ShareOnXButton";

const PRESETS = [
  { label: "Top-Band Offer", ctl: 150, sendsPerDay: 3000, acv: 12000, closeRate: 22 },
  { label: "Healthy Benchmark", ctl: 300, sendsPerDay: 5000, acv: 10000, closeRate: 20 },
  { label: "Conservative Floor", ctl: 1000, sendsPerDay: 10000, acv: 8000, closeRate: 20 },
  { label: "Enterprise Motion", ctl: 850, sendsPerDay: 4000, acv: 45000, closeRate: 18 },
];

export function FunnelCalculator({ compact = false }: { compact?: boolean }) {
  const [sendsPerDay, setSendsPerDay] = useState(5000);
  const [ctl, setCtl] = useState(300);
  const [replyToMeeting, setReplyToMeeting] = useState(25);
  const [showQualified, setShowQualified] = useState(56); // 70% show * 80% qualified
  const [closeRate, setCloseRate] = useState(20);
  const [acv, setAcv] = useState(10000);
  const [infraCost, setInfraCost] = useState(1500);

  const metrics = useMemo(() => {
    const monthlyEmails = sendsPerDay * 22;
    const positiveReplies = monthlyEmails / Math.max(1, ctl);
    const meetingsBooked = positiveReplies * (replyToMeeting / 100);
    const qualifiedHeld = meetingsBooked * (showQualified / 100);
    const dealsClosed = qualifiedHeld * (closeRate / 100);
    const monthlyRevenue = dealsClosed * acv;
    const cac = dealsClosed > 0 ? infraCost / dealsClosed : 0;
    const roi = infraCost > 0 ? monthlyRevenue / infraCost : 0;

    let verdict = {
      label: "Healthy Benchmark",
      tone: "text-[#0038c8] bg-[#eef3ff] border-[#c7d8ff]",
      note: "Your Contact-to-Lead ratio sits in the sweet spot. Scale cleanly with verified data and weekly variant audits.",
    };
    if (ctl <= 180) {
      verdict = {
        label: "Top-Decile Offer",
        tone: "text-emerald-800 bg-emerald-50 border-emerald-200",
        note: "Strong market pull. Protect inbox placement with reserves and expand lookalike accounts before saturating TAM.",
      };
    } else if (ctl > 1000) {
      verdict = {
        label: "Fix Offer & ICP First",
        tone: "text-amber-900 bg-amber-50 border-amber-200",
        note: "Above 1,000:1, scaling send volume burns domains. Tighten ICP disqualifiers and test a stronger front-end offer first.",
      };
    }

    return {
      monthlyEmails,
      positiveReplies,
      meetingsBooked,
      qualifiedHeld,
      dealsClosed,
      monthlyRevenue,
      cac,
      roi,
      verdict,
    };
  }, [sendsPerDay, ctl, replyToMeeting, showQualified, closeRate, acv, infraCost]);

  const fmtInt = (n: number) => Math.round(n).toLocaleString("en-US");
  const fmtCurrency = (n: number) =>
    "$" + Math.round(n).toLocaleString("en-US");

  if (compact) {
    return (
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-5 lg:col-span-5">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              Outbound Funnel &amp; Contact-to-Lead
            </p>
            <h3 className="mt-1 text-[20px] font-medium tracking-[-0.02em] text-[#09090b] dark:text-white">
              Forecast meetings before buying domains
            </h3>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px] text-[#52525b] dark:text-[#94a3b8]">
              <label htmlFor="sends-compact">Daily Sends (Mon to Fri)</label>
              <span className="font-mono font-semibold text-[#09090b] tabular-nums dark:text-white">
                {sendsPerDay.toLocaleString()} / day
              </span>
            </div>
            <input
              id="sends-compact"
              type="range"
              min={500}
              max={20000}
              step={500}
              value={sendsPerDay}
              onChange={(e) => setSendsPerDay(Number(e.target.value))}
              className="mt-2.5 w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px] text-[#52525b] dark:text-[#94a3b8]">
              <label htmlFor="ctl-compact">Contacts per Interested Lead (CTL)</label>
              <span className="font-mono font-semibold text-[#0038c8] tabular-nums dark:text-[#60a5fa]">
                {ctl}:1
              </span>
            </div>
            <input
              id="ctl-compact"
              type="range"
              min={50}
              max={2000}
              step={25}
              value={ctl}
              onChange={(e) => setCtl(Number(e.target.value))}
              className="mt-2.5 w-full"
            />
          </div>

          <div className="border border-[#c7d8ff] border-l-4 border-l-[#0038c8] bg-[#eef3ff] p-4 dark:border-[#1e3a8a] dark:border-l-[#3b82f6] dark:bg-[#0f172a]">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              Diagnosis: {metrics.verdict.label}
            </p>
            <p className="mt-1 text-[13px] leading-[19px] text-[#09090b] dark:text-[#cbd5e1]">
              {metrics.verdict.note}
            </p>
          </div>
        </div>

        <div className="space-y-3.5 lg:col-span-7">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
            <div className="min-w-0 border border-[#e4e4e7] bg-[#fafafa] p-3.5 dark:border-[#1e293b] dark:bg-[#0f172a] sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a] dark:text-[#94a3b8] sm:text-[11px]">
                Monthly Volume
              </p>
              <p className="mt-1.5 font-mono text-xl font-medium text-[#09090b] tabular-nums dark:text-white sm:mt-2 sm:text-3xl">
                {fmtInt(metrics.monthlyEmails)}
              </p>
            </div>
            <div className="min-w-0 border border-[#e4e4e7] bg-[#fafafa] p-3.5 dark:border-[#1e293b] dark:bg-[#0f172a] sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a] dark:text-[#94a3b8] sm:text-[11px]">
                Positive Replies
              </p>
              <p className="mt-1.5 font-mono text-xl font-medium text-[#09090b] tabular-nums dark:text-white sm:mt-2 sm:text-3xl">
                {fmtInt(metrics.positiveReplies)}
              </p>
            </div>
            <div className="min-w-0 border border-[#c7d8ff] bg-[#eef3ff] p-3.5 dark:border-[#1e3a8a] dark:bg-[#0f172a] sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa] sm:text-[11px]">
                Booked Meetings
              </p>
              <p className="mt-1.5 font-mono text-xl font-medium text-[#002999] tabular-nums dark:text-white sm:mt-2 sm:text-3xl">
                {metrics.meetingsBooked.toFixed(1)} / mo
              </p>
            </div>
            <div className="min-w-0 border border-[#c7d8ff] bg-[#eef3ff] p-3.5 dark:border-[#1e3a8a] dark:bg-[#0f172a] sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa] sm:text-[11px]">
                Monthly Revenue
              </p>
              <p className="mt-1.5 font-mono text-xl font-medium text-[#002999] tabular-nums dark:text-white sm:mt-2 sm:text-3xl">
                {fmtCurrency(metrics.monthlyRevenue)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0038c8] px-4 py-3 font-mono text-[12px] font-medium text-white dark:bg-[#2563eb] sm:px-5 sm:py-3.5 sm:text-[13px]">
            <span>STACK ROI: {metrics.roi.toFixed(1)}x</span>
            <span className="opacity-70">|</span>
            <span>INFRA COST: {fmtCurrency(infraCost)} / MO</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef3ff] text-[#0038c8]">
            <Calculator className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-zinc-950">
              Outbound Funnel & Contact-to-Lead Calculator
            </h3>
            <p className="font-mono text-[11px] text-zinc-500">
              LIVE ARITHMETIC // 22 WORKING DAYS PER MONTH
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setCtl(p.ctl);
                setSendsPerDay(p.sendsPerDay);
                setAcv(p.acv);
                setCloseRate(p.closeRate);
              }}
              className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-[#0038c8]/40 hover:bg-[#eef3ff] hover:text-[#002999]"
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setSendsPerDay(5000);
              setCtl(300);
              setReplyToMeeting(25);
              setShowQualified(56);
              setCloseRate(20);
              setAcv(10000);
              setInfraCost(1500);
            }}
            className="rounded-md border border-zinc-200 p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
            title="Reset defaults"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs font-medium text-zinc-700">
              <label htmlFor="sends">Daily Sends (Mon to Fri)</label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                {sendsPerDay.toLocaleString()} / day
              </span>
            </div>
            <input
              id="sends"
              type="range"
              min={500}
              max={20000}
              step={500}
              value={sendsPerDay}
              onChange={(e) => setSendsPerDay(Number(e.target.value))}
              className="mt-2 w-full accent-[#0038c8]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-medium text-zinc-700">
              <label htmlFor="ctl">Contacts per Interested Lead</label>
              <span className="font-mono font-semibold text-[#0038c8] tabular-nums">
                {ctl}:1
              </span>
            </div>
            <input
              id="ctl"
              type="range"
              min={50}
              max={2000}
              step={25}
              value={ctl}
              onChange={(e) => setCtl(Number(e.target.value))}
              className="mt-2 w-full accent-[#0038c8]"
            />
          </div>

          {!compact && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <label className="block">
                <span className="text-[11px] font-medium text-zinc-600">
                  Reply → Meeting (%)
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={replyToMeeting}
                  onChange={(e) => setReplyToMeeting(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-sm text-zinc-950 focus:border-[#0038c8] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-medium text-zinc-600">
                  Show × Qualify (%)
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={showQualified}
                  onChange={(e) => setShowQualified(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-sm text-zinc-950 focus:border-[#0038c8] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-medium text-zinc-600">
                  Close Rate (%)
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={closeRate}
                  onChange={(e) => setCloseRate(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-sm text-zinc-950 focus:border-[#0038c8] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-medium text-zinc-600">
                  Avg Deal Size (ACV $)
                </span>
                <input
                  type="number"
                  min={500}
                  step={500}
                  value={acv}
                  onChange={(e) => setAcv(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-sm text-zinc-950 focus:border-[#0038c8] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="col-span-2 block">
                <span className="text-[11px] font-medium text-zinc-600">
                  Monthly Infra & Data Stack Cost ($)
                </span>
                <input
                  type="number"
                  min={100}
                  step={100}
                  value={infraCost}
                  onChange={(e) => setInfraCost(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-sm text-zinc-950 focus:border-[#0038c8] focus:bg-white focus:outline-none"
                />
              </label>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Monthly Volume
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-zinc-950 tabular-nums">
                {fmtInt(metrics.monthlyEmails)}
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Positive Replies
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-zinc-950 tabular-nums">
                {fmtInt(metrics.positiveReplies)}
              </p>
            </div>
            <div className="rounded-lg border border-[#c7d8ff] bg-[#eef3ff]/70 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#0038c8]">
                Meetings Booked
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#002999] tabular-nums">
                {metrics.meetingsBooked.toFixed(1)}
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Deals Closed / Mo
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-zinc-950 tabular-nums">
                {metrics.dealsClosed.toFixed(1)}
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Monthly Revenue
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-zinc-950 tabular-nums">
                {fmtCurrency(metrics.monthlyRevenue)}
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Stack ROI / CAC
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-zinc-950 tabular-nums">
                {metrics.roi.toFixed(1)}x{" "}
                <span className="text-xs font-normal text-zinc-500">
                  ({fmtCurrency(metrics.cac)})
                </span>
              </p>
            </div>
          </div>

          <div className={`rounded-lg border p-3.5 text-xs leading-relaxed ${metrics.verdict.tone}`}>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
              Diagnosis: {metrics.verdict.label} , {" "}
            </span>
            {metrics.verdict.note}
          </div>

          <div className="flex justify-end">
            <ShareOnXButton
              label="Share Funnel Math on X"
              text={`Modeled our outbound math on GTMaxxing: ${sendsPerDay.toLocaleString()}/day sends at ${ctl}:1 CTL = ${metrics.meetingsBooked.toFixed(1)} booked meetings/mo & ${metrics.roi.toFixed(1)}x ROI.\n\nRun your numbers free: https://gtmaxxing.org/tools/funnel-calculator`}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-600">
            <span>
              <strong className="font-semibold text-zinc-900">Want better CTL?</strong>{" "}
              Cleaner ICP lists & verified direct dials cut wasted sends in half.
            </span>
            <a
              href="https://www.zintlr.com/?utm_source=gtmaxxing&utm_medium=funnel_calc&utm_campaign=partner"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#0038c8] hover:underline"
            >
              Enrich with Zintlr (Partner)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
