"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import type { ChangelogEntry } from "@/lib/store";

export default function ChangelogPage() {
  const [entries, setEntries] = useState<ChangelogEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/changelog")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.entries)) setEntries(d.entries);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="orgo-container max-w-3xl py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8c8c8c]">
          <span className="h-2 w-2 bg-[#d8ff00]" />
          <span>Public Freshness Log</span>
        </div>
        <Link
          href="/admin"
          className="font-mono text-[11px] uppercase tracking-wider text-[#737373] underline underline-offset-4 hover:text-black dark:text-[#8c8c8c] dark:hover:text-white"
        >
          Founder Dispatch Studio
        </Link>
      </div>

      <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-black dark:text-white sm:text-4xl">
        GTMaxxing Changelog
      </h1>
      <p className="mt-3 text-[14px] leading-[22px] text-[#5c5c5c] dark:text-[#a3a3a3]">
        GTM playbooks go stale fast. Every curriculum update, new interactive calculator, and
        deliverability shift is logged here and emailed to subscribers.
      </p>

      <div className="mt-10 space-y-8 border-l border-[#d9d9d9] pl-6 dark:border-[#262626]">
        {loading ? (
          <p className="font-mono text-[12px] text-[#737373]">Loading releases...</p>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="relative">
              <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 bg-[#d8ff00]" />
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[12px] font-medium text-black dark:text-white">
                  {entry.date}
                </span>
                <span className="text-[#737373]">/</span>
                <h2 className="text-[16px] font-medium text-black dark:text-white">
                  {entry.version}
                </h2>
              </div>
              <ul className="mt-3 space-y-2 text-[14px] leading-[21px] text-[#5c5c5c] dark:text-[#a3a3a3]">
                {entry.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>

      <div className="mt-14 border border-[#d9d9d9] bg-white p-6 dark:border-[#262626] dark:bg-[#0a0a0a]">
        <h3 className="text-[16px] font-medium text-black dark:text-white">
          Get bi-weekly changelog updates &amp; GTM notes
        </h3>
        <p className="mt-1 text-[13px] text-[#5c5c5c] dark:text-[#a3a3a3]">
          No fluff. New modules, tool setup updates, and practical GTM systems delivered every 2
          weeks.
        </p>
        <div className="mt-4">
          <NewsletterSignup source="changelog" />
        </div>
      </div>
    </div>
  );
}
