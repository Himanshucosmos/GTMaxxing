import { NextResponse } from "next/server";
import {
  getLearnerProgressMap,
  getSubscribers,
  writeJson,
  type LearnerProgress,
} from "@/lib/store";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = String(searchParams.get("email") ?? "").trim().toLowerCase();

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address to restore your progress." },
      { status: 400 }
    );
  }

  const map = await getLearnerProgressMap();
  const progress = map[email] ?? null;

  if (!progress) {
    return NextResponse.json(
      {
        found: false,
        error: "No saved progress found for that email yet. Save your progress first.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({ found: true, progress });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body?.email ?? "").trim().toLowerCase();

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address to sync your learning continuity." },
        { status: 400 }
      );
    }

    const lastSlug = String(body?.lastSlug ?? "what-is-gtm-engineering").trim().slice(0, 80);
    const lastTitle = String(body?.lastTitle ?? "What Is GTM Engineering?").trim().slice(0, 120);
    const lastNumber = String(body?.lastNumber ?? "00").trim().slice(0, 8);
    const completedModules = Array.isArray(body?.completedModules)
      ? body.completedModules.map((s: unknown) => String(s)).slice(0, 24)
      : [];
    const passedQuizzes = Array.isArray(body?.passedQuizzes)
      ? body.passedQuizzes.map((s: unknown) => String(s)).slice(0, 24)
      : [];
    const subscribeReminders = body?.subscribeReminders !== false;

    const map = await getLearnerProgressMap();
    const existing = map[email];

    // Merge completed modules and quizzes so syncing from a second device never erases progress
    const mergedModules = Array.from(
      new Set([...(existing?.completedModules ?? []), ...completedModules])
    );
    const mergedQuizzes = Array.from(
      new Set([...(existing?.passedQuizzes ?? []), ...passedQuizzes])
    );

    const record: LearnerProgress = {
      email,
      lastSlug,
      lastTitle,
      lastNumber,
      completedModules: mergedModules,
      passedQuizzes: mergedQuizzes,
      updatedAt: new Date().toISOString(),
    };

    map[email] = record;
    await writeJson("learner-progress.json", map);

    if (subscribeReminders) {
      const subs = await getSubscribers();
      if (!subs.some((s) => s.email === email)) {
        subs.unshift({
          email,
          subscribedAt: new Date().toISOString(),
          source: "learning-continuity",
        });
        await writeJson("subscribers.json", subs);
      }
    }

    return NextResponse.json({ ok: true, progress: record });
  } catch {
    return NextResponse.json({ error: "Could not save learning progress." }, { status: 400 });
  }
}
