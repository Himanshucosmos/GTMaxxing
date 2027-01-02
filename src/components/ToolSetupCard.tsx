"use client";

import { useState } from "react";
import { AlertTriangle, ArrowUpRight, ChevronDown, ChevronUp, Clock, Wrench } from "lucide-react";
import type { ToolSetupGuide } from "@/data/toolSetups";

export function ToolSetupCard({
  guide,
  defaultOpen = false,
}: {
  guide: ToolSetupGuide;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={`border transition-all ${
        guide.isSponsor
          ? "border-[#c7d8ff] bg-[#eef3ff]/35 dark:border-[#1e3a8a] dark:bg-[#0f172a]"
          : "border-[#e4e4e7] bg-white dark:border-[#1e293b] dark:bg-[#0b1120]"
      }`}
    >
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#71717a] dark:text-[#94a3b8]">
                {guide.category}
              </span>
              {guide.badge && (
                <span className="bg-[#0038c8] px-2 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-[#2563eb]">
                  {guide.badge}
                </span>
              )}
              <span className="inline-flex items-center gap-1 bg-[#f4f4f5] px-2 py-0.5 font-mono text-[10px] text-[#52525b] dark:bg-[#1e293b] dark:text-[#cbd5e1]">
                <Clock className="h-2.5 w-2.5" />
                Setup: {guide.timeToSetup}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h3 className="text-base font-semibold text-[#09090b] dark:text-white">
                {guide.name}
              </h3>
              <a
                href={guide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0038c8] hover:underline dark:text-[#60a5fa]"
              >
                Open {guide.name}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="mt-1.5 text-sm leading-relaxed text-[#3f3f46] dark:text-[#cbd5e1]">
              {guide.oneLiner}
            </p>
            <p className="mt-1 text-xs text-[#71717a] dark:text-[#94a3b8]">
              <strong className="font-medium text-[#3f3f46] dark:text-[#e2e8f0]">Cost:</strong>{" "}
              {guide.pricingNote}
            </p>
          </div>

          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex shrink-0 items-center gap-1.5 px-3 py-2 font-mono text-xs font-semibold ${
              open ? "gtm-btn-tool-active" : "gtm-btn-tool"
            }`}
          >
            <Wrench className="h-3.5 w-3.5" />
            {open ? "Hide Setup Guide" : "Step-by-Step Setup"}
            {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {open && (
          <div className="mt-5 space-y-3 border-t border-[#e4e4e7] pt-5 dark:border-[#1e293b]">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              Beginner Click-by-Click Setup Guide
            </p>
            <ol className="space-y-3">
              {guide.steps.map((step) => (
                <li
                  key={step.title}
                  className="border border-[#e4e4e7] bg-white p-3.5 text-xs leading-relaxed dark:border-[#1e293b] dark:bg-[#050914]"
                >
                  <p className="font-semibold text-[#09090b] dark:text-white">{step.title}</p>
                  <p className="mt-1 text-[#52525b] dark:text-[#94a3b8]">{step.detail}</p>
                </li>
              ))}
            </ol>

            <div className="flex items-start gap-2.5 border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <strong className="font-semibold">Common Beginner Mistake: </strong>
                {guide.beginnerMistake}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
