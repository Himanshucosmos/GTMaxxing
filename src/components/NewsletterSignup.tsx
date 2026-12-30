"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function NewsletterSignup({ source = "website" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Could not subscribe. Try again.");
        return;
      }
      setStatus("done");
      setMessage(
        data.alreadySubscribed
          ? `${email} is already on the bi-weekly dispatch list.`
          : `Subscribed ${email}. You will get our bi-weekly changelog and GTM breakdown every 2 weeks.`
      );
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  if (status === "done") {
    return (
      <div className="flex items-center gap-2.5 border border-[#d9d9d9] bg-[#f5f5f5] px-4 py-3 text-[13px] text-black dark:border-[#2e2e2e] dark:bg-[#111111] dark:text-white">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>{message}</span>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="flex-1 border border-[#d9d9d9] bg-white px-3.5 py-2.5 text-[13px] text-black placeholder:text-[#737373] focus:border-black focus:outline-none dark:border-[#333333] dark:bg-[#0d0d0d] dark:text-white dark:focus:border-white"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-1.5 bg-black px-5 py-2.5 text-[13px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#262626] disabled:opacity-60 dark:bg-white dark:text-black dark:hover:bg-[#d4d4d4]"
        >
          {status === "loading" ? "Saving..." : "Join Changelog"}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      {status === "error" && (
        <p className="font-mono text-[11px] text-red-600 dark:text-red-400">{message}</p>
      )}
    </form>
  );
}
