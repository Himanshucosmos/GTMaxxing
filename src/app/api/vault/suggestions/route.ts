import { NextResponse } from "next/server";
import { isAuthorizedAdmin, unauthorizedAdminResponse } from "@/lib/auth";
import {
  getVaultItems,
  getVaultSuggestions,
  writeJson,
  type VaultItem,
  type VaultSuggestion,
} from "@/lib/store";

export async function GET(request: Request) {
  if (!(await isAuthorizedAdmin(request))) {
    return unauthorizedAdminResponse();
  }
  const suggestions = await getVaultSuggestions();
  return NextResponse.json({ count: suggestions.length, suggestions });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const title = String(body?.title ?? "").trim().slice(0, 140);
    const creatorName = String(body?.creatorName ?? "").trim().slice(0, 80);
    const handle = String(body?.handle ?? "").trim().slice(0, 60) || "@community";
    const rawUrl = String(body?.sourceUrl ?? "").trim().slice(0, 300);
    let safeUrl = "";
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        safeUrl = parsed.toString();
      }
    } catch {
      safeUrl = "";
    }
    const tldr = String(body?.tldr ?? "").trim().slice(0, 260);
    const submittedBy = String(body?.submittedBy ?? "Community Builder").trim().slice(0, 60);
    const category = (body?.category || "Cold Email") as VaultItem["category"];

    if (!title || !creatorName || !safeUrl || !tldr) {
      return NextResponse.json(
        { error: "Title, creator name, valid http/https URL, and short takeaway are required." },
        { status: 400 }
      );
    }

    const suggestions = await getVaultSuggestions();
    const suggestion: VaultSuggestion = {
      id: `sug-${Date.now()}`,
      title,
      creatorName,
      handle,
      sourceUrl: safeUrl,
      category,
      tldr,
      submittedBy,
      submittedAt: new Date().toISOString(),
    };
    suggestions.unshift(suggestion);
    await writeJson("vault-suggestions.json", suggestions);

    return NextResponse.json({ ok: true, suggestion });
  } catch {
    return NextResponse.json({ error: "Could not submit resource." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    if (!(await isAuthorizedAdmin(request, body?.pin))) {
      return unauthorizedAdminResponse();
    }

    const id = String(body?.id ?? "").trim();
    const action = String(body?.action ?? "").trim();
    if (!id || (action !== "approve" && action !== "dismiss")) {
      return NextResponse.json({ error: "Provide id and action (approve or dismiss)." }, { status: 400 });
    }

    const suggestions = await getVaultSuggestions();
    const target = suggestions.find((s) => s.id === id);
    if (!target) {
      return NextResponse.json({ error: "Suggestion not found." }, { status: 404 });
    }

    const remaining = suggestions.filter((s) => s.id !== id);
    await writeJson("vault-suggestions.json", remaining);

    if (action === "approve") {
      let platform: VaultItem["platform"] = "Article";
      if (target.sourceUrl.includes("youtube.com") || target.sourceUrl.includes("youtu.be")) {
        platform = "YouTube";
      } else if (target.sourceUrl.includes("x.com") || target.sourceUrl.includes("twitter.com")) {
        platform = "X";
      }

      const newVaultItem: VaultItem = {
        id: `vault-comm-${Date.now()}`,
        creatorName: target.creatorName,
        platform,
        handle: target.handle,
        sourceUrl: target.sourceUrl,
        specialty: `Community Pick (via ${target.submittedBy})`,
        title: target.title,
        category: target.category,
        difficulty: "Beginner",
        tldr: target.tldr,
        keyPlaybook: [
          target.tldr,
          `Open the original resource by ${target.creatorName} (${target.handle}) for the full breakdown.`,
          "Apply one step to a 25-account pilot list and measure replies before scaling.",
        ],
        toolsMentioned: ["GTM Stack"],
        addedAt: new Date().toISOString(),
      };

      const items = await getVaultItems();
      items.unshift(newVaultItem);
      await writeJson("vault.json", items);
    }

    return NextResponse.json({ ok: true, remainingCount: remaining.length });
  } catch {
    return NextResponse.json({ error: "Could not process suggestion." }, { status: 400 });
  }
}
