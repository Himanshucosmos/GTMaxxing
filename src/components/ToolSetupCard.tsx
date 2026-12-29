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
      className={`rounded-xl border transition-all ${
        guide.isSponsor
          ? "border-[#c7d8ff] bg-[#eef3ff]/35"
          : "border-zinc-200 bg-white"
      }`}
    >
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                {guide.category}
              </span>
              {guide.badge && (
                <span className="rounded-full bg-[#0038c8] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                  {guide.badge}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600">
                <Clock className="h-2.5 w-2.5" />
                Setup: {guide.timeToSetup}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h3 className="text-base font-semibold text-zinc-950">{guide.name}</h3>
              <a
                href={guide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0038c8] hover:underline"
              >
                Open {guide.name}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">{guide.oneLiner}</p>
            <p className="mt-1 text-xs text-zinc-500">
              <strong className="font-medium text-zinc-700">Cost:</strong> {guide.pricingNote}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
              open
                ? "border-[#0038c8] bg-[#0038c8] text-white"
                : "border-zinc-300 bg-white text-zinc-800 hover:border-[#0038c8] hover:text-[#0038c8]"
            }`}
          >
            <Wrench className="h-3.5 w-3.5" />
            {open ? "Hide Setup Guide" : "Step-by-Step Setup"}
            {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {open && (
          <div className="mt-5 space-y-3 border-t border-zinc-200/80 pt-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8]">
              Beginner Click-by-Click Setup Guide
            </p>
            <ol className="space-y-3">
              {guide.steps.map((step) => (
                <li
                  key={step.title}
                  className="rounded-lg border border-zinc-200/80 bg-white p-3.5 text-xs leading-relaxed"
                >
                  <p className="font-semibold text-zinc-950">{step.title}</p>
                  <p className="mt-1 text-zinc-600">{step.detail}</p>
                </li>
              ))}
            </ol>

            <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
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
