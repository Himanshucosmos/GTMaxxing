"use client";

import { useEffect, useState } from "react";
import { CheckSquare, Square, Trophy } from "lucide-react";
import { syncEmailProgressSilently } from "@/lib/progressClient";

export function BuildTaskChecklist({
  moduleId,
  title,
  doneWhen,
  steps,
}: {
  moduleId: string;
  title: string;
  doneWhen: string;
  steps: string[];
}) {
  const storageKey = `gtmaxxing_task_${moduleId}`;
  const [checked, setChecked] = useState<boolean[]>(() => steps.map(() => false));

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === steps.length) {
          setChecked(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [storageKey, steps.length]);

  const toggle = (idx: number) => {
    setChecked((prev) => {
      const next = prev.map((v, i) => (i === idx ? !v : v));
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
        window.dispatchEvent(new Event("gtmaxxing-progress-updated"));
        syncEmailProgressSilently();
      } catch {
        // ignore
      }
      return next;
    });
  };

  const completed = checked.filter(Boolean).length;
  const allDone = completed === steps.length;

  return (
    <div className="border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
            Hands-On Build Task
          </p>
          <h3 className="mt-0.5 text-base font-semibold text-[#09090b] dark:text-white">{title}</h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] font-medium ${
            allDone
              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              : "border-[#e4e4e7] bg-[#fafafa] text-[#52525b] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-[#94a3b8]"
          }`}
        >
          {allDone && <Trophy className="h-3 w-3" />}
          {completed}/{steps.length} complete
        </span>
      </div>

      <p className="mt-2 border border-[#e4e4e7] bg-[#fafafa] px-3 py-2 text-xs text-[#52525b] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-[#cbd5e1]">
        <strong className="font-semibold text-[#09090b] dark:text-white">Done when:</strong>{" "}
        {doneWhen}
      </p>

      <ul className="mt-3 space-y-2">
        {steps.map((step, i) => (
          <li key={step}>
            <button
              type="button"
              onClick={() => toggle(i)}
              className="flex w-full items-start gap-2.5 p-2 text-left text-sm transition-colors hover:bg-[#eef3ff]/60 dark:hover:bg-[#0f172a]"
            >
              {checked[i] ? (
                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
              ) : (
                <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#71717a] dark:text-[#64748b]" />
              )}
              <span
                className={
                  checked[i]
                    ? "text-[#71717a] line-through dark:text-[#64748b]"
                    : "text-[#18181b] dark:text-[#e2e8f0]"
                }
              >
                {step}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
