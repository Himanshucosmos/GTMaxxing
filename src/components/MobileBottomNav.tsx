"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Calculator, Home, Library, Search } from "lucide-react";

const TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/curriculum", label: "Learn", icon: BookOpen },
  { href: "/tools", label: "Tools", icon: Calculator },
  { href: "/vault", label: "Vault", icon: Library },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="safe-pb fixed inset-x-0 bottom-0 z-40 border-t border-[#e4e4e7] bg-white/95 backdrop-blur-xs dark:border-[#1e293b] dark:bg-[#050914]/95 md:hidden"
    >
      <div className="grid grid-cols-5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname === tab.href ||
                pathname?.startsWith(tab.href + "/") ||
                (tab.href === "/curriculum" && pathname?.startsWith("/learn/"));

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex min-h-[54px] flex-col items-center justify-center gap-1 pt-1.5 text-[10px] font-medium transition-colors duration-75 ${
                active
                  ? "border-t-2 border-t-[#0038c8] text-[#0038c8] dark:border-t-[#60a5fa] dark:text-[#60a5fa]"
                  : "border-t-2 border-t-transparent text-[#52525b] dark:text-[#94a3b8]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("gtmaxxing-open-cmdk"))}
          className="flex min-h-[54px] flex-col items-center justify-center gap-1 border-t-2 border-t-transparent pt-1.5 text-[10px] font-medium text-[#52525b] dark:text-[#94a3b8]"
          aria-label="Search GTMaxxing"
        >
          <Search className="h-4 w-4" />
          <span>Search</span>
        </button>
      </div>
    </nav>
  );
}
