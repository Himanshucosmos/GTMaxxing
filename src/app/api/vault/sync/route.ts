import { NextResponse } from "next/server";
import { CREATOR_FEEDS, type CreatorFeedSource } from "@/data/creatorFeeds";
import { isAuthorizedAdmin, unauthorizedAdminResponse } from "@/lib/auth";
import { getRuntimeSecret } from "@/lib/cloudflare";
import { getVaultItems, readJson, writeJson, type VaultItem } from "@/lib/store";

interface SyncMeta {
  lastSyncedAt: string | null;
  lastAddedCount: number;
  feedsChecked: number;
  feedsSucceeded: number;
}

function stripHtml(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[—–]/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block: string, tag: string): string {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return m ? stripHtml(m[1]) : "";
}

function extractLink(block: string): string {
  // Atom <link href="..."/>
  const atom = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*\/?>/i);
  if (atom && atom[1].startsWith("http")) return atom[1].trim();
  // RSS <link>...</link>
  const rss = extractTag(block, "link");
  return rss.startsWith("http") ? rss : "";
}

async function fetchLatestFromFeed(feed: CreatorFeedSource): Promise<VaultItem | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(feed.feedUrl, {
      signal: controller.signal,
      headers: { "User-Agent": "GTMaxxingWeeklySync/1.0" },
    });
    clearTimeout(timer);
    if (!res.ok) return null;

    const xml = await res.text();
    const itemMatch =
      xml.match(/<entry[\s\S]*?<\/entry>/i) || xml.match(/<item[\s\S]*?<\/item>/i);
    if (!itemMatch) return null;

    const block = itemMatch[0];
    const title = extractTag(block, "title");
    const link = extractLink(block) || feed.profileUrl;
    const summaryRaw =
      extractTag(block, "media:description") ||
      extractTag(block, "description") ||
      extractTag(block, "summary") ||
      "";
    const pubDate =
      extractTag(block, "published") ||
      extractTag(block, "pubDate") ||
      extractTag(block, "updated") ||
      new Date().toISOString();

    if (!title || title.length < 5) return null;

    const cleanSummary =
      summaryRaw.length > 24
        ? summaryRaw.slice(0, 175).trim() + (summaryRaw.length > 175 ? "..." : "")
        : `Fresh weekly ${feed.category} breakdown published by ${feed.creatorName}. Open the direct source link below to study the full walkthrough.`;

    const slug = `${feed.id}-${title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 42)}`;

    return {
      id: slug,
      creatorName: feed.creatorName,
      platform: feed.platform,
      handle: feed.handle,
      sourceUrl: link,
      specialty: "Weekly Auto-Synced Drop",
      title,
      category: feed.category,
      difficulty: feed.difficulty,
      tldr: cleanSummary,
      keyPlaybook: [
        `Open the direct ${feed.platform} release from ${feed.creatorName} (${feed.handle}) linked below.`,
        `Map how this ${feed.category} tactic connects to your current Ideal Customer Profile (ICP) or outbound workflow.`,
        `Test one concrete takeaway on a 25-account sample before scaling across your full list.`,
      ],
      toolsMentioned: feed.toolsMentioned,
      addedAt: new Date(pubDate).toString() !== "Invalid Date"
        ? new Date(pubDate).toISOString()
        : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

async function runWeeklySync() {
  const results = await Promise.all(CREATOR_FEEDS.map(fetchLatestFromFeed));
  const fetched = results.filter((x): x is VaultItem => Boolean(x));

  const existing = await getVaultItems();
  const seenUrls = new Set(existing.map((i) => i.sourceUrl.toLowerCase()));
  const seenTitles = new Set(existing.map((i) => i.title.toLowerCase()));

  const fresh: VaultItem[] = [];
  for (const item of fetched) {
    if (!seenUrls.has(item.sourceUrl.toLowerCase()) && !seenTitles.has(item.title.toLowerCase())) {
      fresh.push(item);
      seenUrls.add(item.sourceUrl.toLowerCase());
      seenTitles.add(item.title.toLowerCase());
    }
  }

  if (fresh.length > 0) {
    const merged = [...fresh, ...existing];
    await writeJson("vault.json", merged);
  }

  const meta: SyncMeta = {
    lastSyncedAt: new Date().toISOString(),
    lastAddedCount: fresh.length,
    feedsChecked: CREATOR_FEEDS.length,
    feedsSucceeded: fetched.length,
  };
  await writeJson("sync-meta.json", meta);

  return { meta, added: fresh, totalCount: existing.length + fresh.length };
}

export async function GET(request: Request) {
  // Cloudflare Cron Trigger (custom-worker.ts scheduled) invokes GET with Authorization: Bearer <CRON_SECRET>
  const auth = request.headers.get("authorization") || "";
  const cronSecret = await getRuntimeSecret("CRON_SECRET");
  const adminSecret = await getRuntimeSecret("ADMIN_SECRET");
  const isCfCronHeader = request.headers.get("x-cloudflare-cron") === "1";
  const isCron = Boolean(
    (cronSecret && auth === `Bearer ${cronSecret}`) ||
      (adminSecret && auth === `Bearer ${adminSecret}`) ||
      (isCfCronHeader && auth === "Bearer cloudflare-scheduled")
  );

  if (isCron) {
    const out = await runWeeklySync();
    return NextResponse.json({ ok: true, trigger: "cloudflare-cron", ...out });
  }

  const meta = await readJson<SyncMeta>("sync-meta.json", {
    lastSyncedAt: null,
    lastAddedCount: 0,
    feedsChecked: CREATOR_FEEDS.length,
    feedsSucceeded: 0,
  });
  return NextResponse.json({ ok: true, meta, configuredFeeds: CREATOR_FEEDS.length });
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    if (!(await isAuthorizedAdmin(request, body?.pin))) {
      return unauthorizedAdminResponse();
    }
    const out = await runWeeklySync();
    return NextResponse.json({ ok: true, trigger: "manual", ...out });
  } catch {
    return NextResponse.json({ error: "Sync failed." }, { status: 500 });
  }
}
