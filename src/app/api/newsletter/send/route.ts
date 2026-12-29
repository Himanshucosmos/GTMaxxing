import { NextResponse } from "next/server";
import { isAuthorizedAdmin, unauthorizedAdminResponse } from "@/lib/auth";
import { getRuntimeSecret } from "@/lib/cloudflare";
import { getBroadcastLogs, getSubscribers, writeJson, type BroadcastLog } from "@/lib/store";

export async function GET(request: Request) {
  if (!(await isAuthorizedAdmin(request))) {
    return unauthorizedAdminResponse();
  }
  const broadcasts = await getBroadcastLogs();
  const apiKey = await getRuntimeSecret("RESEND_API_KEY");
  return NextResponse.json({
    broadcasts,
    resendConfigured: Boolean(apiKey),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!(await isAuthorizedAdmin(request, body?.pin))) {
      return unauthorizedAdminResponse();
    }

    const subject = String(body?.subject ?? "").trim();
    const content = String(body?.body ?? "").trim();

    if (!subject || !content) {
      return NextResponse.json(
        { error: "Subject and email body are required." },
        { status: 400 }
      );
    }

    const subscribers = await getSubscribers();
    const apiKey = await getRuntimeSecret("RESEND_API_KEY");
    const fromEmail = await getRuntimeSecret(
      "NEWSLETTER_FROM_EMAIL",
      "GTMaxxing <onboarding@resend.dev>"
    );

    let mode: "resend-live" | "dry-run" = "dry-run";
    let delivered = 0;

    if (apiKey && subscribers.length > 0) {
      mode = "resend-live";
      for (const sub of subscribers) {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [sub.email],
            subject,
            text: content,
          }),
        });
        if (res.ok) delivered += 1;
      }
    }

    const logs = await getBroadcastLogs();
    const record: BroadcastLog = {
      id: `bc-${Date.now()}`,
      subject,
      body: content,
      recipientCount: subscribers.length,
      mode,
      sentAt: new Date().toISOString(),
    };
    logs.unshift(record);
    await writeJson("broadcasts.json", logs);

    return NextResponse.json({
      ok: true,
      mode,
      recipientCount: subscribers.length,
      delivered: mode === "resend-live" ? delivered : subscribers.length,
      note:
        mode === "dry-run"
          ? "Logged in dry-run mode. Run wrangler secret put RESEND_API_KEY to deliver live emails automatically."
          : `Sent live via Resend to ${delivered}/${subscribers.length} subscribers.`,
    });
  } catch {
    return NextResponse.json({ error: "Failed to process broadcast." }, { status: 500 });
  }
}
