"use client";

import { useEffect, useState } from "react";

interface StatsData {
  visitors: number;
  learners: number;
  toolsRun: number;
}

const SESSION_VISIT_KEY = "gtmaxxing_session_visit_v1";
const LIVE_THRESHOLD = 25;

export function LivePulseStrip() {
  const [stats, setStats] = useState<StatsData | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function syncStats() {
      try {
        const alreadyCounted = sessionStorage.getItem(SESSION_VISIT_KEY) === "1";
        let res: Response;
        if (!alreadyCounted) {
          sessionStorage.setItem(SESSION_VISIT_KEY, "1");
          res = await fetch("/api/stats", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ event: "visit" }),
          });
        } else {
          res = await fetch("/api/stats", { cache: "no-store" });
        }

        if (!res.ok) return;
        const data = (await res.json()) as StatsData;
        if (!cancelled) {
          setStats({
            visitors: Number(data.visitors ?? 0),
            learners: Number(data.learners ?? 0),
            toolsRun: Number(data.toolsRun ?? 0),
          });
        }
      } catch {
        // fail silently so hero never blocks
      }
    }

    syncStats();
    return () => {
      cancelled = true;
    };
  }, []);

  const showLiveTraffic = Boolean(stats && stats.visitors >= LIVE_THRESHOLD);

  return (
    <div className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border border-[#e4e4e7] bg-white px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[#52525b] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]">
      <span className="inline-flex items-center gap-2 text-[#0038c8] dark:text-[#60a5fa]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping bg-[#0038c8] opacity-60 dark:bg-[#60a5fa]" />
          <span className="relative inline-flex h-2 w-2 bg-[#0038c8] dark:bg-[#60a5fa]" />
        </span>
        <span>{showLiveTraffic ? "LIVE TRAFFIC" : "OPEN ACCESS"}</span>
      </span>

      <span className="text-[#d4d4d8] dark:text-[#334155]">|</span>

      {showLiveTraffic && stats ? (
        <>
          <span className="tabular-nums text-[#09090b] dark:text-white">
            {stats.visitors.toLocaleString()} Visitors
          </span>
          <span className="text-[#d4d4d8] dark:text-[#334155]">·</span>
          <span className="tabular-nums text-[#09090b] dark:text-white">
            {stats.learners.toLocaleString()} Lessons Opened
          </span>
          <span className="text-[#d4d4d8] dark:text-[#334155]">·</span>
          <span>20 Free Modules</span>
        </>
      ) : (
        <>
          <span className="text-[#09090b] dark:text-white">20 Free Modules</span>
          <span className="text-[#d4d4d8] dark:text-[#334155]">·</span>
          <span className="text-[#09090b] dark:text-white">5 Live Tools</span>
          <span className="text-[#d4d4d8] dark:text-[#334155]">·</span>
          <span>2 Launch Sponsors</span>
        </>
      )}
    </div>
  );
}
