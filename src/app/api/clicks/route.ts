import { NextResponse } from "next/server";
import { isAuthorizedAdmin, unauthorizedAdminResponse } from "@/lib/auth";
import { getClickEvents } from "@/lib/store";

export async function GET(request: Request) {
  if (!(await isAuthorizedAdmin(request))) {
    return unauthorizedAdminResponse();
  }

  const events = await getClickEvents();
  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;

  const summaryMap = new Map<
    string,
    { slug: string; label: string; total: number; last7Days: number; lastClickedAt: string }
  >();

  let last7DaysTotal = 0;

  for (const ev of events) {
    const ts = new Date(ev.clickedAt).getTime();
    const isRecent = !Number.isNaN(ts) && ts >= sevenDaysAgo;
    if (isRecent) last7DaysTotal += 1;

    const current = summaryMap.get(ev.slug);
    if (!current) {
      summaryMap.set(ev.slug, {
        slug: ev.slug,
        label: ev.label,
        total: 1,
        last7Days: isRecent ? 1 : 0,
        lastClickedAt: ev.clickedAt,
      });
    } else {
      current.total += 1;
      if (isRecent) current.last7Days += 1;
    }
  }

  return NextResponse.json({
    totalClicks: events.length,
    last7DaysTotal,
    bySlug: Array.from(summaryMap.values()).sort((a, b) => b.total - a.total),
    recent: events.slice(0, 20),
  });
}
