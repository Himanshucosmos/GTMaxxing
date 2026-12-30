import { NextResponse } from "next/server";
import { isAuthorizedAdmin, unauthorizedAdminResponse } from "@/lib/auth";
import { getLearnerNotes, writeJson, type LearnerNote } from "@/lib/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const wantAll = searchParams.get("all") === "1";

  if (wantAll) {
    if (!(await isAuthorizedAdmin(request))) {
      return unauthorizedAdminResponse();
    }
    const allNotes = await getLearnerNotes();
    return NextResponse.json({
      notes: allNotes,
      pendingCount: allNotes.filter((n) => !n.approved).length,
      approvedCount: allNotes.filter((n) => n.approved).length,
    });
  }

  const notes = (await getLearnerNotes()).filter((n) => n.approved);
  return NextResponse.json({
    count: notes.length,
    notes,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim().slice(0, 60);
    const rawHandle = String(body?.handle ?? "").trim().slice(0, 40);
    const handle = rawHandle ? (rawHandle.startsWith("@") ? rawHandle : `@${rawHandle}`) : "";
    const role = String(body?.role ?? "").trim().slice(0, 60);
    const quote = String(body?.quote ?? "").trim().slice(0, 220);

    if (!name || quote.length < 10) {
      return NextResponse.json(
        { error: "Please add your name and a short note (at least 10 characters)." },
        { status: 400 }
      );
    }

    const notes = await getLearnerNotes();
    const record: LearnerNote = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      handle,
      role: role || "GTM Learner",
      quote,
      approved: false,
      createdAt: new Date().toISOString(),
    };

    notes.unshift(record);
    await writeJson("learner-notes.json", notes.slice(0, 200));

    return NextResponse.json({
      ok: true,
      message: "Thanks! Your note was submitted and will appear on the wall once approved.",
    });
  } catch {
    return NextResponse.json({ error: "Could not save learner note." }, { status: 500 });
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
      return NextResponse.json({ error: "Invalid note moderation payload." }, { status: 400 });
    }

    const notes = await getLearnerNotes();
    const idx = notes.findIndex((n) => n.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Note not found." }, { status: 404 });
    }

    if (action === "approve") {
      notes[idx] = { ...notes[idx], approved: true };
    } else {
      notes.splice(idx, 1);
    }

    await writeJson("learner-notes.json", notes);
    return NextResponse.json({ ok: true, count: notes.length });
  } catch {
    return NextResponse.json({ error: "Failed to moderate note." }, { status: 500 });
  }
}
