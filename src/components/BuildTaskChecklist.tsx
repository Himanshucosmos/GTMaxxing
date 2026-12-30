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
    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8]">
            Hands-On Build Task
          </p>
          <h3 className="mt-0.5 text-base font-semibold text-zinc-950">{title}</h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${
            allDone
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-zinc-200 bg-zinc-50 text-zinc-600"
          }`}
        >
          {allDone && <Trophy className="h-3 w-3" />}
          {completed}/{steps.length} complete
        </span>
      </div>

      <p className="mt-2 rounded-lg bg-zinc-50 px-3 py-2 text-xs text-zinc-600">
        <strong className="font-semibold text-zinc-900">Done when:</strong> {doneWhen}
      </p>

      <ul className="mt-3 space-y-2">
        {steps.map((step, i) => (
          <li key={step}>
            <button
              type="button"
              onClick={() => toggle(i)}
              className="flex w-full items-start gap-2.5 rounded-lg p-2 text-left text-sm transition-colors hover:bg-zinc-50"
            >
              {checked[i] ? (
                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0038c8]" />
              ) : (
                <Square className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
              )}
              <span className={checked[i] ? "text-zinc-400 line-through" : "text-zinc-800"}>
                {step}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
