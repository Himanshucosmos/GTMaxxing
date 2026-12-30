"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, ShieldCheck } from "lucide-react";

const CONTACT_EMAIL = "himanshu.cosmos9@gmail.com";

const WEEKLY_SLOTS = [
  {
    id: "slot-01",
    number: "SLOT 01",
    status: "booked" as const,
    sponsorName: "Zintlr",
    note: "Data enrichment & sales intelligence",
    logo: "/sponsors/zintlr.png",
    href: "/api/go?slug=zintlr-weekly&placement=sponsors-wall",
  },
  {
    id: "slot-02",
    number: "SLOT 02",
    status: "booked" as const,
    sponsorName: "Ekos Labs",
    note: "AI-native GTM systems & agentic workflows",
    logo: "/sponsors/ekoslabs.png",
    href: "/api/go?slug=ekoslabs&placement=sponsors-wall",
  },
  {
    id: "slot-03",
    number: "SLOT 03",
    status: "open" as const,
    sponsorName: "Open Spot",
    note: "Sponsor your company here for 7 days",
    logo: null as string | null,
    href: null as string | null,
  },
  {
    id: "slot-04",
    number: "SLOT 04",
    status: "open" as const,
    sponsorName: "Open Spot",
    note: "Sponsor your company here for 7 days",
    logo: null as string | null,
    href: null as string | null,
  },
  {
    id: "slot-05",
    number: "SLOT 05",
    status: "open" as const,
    sponsorName: "Open Spot",
    note: "Sponsor your company here for 7 days",
    logo: null as string | null,
    href: null as string | null,
  },
  {
    id: "slot-06",
    number: "SLOT 06",
    status: "open" as const,
    sponsorName: "Open Spot",
    note: "Sponsor your company here for 7 days",
    logo: null as string | null,
    href: null as string | null,
  },
  {
    id: "slot-07",
    number: "SLOT 07",
    status: "open" as const,
    sponsorName: "Open Spot",
    note: "Sponsor your company here for 7 days",
    logo: null as string | null,
    href: null as string | null,
  },
  {
    id: "slot-08",
    number: "SLOT 08",
    status: "open" as const,
    sponsorName: "Open Spot",
    note: "Sponsor your company here for 7 days",
    logo: null as string | null,
    href: null as string | null,
  },
  {
    id: "slot-09",
    number: "SLOT 09",
    status: "open" as const,
    sponsorName: "Open Spot",
    note: "Sponsor your company here for 7 days",
    logo: null as string | null,
    href: null as string | null,
  },
  {
    id: "slot-10",
    number: "SLOT 10",
    status: "open" as const,
    sponsorName: "Open Spot",
    note: "Sponsor your company here for 7 days",
    logo: null as string | null,
    href: null as string | null,
  },
];

const INCLUDED = [
  "7 full days featured on the homepage sponsor wall with your logo & link",
  "Verified outbound click report from /api/go at week's end",
  "Open to anyone: SaaS tools, solo founders, agencies, or creators",
  "Zero approval hoops: claim your tile and go live fast",
];

export default function SponsorsPage() {
  const [slotId, setSlotId] = useState("slot-03");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "sent" | "error">("idle");
  const [resultNote, setResultNote] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [checkoutSuccessSlot, setCheckoutSuccessSlot] = useState<string | null>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("checkout") === "success") {
        setCheckoutSuccessSlot(params.get("slot") || "your weekly slot");
      }
      const requestedSlot = params.get("slot");
      if (
        requestedSlot &&
        WEEKLY_SLOTS.some((s) => s.id === requestedSlot && s.status === "open")
      ) {
        setSlotId(requestedSlot);
      }
    } catch {
      // ignore
    }
  }, []);

  const selectedSlot = WEEKLY_SLOTS.find((s) => s.id === slotId) ?? WEEKLY_SLOTS[2];
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Sponsor GTMaxxing: Weekly Site Sponsor ($20 / week · ${selectedSlot.number})`
  )}&body=${encodeURIComponent(
    `Hey Himanshu,\n\nI want to grab ${selectedSlot.number} as a Weekly Site Sponsor ($20 / week) on GTMaxxing.\n\nName / Brand: \nWebsite Link: \n1-Line Pitch: \n`
  )}`;

  const copyEmail = () => {
    try {
      navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleReserve = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) return;
    setStatus("saving");
    setResultNote("");
    try {
      const res = await fetch("/api/sponsors/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company,
          email,
          website,
          slotId,
          weekLabel: `This Week · ${selectedSlot.number}`,
        }),
      });
      const data = await res.json();
      if (res.ok && data.mode === "dodo-live" && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      if (res.ok) {
        setStatus("sent");
        setResultNote(
          `Held ${selectedSlot.number} for you! Himanshu will reply from ${CONTACT_EMAIL} with your $20 payment link to go live.`
        );
      } else {
        setStatus("error");
        setResultNote(data.error || "Could not reserve slot.");
      }
    } catch {
      setStatus("error");
      setResultNote(`Could not connect. Email ${CONTACT_EMAIL} directly.`);
    }
  };

  return (
    <div className="orgo-container py-12">
      {checkoutSuccessSlot && (
        <div className="mb-8 flex items-center gap-3 border border-[#0038c8] bg-[#eef3ff] p-4 text-[13px] text-[#09090b] dark:border-[#3b82f6] dark:bg-[#0f172a] dark:text-white">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
          <span>
            Payment confirmed for <strong>{checkoutSuccessSlot}</strong>. Send your logo and link to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#0038c8] underline">
              {CONTACT_EMAIL}
            </a>{" "}
            and we will put you live today.
          </span>
        </div>
      )}

      {/* SIMPLE HEADER + 1-CLICK DIRECT EMAIL */}
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#e4e4e7] pb-6 dark:border-[#1e293b]">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
            <span className="h-1.5 w-1.5 bg-[#0038c8] dark:bg-[#60a5fa]" />
            <span>10 Weekly Slots · $20 Flat · Open to Anyone</span>
          </div>
          <h1 className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
            Weekly Site Sponsor: $20 / week.
          </h1>
          <p className="mt-2.5 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
            One flat price. 10 rotating sponsor tiles every week. Open to any SaaS product, solo
            founder, agency, or creator. Zero approval hoops.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={mailtoHref}
            className="inline-flex h-10 items-center gap-2 bg-[#0038c8] px-4 text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb]"
          >
            <Mail className="h-4 w-4" />
            Email {CONTACT_EMAIL}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-10 items-center gap-1.5 border border-[#e4e4e7] bg-white px-3.5 font-mono text-[12px] text-[#09090b] hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-white"
          >
            {copiedEmail ? <Check className="h-3.5 w-3.5 text-[#0038c8]" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedEmail ? "Copied" : "Copy Email"}
          </button>
        </div>
      </div>

      {/* CLEAN 2-COLUMN SPLIT: 5 WEEKLY SLOTS BOARD (LEFT) + INSTANT CLAIM CARD (RIGHT) */}
      <div id="apply" className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:col-span-7">
          {/* WHAT EVERY $20 SLOT INCLUDES */}
          <div className="border border-[#0038c8] bg-[#eef3ff]/65 p-5 dark:border-[#2563eb] dark:bg-[#0f172a]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                EVERY WEEKLY SITE SPONSOR SLOT INCLUDES
              </span>
              <div>
                <span className="font-mono text-2xl font-semibold text-[#09090b] tabular-nums dark:text-white">
                  $20
                </span>
                <span className="ml-1 font-mono text-[11px] text-[#52525b] dark:text-[#94a3b8]">
                  / 7 days
                </span>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5">
              {INCLUDED.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2 text-[13px] leading-[19px] text-[#27272a] dark:text-[#cbd5e1]"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* LIVE 10-SLOT WEEKLY WALL */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                1. Pick an open slot (8 of 10 available this week)
              </p>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                Rotates every Monday
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {WEEKLY_SLOTS.map((slot) => {
                const isBooked = slot.status === "booked";
                const active = slotId === slot.id;

                if (isBooked && slot.href) {
                  return (
                    <a
                      key={slot.id}
                      href={slot.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between gap-4 border border-[#e4e4e7] bg-[#fafafa] px-4 py-3.5 text-left transition-colors duration-75 hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#050914]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="bg-[#e4e4e7] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#52525b] dark:bg-[#1e293b] dark:text-[#94a3b8]">
                          {slot.number}
                        </span>
                        {slot.logo && (
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#c7d8ff] bg-white p-1 dark:border-[#1e3a8a]">
                            <img
                              src={slot.logo}
                              alt={`${slot.sponsorName} symbol`}
                              width={22}
                              height={22}
                              className="h-5 w-5 object-contain"
                            />
                          </span>
                        )}
                        <div>
                          <p className="text-[14px] font-medium text-[#09090b] dark:text-white">
                            {slot.sponsorName}
                          </p>
                          <p className="text-[12px] text-[#52525b] dark:text-[#94a3b8]">
                            {slot.note}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold text-[#71717a]">
                        BOOKED
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  );
                }

                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => {
                      setSlotId(slot.id);
                      setStatus("idle");
                    }}
                    className={`flex w-full items-center justify-between gap-4 border px-4 py-3.5 text-left transition-colors duration-75 ${
                      active
                        ? "border-[#0038c8] bg-[#eef3ff]/80 dark:border-[#3b82f6] dark:bg-[#0f172a]"
                        : "border-[#e4e4e7] bg-white hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          active
                            ? "bg-[#0038c8] text-white dark:bg-[#2563eb]"
                            : "border border-[#c7d8ff] bg-[#eef3ff] text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]"
                        }`}
                      >
                        {slot.number}
                      </span>
                      <div>
                        <p className="text-[14px] font-medium text-[#09090b] dark:text-white">
                          {slot.sponsorName}
                        </p>
                        <p className="text-[12px] text-[#52525b] dark:text-[#94a3b8]">{slot.note}</p>
                      </div>
                    </div>

                    <span className="shrink-0 font-mono text-[12px] font-semibold text-[#0038c8] dark:text-[#60a5fa]">
                      $20 / wk
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* INSTANT CLAIM CARD */}
        <div className="border border-[#0038c8] bg-white p-6 dark:border-[#2563eb] dark:bg-[#0b1120] lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
            2. Claim {selectedSlot.number} ($20 / week)
          </p>
          <h2 className="mt-1 text-[18px] font-medium text-[#09090b] dark:text-white">
            Weekly Site Sponsor ($20)
          </h2>
          <p className="mt-1 text-[12px] leading-[18px] text-[#52525b] dark:text-[#94a3b8]">
            Takes 5 seconds. Drop your brand + email, or email directly.
          </p>

          {status === "sent" ? (
            <div className="mt-5 space-y-3 border border-[#c7d8ff] bg-[#eef3ff] p-4 text-[13px] text-[#09090b] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-white">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
                <span>
                  <strong>{company}</strong>: {resultNote}
                </span>
              </div>
              <a
                href={mailtoHref}
                className="inline-flex h-9 items-center gap-1.5 bg-[#0038c8] px-3.5 text-[12px] font-medium text-white hover:bg-[#002999]"
              >
                <Mail className="h-3.5 w-3.5" />
                Send Logo &amp; Link Now -&gt;
              </a>
            </div>
          ) : (
            <form onSubmit={handleReserve} className="mt-5 space-y-4">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Your Name or Brand
                </span>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Your name, startup, or agency"
                  className="mt-1 w-full border border-[#e4e4e7] px-3 py-2.5 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Your Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1 w-full border border-[#e4e4e7] px-3 py-2.5 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Website or X Profile (Optional)
                </span>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourproduct.com"
                  className="mt-1 w-full border border-[#e4e4e7] px-3 py-2.5 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                />
              </label>

              <button
                type="submit"
                disabled={status === "saving"}
                className="inline-flex h-11 w-full items-center justify-center bg-[#0038c8] px-4 text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.98] hover:bg-[#002999] disabled:opacity-60 dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8]"
              >
                {status === "saving" ? "Holding Slot..." : `Claim ${selectedSlot.number} ($20 / wk) ->`}
              </button>

              <div className="border-t border-[#e4e4e7] pt-3 text-center text-[12px] text-[#52525b] dark:border-[#1e293b] dark:text-[#94a3b8]">
                Skip the form and email directly:{" "}
                <a
                  href={mailtoHref}
                  className="font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              {status === "error" && (
                <p className="font-mono text-[11px] text-red-500">{resultNote}</p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* COMPACT 1-ROW POLICY STRIP */}
      <div
        id="editorial-policy"
        className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-[#e4e4e7] bg-white px-5 py-4 text-[12px] text-[#52525b] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]"
      >
        <div className="flex items-center gap-2 font-medium text-[#09090b] dark:text-white">
          <ShieldCheck className="h-4 w-4 text-[#0038c8] dark:text-[#60a5fa]" />
          <span>Simple Rules:</span>
        </div>
        <span>Anyone can sponsor</span>
        <span>·</span>
        <span>5 slots per week at $20 flat</span>
        <span>·</span>
        <span>Verified /api/go click report</span>
        <span>·</span>
        <span>{CONTACT_EMAIL}</span>
      </div>
    </div>
  );
}
