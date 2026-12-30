"use client";

import { useEffect } from "react";
import { syncEmailProgressSilently } from "@/lib/progressClient";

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

      // Record unique real lesson open per browser session in Cloudflare KV
      const statKey = `gtmaxxing_stat_lesson_${slug}`;
      if (sessionStorage.getItem(statKey) !== "1") {
        sessionStorage.setItem(statKey, "1");
        fetch("/api/stats", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event: "lesson" }),
        }).catch(() => {
          // ignore offline errors
        });
      }

      // Silently keep Cloudflare KV synced for learners who linked their email
      syncEmailProgressSilently({
        lastSlug: slug,
        lastTitle: title,
        lastNumber: number,
      });
    } catch {
      // ignore storage errors
    }
  }, [slug, title, number]);

  return null;
}
