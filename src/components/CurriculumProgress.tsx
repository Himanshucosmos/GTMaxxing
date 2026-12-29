"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CurriculumProgress({
  moduleIds,
}: {
  moduleIds: { id: string; slug: string; number: string; stepCount: number }[];
}) {
  const [passedQuizzes, setPassedQuizzes] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(0);
  const [nextModule, setNextModule] = useState<{ slug: string; number: string } | null>(null);
  const totalSteps = moduleIds.reduce((acc, m) => acc + m.stepCount, 0);

  useEffect(() => {
    const read = () => {
      let quizzes = 0;
      let doneSteps = 0;
      let firstIncomplete: { slug: string; number: string } | null = null;

      for (const m of moduleIds) {
        let quizDone = false;
        try {
          if (localStorage.getItem(`gtmaxxing_quiz_${m.id}`) === "passed") {
            quizzes += 1;
            quizDone = true;
          }
          const raw = localStorage.getItem(`gtmaxxing_task_${m.id}`);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              doneSteps += parsed.filter(Boolean).length;
            }
          }
        } catch {
          // ignore storage errors
        }
        if (!quizDone && !firstIncomplete) {
          firstIncomplete = { slug: m.slug, number: m.number };
        }
      }

      setPassedQuizzes(quizzes);
      setCompletedSteps(doneSteps);
      setNextModule(firstIncomplete);
    };

    read();
    window.addEventListener("gtmaxxing-progress-updated", read);
    return () => window.removeEventListener("gtmaxxing-progress-updated", read);
  }, [moduleIds]);

  const totalPoints = moduleIds.length + totalSteps;
  const earnedPoints = passedQuizzes + completedSteps;
  const pct = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;

  return (
    <div className="mt-8 border border-[#d9d9d9] bg-white p-5 dark:border-[#2e2e2e] dark:bg-black">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#737373] dark:text-[#8c8c8c]">
            Local Mastery Tracker (No Login Needed)
          </span>
          <p className="mt-1 font-mono text-[13px] font-medium text-black tabular-nums dark:text-white">
            {passedQuizzes}/{moduleIds.length} quizzes passed · {completedSteps}/{totalSteps} build
            tasks · {pct}% complete
          </p>
        </div>

        {nextModule && (
          <Link
            href={`/learn/${nextModule.slug}`}
            className="inline-flex h-9 items-center gap-1.5 bg-black px-3.5 text-[12px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#262626] dark:bg-white dark:text-black dark:hover:bg-[#d4d4d4]"
          >
            Continue Module {nextModule.number}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      <div className="mt-3.5 h-1.5 w-full bg-[#e5e5e5] dark:bg-[#1f1f1f]">
        <div
          className="h-full bg-[#d8ff00] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
