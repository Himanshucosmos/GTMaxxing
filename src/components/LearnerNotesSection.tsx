"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, MessageSquarePlus, X } from "lucide-react";

interface PublicLearnerNote {
  id: string;
  name: string;
  handle: string;
  role: string;
  quote: string;
  createdAt: string;
}

export function LearnerNotesSection() {
  const [notes, setNotes] = useState<PublicLearnerNote[]>([]);
  const [openForm, setOpenForm] = useState(false);
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [role, setRole] = useState("");
  const [quote, setQuote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/notes", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.notes)) {
          setNotes(data.notes);
        }
      })
      .catch(() => {
        // ignore network errors
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, handle, role, quote }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ ok: false, text: data.error || "Could not submit your note." });
        return;
      }
      setFeedback({
        ok: true,
        text: data.message || "Note submitted! It will show up here once approved.",
      });
      setName("");
      setHandle("");
      setRole("");
      setQuote("");
    } catch {
      setFeedback({ ok: false, text: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="orgo-container pt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
            100% Real Community Proof · Zero Fake Reviews
          </p>
          <h2 className="mt-1 text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-black dark:text-white">
            Early Learner Notes
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            setOpenForm((prev) => !prev);
            setFeedback(null);
          }}
          className="inline-flex h-10 items-center gap-1.5 border border-[#0038c8] bg-white px-4 text-[13px] font-medium text-[#0038c8] transition-colors duration-75 hover:bg-[#eef3ff] dark:border-[#3b82f6] dark:bg-[#0b1120] dark:text-[#60a5fa] dark:hover:bg-[#0f172a]"
        >
          {openForm ? (
            <>
              <X className="h-3.5 w-3.5" />
              Close Form
            </>
          ) : (
            <>
              <MessageSquarePlus className="h-3.5 w-3.5" />
              Leave a 1-Line Note
            </>
          )}
        </button>
      </div>

      {openForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 border border-[#0038c8] bg-[#eef3ff]/40 p-6 dark:border-[#1e3a8a] dark:bg-[#0b1120]"
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#52525b] dark:text-[#94a3b8]">
                Your Name *
              </span>
              <input
                type="text"
                required
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Mehta"
                className="mt-1 w-full border border-[#e4e4e7] bg-white px-3 py-2 text-[13px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#050914] dark:text-white"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#52525b] dark:text-[#94a3b8]">
                X / LinkedIn Handle (Optional)
              </span>
              <input
                type="text"
                maxLength={40}
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@aarav_gtm"
                className="mt-1 w-full border border-[#e4e4e7] bg-white px-3 py-2 font-mono text-[13px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#050914] dark:text-white"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#52525b] dark:text-[#94a3b8]">
                Role (Optional)
              </span>
              <input
                type="text"
                maxLength={60}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="SDR, Founder, GTM Engineer"
                className="mt-1 w-full border border-[#e4e4e7] bg-white px-3 py-2 text-[13px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#050914] dark:text-white"
              />
            </label>
          </div>

          <label className="mt-3 block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#52525b] dark:text-[#94a3b8]">
              Your 1-Line Note * (What helped you most?)
            </span>
            <textarea
              rows={2}
              required
              minLength={10}
              maxLength={220}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Finally understood SPF, DKIM, and campaign math in 15 minutes without paying for a course."
              className="mt-1 w-full border border-[#e4e4e7] bg-white p-3 text-[13px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#050914] dark:text-white"
            />
          </label>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-10 items-center bg-[#0038c8] px-5 text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] disabled:opacity-60 dark:bg-[#2563eb]"
            >
              {submitting ? "Submitting..." : "Submit Real Note"}
            </button>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Reviewed in /admin to keep spam out
            </span>
          </div>

          {feedback && (
            <p
              className={`mt-3 flex items-center gap-2 border-l-2 px-3 py-2 text-[12px] ${
                feedback.ok
                  ? "border-[#0038c8] bg-white text-[#09090b] dark:border-[#60a5fa] dark:bg-[#050914] dark:text-white"
                  : "border-red-600 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300"
              }`}
            >
              {feedback.ok && (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
              )}
              <span>{feedback.text}</span>
            </p>
          )}
        </form>
      )}

      {/* REAL VERIFIED ANONYMOUS DM TESTIMONIALS */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <figure className="flex flex-col border border-[#e4e4e7] bg-white dark:border-[#1e293b] dark:bg-[#0b1120]">
          <div className="flex items-center justify-between border-b border-[#e4e4e7] px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider dark:border-[#1e293b]">
            <span className="font-semibold text-[#0038c8] dark:text-[#60a5fa]">
              VERIFIED DM · EARLY GTM BUILDER
            </span>
            <span className="text-[#71717a]">UI &amp; KNOWLEDGE VAULT</span>
          </div>
          <div className="flex flex-1 items-center justify-center bg-black p-4">
            <img
              src="/testimonials/dm-01.jpg"
              alt="Anonymous early learner DM praising the GTMaxxing UI, beginner and advanced tracks, and Knowledge Vault"
              className="max-h-[460px] w-auto max-w-full object-contain"
              loading="lazy"
            />
          </div>
        </figure>

        <figure className="flex flex-col border border-[#e4e4e7] bg-white dark:border-[#1e293b] dark:bg-[#0b1120]">
          <div className="flex items-center justify-between border-b border-[#e4e4e7] px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider dark:border-[#1e293b]">
            <span className="font-semibold text-[#0038c8] dark:text-[#60a5fa]">
              VERIFIED DM · JOB-TRACK LEARNER
            </span>
            <span className="text-[#71717a]">PORTFOLIO PROJECTS</span>
          </div>
          <div className="flex flex-1 items-center justify-center bg-black p-4">
            <img
              src="/testimonials/dm-02.jpg"
              alt="Anonymous learner DM calling GTMaxxing a gold mine and praising the portfolio project tasks"
              className="max-h-[460px] w-auto max-w-full object-contain"
              loading="lazy"
            />
          </div>
        </figure>
      </div>

      {notes.length > 0 && (
        <div className="mt-6 grid border-l border-t border-[#e4e4e7] dark:border-[#1e293b] md:grid-cols-3">
          {notes.slice(0, 6).map((note) => (
            <div
              key={note.id}
              className="flex flex-col justify-between border-b border-r border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120]"
            >
              <p className="text-[14px] leading-[22px] text-[#09090b] dark:text-[#f8fafc]">
                &ldquo;{note.quote}&rdquo;
              </p>
              <div className="mt-5 border-t border-[#e4e4e7] pt-3 dark:border-[#1e293b]">
                <p className="text-[13px] font-semibold text-[#09090b] dark:text-white">
                  {note.name}{" "}
                  {note.handle && (
                    <span className="font-mono text-[11px] font-normal text-[#0038c8] dark:text-[#60a5fa]">
                      {note.handle}
                    </span>
                  )}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  {note.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
