"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, History, Mail, RotateCcw } from "lucide-react";
import { CURRICULUM } from "@/data/curriculum";

interface LastLessonState {
  lastSlug: string;
  lastTitle: string;
  lastNumber: string;
  visitedAt?: string;
}

export function ContinueLearningBanner() {
  const [lastLesson, setLastLesson] = useState<LastLessonState | null>(null);
  const [completedCount, setCompletedCount] = useState(0);
  const [quizCount, setQuizCount] = useState(0);
  const [email, setEmail] = useState("");
  const [syncedEmail, setSyncedEmail] = useState("");
  const [mode, setMode] = useState<"save" | "restore">("save");
  const [statusMsg, setStatusMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const readLocalProgress = () => {
    try {
      const rawLast = localStorage.getItem("gtmaxxing_last_lesson");
      if (rawLast) {
        setLastLesson(JSON.parse(rawLast) as LastLessonState);
      }
      const savedEmail = localStorage.getItem("gtmaxxing_sync_email") || "";
      if (savedEmail) {
        setSyncedEmail(savedEmail);
        setEmail(savedEmail);
      }

      let mods = 0;
      let quizzes = 0;
      for (const m of CURRICULUM) {
        if (localStorage.getItem(`gtmaxxing_task_${m.slug}`) === "true") mods += 1;
        if (localStorage.getItem(`gtmaxxing_quiz_${m.slug}`) === "passed") quizzes += 1;
      }
      setCompletedCount(mods);
      setQuizCount(quizzes);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    readLocalProgress();
  }, []);

  const collectLocalArrays = () => {
    const completedModules: string[] = [];
    const passedQuizzes: string[] = [];
    try {
      for (const m of CURRICULUM) {
        if (localStorage.getItem(`gtmaxxing_task_${m.slug}`) === "true") {
          completedModules.push(m.slug);
        }
        if (localStorage.getItem(`gtmaxxing_quiz_${m.slug}`) === "passed") {
          passedQuizzes.push(m.slug);
        }
      }
    } catch {
      // ignore
    }
    return { completedModules, passedQuizzes };
  };

  const handleSync = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) return;

    setBusy(true);
    setStatusMsg("");
    try {
      if (mode === "save") {
        const { completedModules, passedQuizzes } = collectLocalArrays();
        const activeLesson = lastLesson ?? {
          lastSlug: "what-is-gtm-engineering",
          lastTitle: "What Is GTM Engineering?",
          lastNumber: "00",
        };
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: cleanEmail,
            lastSlug: activeLesson.lastSlug,
            lastTitle: activeLesson.lastTitle,
            lastNumber: activeLesson.lastNumber,
            completedModules,
            passedQuizzes,
            subscribeReminders: true,
          }),
        });
        const data = await res.json();
        if (res.ok && data.progress) {
          try {
            localStorage.setItem("gtmaxxing_sync_email", cleanEmail);
            for (const slug of data.progress.completedModules ?? []) {
              localStorage.setItem(`gtmaxxing_task_${slug}`, "true");
            }
            for (const slug of data.progress.passedQuizzes ?? []) {
              localStorage.setItem(`gtmaxxing_quiz_${slug}`, "passed");
            }
          } catch {
            // ignore
          }
          setSyncedEmail(cleanEmail);
          readLocalProgress();
          setStatusMsg("Progress synced to the cloud. Enter this email on any device to resume.");
        } else {
          setStatusMsg(data.error || "Could not sync progress.");
        }
      } else {
        const res = await fetch(`/api/progress?email=${encodeURIComponent(cleanEmail)}`);
        const data = await res.json();
        if (res.ok && data.progress) {
          const p = data.progress;
          try {
            localStorage.setItem("gtmaxxing_sync_email", cleanEmail);
            localStorage.setItem(
              "gtmaxxing_last_lesson",
              JSON.stringify({
                lastSlug: p.lastSlug,
                lastTitle: p.lastTitle,
                lastNumber: p.lastNumber,
                visitedAt: p.updatedAt,
              })
            );
            for (const slug of p.completedModules ?? []) {
              localStorage.setItem(`gtmaxxing_task_${slug}`, "true");
            }
            for (const slug of p.passedQuizzes ?? []) {
              localStorage.setItem(`gtmaxxing_quiz_${slug}`, "passed");
            }
          } catch {
            // ignore
          }
          setSyncedEmail(cleanEmail);
          readLocalProgress();
          setStatusMsg(`Restored! Pick up right at Module ${p.lastNumber}: ${p.lastTitle}.`);
        } else {
          setStatusMsg(data.error || "No saved progress found for that email.");
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const targetHref = lastLesson ? `/learn/${lastLesson.lastSlug}` : "/learn/what-is-gtm-engineering";

  return (
    <div className="border border-[#c7d8ff] bg-white p-5 dark:border-[#1e3a8a] dark:bg-[#0b1120]">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
            <History className="h-3.5 w-3.5" />
            <span>
              {lastLesson ? "Pick Up Where You Left Off" : "Learning Continuity · Save & Resume"}
            </span>
            {syncedEmail && (
              <span className="border border-[#c7d8ff] bg-[#eef3ff] px-1.5 py-0.5 text-[10px] dark:border-[#1e3a8a] dark:bg-[#0f172a]">
                Synced: {syncedEmail}
              </span>
            )}
          </div>

          {lastLesson ? (
            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="text-[16px] font-medium text-[#09090b] dark:text-white">
                Module {lastLesson.lastNumber}: {lastLesson.lastTitle}
              </p>
              <span className="font-mono text-[11px] text-[#52525b] dark:text-[#94a3b8]">
                {completedCount}/{CURRICULUM.length} modules built · {quizCount}/{CURRICULUM.length}{" "}
                quizzes passed
              </span>
            </div>
          ) : (
            <p className="mt-1.5 text-[14px] text-[#52525b] dark:text-[#94a3b8]">
              We track your last lesson automatically. Drop your email to save progress across phone
              and laptop or restore where you left off.
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Link
            href={targetHref}
            className="inline-flex h-10 items-center gap-1.5 bg-[#0038c8] px-4 text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8]"
          >
            {lastLesson ? `Resume Module ${lastLesson.lastNumber}` : "Start Module 00"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* EMAIL CONTINUITY BAR */}
      <form
        onSubmit={handleSync}
        className="mt-4 flex flex-col gap-2 border-t border-[#e4e4e7] pt-4 dark:border-[#1e293b] sm:flex-row sm:items-center"
      >
        <div className="flex shrink-0 border border-[#e4e4e7] dark:border-[#1e293b]">
          <button
            type="button"
            onClick={() => {
              setMode("save");
              setStatusMsg("");
            }}
            className={`px-2.5 py-1.5 font-mono text-[10px] uppercase ${
              mode === "save"
                ? "bg-[#0038c8] text-white dark:bg-[#2563eb]"
                : "bg-white text-[#52525b] dark:bg-[#0f172a] dark:text-[#94a3b8]"
            }`}
          >
            Save Progress
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("restore");
              setStatusMsg("");
            }}
            className={`px-2.5 py-1.5 font-mono text-[10px] uppercase ${
              mode === "restore"
                ? "bg-[#0038c8] text-white dark:bg-[#2563eb]"
                : "bg-white text-[#52525b] dark:bg-[#0f172a] dark:text-[#94a3b8]"
            }`}
          >
            Restore by Email
          </button>
        </div>

        <div className="relative flex-1">
          <Mail className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#71717a]" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={
              mode === "save"
                ? "Enter email to save progress & get weekly continuity nudges..."
                : "Enter the email you saved with to rewind to your last module..."
            }
            className="h-9 w-full border border-[#e4e4e7] bg-[#fafafa] pl-8 pr-3 text-[12px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 border border-[#0038c8] bg-[#eef3ff] px-3.5 text-[12px] font-medium text-[#0038c8] hover:bg-[#0038c8] hover:text-white disabled:opacity-60 dark:border-[#3b82f6] dark:bg-[#0f172a] dark:text-[#60a5fa] dark:hover:bg-[#2563eb] dark:hover:text-white"
        >
          {mode === "restore" ? (
            <RotateCcw className="h-3.5 w-3.5" />
          ) : (
            <CheckCircle2 className="h-3.5 w-3.5" />
          )}
          {busy ? "Working..." : mode === "save" ? "Sync Email" : "Restore"}
        </button>
      </form>

      {statusMsg && (
        <p className="mt-2.5 font-mono text-[11px] text-[#0038c8] dark:text-[#60a5fa]">
          {statusMsg}
        </p>
      )}
    </div>
  );
}
