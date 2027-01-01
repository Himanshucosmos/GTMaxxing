"use client";

import { useState } from "react";
import { FunnelCalculator } from "@/components/tools/FunnelCalculator";
import { ColdEmailLinter } from "@/components/tools/ColdEmailLinter";
import { InfraCalculator } from "@/components/tools/InfraCalculator";
import { MetricDiagnoser } from "@/components/tools/MetricDiagnoser";

const TABS = [
  { id: "funnel", label: "Funnel Math", cmd: "gtm calc --ctl 300" },
  { id: "linter", label: "Email Linter", cmd: "gtm lint --spintax" },
  { id: "infra", label: "Infra Planner", cmd: "gtm infra --warmup 15d" },
  { id: "triage", label: "Metric Triage", cmd: "gtm triage --order strict" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function InteractiveLabTabs() {
  const [active, setActive] = useState<TabId>("funnel");
  const current = TABS.find((t) => t.id === active) ?? TABS[0];

  return (
    <div className="border border-[#e4e4e7] bg-white dark:border-[#1e293b] dark:bg-[#0b1120]">
      {/* Exact mockup top bar: Soft Ice Blue #EEF3FF + Electric Cobalt #0038C8 LIVE badge & active tab */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c7d8ff] bg-[#eef3ff] px-4 py-2.5 dark:border-[#1e293b] dark:bg-[#0f172a]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center bg-[#0038c8] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white dark:bg-[#2563eb]">
            LIVE
          </span>
          <span className="font-mono text-[12px] text-[#002999] dark:text-[#60a5fa]">
            {current.cmd}
          </span>
        </div>

        <div className="grid w-full grid-cols-2 border border-[#0038c8]/30 dark:border-[#334155] sm:flex sm:w-auto">
          {TABS.map((tab) => {
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(tab.id)}
                className={`min-h-[40px] cursor-pointer border-b border-r border-[#0038c8]/25 px-3 py-2 font-mono text-[11px] font-medium transition-colors duration-75 active:scale-[0.97] dark:border-[#334155] sm:min-h-0 sm:border-b-0 sm:px-3.5 sm:py-1.5 sm:text-[12px] sm:last:border-r-0 ${
                  isActive
                    ? "bg-[#0038c8] font-semibold text-white dark:bg-[#2563eb] dark:text-white"
                    : "bg-white text-[#18181b] hover:bg-[#dbe6ff] hover:text-[#0038c8] dark:bg-[#0b1120] dark:text-[#cbd5e1] dark:hover:bg-[#172554] dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 sm:p-7">
        {active === "funnel" && <FunnelCalculator compact />}
        {active === "linter" && <ColdEmailLinter />}
        {active === "infra" && <InfraCalculator />}
        {active === "triage" && <MetricDiagnoser />}
      </div>
    </div>
  );
}
