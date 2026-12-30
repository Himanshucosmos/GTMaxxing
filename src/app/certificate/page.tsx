"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Check, CheckCircle2, Copy, Download, Lock, Mail } from "lucide-react";
import { CURRICULUM } from "@/data/curriculum";
import {
  applyServerProgressToLocal,
  collectLocalProgress,
  type ServerProgressRecord,
} from "@/lib/progressClient";

interface EligibilityState {
  totalRequired: number;
  completedTasksCount: number;
  passedQuizzesCount: number;
  fullyCompletedIds: string[];
  fullyCompletedCount: number;
  certificateEligible: boolean;
  certificateId: string | null;
}

const TOTAL_MODULES = CURRICULUM.length;

export default function CertificatePage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [emailInput, setEmailInput] = useState("");
  const [verifiedEmail, setVerifiedEmail] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState("");
  const [verifyError, setVerifyError] = useState("");

  const [fullName, setFullName] = useState("");
  const [handle, setHandle] = useState("");
  const [issueDate, setIssueDate] = useState("Dec 2026");
  const [copiedPost, setCopiedPost] = useState(false);

  const [taskIds, setTaskIds] = useState<string[]>([]);
  const [quizIds, setQuizIds] = useState<string[]>([]);
  const [eligibility, setEligibility] = useState<EligibilityState>({
    totalRequired: TOTAL_MODULES,
    completedTasksCount: 0,
    passedQuizzesCount: 0,
    fullyCompletedIds: [],
    fullyCompletedCount: 0,
    certificateEligible: false,
    certificateId: null,
  });

  const syncAndVerifyEmail = useCallback(async (candidateEmail: string, quiet = false) => {
    const cleanEmail = candidateEmail.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      if (!quiet) setVerifyError("Please enter a valid email address.");
      return;
    }

    setVerifying(true);
    setVerifyError("");
    if (!quiet) setVerifyMsg("");

    try {
      const local = collectLocalProgress();
      let lastLesson = {
        lastSlug: "what-is-gtm-engineering",
        lastTitle: "What Is GTM Engineering?",
        lastNumber: "00",
      };
      try {
        const raw = localStorage.getItem("gtmaxxing_last_lesson");
        if (raw) {
          const parsed = JSON.parse(raw) as typeof lastLesson;
          if (parsed?.lastSlug) lastLesson = parsed;
        }
      } catch {
        // ignore
      }

      // Sync any local browser progress with the cloud record for this email and verify server-side
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: cleanEmail,
          lastSlug: lastLesson.lastSlug,
          lastTitle: lastLesson.lastTitle,
          lastNumber: lastLesson.lastNumber,
          completedModules: local.completedTasks,
          passedQuizzes: local.passedQuizzes,
          subscribeReminders: true,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.progress || !data.eligibility) {
        if (!quiet) setVerifyError(data.error || "Could not verify email progress.");
        return;
      }

      const serverProgress = data.progress as ServerProgressRecord;
      const serverEligibility = data.eligibility as EligibilityState;

      applyServerProgressToLocal(serverProgress);
      setVerifiedEmail(serverProgress.email);
      setEmailInput(serverProgress.email);
      setTaskIds(serverProgress.completedModules ?? []);
      setQuizIds(serverProgress.passedQuizzes ?? []);
      setEligibility(serverEligibility);

      if (!quiet) {
        setVerifyMsg(
          serverEligibility.certificateEligible
            ? `Verified! All ${TOTAL_MODULES}/${TOTAL_MODULES} modules completed for ${serverProgress.email}. Your Builder Certificate is unlocked.`
            : `Synced ${serverProgress.email}: ${serverEligibility.fullyCompletedCount}/${TOTAL_MODULES} modules fully completed. Finish the remaining ${TOTAL_MODULES - serverEligibility.fullyCompletedCount} to unlock your certificate.`
        );
      }
    } catch {
      if (!quiet) setVerifyError("Network error while verifying progress. Please try again.");
    } finally {
      setVerifying(false);
    }
  }, []);

  useEffect(() => {
    const now = new Date();
    setIssueDate(
      now.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    );

    try {
      const local = collectLocalProgress();
      setTaskIds(local.completedTasks);
      setQuizIds(local.passedQuizzes);
      const savedEmail = (localStorage.getItem("gtmaxxing_sync_email") || "").trim().toLowerCase();
      if (savedEmail && savedEmail.includes("@")) {
        setEmailInput(savedEmail);
        syncAndVerifyEmail(savedEmail, true);
      }
    } catch {
      // ignore
    }
  }, [syncAndVerifyEmail]);

  const isUnlocked = Boolean(
    verifiedEmail &&
      eligibility.certificateEligible &&
      eligibility.fullyCompletedCount >= TOTAL_MODULES &&
      eligibility.certificateId
  );

  const taskSet = new Set(taskIds);
  const quizSet = new Set(quizIds);
  const remainingModules = CURRICULUM.filter((m) => !(taskSet.has(m.id) && quizSet.has(m.id)));
  const progressPct = Math.round((eligibility.fullyCompletedCount / TOTAL_MODULES) * 100);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 1200;
    const H = 675;
    canvas.width = W;
    canvas.height = H;

    // Crisp White canvas
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    // Subtle Swiss architectural grid
    ctx.strokeStyle = "#EEF3FF";
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += 60) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Electric Cobalt top bar + sharp border frame
    ctx.fillStyle = "#0038C8";
    ctx.fillRect(0, 0, W, 16);
    ctx.strokeStyle = "#0038C8";
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 44, W - 72, H - 80);

    // Brand mark top left
    ctx.fillStyle = "#0038C8";
    ctx.fillRect(76, 82, 26, 26);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(83, 89, 12, 12);

    ctx.fillStyle = "#09090B";
    ctx.font = "600 24px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("GTMaxxing", 114, 103);

    // Top-right badge
    ctx.fillStyle = "#EEF3FF";
    ctx.fillRect(W - 390, 78, 314, 36);
    ctx.strokeStyle = "#C7D8FF";
    ctx.lineWidth = 1;
    ctx.strokeRect(W - 390, 78, 314, 36);
    ctx.fillStyle = "#0038C8";
    ctx.font = "600 13px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(
      isUnlocked ? "CERTIFIED GTM ENGINEER" : "LOCKED SAMPLE PREVIEW",
      W - 372,
      101
    );

    // Certificate Eyebrow
    ctx.fillStyle = "#0038C8";
    ctx.font = "600 14px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("PROOF OF WORK // GO-TO-MARKET ENGINEERING", 76, 185);

    // Recipient Name
    const cleanName = isUnlocked ? fullName.trim() || "Verified GTM Builder" : "Your Name Here";
    ctx.fillStyle = isUnlocked ? "#09090B" : "#A1A1AA";
    ctx.font = "700 62px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(cleanName.slice(0, 28), 76, 262);

    // Handle + Verified Email
    const subline = isUnlocked
      ? `${handle.trim() ? `${handle.trim()} · ` : ""}${verifiedEmail}`
      : "Complete all 20 modules with a verified email to unlock";
    ctx.fillStyle = "#52525B";
    ctx.font = "500 20px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(subline.slice(0, 62), 76, 304);

    // Description
    ctx.fillStyle = "#3F3F46";
    ctx.font = "400 21px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(
      "Has completed all 20 Go-To-Market (GTM) engineering modules, hands-on build checklists,",
      76,
      366
    );
    ctx.fillText(
      "and active-recall mastery quizzes covering outbound math, Clay, deliverability, and AI.",
      76,
      398
    );

    // Progress metric boxes
    const boxes = [
      {
        label: "MODULES VERIFIED",
        val: `${eligibility.fullyCompletedCount} / ${TOTAL_MODULES}`,
      },
      {
        label: "CERTIFICATE ID",
        val: isUnlocked && eligibility.certificateId ? eligibility.certificateId : "LOCKED",
      },
      { label: "ISSUED ON", val: isUnlocked ? issueDate : "PENDING 20/20" },
    ];

    boxes.forEach((box, idx) => {
      const bx = 76 + idx * 356;
      const by = 450;
      ctx.fillStyle = "#FAFAFA";
      ctx.fillRect(bx, by, 332, 82);
      ctx.strokeStyle = "#E4E4E7";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, 332, 82);

      ctx.fillStyle = "#71717A";
      ctx.font = "600 12px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText(box.label, bx + 18, by + 28);

      ctx.fillStyle = isUnlocked ? "#0038C8" : "#71717A";
      ctx.font = "700 22px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText(box.val, bx + 18, by + 62);
    });

    // Footer bar inside frame
    ctx.fillStyle = "#0038C8";
    ctx.fillRect(76, 566, W - 152, 42);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 14px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("GTMAXXING.ORG // FREE FOREVER OPEN GTM CURRICULUM", 96, 592);
    ctx.fillText(
      isUnlocked ? "VERIFIED 20/20 COMPLETION" : "LOCKED UNTIL 20/20 COMPLETE",
      W - 332,
      592
    );

    // Diagonal sample watermark when locked so screenshot-cheating is impossible
    if (!isUnlocked) {
      ctx.save();
      ctx.fillStyle = "rgba(255, 255, 255, 0.58)";
      ctx.fillRect(38, 46, W - 76, H - 84);
      ctx.translate(W / 2, H / 2);
      ctx.rotate(-0.24);
      ctx.fillStyle = "rgba(0, 56, 200, 0.14)";
      ctx.font = "700 66px ui-monospace, SFMono-Regular, monospace";
      ctx.textAlign = "center";
      ctx.fillText("LOCKED · COMPLETE 20/20", 0, 10);
      ctx.font = "600 22px ui-monospace, SFMono-Regular, monospace";
      ctx.fillStyle = "rgba(9, 9, 11, 0.45)";
      ctx.fillText("VERIFY EMAIL + ALL 20 MODULES & QUIZZES TO UNLOCK", 0, 54);
      ctx.restore();
    }
  }, [fullName, handle, verifiedEmail, eligibility, issueDate, isUnlocked]);

  const downloadPng = () => {
    if (!isUnlocked) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `gtmaxxing-certificate-${(fullName || "builder")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}.png`;
    a.click();
  };

  const copySharePost = () => {
    if (!isUnlocked || !eligibility.certificateId) return;
    const text = [
      `Just earned my Certified GTM Engineer Builder Certificate on GTMaxxing (${TOTAL_MODULES}/${TOTAL_MODULES} modules built + ${TOTAL_MODULES}/${TOTAL_MODULES} mastery quizzes passed, ID: ${eligibility.certificateId}).`,
      "",
      "Covered outbound funnel math, Domain Name System (DNS) deliverability, Clay waterfall enrichment, n8n routing, and AI workflows with zero paywall.",
      "",
      "Learn free at https://gtmaxxing.org",
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopiedPost(true);
    setTimeout(() => setCopiedPost(false), 1800);
  };

  return (
    <div className="orgo-container py-12">
      <div className="max-w-3xl border-b border-[#e4e4e7] pb-6 dark:border-[#1e293b]">
        <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
          {isUnlocked ? <Award className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
          <span>{isUnlocked ? "Verified Proof of Work" : "Earned Only · 20/20 Gate"}</span>
        </div>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
          GTMaxxing Builder Certificate
        </h1>
        <p className="mt-2 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Certificates are strictly earned, never given away. Link your email and complete{" "}
          <strong className="font-medium text-[#09090b] dark:text-white">
            all {TOTAL_MODULES} modules (every build checklist + every mastery quiz)
          </strong>{" "}
          to unlock your verified 1200x675 PNG certificate.
        </p>
      </div>

      {/* STEP 1: EMAIL PROGRESS VERIFICATION GATE */}
      <div className="mt-8 border border-[#0038c8] bg-white p-6 dark:border-[#2563eb] dark:bg-[#0b1120]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
              STEP 1 · VERIFY YOUR LEARNER EMAIL
            </p>
            <h2 className="mt-1 text-[17px] font-medium text-[#09090b] dark:text-white">
              {verifiedEmail
                ? `Linked to ${verifiedEmail} (${eligibility.fullyCompletedCount}/${TOTAL_MODULES} verified)`
                : "Enter your email to sync & verify your 20 modules"}
            </h2>
          </div>

          <span
            className={`px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
              isUnlocked
                ? "bg-[#0038c8] text-white dark:bg-[#2563eb]"
                : "border border-[#e4e4e7] bg-[#fafafa] text-[#52525b] dark:border-[#1e293b] dark:bg-[#050914] dark:text-[#94a3b8]"
            }`}
          >
            {isUnlocked ? "UNLOCKED · 20/20" : `LOCKED · ${eligibility.fullyCompletedCount}/20`}
          </span>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            syncAndVerifyEmail(emailInput, false);
          }}
          className="mt-4 flex flex-col gap-2 sm:flex-row"
        >
          <div className="relative flex-1">
            <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#71717a]" />
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="you@company.com (same email used to save lesson progress)"
              className="h-10 w-full border border-[#e4e4e7] bg-[#fafafa] pl-9 pr-3 text-[13px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#050914] dark:text-white"
            />
          </div>
          <button
            type="submit"
            disabled={verifying}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 bg-[#0038c8] px-5 text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] disabled:opacity-60 dark:bg-[#2563eb]"
          >
            <CheckCircle2 className="h-4 w-4" />
            {verifying ? "Verifying..." : "Sync & Verify Progress"}
          </button>
        </form>

        {/* PROGRESS BAR */}
        <div className="mt-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#52525b] dark:text-[#94a3b8]">
            <span>
              Build Checklists: {eligibility.completedTasksCount}/{TOTAL_MODULES} · Mastery Quizzes:{" "}
              {eligibility.passedQuizzesCount}/{TOTAL_MODULES}
            </span>
            <span className="font-semibold text-[#0038c8] tabular-nums dark:text-[#60a5fa]">
              {progressPct}%
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full bg-[#e4e4e7] dark:bg-[#1e293b]">
            <div
              className="h-full bg-[#0038c8] transition-all duration-300 dark:bg-[#3b82f6]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {verifyMsg && (
          <p className="mt-3 border-l-2 border-[#0038c8] bg-[#eef3ff] px-3 py-2 text-[12px] text-[#09090b] dark:border-[#60a5fa] dark:bg-[#0f172a] dark:text-white">
            {verifyMsg}
          </p>
        )}
        {verifyError && (
          <p className="mt-3 border-l-2 border-red-600 bg-red-50 px-3 py-2 text-[12px] text-red-700 dark:bg-red-950/40 dark:text-red-300">
            {verifyError}
          </p>
        )}
      </div>

      {/* MAIN GRID: CONTROLS + PREVIEW */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120] lg:col-span-4">
          <h2 className="text-[16px] font-medium text-[#09090b] dark:text-white">
            {isUnlocked ? "Step 2: Customize & Download" : "Step 2: Complete All 20 Modules"}
          </h2>

          {!isUnlocked ? (
            <div className="space-y-3">
              <div className="border border-[#e4e4e7] bg-[#fafafa] p-4 dark:border-[#1e293b] dark:bg-[#050914]">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#09090b] dark:text-white">
                  <Lock className="h-3.5 w-3.5 text-[#0038c8] dark:text-[#60a5fa]" />
                  <span>Download Locked</span>
                </div>
                <p className="mt-1.5 text-[12px] leading-[18px] text-[#52525b] dark:text-[#94a3b8]">
                  {!verifiedEmail
                    ? "Enter your email above first, then finish all 20 modules (build checklist + mastery quiz) to unlock PNG downloads."
                    : `You have ${remainingModules.length} module${remainingModules.length === 1 ? "" : "s"} left to complete before this certificate unlocks.`}
                </p>
              </div>

              {remainingModules[0] && (
                <Link
                  href={`/learn/${remainingModules[0].slug}`}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 bg-[#0038c8] text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb]"
                >
                  Continue MOD {remainingModules[0].number}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}

              <button
                type="button"
                disabled
                className="inline-flex h-10 w-full cursor-not-allowed items-center justify-center gap-2 border border-[#e4e4e7] bg-[#fafafa] text-[13px] font-medium text-[#a1a1aa] dark:border-[#1e293b] dark:bg-[#050914] dark:text-[#475569]"
              >
                <Lock className="h-3.5 w-3.5" />
                Download Locked ({eligibility.fullyCompletedCount}/{TOTAL_MODULES})
              </button>
            </div>
          ) : (
            <>
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Full Name *
                </span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your Full Name"
                  className="mt-1 w-full border border-[#e4e4e7] bg-white px-3 py-2 text-[14px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  X / LinkedIn Handle (Optional)
                </span>
                <input
                  type="text"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="@yourhandle"
                  className="mt-1 w-full border border-[#e4e4e7] bg-white px-3 py-2 font-mono text-[13px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
                />
              </label>

              <div className="border border-[#c7d8ff] bg-[#eef3ff] p-3.5 dark:border-[#1e3a8a] dark:bg-[#0f172a]">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                  Verified Credential
                </p>
                <p className="mt-1 font-mono text-[13px] font-semibold text-[#09090b] dark:text-white">
                  {eligibility.certificateId}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#52525b] dark:text-[#94a3b8]">
                  {verifiedEmail} · 20/20 Complete
                </p>
              </div>

              <button
                type="button"
                onClick={downloadPng}
                disabled={!fullName.trim()}
                className="inline-flex h-10 w-full items-center justify-center gap-2 bg-[#0038c8] text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#2563eb]"
              >
                <Download className="h-4 w-4" />
                {fullName.trim() ? "Download 1200x675 PNG" : "Enter Full Name to Download"}
              </button>

              <button
                type="button"
                onClick={copySharePost}
                className="inline-flex h-10 w-full items-center justify-center gap-2 border border-[#e4e4e7] bg-white text-[13px] font-medium text-[#09090b] hover:border-[#0038c8] hover:text-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
              >
                {copiedPost ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedPost ? "Copied X / LinkedIn Post" : "Copy X / LinkedIn Post"}
              </button>
            </>
          )}
        </div>

        <div className="border border-[#e4e4e7] bg-white p-4 dark:border-[#1e293b] dark:bg-[#0b1120] lg:col-span-8">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
            <span>{isUnlocked ? "Verified 1200x675 Certificate" : "Locked Sample Preview"}</span>
            <span>{isUnlocked ? "PNG Unlocked" : "Watermarked Until 20/20"}</span>
          </div>
          <canvas
            ref={canvasRef}
            className="w-full border border-[#e4e4e7] dark:border-[#1e293b]"
          />
        </div>
      </div>

      {/* REMAINING MODULES TRACKER */}
      {!isUnlocked && (
        <div className="mt-10 border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                COMPLETION CHECKLIST ({TOTAL_MODULES - remainingModules.length}/{TOTAL_MODULES}{" "}
                DONE)
              </p>
              <h2 className="mt-1 text-[18px] font-medium text-[#09090b] dark:text-white">
                Remaining Modules to Unlock Your Certificate
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#71717a]">
              Each module needs Quiz + Build Task
            </span>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {CURRICULUM.map((mod) => {
              const tDone = taskSet.has(mod.id);
              const qDone = quizSet.has(mod.id);
              const bothDone = tDone && qDone;
              return (
                <Link
                  key={mod.id}
                  href={`/learn/${mod.slug}`}
                  className={`flex flex-col justify-between border p-3 transition-colors ${
                    bothDone
                      ? "border-[#c7d8ff] bg-[#eef3ff]/60 dark:border-[#1e3a8a] dark:bg-[#0f172a]"
                      : "border-[#e4e4e7] bg-white hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#050914]"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#0038c8] dark:text-[#60a5fa]">MOD {mod.number}</span>
                    <span className={bothDone ? "font-semibold text-[#0038c8]" : "text-[#71717a]"}>
                      {bothDone ? "DONE" : `${tDone ? "Task OK" : "Task"} · ${qDone ? "Quiz OK" : "Quiz"}`}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] font-medium text-[#09090b] dark:text-white">
                    {mod.shortTitle}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
