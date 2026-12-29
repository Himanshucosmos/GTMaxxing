"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { GLOSSARY, type GlossaryTerm } from "@/data/glossary";

const CATEGORIES: ("All" | GlossaryTerm["category"])[] = [
  "All",
  "Business",
  "Data & Tech",
  "Outbound",
  "AI & Ops",
];

export default function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | GlossaryTerm["category"]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY.filter((item) => {
      const catOk = category === "All" || item.category === category;
      const textOk =
        !q ||
        item.acronym.toLowerCase().includes(q) ||
        item.fullForm.toLowerCase().includes(q) ||
        item.plainEnglish.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [query, category]);

  return (
    <div className="orgo-container py-12">
      <div className="max-w-2xl border-b border-[#e4e4e7] pb-6 dark:border-[#1e293b]">
        <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
          <span className="h-1.5 w-1.5 bg-[#0038c8] dark:bg-[#60a5fa]" />
          <span>Zero-Jargon Dictionary · {GLOSSARY.length} Terms</span>
        </div>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
          Every GTM Acronym Explained in Plain English
        </h1>
        <p className="mt-2.5 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Brand new to Go-To-Market (GTM) engineering? Bookmark this page. Click any card for a
          full breakdown, real example, and matching curriculum lessons.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#71717a]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ICP, TAM, SPF, Webhook, CRM..."
            className="w-full border border-[#e4e4e7] bg-white py-2 pl-10 pr-4 text-[13px] text-[#09090b] placeholder:text-[#71717a] focus:border-[#0038c8] focus:outline-none dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-white"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors duration-75 ${
                category === c
                  ? "border-[#0038c8] bg-[#0038c8] text-white dark:border-[#2563eb] dark:bg-[#2563eb]"
                  : "border-[#e4e4e7] bg-white text-[#52525b] hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {filtered.map((term) => (
          <Link
            key={term.id}
            href={`/glossary/${term.id}`}
            className="group block border border-[#e4e4e7] bg-white p-5 transition-colors duration-75 hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:hover:border-[#3b82f6]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[13px] font-bold text-[#0038c8] dark:text-[#60a5fa]">
                {term.acronym}
              </span>
              <div className="flex items-center gap-2">
                <span className="border border-[#e4e4e7] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#71717a] dark:border-[#1e293b]">
                  {term.category}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a] transition-colors group-hover:text-[#0038c8] dark:group-hover:text-[#60a5fa]" />
              </div>
            </div>
            <h2 className="mt-1.5 text-[16px] font-medium text-[#09090b] group-hover:text-[#0038c8] dark:text-white dark:group-hover:text-[#60a5fa]">
              {term.fullForm}
            </h2>
            <p className="mt-2 text-[13px] leading-[20px] text-[#52525b] dark:text-[#94a3b8]">
              {term.plainEnglish}
            </p>
            <p className="mt-3 border-l-2 border-[#c7d8ff] bg-[#f8fafc] px-3 py-2 text-[12px] leading-[18px] text-[#52525b] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#94a3b8]">
              <strong className="font-medium text-[#09090b] dark:text-white">Example:</strong>{" "}
              {term.example}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
