import { CURRICULUM, type LessonModule } from "@/data/curriculum";

export interface LocalProgressSnapshot {
  completedTasks: string[];
  passedQuizzes: string[];
  fullyCompleted: string[];
}

export interface ServerProgressRecord {
  email: string;
  lastSlug: string;
  lastTitle: string;
  lastNumber: string;
  completedModules: string[];
  passedQuizzes: string[];
  updatedAt: string;
}

export function isModuleTaskComplete(mod: LessonModule): boolean {
  try {
    const raw =
      localStorage.getItem(`gtmaxxing_task_${mod.id}`) ??
      localStorage.getItem(`gtmaxxing_task_${mod.slug}`);
    if (!raw) return false;
    if (raw === "true") return true;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const expected = mod.buildTask?.steps.length ?? parsed.length;
      return parsed.length >= expected && parsed.every(Boolean);
    }
    return false;
  } catch {
    return false;
  }
}

export function isModuleQuizPassed(mod: LessonModule): boolean {
  try {
    return (
      localStorage.getItem(`gtmaxxing_quiz_${mod.id}`) === "passed" ||
      localStorage.getItem(`gtmaxxing_quiz_${mod.slug}`) === "passed"
    );
  } catch {
    return false;
  }
}

export function collectLocalProgress(): LocalProgressSnapshot {
  const completedTasks: string[] = [];
  const passedQuizzes: string[] = [];
  const fullyCompleted: string[] = [];

  for (const mod of CURRICULUM) {
    const taskDone = isModuleTaskComplete(mod);
    const quizDone = isModuleQuizPassed(mod);
    if (taskDone) completedTasks.push(mod.id);
    if (quizDone) passedQuizzes.push(mod.id);
    if (taskDone && quizDone) fullyCompleted.push(mod.id);
  }

  return { completedTasks, passedQuizzes, fullyCompleted };
}

export function applyServerProgressToLocal(progress: ServerProgressRecord): void {
  try {
    localStorage.setItem("gtmaxxing_sync_email", progress.email);
    localStorage.setItem(
      "gtmaxxing_last_lesson",
      JSON.stringify({
        lastSlug: progress.lastSlug,
        lastTitle: progress.lastTitle,
        lastNumber: progress.lastNumber,
        visitedAt: progress.updatedAt,
      })
    );

    const taskSet = new Set(progress.completedModules ?? []);
    const quizSet = new Set(progress.passedQuizzes ?? []);

    for (const mod of CURRICULUM) {
      if (taskSet.has(mod.id) || taskSet.has(mod.slug)) {
        const stepsCount = mod.buildTask?.steps.length ?? 3;
        localStorage.setItem(
          `gtmaxxing_task_${mod.id}`,
          JSON.stringify(Array.from({ length: stepsCount }, () => true))
        );
      }
      if (quizSet.has(mod.id) || quizSet.has(mod.slug)) {
        localStorage.setItem(`gtmaxxing_quiz_${mod.id}`, "passed");
      }
    }

    window.dispatchEvent(new Event("gtmaxxing-progress-updated"));
  } catch {
    // ignore storage errors
  }
}

export function syncEmailProgressSilently(overrideLesson?: {
  lastSlug: string;
  lastTitle: string;
  lastNumber: string;
}): void {
  try {
    const syncedEmail = (localStorage.getItem("gtmaxxing_sync_email") || "").trim().toLowerCase();
    if (!syncedEmail || !syncedEmail.includes("@")) return;

    const { completedTasks, passedQuizzes } = collectLocalProgress();
    let lastLesson = overrideLesson;
    if (!lastLesson) {
      const rawLast = localStorage.getItem("gtmaxxing_last_lesson");
      if (rawLast) {
        const parsed = JSON.parse(rawLast) as {
          lastSlug?: string;
          lastTitle?: string;
          lastNumber?: string;
        };
        if (parsed.lastSlug) {
          lastLesson = {
            lastSlug: parsed.lastSlug,
            lastTitle: parsed.lastTitle || "What Is GTM Engineering?",
            lastNumber: parsed.lastNumber || "00",
          };
        }
      }
    }

    fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: syncedEmail,
        lastSlug: lastLesson?.lastSlug ?? "what-is-gtm-engineering",
        lastTitle: lastLesson?.lastTitle ?? "What Is GTM Engineering?",
        lastNumber: lastLesson?.lastNumber ?? "00",
        completedModules: completedTasks,
        passedQuizzes,
        subscribeReminders: false,
      }),
    }).catch(() => {
      // ignore offline errors
    });
  } catch {
    // ignore storage errors
  }
}
