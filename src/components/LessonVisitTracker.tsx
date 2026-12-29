"use client";

import { useEffect } from "react";
import { CURRICULUM } from "@/data/curriculum";

interface LessonVisitTrackerProps {
  slug: string;
  title: string;
  number: string;
}

export function LessonVisitTracker({ slug, title, number }: LessonVisitTrackerProps) {
  useEffect(() => {
    try {
      const payload = {
        lastSlug: slug,
        lastTitle: title,
        lastNumber: number,
        visitedAt: new Date().toISOString(),
      };
      localStorage.setItem("gtmaxxing_last_lesson", JSON.stringify(payload));

      // If the learner has already linked an email for continuity, keep Cloudflare KV synced silently
      const syncedEmail = localStorage.getItem("gtmaxxing_sync_email");
      if (syncedEmail && syncedEmail.includes("@")) {
        const completedModules: string[] = [];
        const passedQuizzes: string[] = [];
        for (const m of CURRICULUM) {
          if (localStorage.getItem(`gtmaxxing_task_${m.slug}`) === "true") {
            completedModules.push(m.slug);
          }
          if (localStorage.getItem(`gtmaxxing_quiz_${m.slug}`) === "passed") {
            passedQuizzes.push(m.slug);
          }
        }
        fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: syncedEmail,
            lastSlug: slug,
            lastTitle: title,
            lastNumber: number,
            completedModules,
            passedQuizzes,
            subscribeReminders: false,
          }),
        }).catch(() => {
          // ignore offline errors
        });
      }
    } catch {
      // ignore storage errors
    }
  }, [slug, title, number]);

  return null;
}
