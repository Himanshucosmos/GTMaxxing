"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ChevronDown, ChevronUp, Smartphone, Zap } from "lucide-react";

const CATEGORIES = [
  "Sales & Offers",
  "SEO & AEO",
  "Cold Email",
  "Clay & Data",
  "Deliverability",
  "AI & MCP",
  "RevOps & PLG",
  "Career & Agency",
] as const;

export default function VaultCapturePage() {
  const [pin, setPin] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [tldr, setTldr] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Cold Email");
  const [showMore, setShowMore] = useState(false);
  const [title, setTitle] = useState("");
  const [creatorName, setCreatorName] = useState("");
  const [handle, setHandle] = useState("");
  const [steps, setSteps] = useState("");
  const [tools, setTools] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try {
      const savedPin = localStorage.getItem("gtmaxxing_vault_pin");
      if (savedPin) setPin(savedPin);
    } catch {
      // ignore
    }
  }, []);

  const updatePin = (val: string) => {
    setPin(val);
    try {
      localStorage.setItem("gtmaxxing_vault_pin", val);
    } catch {
      // ignore
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceUrl.trim() && !title.trim() && !tldr.trim()) return;
    setStatus("saving");
    setMsg("");
    try {
      const res = await fetch("/api/vault", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          sourceUrl,
          title: title || (sourceUrl ? "" : tldr.slice(0, 72)),
          creatorName: creatorName || "Himanshu",
          handle: handle || "@gtmaxxing",
          category,
          difficulty: "Beginner",
          tldr,
          keyPlaybook: steps,
          toolsMentioned: tools,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMsg(data.error || "Could not save. Check your Founder PIN.");
        return;
      }
      setStatus("saved");
      setMsg(`Live on /vault now: "${data.item.title}" (${data.count} total resources).`);
      setSourceUrl("");
      setTitle("");
      setCreatorName("");
      setHandle("");
      setTldr("");
      setSteps("");
      setTools("");
    } catch {
      setStatus("error");
      setMsg("Network error. Try again.");
    }
  };

  return (
    <div className="orgo-container max-w-xl py-10">
      <Link
        href="/vault"
        className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#52525b] hover:text-[#0038c8] dark:text-[#94a3b8] dark:hover:text-[#60a5fa]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Knowledge Vault
      </Link>

      <div className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
        <Smartphone className="h-3.5 w-3.5" />
        <span>1-Step Resource Publisher</span>
      </div>
      <h1 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#09090b] dark:text-white sm:text-3xl">
        Add a Resource in 5 Seconds
      </h1>
      <p className="mt-1.5 text-[13px] leading-[20px] text-[#52525b] dark:text-[#94a3b8]">
        Bookmark this page on your phone or browser. Paste any YouTube, X, GitHub, or article link
        and tap Publish. Title and platform auto-fill for you.
      </p>

      <form
        onSubmit={submit}
        className="mt-6 space-y-5 border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]"
      >
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            1. Paste Link (YouTube, X, GitHub, Article)
          </span>
          <input
            type="url"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://x.com/... or https://youtube.com/..."
            className="mt-1 w-full border border-[#0038c8] px-3 py-3 text-[14px] dark:border-[#3b82f6] dark:bg-[#0f172a] dark:text-white"
          />
        </label>

        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            2. Quick 1-Line Note (Optional)
          </span>
          <textarea
            rows={2}
            value={tldr}
            onChange={(e) => setTldr(e.target.value)}
            placeholder="Why is this link worth saving? Leave blank if you are in a hurry."
            className="mt-1 w-full border border-[#e4e4e7] px-3 py-2.5 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
          />
        </label>

        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            3. Tap Category
          </span>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`border px-3 py-1.5 font-mono text-[11px] transition-colors duration-75 ${
                  category === c
                    ? "border-[#0038c8] bg-[#0038c8] text-white dark:border-[#2563eb] dark:bg-[#2563eb]"
                    : "border-[#e4e4e7] bg-white text-[#52525b] hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-[#94a3b8]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "saving"}
          className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#0038c8] px-4 text-[14px] font-medium text-white transition-transform duration-75 active:scale-[0.98] hover:bg-[#002999] disabled:opacity-60 dark:bg-[#2563eb]"
        >
          <Zap className="h-4 w-4" />
          {status === "saving" ? "Publishing Live..." : "Publish Live to /vault ->"}
        </button>

        {status === "saved" && (
          <div className="flex items-start gap-2 border border-[#c7d8ff] bg-[#eef3ff] p-3.5 text-[13px] text-[#09090b] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-white">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
            <span>{msg}</span>
          </div>
        )}

        {status === "error" && (
          <p className="font-mono text-[12px] text-red-500">{msg}</p>
        )}

        {/* COLLAPSIBLE OPTIONAL SETTINGS & PIN */}
        <div className="border-t border-[#e4e4e7] pt-3 dark:border-[#1e293b]">
          <button
            type="button"
            onClick={() => setShowMore((v) => !v)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#71717a] hover:text-[#0038c8] dark:hover:text-[#60a5fa]"
          >
            {showMore ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            {showMore ? "Hide PIN & Optional Details" : "PIN & Optional Details (Saved on this device)"}
          </button>

          {showMore && (
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    Founder PIN (Auto-Saved)
                  </span>
                  <input
                    type="password"
                    value={pin}
                    onChange={(e) => updatePin(e.target.value)}
                    className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 font-mono text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    Custom Title (Optional)
                  </span>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Auto-fetched from URL"
                    className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    Creator Name
                  </span>
                  <input
                    type="text"
                    value={creatorName}
                    onChange={(e) => setCreatorName(e.target.value)}
                    placeholder="e.g. Eric Nowoslawski"
                    className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    Handle
                  </span>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@handle"
                    className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                  />
                </label>
              </div>
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Playbook Steps (1 per line, optional)
                </span>
                <textarea
                  rows={2}
                  value={steps}
                  onChange={(e) => setSteps(e.target.value)}
                  className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Tools Mentioned (comma separated)
                </span>
                <input
                  type="text"
                  value={tools}
                  onChange={(e) => setTools(e.target.value)}
                  placeholder="Clay, n8n, Smartlead"
                  className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                />
              </label>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
