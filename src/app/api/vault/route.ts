import { NextResponse } from "next/server";
import { isAuthorizedAdmin, unauthorizedAdminResponse } from "@/lib/auth";
import { getVaultItems, writeJson, type VaultItem } from "@/lib/store";

async function tryFetchPageTitle(url: string): Promise<string | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "GTMaxxingVaultBot/1.0" },
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const html = await res.text();
    const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    if (!match) return null;
    return match[1].replace(/\s+/g, " ").trim().slice(0, 120);
  } catch {
    return null;
  }
}

export async function GET() {
  const items = await getVaultItems();
  return NextResponse.json({
    count: items.length,
    items,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!(await isAuthorizedAdmin(request, body?.pin))) {
      return unauthorizedAdminResponse();
    }

    const sourceUrl = String(body?.sourceUrl ?? "").trim();
    let title = String(body?.title ?? "").trim();
    let tldr = String(body?.tldr ?? "").trim();

    if (!title && sourceUrl.startsWith("http")) {
      const fetched = await tryFetchPageTitle(sourceUrl);
      if (fetched) title = fetched;
      else title = sourceUrl.replace(/^https?:\/\/(www\.)?/, "").slice(0, 72);
    }

    if (!tldr && title) {
      tldr = "Curated GTM resource shared directly by the founder.";
    }

    if (!title) {
      return NextResponse.json(
        { error: "Paste a link or type a short title to publish." },
        { status: 400 }
      );
    }

    const rawPlaybook = Array.isArray(body?.keyPlaybook)
      ? body.keyPlaybook
      : String(body?.keyPlaybook ?? "")
          .split("\n")
          .map((s: string) => s.trim())
          .filter(Boolean);

    const rawTools = Array.isArray(body?.toolsMentioned)
      ? body.toolsMentioned
      : String(body?.toolsMentioned ?? "")
          .split(",")
          .map((s: string) => s.trim())
          .filter(Boolean);

    let platform: VaultItem["platform"] = body?.platform || "Founder Dump";
    if (!body?.platform && sourceUrl) {
      if (sourceUrl.includes("youtube.com") || sourceUrl.includes("youtu.be")) {
        platform = "YouTube";
      } else if (sourceUrl.includes("x.com") || sourceUrl.includes("twitter.com")) {
        platform = "X";
      } else if (sourceUrl.startsWith("http")) {
        platform = "Article";
      }
    }

    const item: VaultItem = {
      id: `vault-${Date.now()}`,
      creatorName: String(body?.creatorName ?? "Founder Dump").trim() || "Founder Dump",
      platform,
      handle: String(body?.handle ?? "@gtmaxxing").trim() || "@gtmaxxing",
      sourceUrl: sourceUrl || "https://gtmaxxing.org/vault",
      specialty: String(body?.specialty ?? "Field Note").trim(),
      title,
      category: body?.category || "Cold Email",
      difficulty: body?.difficulty || "Beginner",
      tldr,
      keyPlaybook: rawPlaybook.length > 0 ? rawPlaybook : [tldr],
      toolsMentioned: rawTools,
      addedAt: new Date().toISOString(),
    };

    const items = await getVaultItems();
    items.unshift(item);
    await writeJson("vault.json", items);

    return NextResponse.json({ ok: true, item, count: items.length });
  } catch {
    return NextResponse.json({ error: "Could not save vault item." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    if (!(await isAuthorizedAdmin(request, body?.pin))) {
      return unauthorizedAdminResponse();
    }
    const id = String(body?.id ?? "").trim();
    if (!id) {
      return NextResponse.json({ error: "Item id is required." }, { status: 400 });
    }

    const items = await getVaultItems();
    const next = items.filter((item) => item.id !== id);
    await writeJson("vault.json", next);
    return NextResponse.json({ ok: true, count: next.length });
  } catch {
    return NextResponse.json({ error: "Could not delete item." }, { status: 400 });
  }
}
