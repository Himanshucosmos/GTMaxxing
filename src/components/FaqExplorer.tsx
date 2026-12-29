"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { FaqItem } from "@/data/faq";
import { FaqAccordion } from "@/components/FaqAccordion";

const CATEGORIES = [
  "All",
  "Getting Started",
  "Tools & Budget",
  "Cold Email & Deliverability",
  "Using GTMaxxing",
  "Sponsors & Free Model",
] as const;

export function FaqExplorer({ items }: { items: FaqItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (category !== "All" && it.category !== category) return false;
      if (!q) return true;
      return (
        it.question.toLowerCase().includes(q) ||
        it.answer.toLowerCase().includes(q) ||
        it.category.toLowerCase().includes(q)
      );
    });
  }, [items, query, category]);

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#71717a]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g. budget, Clay, warmup, resume)..."
            className="w-full border border-[#e4e4e7] bg-white py-2 pl-9 pr-3 text-[13px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-white"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`border px-3 py-1.5 font-mono text-[11px] transition-colors duration-75 ${
                  active
                    ? "border-[#0038c8] bg-[#0038c8] text-white dark:border-[#2563eb] dark:bg-[#2563eb]"
                    : "border-[#e4e4e7] bg-white text-[#52525b] hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
        Showing {filtered.length} of {items.length} answers
      </p>

      <div className="mt-3">
        {filtered.length === 0 ? (
          <div className="border border-[#e4e4e7] bg-white p-8 text-center text-[13px] text-[#52525b] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]">
            No questions match that search yet. Try searching for &quot;budget&quot;, &quot;Clay&quot;,
            &quot;warmup&quot;, or &quot;resume&quot;.
          </div>
        ) : (
          <FaqAccordion items={filtered} />
        )}
      </div>
    </div>
  );
}
