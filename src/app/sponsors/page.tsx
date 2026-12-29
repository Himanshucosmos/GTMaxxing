"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, ShieldCheck } from "lucide-react";

const PACKAGES = [
  {
    id: "weekly-spotlight",
    tag: "MOST POPULAR · 7 DAYS",
    title: "Weekly Site Sponsor",
    price: "$499",
    unit: "/ week",
    points: [
      "Top rotating sponsor bar across homepage, tools, and curriculum",
      "Verified outbound click report from /api/go at week's end",
      "Mention in that week's changelog & newsletter dispatch",
    ],
  },
  {
    id: "tool-sponsor",
    tag: "HIGH INTENT · 7 DAYS",
    title: "Interactive Tool Co-Sponsor",
    price: "$349",
    unit: "/ week",
    points: [
      "Placed directly beneath our Funnel, Linter, Infra, or Stack Picker tools",
      "Ideal for data, sequencer, warmup, or automation tools",
      "Verified click count report included",
    ],
  },
  {
    id: "newsletter-issue",
    tag: "DIRECT INBOX · 1 ISSUE",
    title: "Newsletter & Vault Issue",
    price: "$249",
    unit: "/ issue",
    points: [
      "Top featured sponsor block in our weekly GTM operator email",
      "Direct tracked link to your product or free trial",
      "Zero competing sponsors in the same issue",
    ],
  },
];

export default function SponsorsPage() {
  const [slotId, setSlotId] = useState("weekly-spotlight");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [weekLabel, setWeekLabel] = useState("Launch Week (Next Open Monday)");
  const [status, setStatus] = useState<"idle" | "saving" | "sent" | "error">("idle");
  const [resultNote, setResultNote] = useState("");
  const [checkoutSuccessSlot, setCheckoutSuccessSlot] = useState<string | null>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("checkout") === "success") {
        setCheckoutSuccessSlot(params.get("slot") || "your weekly slot");
      }
    } catch {
      // ignore
    }
  }, []);

  const selectedPkg = PACKAGES.find((p) => p.id === slotId) ?? PACKAGES[0];

  const handleReserve = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) return;
    setStatus("saving");
    setResultNote("");
    try {
      const res = await fetch("/api/sponsors/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company, email, slotId, weekLabel }),
      });
      const data = await res.json();
      if (res.ok && data.mode === "dodo-live" && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      if (res.ok) {
        setStatus("sent");
        setResultNote(
          "Slot reserved! We will confirm availability and email your invoice link within 2 hours."
        );
      } else {
        setStatus("error");
        setResultNote(data.error || "Could not reserve slot.");
      }
    } catch {
      setStatus("error");
      setResultNote("Could not connect. Please try again.");
    }
  };

  return (
    <div className="orgo-container py-12">
      {checkoutSuccessSlot && (
        <div className="mb-8 flex items-center gap-3 border border-[#0038c8] bg-[#eef3ff] p-4 text-[13px] text-[#09090b] dark:border-[#3b82f6] dark:bg-[#0f172a] dark:text-white">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
          <span>
            Payment confirmed for <strong>{checkoutSuccessSlot}</strong>. We will email your creative
            onboarding link shortly.
          </span>
        </div>
      )}

      {/* SIMPLE HEADER */}
      <div className="max-w-2xl border-b border-[#e4e4e7] pb-6 dark:border-[#1e293b]">
        <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
          <span className="h-1.5 w-1.5 bg-[#0038c8] dark:bg-[#60a5fa]" />
          <span>1 Sponsor Per Week · Rotates Every Monday</span>
        </div>
        <h1 className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
          Sponsor GTMaxxing for a week.
        </h1>
        <p className="mt-2.5 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Put your product in front of GTM engineers, RevOps teams, and founders picking their stack.
          No permanent ad clutter, explicit sponsor labeling, and verified click proof.
        </p>
      </div>

      {/* CLEAN 2-COLUMN SPLIT: PICK PACKAGE (LEFT) + RESERVE FORM (RIGHT) */}
      <div id="apply" className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-3 lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
            1. Pick a weekly package
          </p>
          {PACKAGES.map((pkg) => {
            const active = slotId === pkg.id;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => {
                  setSlotId(pkg.id);
                  setStatus("idle");
                }}
                className={`block w-full border p-5 text-left transition-colors duration-75 ${
                  active
                    ? "border-[#0038c8] bg-[#eef3ff]/75 dark:border-[#3b82f6] dark:bg-[#0f172a]"
                    : "border-[#e4e4e7] bg-white hover:border-[#0038c8]/50 dark:border-[#1e293b] dark:bg-[#0b1120]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                      {pkg.tag}
                    </span>
                    <h2 className="mt-1 text-[17px] font-medium text-[#09090b] dark:text-white">
                      {pkg.title}
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-2xl font-semibold text-[#09090b] tabular-nums dark:text-white">
                      {pkg.price}
                    </span>
                    <span className="ml-1 font-mono text-[11px] text-[#71717a]">{pkg.unit}</span>
                  </div>
                </div>

                <ul className="mt-3 space-y-1.5">
                  {pkg.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-[13px] leading-[19px] text-[#52525b] dark:text-[#94a3b8]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* MINIMAL 3-FIELD RESERVATION CARD */}
        <div className="border border-[#0038c8] bg-white p-6 dark:border-[#2563eb] dark:bg-[#0b1120] lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
            2. Reserve your week
          </p>
          <h2 className="mt-1 text-[18px] font-medium text-[#09090b] dark:text-white">
            {selectedPkg.title} ({selectedPkg.price})
          </h2>
          <p className="mt-1 text-[12px] leading-[18px] text-[#52525b] dark:text-[#94a3b8]">
            Takes 15 seconds. No upfront commitment until we confirm your target Monday.
          </p>

          {status === "sent" ? (
            <div className="mt-5 flex items-start gap-2.5 border border-[#c7d8ff] bg-[#eef3ff] p-4 text-[13px] text-[#09090b] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-white">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
              <span>
                <strong>{company}</strong> ({weekLabel}): {resultNote}
              </span>
            </div>
          ) : (
            <form onSubmit={handleReserve} className="mt-5 space-y-4">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Company Name
                </span>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Clay, Smartlead, Attio"
                  className="mt-1 w-full border border-[#e4e4e7] px-3 py-2.5 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Work Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1 w-full border border-[#e4e4e7] px-3 py-2.5 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Preferred Week
                </span>
                <select
                  value={weekLabel}
                  onChange={(e) => setWeekLabel(e.target.value)}
                  className="mt-1 w-full border border-[#e4e4e7] px-3 py-2.5 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                >
                  <option>Launch Week (Next Open Monday)</option>
                  <option>Week +2</option>
                  <option>Week +3</option>
                  <option>Flexible / First Open Slot</option>
                </select>
              </label>

              <button
                type="submit"
                disabled={status === "saving"}
                className="inline-flex h-11 w-full items-center justify-center bg-[#0038c8] px-4 text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.98] hover:bg-[#002999] disabled:opacity-60 dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8]"
              >
                {status === "saving" ? "Reserving..." : `Reserve ${selectedPkg.title} ->`}
              </button>

              {status === "error" && (
                <p className="font-mono text-[11px] text-red-500">{resultNote}</p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* COMPACT 1-ROW EDITORIAL & BILLING POLICY */}
      <div
        id="editorial-policy"
        className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-[#e4e4e7] bg-white px-5 py-4 text-[12px] text-[#52525b] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]"
      >
        <div className="flex items-center gap-2 font-medium text-[#09090b] dark:text-white">
          <ShieldCheck className="h-4 w-4 text-[#0038c8] dark:text-[#60a5fa]" />
          <span>Editorial Policy:</span>
        </div>
        <span>Explicit sponsor labels</span>
        <span>·</span>
        <span>Zero editorial control over lessons</span>
        <span>·</span>
        <span>Non-sponsor alternatives listed in every category</span>
        <span>·</span>
        <span>Global invoicing via Dodo Payments</span>
      </div>
    </div>
  );
}
