"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/curriculum", label: "Curriculum" },
  { href: "/tools", label: "Tools" },
  { href: "/vault", label: "Vault" },
  { href: "/sponsors", label: "Sponsors" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full border-b border-[#e4e4e7] bg-white dark:border-[#1e293b] dark:bg-[#050914]">
      <div className="orgo-container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5">
            {/* Crisp 0px Cobalt geometric brand mark */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[#0038c8] dark:text-[#2563eb]"
              aria-hidden="true"
            >
              <rect x="1" y="1" width="16" height="16" fill="currentColor" />
              <rect x="5.5" y="5.5" width="7" height="7" fill="#ffffff" />
            </svg>
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#09090b] dark:text-white">
              GTMaxxing
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(item.href)) ||
                (item.href === "/vault" &&
                  (pathname?.startsWith("/projects") || pathname?.startsWith("/prompts")));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[14px] transition-colors duration-75 ${
                    active
                      ? "font-medium text-black dark:text-white"
                      : "text-[#5c5c5c] hover:text-black dark:text-[#a3a3a3] dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("gtmaxxing-open-cmdk"))}
            className="inline-flex h-[34px] items-center gap-2 border border-[#d9d9d9] px-2.5 font-mono text-[11px] text-[#5c5c5c] transition-colors duration-75 hover:border-black hover:text-black dark:border-[#2e2e2e] dark:text-[#a3a3a3] dark:hover:border-[#c4c4c4] dark:hover:text-white"
            title="Quick Search (Cmd+K)"
          >
            <span>Search</span>
            <kbd className="border border-[#d9d9d9] px-1 text-[10px] dark:border-[#2e2e2e]">
              ⌘K
            </kbd>
          </button>
          <ThemeToggle />
          <Link
            href="/learn/what-is-gtm-engineering"
            className="inline-flex h-[34px] items-center bg-black px-3.5 text-[14px] font-medium text-white transition-transform duration-75 active:scale-[0.96] hover:bg-[#262626] dark:bg-white dark:text-black dark:hover:bg-[#d4d4d4]"
          >
            Start Learning
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("gtmaxxing-open-cmdk"))}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#d9d9d9] text-black dark:border-[#2e2e2e] dark:text-white"
            aria-label="Search GTMaxxing"
          >
            <Search className="h-4 w-4" />
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#d9d9d9] text-black dark:border-[#2e2e2e] dark:text-white"
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-y border-[#d9d9d9] bg-white py-4 dark:border-[#2e2e2e] dark:bg-[#050914] md:hidden">
          <div className="orgo-container flex flex-col gap-1">
            {[
              ...NAV_LINKS,
              { href: "/projects", label: "Build Projects" },
              { href: "/prompts", label: "Prompt Vault" },
              { href: "/glossary", label: "Glossary" },
              { href: "/faq", label: "FAQ" },
              { href: "/certificate", label: "Builder Certificate" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#f4f4f5] text-[15px] text-[#09090b] last:border-b-0 dark:border-[#1e293b] dark:text-[#e2e8f0]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/learn/what-is-gtm-engineering"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex h-12 items-center justify-center bg-[#0038c8] text-[15px] font-medium text-white dark:bg-[#2563eb]"
            >
              Start Module 00
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
