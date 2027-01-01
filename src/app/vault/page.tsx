"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bookmark, Check, Copy, Plus, Search, Smartphone, X } from "lucide-react";
import type { VaultItem } from "@/lib/store";
import { VaultSubNav } from "@/components/VaultSubNav";

const CATEGORIES = [
  "All",
  "Sales & Offers",
  "SEO & AEO",
  "Cold Email",
  "Clay & Data",
  "Deliverability",
  "AI & MCP",
  "RevOps & PLG",
  "Career & Agency",
] as const;

const PLATFORMS = ["All", "YouTube", "X", "Article", "Founder Dump", "Saved"] as const;

export default function KnowledgeVaultPage() {
  const [items, setItems] = useState<VaultItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [platform, setPlatform] = useState<string>("All");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Community "Suggest a Resource" modal state
  const [showSuggest, setShowSuggest] = useState(false);
  const [sugTitle, setSugTitle] = useState("");
  const [sugCreator, setSugCreator] = useState("");
  const [sugHandle, setSugHandle] = useState("");
  const [sugUrl, setSugUrl] = useState("");
  const [sugCategory, setSugCategory] = useState<VaultItem["category"]>("Cold Email");
  const [sugTldr, setSugTldr] = useState("");
  const [sugBy, setSugBy] = useState("");
  const [sugStatus, setSugStatus] = useState("");
  const [sugSubmitting, setSugSubmitting] = useState(false);

  const submitSuggestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setSugSubmitting(true);
    setSugStatus("");
    try {
      const res = await fetch("/api/vault/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: sugTitle,
          creatorName: sugCreator,
          handle: sugHandle,
          sourceUrl: sugUrl,
          category: sugCategory,
          tldr: sugTldr,
          submittedBy: sugBy || "Community Builder",
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSugStatus("Submitted for Founder review. Thank you for contributing!");
        setSugTitle("");
        setSugCreator("");
        setSugHandle("");
        setSugUrl("");
        setSugTldr("");
      } else {
        setSugStatus(data.error || "Could not submit resource.");
      }
    } finally {
      setSugSubmitting(false);
    }
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem("gtmaxxing_vault_saved");
      if (raw) setSavedIds(JSON.parse(raw));
    } catch {
      // ignore
    }
    fetch("/api/vault")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setItems(d.items);
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem("gtmaxxing_vault_saved", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const copyTakeaway = (item: VaultItem) => {
    const text = [
      `${item.title} (Credit: ${item.creatorName} ${item.handle})`,
      `TL;DR: ${item.tldr}`,
      ...item.keyPlaybook.map((s, i) => `${i + 1}. ${s}`),
      `Source: ${item.sourceUrl}`,
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (platform === "Saved") {
        if (!savedIds.includes(item.id)) return false;
      } else if (platform !== "All" && item.platform !== platform) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.tldr.toLowerCase().includes(q) ||
        item.creatorName.toLowerCase().includes(q) ||
        item.handle.toLowerCase().includes(q) ||
        item.toolsMentioned.some((t) => t.toLowerCase().includes(q)) ||
        item.keyPlaybook.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [items, query, category, platform, savedIds]);

  const ytCount = items.filter((i) => i.platform === "YouTube").length;
  const xCount = items.filter((i) => i.platform === "X").length;

  return (
    <div className="orgo-container py-12">
      <VaultSubNav />
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e4e4e7] pb-6 dark:border-[#1e293b]">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-[#60a5fa]">
            <span className="h-1.5 w-1.5 bg-[#0038c8] dark:bg-[#60a5fa]" />
            <span>Open GTM Knowledge Vault</span>
          </div>
          <h1 className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
            Distilled playbooks from 40+ top GTM engineers
          </h1>
          <p className="mt-2.5 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
            Actionable breakdowns from top YouTube channels ({ytCount}), X/Twitter operators (
            {xCount}), and live Founder phone dumps. Every single insight carries full creator
            credit and direct links back to the original source.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setShowSuggest((v) => !v);
              setSugStatus("");
            }}
            className="inline-flex h-10 items-center gap-1.5 border border-[#0038c8] bg-white px-4 text-[13px] font-medium text-[#0038c8] transition-transform duration-75 active:scale-[0.96] hover:bg-[#eef3ff] dark:border-[#3b82f6] dark:bg-[#0b1120] dark:text-[#60a5fa]"
          >
            {showSuggest ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            Suggest a Resource
          </button>
          <Link
            href="/vault/capture"
            className="inline-flex h-10 items-center gap-2 bg-[#0038c8] px-4 text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb]"
          >
            <Smartphone className="h-4 w-4" />
            Phone Quick Dump
          </Link>
        </div>
      </div>

      {showSuggest && (
        <form
          onSubmit={submitSuggestion}
          className="mt-6 space-y-4 border border-[#0038c8] bg-white p-6 dark:border-[#3b82f6] dark:bg-[#0b1120]"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[16px] font-medium text-[#09090b] dark:text-white">
                Suggest a GTM Resource for the Vault
              </h2>
              <p className="mt-0.5 text-[12px] text-[#52525b] dark:text-[#94a3b8]">
                Found a great YouTube breakdown, X thread, or teardown? Submit it here and we will
                publish it with full credit after a quick review.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              value={sugTitle}
              onChange={(e) => setSugTitle(e.target.value)}
              placeholder="Playbook Title (e.g. Clay Waterfall for Hiring Signals)"
              className="border border-[#e4e4e7] bg-white px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            />
            <input
              type="url"
              required
              value={sugUrl}
              onChange={(e) => setSugUrl(e.target.value)}
              placeholder="https://youtube.com/... or https://x.com/..."
              className="border border-[#e4e4e7] bg-white px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            />
            <input
              type="text"
              required
              value={sugCreator}
              onChange={(e) => setSugCreator(e.target.value)}
              placeholder="Original Creator Name (for credit)"
              className="border border-[#e4e4e7] bg-white px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            />
            <input
              type="text"
              value={sugHandle}
              onChange={(e) => setSugHandle(e.target.value)}
              placeholder="Creator Handle (e.g. @ericnowoslawski)"
              className="border border-[#e4e4e7] bg-white px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            />
            <select
              value={sugCategory}
              onChange={(e) => setSugCategory(e.target.value as VaultItem["category"])}
              className="border border-[#e4e4e7] bg-white px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            >
              {CATEGORIES.filter((c) => c !== "All").map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={sugBy}
              onChange={(e) => setSugBy(e.target.value)}
              placeholder="Your Name or @handle (optional)"
              className="border border-[#e4e4e7] bg-white px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            />
          </div>

          <textarea
            rows={2}
            required
            value={sugTldr}
            onChange={(e) => setSugTldr(e.target.value)}
            placeholder="1 to 2 sentence plain-English takeaway of why beginners should study this..."
            className="w-full border border-[#e4e4e7] bg-white p-3 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={sugSubmitting}
              className="inline-flex h-9 items-center bg-[#0038c8] px-4 text-[12px] font-medium text-white hover:bg-[#002999] disabled:opacity-60 dark:bg-[#2563eb]"
            >
              {sugSubmitting ? "Submitting..." : "Submit for Review"}
            </button>
            {sugStatus && (
              <span className="font-mono text-[12px] text-[#0038c8] dark:text-[#60a5fa]">
                {sugStatus}
              </span>
            )}
          </div>
        </form>
      )}

      {/* SEARCH + PLATFORM FILTER */}
      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#71717a]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search creator, tool (Clay, n8n, SPF), or topic..."
            className="w-full border border-[#e4e4e7] bg-white py-2 pl-9 pr-3 text-[13px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-white"
          />
        </div>

        <div className="flex flex-wrap border border-[#e4e4e7] dark:border-[#1e293b]">
          {PLATFORMS.map((p) => {
            const act = platform === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPlatform(p)}
                className={`border-r border-[#e4e4e7] px-3 py-1.5 font-mono text-[11px] font-medium last:border-r-0 dark:border-[#1e293b] ${
                  act
                    ? "bg-[#0038c8] text-white dark:bg-[#2563eb]"
                    : "bg-white text-[#52525b] hover:bg-[#eef3ff] dark:bg-[#0b1120] dark:text-[#94a3b8]"
                }`}
              >
                {p}
                {p === "Saved" ? ` (${savedIds.length})` : ""}
              </button>
            );
          })}
        </div>
      </div>

      {/* CATEGORY TABS */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {CATEGORIES.map((c) => {
          const act = category === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`border px-3 py-1 font-mono text-[11px] transition-colors duration-75 ${
                act
                  ? "border-[#0038c8] bg-[#eef3ff] font-semibold text-[#0038c8] dark:border-[#3b82f6] dark:bg-[#0f172a] dark:text-[#60a5fa]"
                  : "border-[#e4e4e7] bg-white text-[#52525b] hover:border-[#0038c8]/50 dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* RESULTS COUNT */}
      <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-[#71717a] dark:text-[#64748b]">
        Showing {filtered.length} of {items.length} credited playbooks
      </p>

      {/* VAULT CARDS */}
      {loading ? (
        <p className="mt-6 font-mono text-[13px] text-[#71717a]">Loading Knowledge Vault...</p>
      ) : filtered.length === 0 ? (
        <div className="mt-6 border border-[#e4e4e7] bg-white p-10 text-center dark:border-[#1e293b] dark:bg-[#0b1120]">
          <p className="text-[14px] text-[#52525b] dark:text-[#94a3b8]">
            No playbooks match that filter yet.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const isSaved = savedIds.includes(item.id);
            const isCopied = copiedId === item.id;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between border border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                      <span className="bg-[#eef3ff] px-2 py-0.5 font-semibold text-[#0038c8] dark:bg-[#0f172a] dark:text-[#60a5fa]">
                        {item.platform}
                      </span>
                      <span className="text-[#71717a]">{item.category}</span>
                      <span className="text-[#e4e4e7] dark:text-[#334155]">/</span>
                      <span className="text-[#71717a]">{item.difficulty}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => copyTakeaway(item)}
                        title="Copy playbook"
                        className="inline-flex h-7 items-center gap-1 border border-[#e4e4e7] px-2 font-mono text-[10px] text-[#52525b] hover:border-[#0038c8] hover:text-[#0038c8] dark:border-[#1e293b] dark:text-[#94a3b8]"
                      >
                        {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {isCopied ? "Copied" : "Copy"}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSave(item.id)}
                        title={isSaved ? "Remove bookmark" : "Bookmark playbook"}
                        className={`inline-flex h-7 w-7 items-center justify-center border ${
                          isSaved
                            ? "border-[#0038c8] bg-[#0038c8] text-white dark:border-[#2563eb] dark:bg-[#2563eb]"
                            : "border-[#e4e4e7] text-[#52525b] hover:border-[#0038c8] dark:border-[#1e293b] dark:text-[#94a3b8]"
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <h2 className="mt-3 text-[17px] font-medium leading-[23px] tracking-[-0.015em] text-[#09090b] dark:text-white">
                    {item.title}
                  </h2>

                  <p className="mt-2 border-l-2 border-[#0038c8] bg-[#eef3ff]/70 px-3 py-2 text-[13px] leading-[19px] text-[#09090b] dark:border-[#3b82f6] dark:bg-[#0f172a] dark:text-[#e2e8f0]">
                    {item.tldr}
                  </p>

                  <ol className="mt-3.5 space-y-1.5 text-[13px] leading-[19px] text-[#52525b] dark:text-[#94a3b8]">
                    {item.keyPlaybook.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-[11px] font-semibold text-[#0038c8] dark:text-[#60a5fa]">
                          0{idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e4e7] pt-3.5 dark:border-[#1e293b]">
                  <div className="flex flex-wrap gap-1">
                    {item.toolsMentioned.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className="border border-[#e4e4e7] bg-[#fafafa] px-2 py-0.5 font-mono text-[10px] text-[#52525b] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-[#94a3b8]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
                  >
                    Credit: {item.creatorName} ({item.handle})
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
