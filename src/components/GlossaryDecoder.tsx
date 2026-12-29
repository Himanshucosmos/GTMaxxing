"use client";

import { useState } from "react";
import Link from "next/link";
import { BookA, ArrowUpRight } from "lucide-react";
import type { GlossaryTerm } from "@/data/glossary";

export function GlossaryDecoder({ terms }: { terms: GlossaryTerm[] }) {
  const [selectedId, setSelectedId] = useState<string>(terms[0]?.id ?? "");

  if (!terms.length) return null;

  const active = terms.find((t) => t.id === selectedId) ?? terms[0];

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#eef3ff] text-[#0038c8]">
            <BookA className="h-4 w-4" />
          </span>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8]">
              Zero-Jargon Decoder
            </p>
            <h3 className="text-sm font-semibold text-zinc-950">
              Acronyms used in this lesson (tap any to decode)
            </h3>
          </div>
        </div>
        <Link
          href="/glossary"
          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-[#0038c8]"
        >
          Full Glossary
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {terms.map((term) => {
          const isSelected = term.id === active.id;
          return (
            <button
              key={term.id}
              type="button"
              onClick={() => setSelectedId(term.id)}
              className={`rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                isSelected
                  ? "border-[#0038c8] bg-[#0038c8] text-white"
                  : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-[#0038c8]/50 hover:text-[#0038c8]"
              }`}
            >
              {term.acronym}
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-lg border border-zinc-200/80 bg-[#fafafa] p-4">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-mono text-sm font-bold text-[#0038c8]">{active.acronym}</span>
          <span className="text-zinc-300">=</span>
          <span className="text-sm font-semibold text-zinc-950">{active.fullForm}</span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">{active.plainEnglish}</p>
        <p className="mt-2 border-t border-zinc-200/70 pt-2 text-xs leading-relaxed text-zinc-600">
          <strong className="font-semibold text-zinc-900">Example:</strong> {active.example}
        </p>
      </div>
    </div>
  );
}
