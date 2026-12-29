"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Smartphone, Zap } from "lucide-react";

const CATEGORIES = [
  "Cold Email",
  "Clay & Data",
  "Deliverability",
  "AI & MCP",
  "RevOps & PLG",
  "Career & Agency",
] as const;

export default function VaultCapturePage() {
  const [pin, setPin] = useState("1984");
  const [sourceUrl, setSourceUrl] = useState("");
  const [title, setTitle] = useState("");
  const [creatorName, setCreatorName] = useState("");
  const [handle, setHandle] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Cold Email");
  const [difficulty, setDifficulty] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [tldr, setTldr] = useState("");
  const [steps, setSteps] = useState("");
  const [tools, setTools] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [msg, setMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("saving");
    setMsg("");
    try {
      const res = await fetch("/api/vault", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          sourceUrl,
          title,
          creatorName: creatorName || "Founder Dump",
          handle: handle || "@gtmaxxing",
          category,
          difficulty,
          tldr,
          keyPlaybook: steps,
          toolsMentioned: tools,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMsg(data.error || "Could not save.");
        return;
      }
      setStatus("saved");
      setMsg(`Published "${data.item.title}" straight to /vault (${data.count} total items).`);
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
        <span>Phone-to-Site Quick Dump</span>
      </div>
      <h1 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#09090b] dark:text-white sm:text-3xl">
        Dump to Knowledge Vault
      </h1>
      <p className="mt-1.5 text-[13px] leading-[20px] text-[#52525b] dark:text-[#94a3b8]">
        Pin this page to your phone Home Screen. Paste any YouTube video, X post, or GTM field note
        and publish it live in 5 seconds.
      </p>

      <form
        onSubmit={submit}
        className="mt-6 space-y-4 border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]"
      >
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Founder PIN
            </span>
            <input
              type="password"
              required
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 font-mono text-[13px]"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Category
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as (typeof CATEGORIES)[number])}
              className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px]"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            Source URL (YouTube, X, or Article; auto-detects title if left blank)
          </span>
          <input
            type="url"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://x.com/... or https://youtube.com/..."
            className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px]"
          />
        </label>

        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            Playbook Title
          </span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. How to filter 50% bad-fit accounts before enriching"
            className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px]"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Creator Credit Name
            </span>
            <input
              type="text"
              value={creatorName}
              onChange={(e) => setCreatorName(e.target.value)}
              placeholder="e.g. Eric Nowoslawski"
              className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px]"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Handle / Channel
            </span>
            <input
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@handle"
              className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 font-mono text-[13px]"
            />
          </label>
        </div>

        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            1-Sentence Plain-English Takeaway (Required)
          </span>
          <textarea
            rows={2}
            required
            value={tldr}
            onChange={(e) => setTldr(e.target.value)}
            placeholder="Why does this matter for a beginner GTM engineer?"
            className="mt-1 w-full border border-[#e4e4e7] p-3 text-[13px]"
          />
        </label>

        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            Actionable Steps (Optional, 1 per line)
          </span>
          <textarea
            rows={3}
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
            placeholder={"Step 1: ...\nStep 2: ...\nStep 3: ..."}
            className="mt-1 w-full border border-[#e4e4e7] p-3 font-mono text-[12px]"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Tools Mentioned (comma separated)
            </span>
            <input
              type="text"
              value={tools}
              onChange={(e) => setTools(e.target.value)}
              placeholder="Clay, n8n, Zintlr"
              className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px]"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Level
            </span>
            <select
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value as "Beginner" | "Intermediate" | "Advanced")
              }
              className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px]"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </label>
        </div>

        <button
          type="submit"
          disabled={status === "saving"}
          className="inline-flex h-11 w-full items-center justify-center gap-2 bg-[#0038c8] text-[14px] font-medium text-white transition-transform duration-75 active:scale-[0.98] hover:bg-[#002999] disabled:opacity-60"
        >
          <Zap className="h-4 w-4" />
          {status === "saving" ? "Publishing to Vault..." : "Dump to Knowledge Vault"}
        </button>

        {status === "saved" && (
          <div className="flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] p-3 text-[12px] text-[#002999]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{msg}</span>
          </div>
        )}
        {status === "error" && (
          <p className="font-mono text-[11px] text-red-600">{msg}</p>
        )}
      </form>

      {/* iOS Shortcut Webhook Recipe */}
      <div className="mt-6 border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
          2-Tap iPhone Share Sheet (Apple Shortcuts)
        </p>
        <p className="mt-1.5 text-[12px] leading-[19px] text-[#52525b] dark:text-[#94a3b8]">
          In Apple Shortcuts, create a shortcut accepting URLs from Share Sheet and add a{" "}
          <code className="font-mono">Get Contents of URL</code> action sending a{" "}
          <code className="font-mono">POST</code> JSON request to{" "}
          <code className="font-mono">/api/vault</code> with header{" "}
          <code className="font-mono">x-vault-pin: YOUR_PIN</code>.
        </p>
      </div>
    </div>
  );
}
