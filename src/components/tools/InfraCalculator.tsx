"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Server } from "lucide-react";

export function InfraCalculator() {
  const [monthlyTarget, setMonthlyTarget] = useState(50000);
  const [sendsPerInbox, setSendsPerInbox] = useState(15);
  const [inboxesPerDomain, setInboxesPerDomain] = useState(3);
  const [reservePct, setReservePct] = useState(25);
  const [costPerInbox, setCostPerInbox] = useState(3); // $3 reseller vs $8 direct
  const [copied, setCopied] = useState(false);

  const plan = useMemo(() => {
    const dailyTarget = Math.ceil(monthlyTarget / 22);
    const activeInboxes = Math.max(1, Math.ceil(dailyTarget / Math.max(1, sendsPerInbox)));
    const reserveInboxes = Math.ceil(activeInboxes * (reservePct / 100));
    const totalInboxes = activeInboxes + reserveInboxes;
    const totalDomains = Math.ceil(totalInboxes / Math.max(1, inboxesPerDomain));

    const inboxMonthlyCost = totalInboxes * costPerInbox;
    const domainAnnualCost = totalDomains * 11; // ~$11/yr .com
    const domainMonthlyAmortized = domainAnnualCost / 12;
    const sequencerName = monthlyTarget >= 50000 ? "EmailBison (Dedicated IP)" : "Smartlead / Instantly";
    const sequencerCost = monthlyTarget >= 50000 ? 500 : 94;
    const totalMonthly = inboxMonthlyCost + domainMonthlyAmortized + sequencerCost;

    const warmupDays = [
      { days: "Days 1 to 3", warm: "5 → 7 / inbox", cold: "0 (Warmup only)", note: "Verify SPF, DKIM, DMARC & custom tracking OFF" },
      { days: "Days 4 to 8", warm: "8 → 12 / inbox", cold: "0 (Warmup only)", note: "70%+ reply rate inside warmup pool" },
      { days: "Days 9 to 15", warm: "13 → 20 / inbox", cold: "0 (Warmup only)", note: "Run first inbox placement test on Day 14" },
      { days: "Days 16 to 20", warm: "15 / inbox", cold: "5 → 9 / inbox", note: "Launch verified list (<3% bounce), monitor replies" },
      { days: "Day 21+", warm: "10 to 15 / inbox", cold: `${sendsPerInbox} / inbox`, note: "Steady state: swap any decaying inbox from reserve" },
    ];

    return {
      dailyTarget,
      activeInboxes,
      reserveInboxes,
      totalInboxes,
      totalDomains,
      inboxMonthlyCost,
      domainAnnualCost,
      sequencerName,
      sequencerCost,
      totalMonthly,
      warmupDays,
    };
  }, [monthlyTarget, sendsPerInbox, inboxesPerDomain, reservePct, costPerInbox]);

  const copyPlan = () => {
    const text = [
      `GTMaxxing Sending Infrastructure Plan`,
      `Target: ${monthlyTarget.toLocaleString()} emails/mo (${plan.dailyTarget.toLocaleString()}/day)`,
      `Active Inboxes: ${plan.activeInboxes} | Reserve Inboxes (${reservePct}%): ${plan.reserveInboxes} | Total: ${plan.totalInboxes}`,
      `Secondary Domains (${inboxesPerDomain}/domain): ${plan.totalDomains}`,
      `Sequencer: ${plan.sequencerName} (~$${plan.sequencerCost}/mo)`,
      `Estimated Monthly Cost: ~$${Math.round(plan.totalMonthly).toLocaleString()}/mo`,
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef3ff] text-[#0038c8]">
            <Server className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-zinc-950">
              Sending Infrastructure & 15-Day Warmup Planner
            </h3>
            <p className="font-mono text-[11px] text-zinc-500">
              DOMAINS, INBOXES, RESERVES & MONTHLY STACK BUDGET
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={copyPlan}
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-[#0038c8]/40 hover:text-[#0038c8]"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied Spec" : "Copy Spec"}
        </button>
      </div>

      <div className="grid gap-6 p-4 sm:p-5 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs font-medium text-zinc-700">
              <label htmlFor="monthly">Monthly Email Target</label>
              <span className="font-mono font-semibold text-[#0038c8] tabular-nums">
                {monthlyTarget.toLocaleString()} / mo
              </span>
            </div>
            <input
              id="monthly"
              type="range"
              min={5000}
              max={250000}
              step={5000}
              value={monthlyTarget}
              onChange={(e) => setMonthlyTarget(Number(e.target.value))}
              className="mt-2 w-full accent-[#0038c8]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-[11px] font-medium text-zinc-600">
                Cold Sends / Inbox / Day
              </span>
              <input
                type="number"
                min={5}
                max={30}
                value={sendsPerInbox}
                onChange={(e) => setSendsPerInbox(Number(e.target.value) || 15)}
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-sm text-zinc-950 focus:border-[#0038c8] focus:bg-white focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-[11px] font-medium text-zinc-600">
                Inboxes per Domain
              </span>
              <input
                type="number"
                min={1}
                max={5}
                value={inboxesPerDomain}
                onChange={(e) => setInboxesPerDomain(Number(e.target.value) || 3)}
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-sm text-zinc-950 focus:border-[#0038c8] focus:bg-white focus:outline-none"
              />
            </label>
          </div>

          <div>
            <span className="text-[11px] font-medium text-zinc-600">
              Warm Reserve Capacity
            </span>
            <div className="mt-1.5 grid grid-cols-4 gap-1.5">
              {[0, 25, 50, 100].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setReservePct(pct)}
                  className={`rounded-md border py-1.5 font-mono text-xs font-medium transition-colors ${
                    reservePct === pct
                      ? "border-[#0038c8] bg-[#eef3ff] text-[#002999]"
                      : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100"
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[11px] font-medium text-zinc-600">
              Inbox Sourcing Route
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCostPerInbox(3)}
                className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                  costPerInbox === 3
                    ? "border-[#0038c8] bg-[#eef3ff] text-[#002999]"
                    : "border-zinc-200 bg-zinc-50 text-zinc-700"
                }`}
              >
                <div className="font-semibold">Reseller (~$3/mo)</div>
                <div className="mt-0.5 text-[11px] opacity-80">Automated DNS & setup</div>
              </button>
              <button
                type="button"
                onClick={() => setCostPerInbox(8)}
                className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                  costPerInbox === 8
                    ? "border-[#0038c8] bg-[#eef3ff] text-[#002999]"
                    : "border-zinc-200 bg-zinc-50 text-zinc-700"
                }`}
              >
                <div className="font-semibold">Direct (~$8/mo)</div>
                <div className="mt-0.5 text-[11px] opacity-80">Manual Workspace DNS</div>
              </button>
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-4 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3">
              <p className="font-mono text-[10px] uppercase text-zinc-500">Domains</p>
              <p className="mt-1 font-mono text-xl font-semibold text-zinc-950 tabular-nums">
                {plan.totalDomains}
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3">
              <p className="font-mono text-[10px] uppercase text-zinc-500">Active Inboxes</p>
              <p className="mt-1 font-mono text-xl font-semibold text-zinc-950 tabular-nums">
                {plan.activeInboxes}
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3">
              <p className="font-mono text-[10px] uppercase text-zinc-500">Reserve Pool</p>
              <p className="mt-1 font-mono text-xl font-semibold text-zinc-950 tabular-nums">
                +{plan.reserveInboxes}
              </p>
            </div>
            <div className="rounded-lg border border-[#c7d8ff] bg-[#eef3ff]/70 p-3">
              <p className="font-mono text-[10px] uppercase text-[#0038c8]">Est. / Month</p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#002999] tabular-nums">
                ${Math.round(plan.totalMonthly).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-zinc-50 px-3.5 py-2 border-b border-zinc-200">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                15-Day Warmup & Ramp Schedule
              </span>
              <span className="font-mono text-[10px] text-zinc-500">
                Recommended: {plan.sequencerName}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-zinc-100 bg-white font-mono text-[10px] uppercase text-zinc-400">
                  <tr>
                    <th className="px-3.5 py-2">Phase</th>
                    <th className="px-3.5 py-2">Warmup</th>
                    <th className="px-3.5 py-2">Cold Ramp</th>
                    <th className="px-3.5 py-2">Operational Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {plan.warmupDays.map((row) => (
                    <tr key={row.days} className="bg-white">
                      <td className="px-3.5 py-2 font-mono font-medium text-zinc-900 whitespace-nowrap">
                        {row.days}
                      </td>
                      <td className="px-3.5 py-2 font-mono text-zinc-700 whitespace-nowrap">
                        {row.warm}
                      </td>
                      <td className="px-3.5 py-2 font-mono text-[#0038c8] whitespace-nowrap">
                        {row.cold}
                      </td>
                      <td className="px-3.5 py-2 text-zinc-600">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
