import { NextResponse } from "next/server";
import { isAuthorizedAdmin, unauthorizedAdminResponse } from "@/lib/auth";
import { getSubscribers, writeJson } from "@/lib/store";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET(request: Request) {
  if (!(await isAuthorizedAdmin(request))) {
    return unauthorizedAdminResponse();
  }
  const subscribers = await getSubscribers();
  return NextResponse.json({
    count: subscribers.length,
    subscribers,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const source = String(body?.source ?? "website").trim();

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const subscribers = await getSubscribers();
    const exists = subscribers.some((s) => s.email === email);

    if (!exists) {
      subscribers.unshift({
        email,
        subscribedAt: new Date().toISOString(),
        source,
      });
      await writeJson("subscribers.json", subscribers);
    }

    return NextResponse.json({
      ok: true,
      alreadySubscribed: exists,
      count: subscribers.length,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
