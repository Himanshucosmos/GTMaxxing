"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, Copy, Mail, ShieldCheck } from "lucide-react";

const CONTACT_EMAIL = "himanshu.cosmos9@gmail.com";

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
      "Featured mention in that week's changelog & newsletter",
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
      "Great for any SaaS tool, agency, newsletter, or GTM offer",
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
      "Direct tracked link to your product, service, or profile",
      "Zero competing sponsors in the same issue",
    ],
  },
];

export default function SponsorsPage() {
  const [slotId, setSlotId] = useState("weekly-spotlight");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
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
    } catch {
      // ignore
    }
  }, []);

  const selectedPkg = PACKAGES.find((p) => p.id === slotId) ?? PACKAGES[0];
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Sponsor GTMaxxing: ${selectedPkg.title} (${selectedPkg.price})`
  )}&body=${encodeURIComponent(
    `Hey Himanshu,\n\nI want to book the ${selectedPkg.title} (${selectedPkg.price}) on GTMaxxing.\n\nName / Brand: \nWebsite Link: \nPreferred Week: Next Open Monday\n`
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
          slotId,
          weekLabel: "Next Open Monday",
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
          `Reserved! Himanshu will reply from ${CONTACT_EMAIL} within 2 hours to confirm your Monday slot.`
        );
      } else {
        setStatus("error");
        setResultNote(data.error || "Could not reserve slot.");
      }
    } catch {
      setStatus("error");
      setResultNote("Could not connect. Email himanshu.cosmos9@gmail.com directly.");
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
            and we will put you live.
          </span>
        </div>
      )}

      {/* SIMPLE HEADER + 1-CLICK DIRECT EMAIL */}
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#e4e4e7] pb-6 dark:border-[#1e293b]">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
            <span className="h-1.5 w-1.5 bg-[#0038c8] dark:bg-[#60a5fa]" />
            <span>Open to Anyone · 1 Sponsor Per Week</span>
          </div>
          <h1 className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
            Sponsor GTMaxxing for a week.
          </h1>
          <p className="mt-2.5 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
            Open to any SaaS product, agency, solo founder, creator, or newsletter. Zero approval
            hoops. Pick a slot below or email directly in 1 click.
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

      {/* CLEAN 2-COLUMN SPLIT: PICK PACKAGE (LEFT) + 2-FIELD INSTANT BOOKING (RIGHT) */}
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

        {/* 2-FIELD INSTANT BOOKING CARD + 1-CLICK MAILTO */}
        <div className="border border-[#0038c8] bg-white p-6 dark:border-[#2563eb] dark:bg-[#0b1120] lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
            2. Lock your slot (5 seconds)
          </p>
          <h2 className="mt-1 text-[18px] font-medium text-[#09090b] dark:text-white">
            {selectedPkg.title} ({selectedPkg.price})
          </h2>
          <p className="mt-1 text-[12px] leading-[18px] text-[#52525b] dark:text-[#94a3b8]">
            Just drop your name/brand and email. Or skip the form and email directly.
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

              <button
                type="submit"
                disabled={status === "saving"}
                className="inline-flex h-11 w-full items-center justify-center bg-[#0038c8] px-4 text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.98] hover:bg-[#002999] disabled:opacity-60 dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8]"
              >
                {status === "saving" ? "Booking..." : `Reserve ${selectedPkg.title} ->`}
              </button>

              <div className="border-t border-[#e4e4e7] pt-3 text-center text-[12px] text-[#52525b] dark:border-[#1e293b] dark:text-[#94a3b8]">
                Prefer email?{" "}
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
        <span>Explicit sponsor label</span>
        <span>·</span>
        <span>Verified /api/go click report</span>
        <span>·</span>
        <span>Direct contact: {CONTACT_EMAIL}</span>
      </div>
    </div>
  );
}
