"use client";

import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";

interface ModuleOption {
  slug: string;
  number: string;
  shortTitle: string;
  phase: string;
}

export function MobileLessonSwitcher({
  currentSlug,
  modules,
}: {
  currentSlug: string;
  modules: ModuleOption[];
}) {
  const router = useRouter();

  return (
    <div className="mb-6 border border-[#c7d8ff] bg-[#eef3ff]/70 p-3 dark:border-[#1e3a8a] dark:bg-[#0f172a] lg:hidden">
      <label className="block">
        <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
          <BookOpen className="h-3 w-3" />
          Jump to Any Module ({modules.length} Live)
        </span>
        <select
          value={currentSlug}
          onChange={(e) => router.push(`/learn/${e.target.value}`)}
          className="mt-1.5 h-11 w-full border border-[#c7d8ff] bg-white px-3 text-[15px] font-medium text-[#09090b] dark:border-[#1e3a8a] dark:bg-[#0b1120] dark:text-white"
        >
          {modules.map((m) => (
            <option key={m.slug} value={m.slug}>
              MOD {m.number}: {m.shortTitle} ({m.phase})
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
