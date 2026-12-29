"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Award, Check, Copy, Download } from "lucide-react";
import { CURRICULUM } from "@/data/curriculum";

export default function CertificatePage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fullName, setFullName] = useState("Alex Rivera");
  const [handle, setHandle] = useState("@alexbuildsgtm");
  const [completedModules, setCompletedModules] = useState(0);
  const [completedQuizzes, setCompletedQuizzes] = useState(0);
  const [issueDate, setIssueDate] = useState("Dec 2026");
  const [copiedPost, setCopiedPost] = useState(false);

  useEffect(() => {
    try {
      let modCount = 0;
      let quizCount = 0;
      for (const m of CURRICULUM) {
        if (localStorage.getItem(`gtmaxxing_task_${m.slug}`) === "true") {
          modCount += 1;
        }
        if (localStorage.getItem(`gtmaxxing_quiz_${m.slug}`) === "passed") {
          quizCount += 1;
        }
      }
      setCompletedModules(modCount);
      setCompletedQuizzes(quizCount);
    } catch {
      // ignore
    }

    const now = new Date();
    setIssueDate(
      now.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    );
  }, []);

  const totalScore = completedModules + completedQuizzes;
  const tierLabel =
    totalScore >= 18
      ? "CERTIFIED GTM ENGINEER"
      : totalScore >= 6
        ? "PIPELINE ARCHITECT TRACK"
        : "GTM FOUNDATION BUILDER";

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

    // Top-right verified badge
    ctx.fillStyle = "#EEF3FF";
    ctx.fillRect(W - 380, 78, 304, 36);
    ctx.strokeStyle = "#C7D8FF";
    ctx.lineWidth = 1;
    ctx.strokeRect(W - 380, 78, 304, 36);
    ctx.fillStyle = "#0038C8";
    ctx.font = "600 13px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(tierLabel, W - 362, 101);

    // Certificate Eyebrow
    ctx.fillStyle = "#0038C8";
    ctx.font = "600 14px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("PROOF OF WORK // GO-TO-MARKET ENGINEERING", 76, 185);

    // Recipient Name
    const cleanName = fullName.trim() || "GTM Builder";
    ctx.fillStyle = "#09090B";
    ctx.font = "700 62px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(cleanName.slice(0, 28), 76, 262);

    // Handle
    ctx.fillStyle = "#52525B";
    ctx.font = "500 22px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(handle.trim() || "@gtmaxxing", 76, 304);

    // Description
    ctx.fillStyle = "#3F3F46";
    ctx.font = "400 21px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(
      "Has completed hands-on Go-To-Market (GTM) engineering labs covering outbound",
      76,
      366
    );
    ctx.fillText(
      "funnel math, Domain Name System (DNS) deliverability, Clay enrichment, and AI workflows.",
      76,
      398
    );

    // Progress metric boxes
    const boxes = [
      { label: "MODULES BUILT", val: `${completedModules} / ${CURRICULUM.length}` },
      { label: "QUIZZES PASSED", val: `${completedQuizzes} / ${CURRICULUM.length}` },
      { label: "ISSUED ON", val: issueDate },
    ];

    boxes.forEach((box, idx) => {
      const bx = 76 + idx * 280;
      const by = 450;
      ctx.fillStyle = "#FAFAFA";
      ctx.fillRect(bx, by, 256, 82);
      ctx.strokeStyle = "#E4E4E7";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, 256, 82);

      ctx.fillStyle = "#71717A";
      ctx.font = "600 12px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText(box.label, bx + 18, by + 28);

      ctx.fillStyle = "#0038C8";
      ctx.font = "700 24px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText(box.val, bx + 18, by + 62);
    });

    // Footer bar inside frame
    ctx.fillStyle = "#0038C8";
    ctx.fillRect(76, 566, W - 152, 42);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 14px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("GTMAXXING.ORG // FREE FOREVER OPEN GTM CURRICULUM", 96, 592);
    ctx.fillText("VERIFIED BUILDER CARD", W - 290, 592);
  }, [fullName, handle, completedModules, completedQuizzes, issueDate, tierLabel]);

  const downloadPng = () => {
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
    const text = [
      `Just earned my ${tierLabel} card on GTMaxxing (${completedModules}/${CURRICULUM.length} modules built, ${completedQuizzes}/${CURRICULUM.length} quizzes passed).`,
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
      <div className="max-w-2xl border-b border-[#e4e4e7] pb-6 dark:border-[#1e293b]">
        <div className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
          <Award className="h-3.5 w-3.5" />
          <span>Shareable Proof of Work</span>
        </div>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
          GTMaxxing Builder Certificate
        </h1>
        <p className="mt-2 text-[14px] leading-[22px] text-[#52525b] dark:text-[#94a3b8]">
          Your browser tracks every module checklist and active-recall quiz you complete. Enter
          your name below to generate a crisp 1200x675 PNG card ready to post on X or LinkedIn.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120] lg:col-span-4">
          <h2 className="text-[16px] font-medium text-[#09090b] dark:text-white">
            Customize Your Card
          </h2>

          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Full Name
            </span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your Name"
              className="mt-1 w-full border border-[#e4e4e7] bg-white px-3 py-2 text-[14px] text-[#09090b] outline-none focus:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
            />
          </label>

          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              X / LinkedIn Handle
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
              Detected Progress
            </p>
            <p className="mt-1 font-mono text-[13px] text-[#09090b] dark:text-white">
              Modules: {completedModules}/{CURRICULUM.length} · Quizzes: {completedQuizzes}/
              {CURRICULUM.length}
            </p>
            <p className="mt-1 text-[12px] text-[#52525b] dark:text-[#94a3b8]">
              Complete more lessons in the{" "}
              <Link href="/curriculum" className="text-[#0038c8] underline dark:text-[#60a5fa]">
                Curriculum
              </Link>{" "}
              to upgrade your tier to Certified GTM Engineer.
            </p>
          </div>

          <button
            type="button"
            onClick={downloadPng}
            className="inline-flex h-10 w-full items-center justify-center gap-2 bg-[#0038c8] text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#002999] dark:bg-[#2563eb]"
          >
            <Download className="h-4 w-4" />
            Download 1200x675 PNG
          </button>

          <button
            type="button"
            onClick={copySharePost}
            className="inline-flex h-10 w-full items-center justify-center gap-2 border border-[#e4e4e7] bg-white text-[13px] font-medium text-[#09090b] hover:border-[#0038c8] hover:text-[#0038c8] dark:border-[#1e293b] dark:bg-[#0f172a] dark:text-white"
          >
            {copiedPost ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiedPost ? "Copied X / LinkedIn Post" : "Copy X / LinkedIn Post"}
          </button>
        </div>

        <div className="border border-[#e4e4e7] bg-white p-4 dark:border-[#1e293b] dark:bg-[#0b1120] lg:col-span-8">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
            <span>Live 1200x675 Render Preview</span>
            <span>PNG Ready</span>
          </div>
          <canvas
            ref={canvasRef}
            className="w-full border border-[#e4e4e7] dark:border-[#1e293b]"
          />
        </div>
      </div>
    </div>
  );
}
