"use client";

import { useMemo, useState } from "react";
import { Activity, AlertTriangle, ArrowUpRight, CheckCircle2, ShieldAlert } from "lucide-react";

export function MetricDiagnoser() {
  const [replyRate, setReplyRate] = useState(0.4);
  const [bounceRate, setBounceRate] = useState(4.2);
  const [positiveRate, setPositiveRate] = useState(12);
  const [ctl, setCtl] = useState(950);

  const diagnosis = useMemo(() => {
    if (bounceRate >= 3.0) {
      return {
        priority: "STEP 1: LIST HYGIENE EMERGENCY",
        severity: "critical" as const,
        headline: "Your bounce rate is damaging your domains right now.",
        why: `A ${bounceRate.toFixed(1)}% hard bounce rate is above the 3.0% safety ceiling. Gmail and Microsoft are actively throttling your domains because too many emails are hitting dead addresses.`,
        actions: [
          "Pause this campaign immediately so no more inboxes get burned.",
          "Re-verify every remaining contact with MillionVerifier or Zintlr's multi-layer verification and drop all Invalid + Catch-All rows.",
          "Run an inbox placement test before restarting at 5 sends/inbox/day.",
        ],
      };
    }
    if (replyRate < 0.8) {
      return {
        priority: "STEP 1: DELIVERABILITY PROBLEM",
        severity: "critical" as const,
        headline: "Prospects are not seeing your emails (Spam / Promotions).",
        why: `A ${replyRate.toFixed(1)}% total reply rate almost always means your messages are landing in Spam. Do NOT rewrite your copy yet.`,
        actions: [
          "Check SPF, DKIM, and DMARC records on every sending domain via MXToolbox.",
          "Confirm Open Tracking is OFF, Plain Text Only is ON, and remove all links or images.",
          "Retire any inbox with collapsing replies and swap in warm reserve inboxes.",
        ],
      };
    }
    if (positiveRate < 15 || ctl > 600) {
      return {
        priority: "STEP 3: OFFER & TARGETING MISMATCH",
        severity: "warning" as const,
        headline: "Emails are landing, but prospects are not excited by the offer.",
        why: `People are seeing your emails (${replyRate.toFixed(1)}% reply rate), yet your Contact-to-Lead Ratio (${ctl}:1) or positive share (${positiveRate}%) shows weak pull.`,
        actions: [
          "Audit your last 30 replies: are prospects saying 'not relevant' (ICP list problem) or 'no budget/not interested' (offer problem)?",
          "Replace '15-minute call' asks with a low-friction Free Sample or Proof Asset offer.",
          "Tighten your Ideal Customer Profile (ICP) disqualifiers and layer a buying signal (hiring or active ads).",
        ],
      };
    }
    return {
      priority: "HEALTHY MACHINE: SCALE & PRUNE",
      severity: "healthy" as const,
      headline: "Your campaign is healthy and ready to optimize.",
      why: `Bounce rate (${bounceRate.toFixed(1)}%) is safe, emails are landing (${replyRate.toFixed(1)}% reply rate), and your Contact-to-Lead Ratio (${ctl}:1) is producing pipeline.`,
      actions: [
        "Run a Variant Audit: kill the bottom 2 email scripts and push 100% of volume into your winning variant.",
        "Enforce a 5-minute speed-to-lead reply SLA and add phone calls using verified direct dials.",
        "Schedule fresh angle rotation every 4 to 6 weeks to prevent copy fatigue.",
      ],
    };
  }, [replyRate, bounceRate, positiveRate, ctl]);

  return (
    <div className="border border-[#e4e4e7] bg-white dark:border-[#1e293b] dark:bg-[#0b1120]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e7] px-5 py-4 dark:border-[#1e293b]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center bg-[#eef3ff] text-[#0038c8] dark:bg-[#0f172a] dark:text-[#60a5fa]">
            <Activity className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-[#09090b] dark:text-white">
              Campaign Triage &amp; Metric Diagnoser
            </h3>
            <p className="font-mono text-[11px] text-[#71717a] dark:text-[#94a3b8]">
              FIX ORDER: DELIVERABILITY -&gt; LIST -&gt; OFFER -&gt; COPY
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { label: "High Bounce", r: 0.9, b: 4.5, p: 15, c: 800 },
            { label: "Spam Folder", r: 0.3, b: 1.2, p: 20, c: 1400 },
            { label: "Weak Offer", r: 2.1, b: 1.1, p: 6, c: 950 },
            { label: "Healthy", r: 2.8, b: 1.4, p: 28, c: 240 },
          ].map((preset) => {
            const isActive =
              replyRate === preset.r &&
              bounceRate === preset.b &&
              positiveRate === preset.p &&
              ctl === preset.c;
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setReplyRate(preset.r);
                  setBounceRate(preset.b);
                  setPositiveRate(preset.p);
                  setCtl(preset.c);
                }}
                className={`px-3 py-1.5 font-mono text-[11px] font-medium ${
                  isActive ? "gtm-btn-tool-active" : "gtm-btn-tool"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div>
            <div className="flex justify-between text-xs font-medium text-[#3f3f46] dark:text-[#cbd5e1]">
              <label htmlFor="diag-bounce">Hard Bounce Rate (%)</label>
              <span className="font-mono font-semibold text-[#09090b] dark:text-white">
                {bounceRate.toFixed(1)}%
              </span>
            </div>
            <input
              id="diag-bounce"
              type="range"
              min={0}
              max={10}
              step={0.1}
              value={bounceRate}
              onChange={(e) => setBounceRate(Number(e.target.value))}
              className="mt-2 w-full accent-[#0038c8]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-[#3f3f46] dark:text-[#cbd5e1]">
              <label htmlFor="diag-reply">Total Reply Rate (%)</label>
              <span className="font-mono font-semibold text-[#09090b] dark:text-white">
                {replyRate.toFixed(1)}%
              </span>
            </div>
            <input
              id="diag-reply"
              type="range"
              min={0}
              max={6}
              step={0.1}
              value={replyRate}
              onChange={(e) => setReplyRate(Number(e.target.value))}
              className="mt-2 w-full accent-[#0038c8]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-[#3f3f46] dark:text-[#cbd5e1]">
              <label htmlFor="diag-pos">Positive Share of Replies (%)</label>
              <span className="font-mono font-semibold text-[#09090b] dark:text-white">
                {positiveRate}%
              </span>
            </div>
            <input
              id="diag-pos"
              type="range"
              min={0}
              max={60}
              step={1}
              value={positiveRate}
              onChange={(e) => setPositiveRate(Number(e.target.value))}
              className="mt-2 w-full accent-[#0038c8]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-[#3f3f46] dark:text-[#cbd5e1]">
              <label htmlFor="diag-ctl">Contact-to-Lead Ratio (CTL)</label>
              <span className="font-mono font-semibold text-[#0038c8] dark:text-[#60a5fa]">
                {ctl}:1
              </span>
            </div>
            <input
              id="diag-ctl"
              type="range"
              min={50}
              max={2000}
              step={25}
              value={ctl}
              onChange={(e) => setCtl(Number(e.target.value))}
              className="mt-2 w-full accent-[#0038c8]"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          <div
            className={`border p-5 ${
              diagnosis.severity === "critical"
                ? "border-red-200/80 bg-red-50/40 dark:border-red-900/60 dark:bg-red-950/30"
                : diagnosis.severity === "warning"
                  ? "border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/30"
                  : "border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30"
            }`}
          >
            <div className="flex items-center gap-2">
              {diagnosis.severity === "critical" ? (
                <ShieldAlert className="h-4 w-4 text-red-600 dark:text-red-400" />
              ) : diagnosis.severity === "warning" ? (
                <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              )}
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#3f3f46] dark:text-[#cbd5e1]">
                {diagnosis.priority}
              </span>
            </div>
            <h4 className="mt-2 text-base font-semibold text-[#09090b] dark:text-white">
              {diagnosis.headline}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#3f3f46] dark:text-[#cbd5e1]">
              {diagnosis.why}
            </p>

            <ol className="mt-4 space-y-2">
              {diagnosis.actions.map((act, idx) => (
                <li
                  key={act}
                  className="flex items-start gap-2 bg-white/90 px-3 py-2 text-xs text-[#18181b] dark:bg-[#0b1120] dark:text-[#e2e8f0]"
                >
                  <span className="font-mono font-bold text-[#0038c8] dark:text-[#60a5fa]">
                    {idx + 1}.
                  </span>
                  <span>{act}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border border-[#e4e4e7] bg-[#fafafa] px-3.5 py-2.5 text-xs text-[#52525b] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-[#94a3b8]">
            <span>
              <strong className="font-semibold text-[#09090b] dark:text-white">
                Fix bounce rates fast:
              </strong>{" "}
              Multi-layer verified emails &amp; direct dials keep domains clean.
            </span>
            <a
              href="https://www.zintlr.com/?utm_source=gtmaxxing&utm_medium=metric_diagnoser&utm_campaign=partner"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#0038c8] hover:underline dark:text-[#60a5fa]"
            >
              Verify with Zintlr (Partner)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
