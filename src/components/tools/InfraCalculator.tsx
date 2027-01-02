"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Server } from "lucide-react";

export function InfraCalculator() {
  const [monthlyTarget, setMonthlyTarget] = useState(50000);
  const [sendsPerInbox, setSendsPerInbox] = useState(15);
  const [inboxesPerDomain, setInboxesPerDomain] = useState(3);
  const [reservePct, setReservePct] = useState(25);
  const [costPerInbox, setCostPerInbox] = useState(3);
  const [copied, setCopied] = useState(false);

  const plan = useMemo(() => {
    const dailyTarget = Math.ceil(monthlyTarget / 22);
    const activeInboxes = Math.max(1, Math.ceil(dailyTarget / Math.max(1, sendsPerInbox)));
    const reserveInboxes = Math.ceil(activeInboxes * (reservePct / 100));
    const totalInboxes = activeInboxes + reserveInboxes;
    const totalDomains = Math.ceil(totalInboxes / Math.max(1, inboxesPerDomain));

    const inboxMonthlyCost = totalInboxes * costPerInbox;
    const domainAnnualCost = totalDomains * 11;
    const domainMonthlyAmortized = domainAnnualCost / 12;
    const sequencerName =
      monthlyTarget >= 50000 ? "EmailBison (Dedicated IP)" : "Smartlead / Instantly";
    const sequencerCost = monthlyTarget >= 50000 ? 500 : 94;
    const totalMonthly = inboxMonthlyCost + domainMonthlyAmortized + sequencerCost;

    const warmupDays = [
      {
        days: "Days 1 to 3",
        warm: "5 -> 7 / inbox",
        cold: "0 (Warmup only)",
        note: "Verify SPF, DKIM, DMARC & custom tracking OFF",
      },
      {
        days: "Days 4 to 8",
        warm: "8 -> 12 / inbox",
        cold: "0 (Warmup only)",
        note: "70%+ reply rate inside warmup pool",
      },
      {
        days: "Days 9 to 15",
        warm: "13 -> 20 / inbox",
        cold: "0 (Warmup only)",
        note: "Run first inbox placement test on Day 14",
      },
      {
        days: "Days 16 to 20",
        warm: "15 / inbox",
        cold: "5 -> 9 / inbox",
        note: "Launch verified list (<3% bounce), monitor replies",
      },
      {
        days: "Day 21+",
        warm: "10 to 15 / inbox",
        cold: `${sendsPerInbox} / inbox`,
        note: "Steady state: swap any decaying inbox from reserve",
      },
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
    <div className="border border-[#e4e4e7] bg-white dark:border-[#1e293b] dark:bg-[#0b1120]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e7] px-5 py-4 dark:border-[#1e293b]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center bg-[#eef3ff] text-[#0038c8] dark:bg-[#0f172a] dark:text-[#60a5fa]">
            <Server className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-[#09090b] dark:text-white">
              Sending Infrastructure &amp; 15-Day Warmup Planner
            </h3>
            <p className="font-mono text-[11px] text-[#71717a] dark:text-[#94a3b8]">
              DOMAINS, INBOXES, RESERVES &amp; MONTHLY STACK BUDGET
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={copyPlan}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-medium ${
            copied ? "gtm-btn-tool-active" : "gtm-btn-tool"
          }`}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied Spec!" : "Copy Spec"}
        </button>
      </div>

      <div className="grid gap-6 p-4 sm:p-5 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs font-medium text-[#3f3f46] dark:text-[#cbd5e1]">
              <label htmlFor="monthly">Monthly Email Target</label>
              <span className="font-mono font-semibold text-[#0038c8] tabular-nums dark:text-[#60a5fa]">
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
              <span className="text-[11px] font-medium text-[#52525b] dark:text-[#94a3b8]">
                Cold Sends / Inbox / Day
              </span>
              <input
                type="number"
                min={5}
                max={30}
                value={sendsPerInbox}
                onChange={(e) => setSendsPerInbox(Number(e.target.value) || 15)}
                className="mt-1 w-full border border-[#d4d4d8] bg-[#fafafa] px-3 py-1.5 font-mono text-[16px] text-[#09090b] focus:border-[#0038c8] focus:bg-white focus:outline-none dark:border-[#334155] dark:bg-[#0f172a] dark:text-white sm:text-sm"
              />
            </label>
            <label className="block">
              <span className="text-[11px] font-medium text-[#52525b] dark:text-[#94a3b8]">
                Inboxes per Domain
              </span>
              <input
                type="number"
                min={1}
                max={5}
                value={inboxesPerDomain}
                onChange={(e) => setInboxesPerDomain(Number(e.target.value) || 3)}
                className="mt-1 w-full border border-[#d4d4d8] bg-[#fafafa] px-3 py-1.5 font-mono text-[16px] text-[#09090b] focus:border-[#0038c8] focus:bg-white focus:outline-none dark:border-[#334155] dark:bg-[#0f172a] dark:text-white sm:text-sm"
              />
            </label>
          </div>

          <div>
            <span className="text-[11px] font-medium text-[#52525b] dark:text-[#94a3b8]">
              Warm Reserve Capacity
            </span>
            <div className="mt-1.5 grid grid-cols-4 gap-2">
              {[0, 25, 50, 100].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  aria-pressed={reservePct === pct}
                  onClick={() => setReservePct(pct)}
                  className={`py-1.5 font-mono text-xs font-medium ${
                    reservePct === pct ? "gtm-btn-tool-active" : "gtm-btn-tool"
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[11px] font-medium text-[#52525b] dark:text-[#94a3b8]">
              Inbox Sourcing Route
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={costPerInbox === 3}
                onClick={() => setCostPerInbox(3)}
                className={`p-2.5 text-left text-xs ${
                  costPerInbox === 3 ? "gtm-btn-tool-active" : "gtm-btn-tool"
                }`}
              >
                <div className="font-semibold">Reseller (~$3/mo)</div>
                <div className="mt-0.5 text-[11px] opacity-85">Automated DNS &amp; setup</div>
              </button>
              <button
                type="button"
                aria-pressed={costPerInbox === 8}
                onClick={() => setCostPerInbox(8)}
                className={`p-2.5 text-left text-xs ${
                  costPerInbox === 8 ? "gtm-btn-tool-active" : "gtm-btn-tool"
                }`}
              >
                <div className="font-semibold">Direct (~$8/mo)</div>
                <div className="mt-0.5 text-[11px] opacity-85">Manual Workspace DNS</div>
              </button>
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-4 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="border border-[#e4e4e7] bg-[#fafafa] p-3 dark:border-[#1e293b] dark:bg-[#0f172a]">
              <p className="font-mono text-[10px] uppercase text-[#71717a] dark:text-[#94a3b8]">
                Domains
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#09090b] tabular-nums dark:text-white">
                {plan.totalDomains}
              </p>
            </div>
            <div className="border border-[#e4e4e7] bg-[#fafafa] p-3 dark:border-[#1e293b] dark:bg-[#0f172a]">
              <p className="font-mono text-[10px] uppercase text-[#71717a] dark:text-[#94a3b8]">
                Active Inboxes
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#09090b] tabular-nums dark:text-white">
                {plan.activeInboxes}
              </p>
            </div>
            <div className="border border-[#e4e4e7] bg-[#fafafa] p-3 dark:border-[#1e293b] dark:bg-[#0f172a]">
              <p className="font-mono text-[10px] uppercase text-[#71717a] dark:text-[#94a3b8]">
                Reserve Pool
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#09090b] tabular-nums dark:text-white">
                +{plan.reserveInboxes}
              </p>
            </div>
            <div className="border border-[#c7d8ff] bg-[#eef3ff]/70 p-3 dark:border-[#1e3a8a] dark:bg-[#172554]/50">
              <p className="font-mono text-[10px] uppercase text-[#0038c8] dark:text-[#60a5fa]">
                Est. / Month
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-[#002999] tabular-nums dark:text-white">
                ${Math.round(plan.totalMonthly).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="overflow-hidden border border-[#e4e4e7] dark:border-[#1e293b]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4e4e7] bg-[#fafafa] px-3.5 py-2 dark:border-[#1e293b] dark:bg-[#0f172a]">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#52525b] dark:text-[#cbd5e1]">
                15-Day Warmup &amp; Ramp Schedule
              </span>
              <span className="font-mono text-[10px] text-[#71717a] dark:text-[#94a3b8]">
                Recommended: {plan.sequencerName}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#e4e4e7] bg-white font-mono text-[10px] uppercase text-[#71717a] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]">
                  <tr>
                    <th className="px-3.5 py-2">Phase</th>
                    <th className="px-3.5 py-2">Warmup</th>
                    <th className="px-3.5 py-2">Cold Ramp</th>
                    <th className="px-3.5 py-2">Operational Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e4e4e7] dark:divide-[#1e293b]">
                  {plan.warmupDays.map((row) => (
                    <tr key={row.days} className="bg-white dark:bg-[#0b1120]">
                      <td className="whitespace-nowrap px-3.5 py-2 font-mono font-medium text-[#09090b] dark:text-white">
                        {row.days}
                      </td>
                      <td className="whitespace-nowrap px-3.5 py-2 font-mono text-[#3f3f46] dark:text-[#cbd5e1]">
                        {row.warm}
                      </td>
                      <td className="whitespace-nowrap px-3.5 py-2 font-mono text-[#0038c8] dark:text-[#60a5fa]">
                        {row.cold}
                      </td>
                      <td className="px-3.5 py-2 text-[#52525b] dark:text-[#94a3b8]">{row.note}</td>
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
