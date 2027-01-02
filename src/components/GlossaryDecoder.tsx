"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookA } from "lucide-react";
import type { GlossaryTerm } from "@/data/glossary";

export function GlossaryDecoder({ terms }: { terms: GlossaryTerm[] }) {
  const [selectedId, setSelectedId] = useState<string>(terms[0]?.id ?? "");

  if (!terms.length) return null;

  const active = terms.find((t) => t.id === selectedId) ?? terms[0];

  return (
    <div className="border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center bg-[#eef3ff] text-[#0038c8] dark:bg-[#0f172a] dark:text-[#60a5fa]">
            <BookA className="h-4 w-4" />
          </span>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              Zero-Jargon Decoder
            </p>
            <h3 className="text-sm font-semibold text-[#09090b] dark:text-white">
              Acronyms used in this lesson (tap any to decode)
            </h3>
          </div>
        </div>
        <Link
          href="/glossary"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#52525b] hover:text-[#0038c8] dark:text-[#94a3b8] dark:hover:text-[#60a5fa]"
        >
          Full Glossary
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-3.5 flex flex-wrap gap-2">
        {terms.map((term) => {
          const isSelected = term.id === active.id;
          return (
            <button
              key={term.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(term.id)}
              className={`px-2.5 py-1 font-mono text-xs font-medium ${
                isSelected ? "gtm-btn-tool-active" : "gtm-btn-tool"
              }`}
            >
              {term.acronym}
            </button>
          );
        })}
      </div>

      <div className="mt-4 border border-[#e4e4e7] bg-[#fafafa] p-4 dark:border-[#1e293b] dark:bg-[#0f172a]">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-mono text-sm font-bold text-[#0038c8] dark:text-[#60a5fa]">
            {active.acronym}
          </span>
          <span className="text-[#a1a1aa] dark:text-[#475569]">=</span>
          <span className="text-sm font-semibold text-[#09090b] dark:text-white">
            {active.fullForm}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#3f3f46] dark:text-[#cbd5e1]">
          {active.plainEnglish}
        </p>
        <p className="mt-2 border-t border-[#e4e4e7] pt-2 text-xs leading-relaxed text-[#52525b] dark:border-[#1e293b] dark:text-[#94a3b8]">
          <strong className="font-semibold text-[#09090b] dark:text-white">Example:</strong>{" "}
          {active.example}
        </p>
      </div>
    </div>
  );
}
