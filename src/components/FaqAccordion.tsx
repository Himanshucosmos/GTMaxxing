"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#e4e4e7] border border-[#e4e4e7] bg-white dark:divide-[#1e293b] dark:border-[#1e293b] dark:bg-[#0b1120]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#fafafa] dark:hover:bg-[#0f172a]"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                  {item.category}
                </span>
                <h3 className="mt-0.5 text-[15px] font-medium leading-[22px] text-[#09090b] dark:text-white">
                  {item.question}
                </h3>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#71717a] transition-transform duration-150 ${
                  isOpen ? "rotate-180 text-[#0038c8] dark:text-[#60a5fa]" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-[#e4e4e7] bg-[#fafafa] px-5 py-4 dark:border-[#1e293b] dark:bg-[#0f172a]/70">
                <p className="text-[14px] leading-[22px] text-[#3f3f46] dark:text-[#cbd5e1]">
                  {item.answer}
                </p>
                {item.relatedHref && item.relatedLabel && (
                  <Link
                    href={item.relatedHref}
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
                  >
                    {item.relatedLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
