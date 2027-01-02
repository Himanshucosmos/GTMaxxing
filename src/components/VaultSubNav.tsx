"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const VAULT_TABS = [
  { href: "/vault", label: "Knowledge Vault", badge: "70+ Playbooks" },
  { href: "/projects", label: "Build Projects", badge: "Portfolio" },
  { href: "/prompts", label: "Prompt Vault", badge: "Copy-Ready" },
];

export function VaultSubNav() {
  const pathname = usePathname();

  return (
    <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-[#e4e4e7] pb-4 dark:border-[#1e293b]">
      {VAULT_TABS.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`inline-flex items-center gap-2 border px-3.5 py-2 text-[13px] font-medium transition-colors duration-75 ${
              active
                ? "border-[#0038c8] bg-[#0038c8] text-white dark:border-[#2563eb] dark:bg-[#2563eb]"
                : "border-[#e4e4e7] bg-white text-[#52525b] hover:border-[#0038c8] hover:text-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:text-[#94a3b8] dark:hover:border-[#3b82f6] dark:hover:text-white"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`font-mono text-[10px] uppercase tracking-wider ${
                active ? "text-white/80" : "text-[#71717a]"
              }`}
            >
              {tab.badge}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
