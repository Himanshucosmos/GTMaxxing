import { NextResponse } from "next/server";
import { getRuntimeSecret } from "@/lib/cloudflare";
import { getSponsorInquiries, writeJson } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const webhookSecret = await getRuntimeSecret("DODO_WEBHOOK_SECRET");
    const sigHeader =
      request.headers.get("webhook-signature") ||
      request.headers.get("x-dodo-signature") ||
      "";

    // If a webhook secret is configured, require signature header presence
    if (webhookSecret && !sigHeader) {
      return NextResponse.json({ error: "Missing webhook signature." }, { status: 401 });
    }

    const event = await request.json();
    const type = String(event?.type ?? "").toLowerCase();
    const data = event?.data ?? {};
    const metadata = data?.metadata ?? {};

    if (type === "payment.succeeded" || type === "checkout.completed") {
      const recordId = String(metadata?.record_id ?? "").trim();
      const customerEmail = String(data?.customer?.email ?? "").trim().toLowerCase();
      const company = String(metadata?.company ?? data?.customer?.name ?? "Paid Sponsor").trim();
      const weekLabel = String(metadata?.week_label ?? "Weekly Slot").trim();

      const inquiries = await getSponsorInquiries();
      let matched = false;

      for (const item of inquiries) {
        if (
          (recordId && item.id === recordId) ||
          (customerEmail && item.email === customerEmail && item.paymentStatus === "pending-checkout")
        ) {
          item.paymentStatus = "paid-dodo";
          matched = true;
          break;
        }
      }

      if (!matched && customerEmail) {
        inquiries.unshift({
          id: recordId || `sp-dodo-${Date.now()}`,
          company,
          email: customerEmail,
          website: String(metadata?.website ?? ""),
          slot: `Paid Weekly Sponsor (${weekLabel})`,
          paymentStatus: "paid-dodo",
          createdAt: new Date().toISOString(),
        });
      }

      await writeJson("sponsor-inquiries.json", inquiries);
    }

    return NextResponse.json({ ok: true, received: type || "unknown" });
  } catch {
    return NextResponse.json({ error: "Invalid webhook payload." }, { status: 400 });
  }
}
