"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import type { QuizQuestion } from "@/data/quizzes";
import { syncEmailProgressSilently } from "@/lib/progressClient";

export function LessonQuiz({
  moduleId,
  questions,
}: {
  moduleId: string;
  questions: QuizQuestion[];
}) {
  const storageKey = `gtmaxxing_quiz_${moduleId}`;
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "passed") {
        setPassed(true);
        setAnswers(questions.map((q) => q.correctIndex));
      }
    } catch {
      // ignore storage errors
    }
  }, [storageKey, questions]);

  const choose = (qIdx: number, optIdx: number) => {
    const next = answers.map((a, i) => (i === qIdx ? optIdx : a));
    setAnswers(next);
    const allCorrect = next.every((val, i) => val === questions[i].correctIndex);
    if (allCorrect) {
      setPassed(true);
      try {
        localStorage.setItem(storageKey, "passed");
        window.dispatchEvent(new Event("gtmaxxing-progress-updated"));
        syncEmailProgressSilently();
      } catch {
        // ignore
      }
    }
  };

  const correctCount = answers.filter((a, i) => a === questions[i].correctIndex).length;

  return (
    <div className="border border-[#d9d9d9] bg-white p-6 dark:border-[#2e2e2e] dark:bg-black">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d9d9d9] pb-4 dark:border-[#2e2e2e]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#8c8c8c]">
            Active Recall Gate
          </p>
          <h3 className="mt-1 text-[18px] font-medium tracking-[-0.02em] text-black dark:text-white">
            Prove You Got It ({correctCount}/{questions.length})
          </h3>
        </div>
        {passed ? (
          <span className="bg-[#d8ff00] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-black">
            PASSED
          </span>
        ) : (
          <span className="border border-[#d9d9d9] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#737373] dark:border-[#2e2e2e] dark:text-[#8c8c8c]">
            Answer both to unlock
          </span>
        )}
      </div>

      <div className="mt-5 space-y-6">
        {questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          const isCorrect = picked === q.correctIndex;
          return (
            <div key={q.question}>
              <p className="text-[14px] font-medium text-black dark:text-white">
                <span className="mr-2 font-mono text-[12px] text-[#737373]">0{qIdx + 1}.</span>
                {q.question}
              </p>

              <div className="mt-3 space-y-2">
                {q.options.map((opt, optIdx) => {
                  const selected = picked === optIdx;
                  const showRight = selected && isCorrect;
                  const showWrong = selected && !isCorrect;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => choose(qIdx, optIdx)}
                      className={`flex w-full items-center justify-between gap-3 border px-3.5 py-2.5 text-left text-[13px] transition-colors duration-75 active:scale-[0.99] ${
                        showRight
                          ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                          : showWrong
                            ? "border-[#5c5c5c] bg-[#f5f5f5] text-black dark:border-[#737373] dark:bg-[#171717] dark:text-white"
                            : "border-[#d9d9d9] bg-white text-[#525252] hover:border-black hover:text-black dark:border-[#2e2e2e] dark:bg-black dark:text-[#a3a3a3] dark:hover:border-[#c4c4c4] dark:hover:text-white"
                      }`}
                    >
                      <span>{opt}</span>
                      {showRight && <Check className="h-4 w-4 shrink-0" />}
                      {showWrong && <X className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <p className="mt-2.5 border-l-2 border-[#d8ff00] bg-[#f5f5f5] px-3.5 py-2 text-[12px] leading-[18px] text-[#525252] dark:bg-[#111111] dark:text-[#a3a3a3]">
                  <strong className="font-medium text-black dark:text-white">
                    {isCorrect ? "Correct: " : "Not quite: "}
                  </strong>
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
