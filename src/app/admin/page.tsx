"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, CheckCircle2, Download, Lock, LogOut, Plus, Send, Trash2 } from "lucide-react";
import type {
  BroadcastLog,
  ChangelogEntry,
  LearnerNote,
  SiteStats,
  SponsorInquiry,
  Subscriber,
  VaultSuggestion,
} from "@/lib/store";

interface ClickSummaryRow {
  slug: string;
  label: string;
  total: number;
  last7Days: number;
  lastClickedAt: string;
}

const PIN_SESSION_KEY = "gtmaxxing_admin_pin";

export default function AdminDispatchPage() {
  const [pin, setPin] = useState("");
  const [pinInput, setPinInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authed, setAuthed] = useState(false);
  const [storageMode, setStorageMode] = useState<"cloudflare-kv" | "upstash-kv" | "local-json">(
    "local-json"
  );

  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [entries, setEntries] = useState<ChangelogEntry[]>([]);
  const [inquiries, setInquiries] = useState<SponsorInquiry[]>([]);
  const [broadcasts, setBroadcasts] = useState<BroadcastLog[]>([]);
  const [suggestions, setSuggestions] = useState<VaultSuggestion[]>([]);
  const [learnerNotes, setLearnerNotes] = useState<LearnerNote[]>([]);
  const [siteStats, setSiteStats] = useState<SiteStats>({
    visitors: 0,
    learners: 0,
    toolsRun: 0,
    updatedAt: "",
  });
  const [clickTotal, setClickTotal] = useState(0);
  const [clickLast7Days, setClickLast7Days] = useState(0);
  const [clicksBySlug, setClicksBySlug] = useState<ClickSummaryRow[]>([]);
  const [resendConfigured, setResendConfigured] = useState(false);

  // Publish Changelog form
  const [version, setVersion] = useState("");
  const [date, setDate] = useState("Dec 2026");
  const [bullets, setBullets] = useState("");
  const [clMsg, setClMsg] = useState("");

  // Newsletter Broadcast form
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sendMsg, setSendMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState("");

  const loadAll = useCallback(async (activePin: string) => {
    const headers = { "x-admin-pin": activePin };
    const [sRes, cRes, spRes, bRes, clkRes, sugRes, statsRes, notesRes] = await Promise.all([
      fetch("/api/subscribe", { headers }).then((r) => r.json()),
      fetch("/api/changelog").then((r) => r.json()),
      fetch("/api/sponsors", { headers }).then((r) => r.json()),
      fetch("/api/newsletter/send", { headers }).then((r) => r.json()),
      fetch("/api/clicks", { headers }).then((r) => r.json()),
      fetch("/api/vault/suggestions", { headers }).then((r) => r.json()),
      fetch("/api/stats").then((r) => r.json()),
      fetch("/api/notes?all=1", { headers }).then((r) => r.json()),
    ]);
    setSubscribers(sRes.subscribers ?? []);
    setEntries(cRes.entries ?? []);
    setInquiries(spRes.inquiries ?? []);
    setBroadcasts(bRes.broadcasts ?? []);
    setResendConfigured(Boolean(bRes.resendConfigured));
    setClickTotal(clkRes.totalClicks ?? 0);
    setClickLast7Days(clkRes.last7DaysTotal ?? 0);
    setClicksBySlug(clkRes.bySlug ?? []);
    setSuggestions(sugRes.suggestions ?? []);
    setSiteStats({
      visitors: Number(statsRes.visitors ?? 0),
      learners: Number(statsRes.learners ?? 0),
      toolsRun: Number(statsRes.toolsRun ?? 0),
      updatedAt: String(statsRes.updatedAt ?? ""),
    });
    setLearnerNotes(notesRes.notes ?? []);
  }, []);

  const verifyPin = useCallback(
    async (candidate: string) => {
      setAuthError("");
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-pin": candidate },
        body: JSON.stringify({ pin: candidate }),
      });
      if (!res.ok) {
        setAuthError("Invalid Founder PIN. Verify your ADMIN_SECRET or VAULT_PIN.");
        setAuthed(false);
        return;
      }
      const data = await res.json();
      setStorageMode(
        data.storageMode === "cloudflare-kv"
          ? "cloudflare-kv"
          : data.storageMode === "upstash-kv"
            ? "upstash-kv"
            : "local-json"
      );
      setPin(candidate);
      setAuthed(true);
      try {
        sessionStorage.setItem(PIN_SESSION_KEY, candidate);
      } catch {
        // ignore
      }
      await loadAll(candidate);
    },
    [loadAll]
  );

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(PIN_SESSION_KEY);
      if (saved) {
        verifyPin(saved);
      }
    } catch {
      // ignore
    }
  }, [verifyPin]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await verifyPin(pinInput.trim());
  };

  const handleSignOut = () => {
    setAuthed(false);
    setPin("");
    setPinInput("");
    try {
      sessionStorage.removeItem(PIN_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const publishChangelog = async (e: React.FormEvent) => {
    e.preventDefault();
    setClMsg("");
    const res = await fetch("/api/changelog", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-pin": pin },
      body: JSON.stringify({ version, date, items: bullets }),
    });
    const data = await res.json();
    if (res.ok) {
      setClMsg("Published to /changelog.");
      setSubject(`GTMaxxing Update: ${version}`);
      setBody(
        `Hey GTM builder,\n\nHere is what shipped on GTMaxxing (${date}):\n\n${bullets
          .split("\n")
          .filter(Boolean)
          .map((line) => `* ${line}`)
          .join("\n")}\n\nExplore the updates at https://gtmaxxing.org/changelog`
      );
      setVersion("");
      setBullets("");
      loadAll(pin);
    } else {
      setClMsg(data.error || "Failed to publish.");
    }
  };

  const sendBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSendMsg("");
    try {
      const res = await fetch("/api/newsletter/send", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-pin": pin },
        body: JSON.stringify({ subject, body }),
      });
      const data = await res.json();
      setSendMsg(data.note || data.error || "Done.");
      if (res.ok) loadAll(pin);
    } finally {
      setSending(false);
    }
  };

  const exportCsv = () => {
    const safeCsvCell = (raw: string) => {
      const str = String(raw ?? "").replace(/\r?\n/g, " ");
      const neutralized = /^[=+\-@\t]/.test(str) ? `'${str}` : str;
      return `"${neutralized.replace(/"/g, '""')}"`;
    };
    const csv = [
      "email,subscribedAt,source",
      ...subscribers.map((s) =>
        [safeCsvCell(s.email), safeCsvCell(s.subscribedAt), safeCsvCell(s.source)].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gtmaxxing-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadVaultToNewsletter = async () => {
    const res = await fetch("/api/vault").then((r) => r.json());
    const top5 = (res.items ?? []).slice(0, 5);
    if (top5.length === 0) return;
    setSubject("GTMaxxing Bi-Weekly Vault Digest: Top 5 GTM Playbooks");
    setBody(
      `Hey GTM builder,\n\nHere are the top 5 playbooks added to the GTMaxxing Knowledge Vault over the last 2 weeks:\n\n` +
        top5
          .map(
            (
              it: {
                title: string;
                creatorName: string;
                handle: string;
                tldr: string;
                sourceUrl: string;
              },
              idx: number
            ) =>
              `${idx + 1}. ${it.title} (Credit: ${it.creatorName} ${it.handle})\n   Takeaway: ${it.tldr}\n   Source: ${it.sourceUrl}`
          )
          .join("\n\n") +
        `\n\nBrowse all playbooks free at https://gtmaxxing.org/vault`
    );
  };

  const runWeeklyCreatorSync = async () => {
    setSyncing(true);
    setSyncMsg("");
    try {
      const res = await fetch("/api/vault/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-vault-pin": pin },
        body: JSON.stringify({ pin }),
      });
      const data = await res.json();
      if (res.ok) {
        setSyncMsg(
          `Synced ${data.meta.feedsSucceeded}/${data.meta.feedsChecked} creator feeds. Added ${data.meta.lastAddedCount} new drops (Total Vault: ${data.totalCount}).`
        );
      } else {
        setSyncMsg(data.error || "Sync failed.");
      }
    } finally {
      setSyncing(false);
    }
  };

  const reviewSuggestion = async (id: string, action: "approve" | "dismiss") => {
    const res = await fetch("/api/vault/suggestions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-pin": pin },
      body: JSON.stringify({ id, action }),
    });
    if (res.ok) {
      loadAll(pin);
    }
  };

  const reviewNote = async (id: string, action: "approve" | "dismiss") => {
    const res = await fetch("/api/notes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-pin": pin },
      body: JSON.stringify({ id, action }),
    });
    if (res.ok) {
      loadAll(pin);
    }
  };

  if (!authed) {
    return (
      <div className="orgo-container flex min-h-[70vh] items-center justify-center py-12">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md border border-[#e4e4e7] bg-white p-8 dark:border-[#1e293b] dark:bg-[#0b1120]"
        >
          <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
            <Lock className="h-3 w-3" />
            <span>Founder Studio Gate</span>
          </div>

          <h1 className="mt-4 text-2xl font-medium tracking-[-0.02em] text-[#09090b] dark:text-white">
            Enter Founder PIN
          </h1>
          <p className="mt-1.5 text-[13px] leading-[20px] text-[#52525b] dark:text-[#94a3b8]">
            Subscriber emails, sponsor inquiries, click reports, and newsletter dispatch are
            protected behind your Founder PIN (set <code className="font-mono">ADMIN_SECRET</code>{" "}
            via Cloudflare Workers secrets).
          </p>

          <label className="mt-5 block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Founder PIN
            </span>
            <input
              type="password"
              required
              autoFocus
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter Founder PIN"
              className="mt-1.5 w-full border border-[#e4e4e7] bg-white px-3 py-2.5 font-mono text-[14px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            />
          </label>

          {authError && (
            <p className="mt-3 border-l-2 border-red-600 bg-red-50 px-3 py-2 text-[12px] text-red-700 dark:bg-red-950/40 dark:text-red-300">
              {authError}
            </p>
          )}

          <button
            type="submit"
            className="mt-5 inline-flex h-10 w-full items-center justify-center bg-[#0038c8] text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8]"
          >
            Unlock Founder Studio
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="orgo-container py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e4e4e7] pb-6 dark:border-[#1e293b]">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
            <span className="h-2 w-2 bg-[#0038c8] dark:bg-[#60a5fa]" />
            <span>Founder Studio // Changelog, Sponsors &amp; Newsletter Backend</span>
          </div>
          <h1 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#09090b] dark:text-white">
            Dispatch &amp; Revenue Studio
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={runWeeklyCreatorSync}
            disabled={syncing}
            className="inline-flex h-9 items-center gap-1.5 bg-[#0038c8] px-3.5 text-[12px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] disabled:opacity-60 dark:bg-[#2563eb]"
          >
            {syncing ? "Syncing Feeds..." : "Sync Weekly Creator Drops"}
          </button>
          <span className="border border-[#e4e4e7] bg-white px-2.5 py-1.5 font-mono text-[10px] uppercase text-[#52525b] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]">
            Storage:{" "}
            {storageMode === "cloudflare-kv"
              ? "CLOUDFLARE KV"
              : storageMode === "upstash-kv"
                ? "UPSTASH KV"
                : "LOCAL JSON"}
          </span>
          <span className="border border-[#e4e4e7] bg-white px-2.5 py-1.5 font-mono text-[10px] uppercase text-[#52525b] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8]">
            Resend: {resendConfigured ? "LIVE" : "DRY-RUN"}
          </span>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex h-9 items-center gap-1.5 border border-[#09090b] px-3 text-[12px] font-medium text-[#09090b] hover:bg-[#eef3ff] dark:border-[#334155] dark:text-white dark:hover:bg-[#0f172a]"
          >
            <Download className="h-3.5 w-3.5" />
            CSV ({subscribers.length})
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex h-9 items-center gap-1 border border-[#e4e4e7] px-2.5 text-[12px] text-[#52525b] hover:border-[#09090b] hover:text-[#09090b] dark:border-[#1e293b] dark:text-[#94a3b8] dark:hover:text-white"
            title="Lock Studio"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {syncMsg && (
        <div className="mt-4 border border-[#c7d8ff] bg-[#eef3ff] px-4 py-2.5 font-mono text-[12px] text-[#002999] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
          {syncMsg}
        </div>
      )}

      {/* TOP STATS */}
      <div className="mt-6 grid grid-cols-2 border-l border-t border-[#e4e4e7] dark:border-[#1e293b] md:grid-cols-6">
        {[
          { label: "Live Visitors", val: siteStats.visitors },
          { label: "Lessons Opened", val: siteStats.learners },
          { label: "Subscribers", val: subscribers.length },
          { label: "Sponsor Clicks (7d)", val: clickLast7Days },
          { label: "Sponsor Inquiries", val: inquiries.length },
          { label: "Learner Notes", val: learnerNotes.length },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border-b border-r border-[#e4e4e7] bg-white p-5 dark:border-[#1e293b] dark:bg-[#0b1120]"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a] dark:text-[#94a3b8]">
              {stat.label}
            </p>
            <p className="mt-1 font-mono text-2xl font-medium text-[#09090b] tabular-nums dark:text-white">
              {stat.val}
            </p>
          </div>
        ))}
      </div>

      {/* LIVE SPONSOR CLICK LEDGER */}
      <div className="mt-8 border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[16px] font-medium text-[#09090b] dark:text-white">
              Live Sponsor &amp; Tool Click Proof (/api/go)
            </h2>
            <p className="mt-0.5 text-[12px] text-[#52525b] dark:text-[#94a3b8]">
              Screenshot this table when pitching weekly sponsors to prove verified outbound traffic.
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase text-[#0038c8] dark:text-[#60a5fa]">
            All-time clicks: {clickTotal} · Privacy-first
          </span>
        </div>

        {clicksBySlug.length === 0 ? (
          <p className="mt-4 text-[13px] text-[#71717a]">
            No outbound sponsor clicks logged yet. Click &quot;Visit Zintlr&quot; on the Weekly
            Sponsor bar to verify tracking.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b border-[#e4e4e7] font-mono text-[10px] uppercase tracking-wider text-[#71717a] dark:border-[#1e293b]">
                <tr>
                  <th className="py-2 pr-4">Sponsor / Tool</th>
                  <th className="py-2 pr-4">Slug</th>
                  <th className="py-2 pr-4">Last 7 Days</th>
                  <th className="py-2 pr-4">All Time</th>
                  <th className="py-2">Last Click</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e4e7] dark:divide-[#1e293b]">
                {clicksBySlug.map((row) => (
                  <tr key={row.slug}>
                    <td className="py-2.5 pr-4 font-medium text-[#09090b] dark:text-white">
                      {row.label}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-[12px] text-[#52525b] dark:text-[#94a3b8]">
                      /api/go?slug={row.slug}
                    </td>
                    <td className="py-2.5 pr-4 font-mono font-semibold text-[#0038c8] tabular-nums dark:text-[#60a5fa]">
                      {row.last7Days}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-[#09090b] tabular-nums dark:text-white">
                      {row.total}
                    </td>
                    <td className="py-2.5 font-mono text-[11px] text-[#71717a]">
                      {row.lastClickedAt.slice(0, 16).replace("T", " ")} UTC
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* COMMUNITY VAULT SUGGESTIONS QUEUE */}
      <div className="mt-8 border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120]">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-medium text-[#09090b] dark:text-white">
            Community Vault Submissions ({suggestions.length})
          </h2>
          <span className="font-mono text-[10px] uppercase text-[#71717a]">
            Approve to publish directly to /vault
          </span>
        </div>

        {suggestions.length === 0 ? (
          <p className="mt-3 text-[13px] text-[#71717a]">
            Queue is clear. Visitors can submit resources via &quot;Suggest a Resource&quot; on /vault.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-[#e4e4e7] dark:divide-[#1e293b]">
            {suggestions.map((sug) => (
              <div
                key={sug.id}
                className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-[#09090b] dark:text-white">
                    {sug.title}{" "}
                    <span className="font-mono text-[11px] text-[#0038c8] dark:text-[#60a5fa]">
                      [{sug.category}]
                    </span>
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#52525b] dark:text-[#94a3b8]">
                    {sug.tldr}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#71717a]">
                    Credit: {sug.creatorName} ({sug.handle}) · Submitted by {sug.submittedBy} ·{" "}
                    <a
                      href={sug.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      Source Link
                    </a>
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => reviewSuggestion(sug.id, "approve")}
                    className="inline-flex h-8 items-center gap-1 bg-[#0038c8] px-3 text-[12px] font-medium text-white hover:bg-[#002999] dark:bg-[#2563eb]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => reviewSuggestion(sug.id, "dismiss")}
                    className="inline-flex h-8 items-center gap-1 border border-[#e4e4e7] px-2.5 text-[12px] text-[#52525b] hover:border-red-600 hover:text-red-600 dark:border-[#1e293b] dark:text-[#94a3b8]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* REAL LEARNER NOTES MODERATION QUEUE */}
      <div className="mt-8 border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120]">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-medium text-[#09090b] dark:text-white">
            Early Learner Notes ({learnerNotes.length})
          </h2>
          <span className="font-mono text-[10px] uppercase text-[#71717a]">
            Approve to display live on homepage wall
          </span>
        </div>

        {learnerNotes.length === 0 ? (
          <p className="mt-3 text-[13px] text-[#71717a]">
            No learner notes yet. Visitors can drop a 1-line note from the homepage wall.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-[#e4e4e7] dark:divide-[#1e293b]">
            {learnerNotes.map((note) => (
              <div
                key={note.id}
                className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <p className="text-[14px] text-[#09090b] dark:text-white">
                    &ldquo;{note.quote}&rdquo;
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#71717a]">
                    {note.name} {note.handle} · {note.role} ·{" "}
                    <span className={note.approved ? "text-[#0038c8] dark:text-[#60a5fa]" : ""}>
                      {note.approved ? "LIVE ON HOMEPAGE" : "PENDING APPROVAL"}
                    </span>
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {!note.approved && (
                    <button
                      type="button"
                      onClick={() => reviewNote(note.id, "approve")}
                      className="inline-flex h-8 items-center gap-1 bg-[#0038c8] px-3 text-[12px] font-medium text-white hover:bg-[#002999] dark:bg-[#2563eb]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Approve
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => reviewNote(note.id, "dismiss")}
                    className="inline-flex h-8 items-center gap-1 border border-[#e4e4e7] px-2.5 text-[12px] text-[#52525b] hover:border-red-600 hover:text-red-600 dark:border-[#1e293b] dark:text-[#94a3b8]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* TWO-COLUMN COMPOSER: PUBLISH CHANGELOG + SEND NEWSLETTER */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <form
          onSubmit={publishChangelog}
          className="space-y-4 border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120]"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-medium text-[#09090b] dark:text-white">
              1. Publish New Changelog Release
            </h2>
            <span className="font-mono text-[10px] uppercase text-[#71717a]">
              POST /api/changelog
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block sm:col-span-2">
              <span className="font-mono text-[10px] uppercase text-[#71717a]">Version Title</span>
              <input
                type="text"
                required
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                placeholder="v0.5 | New Clay MCP Templates"
                className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[#71717a]">Date</span>
              <input
                type="text"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
              />
            </label>
          </div>

          <label className="block">
            <span className="font-mono text-[10px] uppercase text-[#71717a]">
              Changes (one bullet per line)
            </span>
            <textarea
              rows={5}
              required
              value={bullets}
              onChange={(e) => setBullets(e.target.value)}
              placeholder={
                "Added new ICP Scoring spreadsheet template\nUpdated Smartlead warmup defaults for 2027"
              }
              className="mt-1 w-full border border-[#e4e4e7] p-3 font-mono text-[12px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            />
          </label>

          <button
            type="submit"
            className="inline-flex h-10 items-center gap-1.5 bg-[#0038c8] px-4 text-[13px] font-medium text-white hover:bg-[#002999] dark:bg-[#2563eb]"
          >
            <Plus className="h-4 w-4" />
            Publish &amp; Auto-Fill Newsletter
          </button>

          {clMsg && (
            <p className="flex items-center gap-1.5 text-[12px] text-[#52525b] dark:text-[#94a3b8]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0038c8] dark:text-[#60a5fa]" />
              {clMsg}
            </p>
          )}
        </form>

        <form
          onSubmit={sendBroadcast}
          className="space-y-4 border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[17px] font-medium text-[#09090b] dark:text-white">
              2. Send Changelog / Newsletter Blast
            </h2>
            <button
              type="button"
              onClick={loadVaultToNewsletter}
              className="border border-[#0038c8] px-2.5 py-1 font-mono text-[10px] font-medium uppercase text-[#0038c8] hover:bg-[#eef3ff] dark:border-[#3b82f6] dark:text-[#60a5fa]"
            >
              Load Top 5 Vault Dumps
            </button>
          </div>

          <label className="block">
            <span className="font-mono text-[10px] uppercase text-[#71717a]">Email Subject</span>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="GTMaxxing Bi-Weekly: What changed in GTM"
              className="mt-1 w-full border border-[#e4e4e7] px-3 py-2 text-[13px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            />
          </label>

          <label className="block">
            <span className="font-mono text-[10px] uppercase text-[#71717a]">Plain-Text Body</span>
            <textarea
              rows={5}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your newsletter or changelog dispatch..."
              className="mt-1 w-full border border-[#e4e4e7] p-3 font-mono text-[12px] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            />
          </label>

          <button
            type="submit"
            disabled={sending}
            className="inline-flex h-10 items-center gap-1.5 bg-[#0038c8] px-4 text-[13px] font-medium text-white disabled:opacity-60 hover:bg-[#002999] dark:bg-[#2563eb]"
          >
            <Send className="h-3.5 w-3.5" />
            {sending
              ? "Dispatching..."
              : `Send to ${subscribers.length} Subscriber${subscribers.length === 1 ? "" : "s"}`}
          </button>

          {sendMsg && (
            <p className="border-l-2 border-[#0038c8] bg-[#eef3ff] px-3 py-2 text-[12px] text-[#09090b] dark:border-[#60a5fa] dark:bg-[#0f172a] dark:text-[#e2e8f0]">
              {sendMsg}
            </p>
          )}
        </form>
      </div>

      {/* SUBSCRIBERS + SPONSOR INQUIRIES */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120]">
          <h3 className="text-[15px] font-medium text-[#09090b] dark:text-white">
            Recent Subscribers ({subscribers.length})
          </h3>
          {subscribers.length === 0 ? (
            <p className="mt-3 text-[13px] text-[#71717a]">
              No subscribers yet. Test the signup form on the homepage or /changelog.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-[#e4e4e7] dark:divide-[#1e293b]">
              {subscribers.slice(0, 12).map((s) => (
                <li key={s.email} className="flex items-center justify-between py-2 text-[13px]">
                  <span className="font-mono text-[#09090b] dark:text-white">{s.email}</span>
                  <span className="font-mono text-[11px] text-[#71717a]">{s.source}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120]">
          <h3 className="text-[15px] font-medium text-[#09090b] dark:text-white">
            Weekly Sponsor Inquiries ({inquiries.length})
          </h3>
          {inquiries.length === 0 ? (
            <p className="mt-3 text-[13px] text-[#71717a]">
              No sponsor inquiries yet. Companies can book weekly slots on /sponsors.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-[#e4e4e7] dark:divide-[#1e293b]">
              {inquiries.slice(0, 10).map((q) => (
                <li key={q.id} className="py-2.5 text-[13px]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium text-[#09090b] dark:text-white">{q.company}</span>
                    <div className="flex items-center gap-1.5">
                      {q.paymentStatus === "paid-dodo" && (
                        <span className="bg-[#0038c8] px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-white dark:bg-[#2563eb]">
                          PAID VIA DODO
                        </span>
                      )}
                      {q.paymentStatus === "pending-checkout" && (
                        <span className="border border-[#c7d8ff] bg-[#eef3ff] px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
                          DODO PENDING
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-[#0038c8] dark:text-[#60a5fa]">
                        {q.slot}
                      </span>
                    </div>
                  </div>
                  <p className="font-mono text-[11px] text-[#71717a]">{q.email}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
