import { NextResponse } from "next/server";
import { getClickEvents, writeJson, type ClickEvent } from "@/lib/store";

const TRACKED_DESTINATIONS: Record<string, { label: string; destination: string }> = {
  "zintlr-weekly": {
    label: "Zintlr (Weekly Sponsor)",
    destination:
      "https://www.zintlr.com/?utm_source=gtmaxxing&utm_medium=weekly_sponsor&utm_campaign=weekly_slot",
  },
  "ekoslabs": {
    label: "Ekos Labs (Weekly Sponsor)",
    destination:
      "https://www.ekoslabs.com/?utm_source=gtmaxxing&utm_medium=weekly_sponsor&utm_campaign=launch_week",
  },
  "github-sponsors": {
    label: "GitHub Sponsors (Buy a Coffee)",
    destination: "https://github.com/sponsors/Himanshucosmos",
  },
  "clay": {
    label: "Clay (Enrichment)",
    destination: "https://www.clay.com/?utm_source=gtmaxxing",
  },
  "smartlead": {
    label: "Smartlead (Sequencer)",
    destination: "https://www.smartlead.ai/?utm_source=gtmaxxing",
  },
  "instantly": {
    label: "Instantly (Sequencer)",
    destination: "https://instantly.ai/?utm_source=gtmaxxing",
  },
  "n8n": {
    label: "n8n (Automation)",
    destination: "https://n8n.io/?utm_source=gtmaxxing",
  },
  "apollo": {
    label: "Apollo.io (Database)",
    destination: "https://www.apollo.io/?utm_source=gtmaxxing",
  },
  "millionverifier": {
    label: "MillionVerifier (Verification)",
    destination: "https://www.millionverifier.com/?utm_source=gtmaxxing",
  },
  "porkbun": {
    label: "Porkbun (Domains)",
    destination: "https://porkbun.com/?utm_source=gtmaxxing",
  },
  "hubspot": {
    label: "HubSpot (CRM)",
    destination: "https://www.hubspot.com/?utm_source=gtmaxxing",
  },
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = String(searchParams.get("slug") || "").trim().toLowerCase();
  const placement = String(searchParams.get("placement") || "site").trim().slice(0, 48);

  const entry = TRACKED_DESTINATIONS[slug];
  if (!entry) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  try {
    const events = await getClickEvents();
    const record: ClickEvent = {
      id: `clk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      slug,
      label: entry.label,
      destination: entry.destination,
      placement,
      clickedAt: new Date().toISOString(),
    };
    events.unshift(record);
    // Keep latest 5,000 events to stay lightweight in KV/JSON
    await writeJson("sponsor-clicks.json", events.slice(0, 5000));
  } catch {
    // Never block user redirect if analytics write fails
  }

  return NextResponse.redirect(entry.destination, { status: 302 });
}
