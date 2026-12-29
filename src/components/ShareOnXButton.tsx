"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

interface ShareOnXButtonProps {
  text: string;
  label?: string;
}

export function ShareOnXButton({ text, label = "Share Result on X" }: ShareOnXButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const intentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(intentUrl, "_blank", "noopener,noreferrer");
    try {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex h-9 items-center gap-1.5 border border-[#0038c8] bg-[#eef3ff] px-3 font-mono text-[11px] font-medium uppercase tracking-wider text-[#0038c8] transition-colors duration-75 hover:bg-[#0038c8] hover:text-white dark:border-[#3b82f6] dark:bg-[#0f172a] dark:text-[#60a5fa] dark:hover:bg-[#2563eb] dark:hover:text-white"
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
      <span>{copied ? "Opened X & Copied" : label}</span>
    </button>
  );
}
