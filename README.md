# GTMaxxing

A free, beginner-first curriculum and toolset for Go-To-Market (GTM) engineering.

**Live site:** [https://gtmaxxing.org](https://gtmaxxing.org)

Most GTM resources assume you already know Clay, DNS warmup, APIs, and CRM architecture, or they lock the basics behind a $1,000 cohort. GTMaxxing puts the whole path online in plain English with zero login wall.

## What is inside

### 1. 20-Module Curriculum ([gtmaxxing.org/curriculum](https://gtmaxxing.org/curriculum))
Every lesson includes plain-English explanations, a hands-on build task, a short quiz, and open-source GitHub references.

| Phase | Modules | Focus |
| :--- | :--- | :--- |
| **01 / Foundations** | MOD 00 to MOD 03 | Start here if you are completely new. What GTM engineering is, outbound funnel math, ICP and TAM research, and basic offer framing. |
| **02 / Data & Tech** | MOD 04 to MOD 08 | Custom scraping (Google Maps, Ads Library), Pain-Qualified Segments (PQS), Clay enrichment waterfalls, webhooks, APIs, and Reverse ETL. |
| **03 / Execution** | MOD 09 to MOD 14 | Secondary domains, SPF/DKIM/DMARC setup, 15-day warmup schedules, plain-text cold email, campaign triage, LinkedIn/RB2B triggers, and Claude Code + MCP. |
| **04 / Scale & Career** | MOD 15 to MOD 19 | 100-account ABM + WhatsApp workflows, self-cleaning CRMs, building internal GTM apps on Cloudflare, portfolio builds, and landing a GTM role. |

Finish all 20 build tasks and all 20 quizzes with your synced email to claim a verifiable [Builder Certificate](https://gtmaxxing.org/certificate).

### 2. Five Free Browser Calculators ([gtmaxxing.org/tools](https://gtmaxxing.org/tools))
- **[Outbound Funnel & CTL Calculator](https://gtmaxxing.org/tools/funnel-calculator):** Model daily send volume, Contact-to-Lead Ratio (CTL), booked meetings, CAC, and ROI before buying domains.
- **[Cold Email Linter & Spintax Tester](https://gtmaxxing.org/tools/email-linter):** Check word count, spam words, AI writing tells, CTA friction, and live Spintax permutation counts.
- **[Sending Infrastructure & Warmup Planner](https://gtmaxxing.org/tools/infra-calculator):** Calculate exact secondary domains, Google/Microsoft inboxes, reserve pools, and a 15-day warmup ramp.
- **[Campaign Triage & Metric Diagnoser](https://gtmaxxing.org/tools/metric-diagnoser):** Enter your bounce rate, reply rate, and CTL to pinpoint whether deliverability, list quality, offer, or copy is broken.
- **[GTM Tech Stack Picker](https://gtmaxxing.org/tools/stack-picker):** Compare $0, $250, and $1,500 monthly stacks across enrichment, sequencers, automation, and CRM.

### 3. Open Resource Hubs
- **[Knowledge Vault](https://gtmaxxing.org/vault):** 70+ credited operator playbooks across Sales & Offers, SEO & AEO, cold email, Clay, deliverability, AI/MCP, and RevOps.
- **[GTM Glossary](https://gtmaxxing.org/glossary):** 44 plain-English definitions with real B2B examples (ICP, TAM, PQS, CTL, SPF, DKIM, DMARC, Reverse ETL, and more).
- **[Weekly Projects](https://gtmaxxing.org/projects):** Concrete weekend and portfolio builds you can show hiring managers or clients.
- **[Prompt Library](https://gtmaxxing.org/prompts):** Copy-paste Claygent, GPT, and Claude prompts for account research and qualification.
- **[Changelog](https://gtmaxxing.org/changelog):** Bi-weekly log of new modules, calculators, and Vault additions.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Hosting & Edge Runtime:** Cloudflare Workers via `@opennextjs/cloudflare`
- **Storage & Cron:** Cloudflare Workers KV (`GTMAXXING_KV`) + weekly Monday Cron Trigger (`0 9 * * 1`)
- **Security:** Custom Cloudflare Worker entrypoint (`custom-worker.ts`) enforcing CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, and `www` to apex `301` redirect

## Run Locally

```bash
git clone https://github.com/Himanshucosmos/GTMaxxing.git
cd GTMaxxing
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build (Cloudflare Workers)

```bash
npm run cf:build
npm run release:check
```

### Environment Variables

Set these as encrypted Worker secrets in Cloudflare (or in `.env.local` for local testing):

- `NEXT_PUBLIC_SITE_URL` (`https://gtmaxxing.org`)
- `ADMIN_SECRET` (founder PIN for `/admin` and protected endpoints)
- `VAULT_PIN` (PIN for quick-capturing new Vault resources)

## Contributing & Suggestions

Spot a broken link, outdated tool limit, or a great GTM playbook that belongs in the Vault?

- Submit a resource directly on [gtmaxxing.org/vault](https://gtmaxxing.org/vault) (click **Suggest a Resource**), or open a GitHub issue / pull request in this repo.
- Keep all copy plain, direct, and free of em dashes.

## Sponsors & Support

GTMaxxing is free forever. Hosting and maintenance are funded by a transparent 10-slot weekly sponsor wall ($20/week) and community coffee tips.

- **Sponsor a slot:** [gtmaxxing.org/sponsors](https://gtmaxxing.org/sponsors)
- **Contact:** `himanshu.cosmos9@gmail.com`
