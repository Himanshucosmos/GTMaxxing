"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Coffee, Copy, Smartphone, X } from "lucide-react";

const UPI_ID = "himanshu.lawliet@okicici";
const PRESET_AMOUNTS = [
  { label: "Any", value: "" },
  { label: "₹99", value: "99" },
  { label: "₹199", value: "199" },
  { label: "₹499", value: "499" },
];

interface SupportCoffeeButtonProps {
  variant?: "lesson-bar" | "footer-inline" | "footer-link";
}

export function SupportCoffeeButton({ variant = "lesson-bar" }: SupportCoffeeButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const upiHref =
    `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent("Himanshu")}` +
    `&tn=${encodeURIComponent("Coffee for GTMaxxing")}&cu=INR` +
    (amount ? `&am=${encodeURIComponent(amount)}` : "");

  const copyUpi = () => {
    try {
      navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <>
      {variant === "lesson-bar" && (
        <div className="flex flex-col items-start justify-between gap-3 border border-[#c7d8ff] bg-[#eef3ff]/60 px-4 py-3.5 dark:border-[#1e3a8a] dark:bg-[#0f172a] sm:flex-row sm:items-center">
          <p className="text-[13px] leading-[19px] text-[#27272a] dark:text-[#cbd5e1]">
            Saved you hours? GTMaxxing is free forever with zero paywalls.
          </p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex shrink-0 items-center gap-1.5 border border-[#0038c8] bg-white px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] transition-colors hover:bg-[#0038c8] hover:text-white dark:border-[#3b82f6] dark:bg-[#0b1120] dark:text-[#60a5fa] dark:hover:bg-[#2563eb] dark:hover:text-white"
          >
            <Coffee className="h-3.5 w-3.5" />
            Buy Himanshu a Coffee (UPI)
          </button>
        </div>
      )}

      {variant === "footer-inline" && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
        >
          Buy Himanshu a coffee (UPI / GitHub) -&gt;
        </button>
      )}

      {variant === "footer-link" && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-left hover:text-black dark:hover:text-white"
        >
          Buy a Coffee (UPI / GitHub)
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Buy Himanshu a Coffee"
        >
          <div
            className="w-full max-w-md border border-[#0038c8] bg-white p-6 text-left shadow-2xl dark:border-[#3b82f6] dark:bg-[#0b1120]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                  SUPPORT FREE GTM EDUCATION
                </p>
                <h3 className="mt-1 text-[20px] font-medium tracking-[-0.02em] text-[#09090b] dark:text-white">
                  Buy Himanshu a Coffee
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center border border-[#e4e4e7] text-[#52525b] hover:border-[#09090b] hover:text-[#09090b] dark:border-[#1e293b] dark:text-[#94a3b8] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-[13px] leading-[19px] text-[#52525b] dark:text-[#94a3b8]">
              GTMaxxing is built independently and kept 100% free. Any goodwill tip helps keep the
              modules, tools, and vault growing.
            </p>

            {/* INDIA UPI SECTION */}
            <div className="mt-5 border border-[#e4e4e7] bg-[#fafafa] p-4 dark:border-[#1e293b] dark:bg-[#050914]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                  INDIA · INSTANT UPI (0% FEE)
                </span>
                <span className="font-mono text-[10px] text-[#71717a]">GPay · PhonePe · Paytm</span>
              </div>

              <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row">
                <div className="shrink-0 border border-[#e4e4e7] bg-white p-2">
                  <img
                    src="/support/upi-qr.png"
                    alt="Scan UPI QR for himanshu.lawliet@okicici"
                    width={128}
                    height={128}
                    className="h-32 w-32 object-contain"
                  />
                </div>

                <div className="w-full min-w-0 flex-1 space-y-2.5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                      UPI ID
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <code className="flex-1 truncate border border-[#e4e4e7] bg-white px-2.5 py-1.5 font-mono text-[12px] text-[#09090b] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-white">
                        {UPI_ID}
                      </code>
                      <button
                        type="button"
                        onClick={copyUpi}
                        className="inline-flex h-8 shrink-0 items-center gap-1 border border-[#0038c8] bg-white px-2.5 font-mono text-[11px] font-medium text-[#0038c8] hover:bg-[#eef3ff] dark:border-[#3b82f6] dark:bg-[#0b1120] dark:text-[#60a5fa]"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                      Quick Amount (Mobile UPI)
                    </p>
                    <div className="mt-1 grid grid-cols-4 gap-1">
                      {PRESET_AMOUNTS.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setAmount(item.value)}
                          className={`border py-1 font-mono text-[11px] font-medium transition-colors ${
                            amount === item.value
                              ? "border-[#0038c8] bg-[#0038c8] text-white dark:border-[#2563eb] dark:bg-[#2563eb]"
                              : "border-[#e4e4e7] bg-white text-[#52525b] hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <a
                    href={upiHref}
                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 bg-[#0038c8] px-3 text-[12px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb]"
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    Pay {amount ? `₹${amount} ` : ""}via UPI App
                  </a>
                </div>
              </div>
            </div>

            {/* GLOBAL GITHUB SPONSORS */}
            <div className="mt-3 flex items-center justify-between gap-3 border border-[#e4e4e7] bg-white px-4 py-3 dark:border-[#1e293b] dark:bg-[#0b1120]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  OUTSIDE INDIA · CARDS
                </p>
                <p className="text-[13px] font-medium text-[#09090b] dark:text-white">
                  Sponsor via GitHub (0% fee)
                </p>
              </div>
              <a
                href="/api/go?slug=github-sponsors&placement=coffee-modal"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 shrink-0 items-center gap-1 border border-[#09090b] px-3 font-mono text-[11px] font-medium text-[#09090b] hover:bg-[#eef3ff] dark:border-[#334155] dark:text-white dark:hover:bg-[#0f172a]"
              >
                Open GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
