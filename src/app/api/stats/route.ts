import { NextResponse } from "next/server";
import { getSiteStats, writeJson } from "@/lib/store";

export async function GET() {
  const stats = await getSiteStats();
  return NextResponse.json(stats);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const event = String(body?.event ?? "").trim().toLowerCase();

    if (event !== "visit" && event !== "lesson" && event !== "tool") {
      return NextResponse.json({ error: "Invalid event type." }, { status: 400 });
    }

    const stats = await getSiteStats();
    if (event === "visit") stats.visitors += 1;
    if (event === "lesson") stats.learners += 1;
    if (event === "tool") stats.toolsRun += 1;
    stats.updatedAt = new Date().toISOString();

    await writeJson("site-stats.json", stats);
    return NextResponse.json({ ok: true, ...stats });
  } catch {
    return NextResponse.json({ error: "Failed to record event." }, { status: 500 });
  }
}
