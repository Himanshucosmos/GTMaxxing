import { NextResponse } from "next/server";
import { isAuthorizedAdmin, unauthorizedAdminResponse } from "@/lib/auth";
import { getSponsorInquiries, writeJson, type SponsorInquiry } from "@/lib/store";

export async function GET(request: Request) {
  if (!(await isAuthorizedAdmin(request))) {
    return unauthorizedAdminResponse();
  }
  const inquiries = await getSponsorInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const company = String(body?.company ?? "").trim();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const slot = String(body?.slot ?? "Weekly Spotlight").trim();

    if (!company || !email.includes("@")) {
      return NextResponse.json(
        { error: "Company name and valid work email are required." },
        { status: 400 }
      );
    }

    const inquiries = await getSponsorInquiries();
    const inquiry: SponsorInquiry = {
      id: `sp-${Date.now()}`,
      company,
      email,
      slot,
      createdAt: new Date().toISOString(),
    };
    inquiries.unshift(inquiry);
    await writeJson("sponsor-inquiries.json", inquiries);

    return NextResponse.json({ ok: true, inquiry });
  } catch {
    return NextResponse.json({ error: "Could not submit sponsor inquiry." }, { status: 400 });
  }
}
