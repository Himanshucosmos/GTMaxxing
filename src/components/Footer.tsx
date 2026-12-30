import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 w-full bg-white pb-20 dark:bg-black md:pb-0">
      <div className="orgo-container border-t border-[#d9d9d9] pb-10 pt-12 dark:border-[#2e2e2e]">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <svg
                width="16"
                height="16"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-black dark:text-white"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="16" height="16" stroke="currentColor" strokeWidth="1.5" />
                <rect x="5" y="5" width="8" height="8" fill="currentColor" />
              </svg>
              <span className="text-[15px] font-medium tracking-[-0.02em] text-black dark:text-white">
                GTMaxxing
              </span>
            </div>
            <p className="mt-3 max-w-xs text-[14px] leading-[21px] text-[#5c5c5c] dark:text-[#a3a3a3]">
              Revenue systems for builders. Free forever, zero jargon, updated monthly.
            </p>
            <p className="mt-3 text-[13px] text-[#5c5c5c] dark:text-[#a3a3a3]">
              Direct contact &amp; sponsorships:{" "}
              <a
                href="mailto:himanshu.cosmos9@gmail.com"
                className="font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
              >
                himanshu.cosmos9@gmail.com
              </a>
            </p>
            <p className="mt-2 text-[13px] text-[#5c5c5c] dark:text-[#a3a3a3]">
              Enjoying the free curriculum?{" "}
              <a
                href="/api/go?slug=github-sponsors&placement=footer"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0038c8] hover:underline dark:text-[#60a5fa]"
              >
                Sponsor on GitHub (0% fee) -&gt;
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-[13px] font-medium text-black dark:text-white">Learn</h3>
              <ul className="mt-3 space-y-2 text-[13px] text-[#5c5c5c] dark:text-[#a3a3a3]">
                <li>
                  <Link href="/curriculum" className="hover:text-black dark:hover:text-white">
                    20 Modules
                  </Link>
                </li>
                <li>
                  <Link href="/vault" className="hover:text-black dark:hover:text-white">
                    Knowledge Vault
                  </Link>
                </li>
                <li>
                  <Link href="/prompts" className="hover:text-black dark:hover:text-white">
                    Prompt Vault
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-black dark:hover:text-white">
                    Weekly Projects
                  </Link>
                </li>
                <li>
                  <Link href="/certificate" className="hover:text-black dark:hover:text-white">
                    Builder Certificate
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-black dark:hover:text-white">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/glossary" className="hover:text-black dark:hover:text-white">
                    Glossary
                  </Link>
                </li>
                <li>
                  <Link href="/changelog" className="hover:text-black dark:hover:text-white">
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium text-black dark:text-white">Tools</h3>
              <ul className="mt-3 space-y-2 text-[13px] text-[#5c5c5c] dark:text-[#a3a3a3]">
                <li>
                  <Link
                    href="/tools/funnel-calculator"
                    className="hover:text-black dark:hover:text-white"
                  >
                    Funnel Math
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tools/email-linter"
                    className="hover:text-black dark:hover:text-white"
                  >
                    Email Linter
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tools/infra-calculator"
                    className="hover:text-black dark:hover:text-white"
                  >
                    Infra Planner
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tools/metric-diagnoser"
                    className="hover:text-black dark:hover:text-white"
                  >
                    Metric Triage
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tools/stack-picker"
                    className="hover:text-black dark:hover:text-white"
                  >
                    Budget Stack Picker
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-medium text-black dark:text-white">Sponsorships &amp; Contact</h3>
              <ul className="mt-3 space-y-2 text-[13px] text-[#5c5c5c] dark:text-[#a3a3a3]">
                <li>
                  <Link href="/sponsors" className="hover:text-black dark:hover:text-white">
                    Book a Weekly Slot
                  </Link>
                </li>
                <li>
                  <a
                    href="/api/go?slug=github-sponsors&placement=footer-links"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black dark:hover:text-white"
                  >
                    Buy a Coffee (GitHub Sponsors)
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:himanshu.cosmos9@gmail.com?subject=GTMaxxing%20Inquiry"
                    className="hover:text-black dark:hover:text-white"
                  >
                    himanshu.cosmos9@gmail.com
                  </a>
                </li>
                <li>
                  <Link href="/vault/capture" className="hover:text-black dark:hover:text-white">
                    Quick Add Resource
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-black dark:hover:text-white">
                    Founder Studio
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#d9d9d9] pt-6 text-[13px] text-[#737373] dark:border-[#262626] dark:text-[#8c8c8c] sm:flex-row sm:items-center">
          <p>© 2026 GTMaxxing. Free forever. Every weekly sponsor is explicitly labeled.</p>
          <p className="font-mono text-[11px] uppercase tracking-wider">
            CURRICULUM FIRST · ROTATING WEEKLY SPONSORS
          </p>
        </div>
      </div>
    </footer>
  );
}
