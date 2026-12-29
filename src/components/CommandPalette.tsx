"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { CURRICULUM } from "@/data/curriculum";
import { GLOSSARY } from "@/data/glossary";

interface SearchItem {
  id: string;
  group: "Module" | "Tool" | "Glossary" | "Vault";
  title: string;
  subtitle: string;
  href: string;
}

const STATIC_ITEMS: SearchItem[] = [
  {
    id: "tool-funnel",
    group: "Tool",
    title: "Outbound Funnel & Contact-to-Lead Calculator",
    subtitle: "Forecast meetings, deals, CAC, and ROI from daily sends",
    href: "/tools/funnel-calculator",
  },
  {
    id: "tool-linter",
    group: "Tool",
    title: "Cold Email Linter & Spintax Tester",
    subtitle: "Instant 0 to 100 audit + live Spintax variant generator",
    href: "/tools/email-linter",
  },
  {
    id: "tool-infra",
    group: "Tool",
    title: "Sending Infrastructure & 15-Day Warmup Planner",
    subtitle: "Size secondary domains, inboxes, reserves, and monthly budget",
    href: "/tools/infra-calculator",
  },
  {
    id: "tool-triage",
    group: "Tool",
    title: "Campaign Triage & Metric Diagnoser",
    subtitle: "Pinpoint deliverability, list, offer, or copy issues in 10 seconds",
    href: "/tools/metric-diagnoser",
  },
  {
    id: "vault-prompts",
    group: "Vault",
    title: "Production GTM Prompt & Template Vault",
    subtitle: "Copy-paste Claygent, Claude Code, n8n, SQL & Zintlr prompts",
    href: "/prompts",
  },
  {
    id: "vault-knowledge",
    group: "Vault",
    title: "Open GTM Knowledge Vault (40+ Credited Creators)",
    subtitle: "Search distilled playbooks from top YouTube & X GTM engineers",
    href: "/vault",
  },
  {
    id: "vault-capture",
    group: "Vault",
    title: "Phone Quick Dump -> Knowledge Vault",
    subtitle: "Dump YouTube, X, or field notes directly from your phone",
    href: "/vault/capture",
  },
  {
    id: "tool-stack-picker",
    group: "Tool",
    title: "Budget GTM Stack Picker ($0 / $250 / $1,500)",
    subtitle: "Exact 5-layer Go-To-Market stack, monthly total, and setup order",
    href: "/tools/stack-picker",
  },
  {
    id: "builder-certificate",
    group: "Vault",
    title: "GTMaxxing Builder Certificate (PNG)",
    subtitle: "Download your 1200x675 Proof-of-Work card for X & LinkedIn",
    href: "/certificate",
  },
  {
    id: "faq-page",
    group: "Vault",
    title: "Frequently Asked Questions (FAQ)",
    subtitle: "Answers on budgets, deliverability, Clay vs Zintlr, and saving progress",
    href: "/faq",
  },
  {
    id: "junior-projects",
    group: "Vault",
    title: "Weekly Junior GTM Project Lab",
    subtitle: "Hands-on weekend & portfolio projects with Proof-of-Work templates",
    href: "/projects",
  },
];

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openPalette = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      previousFocusRef.current = document.activeElement;
    }
    setOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  }, []);

  const allItems = useMemo<SearchItem[]>(() => {
    const mods: SearchItem[] = CURRICULUM.map((m) => ({
      id: m.id,
      group: "Module",
      title: `MOD ${m.number}: ${m.title}`,
      subtitle: m.summary,
      href: `/learn/${m.slug}`,
    }));
    const terms: SearchItem[] = GLOSSARY.map((g) => ({
      id: `gloss-${g.id}`,
      group: "Glossary",
      title: `${g.acronym} (${g.fullForm})`,
      subtitle: g.plainEnglish,
      href: "/glossary",
    }));
    return [...STATIC_ITEMS, ...mods, ...terms];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [allItems, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          closePalette();
        } else {
          openPalette();
        }
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        closePalette();
      }
    };
    const onCustomOpen = () => openPalette();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("gtmaxxing-open-cmdk", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("gtmaxxing-open-cmdk", onCustomOpen);
    };
  }, [open, openPalette, closePalette]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  if (!open) return null;

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search GTMaxxing"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh]"
      onClick={closePalette}
    >
      <div
        className="w-full max-w-xl border border-[#c4c4c4] bg-white dark:bg-black"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#d9d9d9] px-4 py-3 dark:border-[#2e2e2e]">
          <Search className="h-4 w-4 text-[#737373]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIdx((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && filtered[activeIdx]) {
                e.preventDefault();
                navigate(filtered[activeIdx].href);
              }
            }}
            placeholder="Jump to any module, calculator, prompt, or acronym (ICP, SPF, n8n)..."
            className="w-full border-0 bg-transparent text-[14px] text-black outline-none placeholder:text-[#737373] dark:text-white"
          />
          <button
            type="button"
            onClick={closePalette}
            className="p-1 text-[#737373] hover:text-black dark:hover:text-white"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#d9d9d9] dark:divide-[#2e2e2e]">
          {filtered.length === 0 ? (
            <p className="p-6 text-center text-[13px] text-[#737373]">
              No matches for &quot;{query}&quot;. Try ICP, Warmup, Linter, or Zintlr.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => navigate(item.href)}
                  className={`flex w-full items-start justify-between gap-4 px-4 py-3 text-left transition-colors duration-75 ${
                    selected
                      ? "bg-black text-white dark:bg-white dark:text-black"
                      : "bg-white text-black dark:bg-black dark:text-white"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium">{item.title}</p>
                    <p
                      className={`mt-0.5 truncate text-[12px] ${
                        selected
                          ? "text-white/75 dark:text-black/75"
                          : "text-[#5c5c5c] dark:text-[#a3a3a3]"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                      selected
                        ? "text-[#93c5fd] dark:text-[#0038c8]"
                        : "text-[#737373] dark:text-[#8c8c8c]"
                    }`}
                  >
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#d9d9d9] bg-[#f5f5f5] px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-[#737373] dark:border-[#2e2e2e] dark:bg-[#0a0a0a]">
          <span>Arrows to navigate · Enter to open</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
