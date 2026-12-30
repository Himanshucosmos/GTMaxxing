import { NextResponse } from "next/server";
import { getRuntimeSecret } from "@/lib/cloudflare";
import { getSponsorInquiries, writeJson, type SponsorInquiry } from "@/lib/store";

const SLOT_CATALOG: Record<
  string,
  {
    label: string;
    amountUsd: number;
    envKey:
      | "DODO_PRODUCT_WEEKLY_SPOTLIGHT"
      | "DODO_PRODUCT_NEWSLETTER_ISSUE"
      | "DODO_PRODUCT_TOOL_SPONSOR";
  }
> = {
  "weekly-spotlight": {
    label: "Weekly Site Sponsor (7 Days · 1 of 5 Slots)",
    amountUsd: 20,
    envKey: "DODO_PRODUCT_WEEKLY_SPOTLIGHT",
  },
  "slot-02": {
    label: "Weekly Site Sponsor · Slot #02 (7 Days)",
    amountUsd: 20,
    envKey: "DODO_PRODUCT_WEEKLY_SPOTLIGHT",
  },
  "slot-03": {
    label: "Weekly Site Sponsor · Slot #03 (7 Days)",
    amountUsd: 20,
    envKey: "DODO_PRODUCT_WEEKLY_SPOTLIGHT",
  },
  "slot-04": {
    label: "Weekly Site Sponsor · Slot #04 (7 Days)",
    amountUsd: 20,
    envKey: "DODO_PRODUCT_WEEKLY_SPOTLIGHT",
  },
  "slot-05": {
    label: "Weekly Site Sponsor · Slot #05 (7 Days)",
    amountUsd: 20,
    envKey: "DODO_PRODUCT_WEEKLY_SPOTLIGHT",
  },
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const company = String(body?.company ?? "").trim().slice(0, 80);
    const email = String(body?.email ?? "").trim().toLowerCase();
    const website = String(body?.website ?? "").trim().slice(0, 160);
    const slotId = String(body?.slotId ?? "weekly-spotlight").trim();
    const weekLabel = String(body?.weekLabel ?? "Next Available Week").trim().slice(0, 60);

    if (!company || !email.includes("@")) {
      return NextResponse.json(
        { error: "Company name and valid work email are required." },
        { status: 400 }
      );
    }

    const pkg = SLOT_CATALOG[slotId] ?? SLOT_CATALOG["weekly-spotlight"];
    const apiKey = await getRuntimeSecret("DODO_PAYMENTS_API_KEY");
    const productId = await getRuntimeSecret(pkg.envKey);
    const dodoEnv = await getRuntimeSecret("DODO_PAYMENTS_ENV");
    const siteUrl = (await getRuntimeSecret("NEXT_PUBLIC_SITE_URL", "https://gtmaxxing.org")).replace(
      /\/+$/,
      ""
    );

    const inquiries = await getSponsorInquiries();
    const recordId = `sp-${Date.now()}`;

    // If Dodo Payments API key + Product ID are configured, create a live hosted checkout session
    if (apiKey && productId) {
      const isTest = dodoEnv === "test" || apiKey.startsWith("dodo_test_");
      const endpoint = isTest
        ? "https://test.dodopayments.com/checkouts"
        : "https://live.dodopayments.com/checkouts";

      const dodoRes = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_cart: [{ product_id: productId, quantity: 1 }],
          customer: {
            email,
            name: company,
          },
          metadata: {
            record_id: recordId,
            company,
            website,
            slot_id: slotId,
            week_label: weekLabel,
          },
          return_url: `${siteUrl}/sponsors?checkout=success&slot=${encodeURIComponent(weekLabel)}`,
        }),
      });

      if (dodoRes.ok) {
        const session = (await dodoRes.json()) as {
          session_id?: string;
          checkout_url?: string;
        };

        const pendingRecord: SponsorInquiry = {
          id: recordId,
          company,
          email,
          website,
          slot: `${pkg.label} (${weekLabel})`,
          amountUsd: pkg.amountUsd,
          paymentStatus: "pending-checkout",
          dodoSessionId: session.session_id,
          createdAt: new Date().toISOString(),
        };
        inquiries.unshift(pendingRecord);
        await writeJson("sponsor-inquiries.json", inquiries);

        return NextResponse.json({
          ok: true,
          mode: "dodo-live",
          checkoutUrl: session.checkout_url,
          sessionId: session.session_id,
        });
      }
    }

    // Graceful fallback before Dodo API key/products are added: save reservation inquiry in KV
    const inquiry: SponsorInquiry = {
      id: recordId,
      company,
      email,
      website,
      slot: `${pkg.label} (${weekLabel})`,
      amountUsd: pkg.amountUsd,
      paymentStatus: "inquiry",
      createdAt: new Date().toISOString(),
    };
    inquiries.unshift(inquiry);
    await writeJson("sponsor-inquiries.json", inquiries);

    return NextResponse.json({
      ok: true,
      mode: "inquiry-fallback",
      inquiry,
      note: "Reservation saved! We will send your Dodo Payments invoice link to your work email right away.",
    });
  } catch {
    return NextResponse.json(
      { error: "Could not initialize sponsor checkout." },
      { status: 500 }
    );
  }
}
