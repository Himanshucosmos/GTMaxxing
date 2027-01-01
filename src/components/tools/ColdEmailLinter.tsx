"use client";

import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FilePlus2,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { ShareOnXButton } from "@/components/ShareOnXButton";

const SAMPLE_GOOD = {
  subject: "quick question",
  body: `{Hey|Hi} {{first_name}} - {built|put together} a verified list of 40 hiring B2B SaaS accounts for {{company_name}}.

{Did|Ran} the same for a RevOps agency last month and they booked 9 calls in 14 days.

{Mind if I send it over|Want me to share the sheet}?`,
};

const SAMPLE_BAD = {
  subject: "REVOLUTIONIZE Your Outbound Pipeline Today!! 🚀",
  body: `Dear {{first_name}},

I hope this email finds you well! We are a full-service B2B growth agency — specializing in SEO, paid ads, cold email, LinkedIn, and web design — that helps companies like yours scale revenue seamlessly.

We would love to offer you a completely free 20-step audit of your broken outbound system so we can show you our synergy. Do you have 15 minutes this Tuesday or Thursday at 2pm to hop on a quick discovery call?

Best regards,
Alex`,
};

const SPAM_WORDS = [
  "revolutionize",
  "guarantee",
  "free audit",
  "synergy",
  "100%",
  "act now",
  "click here",
  "hope this email finds you well",
];

function parseSpintax(text: string): { count: number; preview: (seed: number) => string } {
  const regex = /\{([^{}]+)\}/g;
  let count = 1;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const options = match[1].split("|").filter(Boolean);
    if (options.length > 1) {
      count *= options.length;
    }
  }
  const preview = (seed: number) => {
    let idx = seed;
    return text.replace(regex, (_, group: string) => {
      const options = group.split("|").filter(Boolean);
      if (options.length === 0) return "";
      const pick = options[idx % options.length];
      idx += 1;
      return pick;
    });
  };
  return { count, preview };
}

export function ColdEmailLinter() {
  const [subject, setSubject] = useState(SAMPLE_GOOD.subject);
  const [body, setBody] = useState(SAMPLE_GOOD.body);
  const [seed, setSeed] = useState(0);
  const [statusNote, setStatusNote] = useState<string>("");
  const [copiedPreview, setCopiedPreview] = useState(false);
  const [spinAnim, setSpinAnim] = useState(false);
  const subjectInputRef = useRef<HTMLInputElement>(null);

  const activePreset =
    subject === SAMPLE_GOOD.subject && body === SAMPLE_GOOD.body
      ? "good"
      : subject === SAMPLE_BAD.subject && body === SAMPLE_BAD.body
        ? "bad"
        : subject.trim() === "" && body.trim() === ""
          ? "blank"
          : "custom";

  const flashStatus = (msg: string) => {
    setStatusNote(msg);
    setTimeout(() => {
      setStatusNote((prev) => (prev === msg ? "" : prev));
    }, 2000);
  };

  const handleLoadGood = () => {
    setSubject(SAMPLE_GOOD.subject);
    setBody(SAMPLE_GOOD.body);
    setSeed(0);
    flashStatus("Strong draft loaded");
  };

  const handleLoadBad = () => {
    setSubject(SAMPLE_BAD.subject);
    setBody(SAMPLE_BAD.body);
    setSeed(0);
    flashStatus("Bad draft loaded");
  };

  const handleNewBlank = () => {
    setSubject("");
    setBody("");
    setSeed(0);
    flashStatus("Cleared: paste or write your own email");
    setTimeout(() => subjectInputRef.current?.focus(), 20);
  };

  const handleSpin = () => {
    setSeed((s) => s + 1);
    setSpinAnim(true);
    setTimeout(() => setSpinAnim(false), 320);
  };

  const analysis = useMemo(() => {
    const { count: spintaxVariants, preview } = parseSpintax(body);
    const renderedBody = preview(seed);
    const words = renderedBody
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 0);
    const wordCount = words.length;
    const subjectWords = subject.trim().split(/\s+/).filter(Boolean);

    const hasEmDash = body.includes("—") || body.includes("–");
    const hasHardCta =
      /\b(15 minutes|30 minutes|calendar|book a call|discovery call|hop on a call|tuesday|thursday)\b/i.test(
        renderedBody
      );
    const hasTitleCaseOrCaps =
      subject.length > 0 &&
      (subject === subject.toUpperCase() ||
        subjectWords.filter((w) => /^[A-Z]/.test(w)).length >= 2);
    const hasEmojiOrExclaim = /[!?🚀🔥💰✨]|[\u{1F300}-\u{1FAFF}]/u.test(subject);
    const foundSpam = SPAM_WORDS.filter((sw) =>
      (subject + " " + renderedBody).toLowerCase().includes(sw)
    );

    const checks = [
      {
        label: "Word count (ideal 25 to 55 words)",
        pass: wordCount >= 15 && wordCount <= 65,
        detail: `${wordCount} words`,
      },
      {
        label: "Subject line (1 to 3 words, lowercase, no hype)",
        pass:
          subjectWords.length >= 1 &&
          subjectWords.length <= 4 &&
          !hasTitleCaseOrCaps &&
          !hasEmojiOrExclaim,
        detail: `${subjectWords.length} words`,
      },
      {
        label: "No em dashes (avoids AI-generated tell)",
        pass: !hasEmDash,
        detail: hasEmDash ? "Found em/en dash" : "Clean",
      },
      {
        label: "Soft / value CTA (no hard meeting ask)",
        pass: !hasHardCta,
        detail: hasHardCta ? "Hard time ask detected" : "Low-friction CTA",
      },
      {
        label: "Spintax fingerprint protection",
        pass: spintaxVariants >= 4,
        detail: `${spintaxVariants.toLocaleString()} unique variants`,
      },
      {
        label: "No spammy / cliché phrases",
        pass: foundSpam.length === 0,
        detail: foundSpam.length ? `Flagged: ${foundSpam.join(", ")}` : "Clean",
      },
    ];

    const passed = checks.filter((c) => c.pass).length;
    const score = Math.round((passed / checks.length) * 100);

    return { checks, score, spintaxVariants, renderedBody, wordCount };
  }, [subject, body, seed]);

  const handleCopyPreview = () => {
    const text = `${subject ? `Subject: ${subject}\n\n` : ""}${analysis.renderedBody}`;
    navigator.clipboard.writeText(text);
    setCopiedPreview(true);
    setTimeout(() => setCopiedPreview(false), 1800);
  };

  const currentVariantNum =
    analysis.spintaxVariants > 1 ? (seed % analysis.spintaxVariants) + 1 : 1;

  return (
    <div className="border border-[#e4e4e7] bg-white dark:border-[#1e293b] dark:bg-[#0b1120]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e7] px-5 py-4 dark:border-[#1e293b]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center bg-[#eef3ff] text-[#0038c8] dark:bg-[#0f172a] dark:text-[#60a5fa]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-[#09090b] dark:text-white">
              Cold Email Linter &amp; Spintax Tester
            </h3>
            <p className="font-mono text-[11px] text-[#71717a] dark:text-[#94a3b8]">
              {statusNote ? statusNote.toUpperCase() : "INSTANT DELIVERABILITY & CONVERSION AUDIT"}
            </p>
          </div>
        </div>

        {/* Clear 3-mode interactive control bar with active state */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleLoadGood}
            aria-pressed={activePreset === "good"}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-medium ${
              activePreset === "good" ? "gtm-btn-tool-active" : "gtm-btn-tool"
            }`}
          >
            {activePreset === "good" && <Check className="h-3 w-3" />}
            Strong Draft
          </button>
          <button
            type="button"
            onClick={handleLoadBad}
            aria-pressed={activePreset === "bad"}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-medium ${
              activePreset === "bad"
                ? "cursor-pointer border border-amber-600 bg-amber-600 text-white shadow-[2px_2px_0_rgba(217,119,6,0.3)]"
                : "gtm-btn-tool"
            }`}
          >
            {activePreset === "bad" && <AlertTriangle className="h-3 w-3" />}
            Bad Draft
          </button>
          <button
            type="button"
            onClick={handleNewBlank}
            aria-pressed={activePreset === "blank"}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-medium ${
              activePreset === "blank" ? "gtm-btn-tool-active" : "gtm-btn-tool"
            }`}
          >
            <FilePlus2 className="h-3 w-3" />
            New Blank Email
          </button>
        </div>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div>
            <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#71717a] dark:text-[#94a3b8]">
              Subject Line
            </label>
            <input
              ref={subjectInputRef}
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. quick question"
              className="mt-1.5 w-full border border-[#d4d4d8] bg-[#fafafa] px-3.5 py-2 text-sm text-[#09090b] focus:border-[#0038c8] focus:bg-white focus:outline-none dark:border-[#334155] dark:bg-[#0f172a] dark:text-white dark:focus:border-[#60a5fa]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#71717a] dark:text-[#94a3b8]">
                Email Body (supports {"{option1|option2}"} spintax)
              </label>
              <span className="font-mono text-[11px] text-[#71717a] dark:text-[#94a3b8]">
                {analysis.wordCount} words
              </span>
            </div>
            <textarea
              rows={7}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Paste your cold email here to lint word count, spam triggers, CTA friction, and spintax..."
              className="mt-1.5 w-full border border-[#d4d4d8] bg-[#fafafa] p-3.5 font-mono text-xs leading-relaxed text-[#09090b] focus:border-[#0038c8] focus:bg-white focus:outline-none dark:border-[#334155] dark:bg-[#0f172a] dark:text-white dark:focus:border-[#60a5fa]"
            />
          </div>

          <div className="border border-[#e4e4e7] bg-[#fafafa] p-3.5 dark:border-[#1e293b] dark:bg-[#0f172a]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#71717a] dark:text-[#94a3b8]">
                Spintax Preview · Variant #{currentVariantNum} of{" "}
                {analysis.spintaxVariants.toLocaleString()}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleSpin}
                  disabled={analysis.spintaxVariants <= 1}
                  className="gtm-btn-tool inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-medium disabled:opacity-45"
                >
                  <RefreshCw
                    className={`h-3 w-3 transition-transform duration-300 ${
                      spinAnim ? "rotate-180" : ""
                    }`}
                  />
                  Spin Variant
                </button>
                <button
                  type="button"
                  onClick={handleCopyPreview}
                  disabled={!analysis.renderedBody.trim()}
                  className="gtm-btn-tool inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-medium disabled:opacity-45"
                >
                  {copiedPreview ? (
                    <Check className="h-3 w-3 text-emerald-600" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copiedPreview ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
            <p
              key={seed}
              className="gtm-flash-pulse mt-2.5 whitespace-pre-wrap p-1 text-xs leading-relaxed text-[#18181b] dark:text-[#e2e8f0]"
            >
              {analysis.renderedBody || "Start typing above to preview your rendered email."}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between border border-[#e4e4e7] bg-[#fafafa] p-4 dark:border-[#1e293b] dark:bg-[#0f172a]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717a] dark:text-[#94a3b8]">
                  Lint Score
                </p>
                <p className="mt-0.5 text-xs text-[#52525b] dark:text-[#cbd5e1]">
                  {analysis.score >= 85
                    ? "Ready for split-testing."
                    : analysis.score >= 50
                      ? "Tighten flagged rules before scaling."
                      : "High spam & ignore risk: rewrite."}
                </p>
              </div>
              <span
                className={`font-mono text-3xl font-bold tabular-nums ${
                  analysis.score >= 85
                    ? "text-[#0038c8] dark:text-[#60a5fa]"
                    : analysis.score >= 50
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-red-600 dark:text-red-400"
                }`}
              >
                {analysis.score}
                <span className="text-sm font-normal text-[#71717a]">/100</span>
              </span>
            </div>

            <div className="mt-3 flex justify-end">
              <ShareOnXButton
                text={`My cold email just scored ${analysis.score}/100 on the free GTMaxxing Cold Email Linter (deliverability, length & spintax check).\n\nTest yours free: https://gtmaxxing.org/tools/email-linter`}
              />
            </div>

            <ul className="mt-3 divide-y divide-[#e4e4e7] border border-[#e4e4e7] dark:divide-[#1e293b] dark:border-[#1e293b]">
              {analysis.checks.map((c) => (
                <li
                  key={c.label}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                >
                  <span className="flex items-center gap-2 text-[#18181b] dark:text-[#e2e8f0]">
                    {c.pass ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0038c8] dark:text-[#60a5fa]" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                    )}
                    {c.label}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-[#71717a] dark:text-[#94a3b8]">
                    {c.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#c7d8ff] bg-[#eef3ff]/60 p-3.5 text-xs leading-relaxed text-[#3f3f46] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#cbd5e1]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                Pro Tip · Featured Partner
              </span>
              <a
                href="https://www.zintlr.com/?utm_source=gtmaxxing&utm_medium=email_linter&utm_campaign=partner"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#0038c8] hover:underline dark:text-[#60a5fa]"
              >
                Try Zintlr zPersonality
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-1">
              Matching tone to the buyer matters: direct executives prefer 25-word bullet pitches,
              while analytical buyers reply to proof decks. Zintlr&apos;s{" "}
              <code className="bg-white px-1 py-0.5 font-mono text-[11px] dark:bg-[#0b1120]">
                zPersonality
              </code>{" "}
              scores DISC/OCEAN profiles automatically before you send.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
