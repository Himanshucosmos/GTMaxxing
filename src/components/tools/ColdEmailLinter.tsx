"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertTriangle, RefreshCw, Sparkles } from "lucide-react";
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

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef3ff] text-[#0038c8]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-zinc-950">
              Cold Email Linter & Spintax Tester
            </h3>
            <p className="font-mono text-[11px] text-zinc-500">
              INSTANT DELIVERABILITY & CONVERSION AUDIT
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSubject(SAMPLE_GOOD.subject);
              setBody(SAMPLE_GOOD.body);
            }}
            className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 hover:border-[#0038c8]/40 hover:text-[#0038c8]"
          >
            Load Strong Draft
          </button>
          <button
            type="button"
            onClick={() => {
              setSubject(SAMPLE_BAD.subject);
              setBody(SAMPLE_BAD.body);
            }}
            className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 hover:border-amber-400 hover:text-amber-800"
          >
            Load Bad Draft
          </button>
        </div>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div>
            <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Subject Line
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. quick question"
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-950 focus:border-[#0038c8] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Email Body (supports {"{option1|option2}"} spintax)
              </label>
              <span className="font-mono text-[11px] text-zinc-500">
                {analysis.wordCount} words
              </span>
            </div>
            <textarea
              rows={7}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-xs leading-relaxed text-zinc-950 focus:border-[#0038c8] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Spintax Live Preview ({analysis.spintaxVariants.toLocaleString()} variants)
              </span>
              <button
                type="button"
                onClick={() => setSeed((s) => s + 1)}
                className="inline-flex items-center gap-1 rounded border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-700 hover:border-[#0038c8]/40 hover:text-[#0038c8]"
              >
                <RefreshCw className="h-3 w-3" />
                Spin Variant
              </button>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-zinc-800">
              {analysis.renderedBody}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Lint Score
                </p>
                <p className="mt-0.5 text-xs text-zinc-600">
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
                    ? "text-[#0038c8]"
                    : analysis.score >= 50
                      ? "text-amber-600"
                      : "text-red-600"
                }`}
              >
                {analysis.score}
                <span className="text-sm font-normal text-zinc-400">/100</span>
              </span>
            </div>

            <div className="mt-3 flex justify-end">
              <ShareOnXButton
                text={`My cold email just scored ${analysis.score}/100 on the free GTMaxxing Cold Email Linter (deliverability, length & spintax check).\n\nTest yours free: https://gtmaxxing.org/tools/email-linter`}
              />
            </div>

            <ul className="mt-3 divide-y divide-zinc-100 rounded-lg border border-zinc-200">
              {analysis.checks.map((c) => (
                <li
                  key={c.label}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                >
                  <span className="flex items-center gap-2 text-zinc-800">
                    {c.pass ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0038c8]" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                    )}
                    {c.label}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                    {c.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#c7d8ff] bg-[#eef3ff]/60 p-3.5 text-xs leading-relaxed text-zinc-700">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8]">
                Pro Tip · Featured Partner
              </span>
              <a
                href="https://www.zintlr.com/?utm_source=gtmaxxing&utm_medium=email_linter&utm_campaign=partner"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#0038c8] hover:underline"
              >
                Try Zintlr zPersonality
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-1">
              Matching tone to the buyer matters: direct executives prefer 25-word bullet pitches,
              while analytical buyers reply to proof decks. Zintlr&apos;s{" "}
              <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">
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
