import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ZintlrSpotlight() {
  return (
    <div className="flex flex-col justify-between gap-4 border border-[#0038c8] bg-white p-5 dark:border-[#2563eb] dark:bg-[#0b1120] sm:flex-row sm:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
          <span className="h-1.5 w-1.5 bg-[#0038c8] dark:bg-[#60a5fa]" />
          <span>Weekly Sponsor Slot · Open for Launch Week (Rotates Every 7 Days)</span>
        </div>
        <p className="mt-1.5 text-[14px] text-[#09090b] dark:text-[#f8fafc]">
          <strong className="font-medium">Put your GTM tool here for 7 days.</strong> Reach
          founders, RevOps teams, and GTM engineers actively picking their outbound, data, and AI
          stack, with verified click tracking and zero permanent ad clutter.
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2.5">
        <Link
          href="/sponsors#apply"
          className="inline-flex h-9 items-center gap-1 bg-[#0038c8] px-4 text-[12px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8]"
        >
          Claim This Week
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/sponsors"
          className="inline-flex h-9 items-center border border-[#e4e4e7] px-3 text-[12px] font-medium text-[#52525b] hover:border-[#0038c8] hover:text-[#0038c8] dark:border-[#1e293b] dark:text-[#94a3b8] dark:hover:border-[#60a5fa] dark:hover:text-white"
        >
          See Packages
        </Link>
      </div>
    </div>
  );
}
