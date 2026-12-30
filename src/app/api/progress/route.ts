import { NextResponse } from "next/server";
import { CURRICULUM } from "@/data/curriculum";
import {
  getLearnerProgressMap,
  getSubscribers,
  writeJson,
  type LearnerProgress,
} from "@/lib/store";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_ID_BY_KEY = new Map<string, string>();
for (const m of CURRICULUM) {
  VALID_ID_BY_KEY.set(m.id, m.id);
  VALID_ID_BY_KEY.set(m.slug, m.id);
}
const TOTAL_REQUIRED_MODULES = CURRICULUM.length;

function normalizeModuleList(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const out = new Set<string>();
  for (const item of raw) {
    const canonical = VALID_ID_BY_KEY.get(String(item ?? "").trim());
    if (canonical) out.add(canonical);
  }
  return Array.from(out);
}

function buildCertificateId(email: string): string {
  let hash = 2166136261;
  for (let i = 0; i < email.length; i += 1) {
    hash ^= email.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const code = (hash >>> 0).toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
  return `GTM-2026-${code}`;
}

function evaluateEligibility(progress: LearnerProgress) {
  const tasks = new Set(normalizeModuleList(progress.completedModules));
  const quizzes = new Set(normalizeModuleList(progress.passedQuizzes));
  const fullyCompletedIds = CURRICULUM.filter((m) => tasks.has(m.id) && quizzes.has(m.id)).map(
    (m) => m.id
  );
  const certificateEligible = fullyCompletedIds.length >= TOTAL_REQUIRED_MODULES;

  return {
    totalRequired: TOTAL_REQUIRED_MODULES,
    completedTasksCount: tasks.size,
    passedQuizzesCount: quizzes.size,
    fullyCompletedIds,
    fullyCompletedCount: fullyCompletedIds.length,
    certificateEligible,
    certificateId: certificateEligible ? buildCertificateId(progress.email) : null,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = String(searchParams.get("email") ?? "").trim().toLowerCase();

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address to verify or restore your progress." },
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

  const normalizedProgress: LearnerProgress = {
    ...progress,
    completedModules: normalizeModuleList(progress.completedModules),
    passedQuizzes: normalizeModuleList(progress.passedQuizzes),
  };

  return NextResponse.json({
    found: true,
    progress: normalizedProgress,
    eligibility: evaluateEligibility(normalizedProgress),
  });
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
    const incomingTasks = normalizeModuleList(body?.completedModules);
    const incomingQuizzes = normalizeModuleList(body?.passedQuizzes);
    const subscribeReminders = body?.subscribeReminders !== false;

    const map = await getLearnerProgressMap();
    const existing = map[email];

    // Merge completed tasks and quizzes using canonical module IDs so syncing never erases progress
    const mergedModules = Array.from(
      new Set([...normalizeModuleList(existing?.completedModules), ...incomingTasks])
    );
    const mergedQuizzes = Array.from(
      new Set([...normalizeModuleList(existing?.passedQuizzes), ...incomingQuizzes])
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

    return NextResponse.json({
      ok: true,
      progress: record,
      eligibility: evaluateEligibility(record),
    });
  } catch {
    return NextResponse.json({ error: "Could not save learning progress." }, { status: 400 });
  }
}
