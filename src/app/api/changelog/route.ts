import { NextResponse } from "next/server";
import { isAuthorizedAdmin, unauthorizedAdminResponse } from "@/lib/auth";
import { getChangelogEntries, writeJson, type ChangelogEntry } from "@/lib/store";

export async function GET() {
  const entries = await getChangelogEntries();
  return NextResponse.json({ entries });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!(await isAuthorizedAdmin(request, body?.pin))) {
      return unauthorizedAdminResponse();
    }
    const version = String(body?.version ?? "").trim();
    const date = String(body?.date ?? "").trim() || "Dec 2026";
    const rawItems = Array.isArray(body?.items)
      ? body.items
      : String(body?.items ?? "")
          .split("\n")
          .map((s: string) => s.trim())
          .filter(Boolean);

    if (!version || rawItems.length === 0) {
      return NextResponse.json(
        { error: "Version title and at least one changelog bullet are required." },
        { status: 400 }
      );
    }

    const entries = await getChangelogEntries();
    const entry: ChangelogEntry = {
      id: `cl-${Date.now()}`,
      date,
      version,
      items: rawItems,
      createdAt: new Date().toISOString(),
    };

    entries.unshift(entry);
    await writeJson("changelog.json", entries);

    return NextResponse.json({ ok: true, entry, entries });
  } catch {
    return NextResponse.json({ error: "Could not save changelog entry." }, { status: 400 });
  }
}
