---
name: gtmaxxing-engineering-memory
description: >-
  Distilled engineering, UI taste, marketing/GTM, lean architecture, and web scraping
  standards incorporated from 8 curated GitHub agent-skill repositories for GTMaxxing.
---

# GTMaxxing Engineering, Taste, Marketing & Scraping Memory

This skill permanently integrates the core principles from the 8 curated open-source skill repositories provided by the founder:

1. **UI Taste & Anti-AI-Slop (`Leonxlnx/taste-skill`)**
   - Reject generic template layouts, purple gradients, and soft rounded SaaS cards.
   - Maintain strict visual discipline: GTMaxxing's `0px` Swiss geometry, Crisp White + Electric Cobalt (`#0038C8`) + Midnight Navy Dark Mode, clear typographic hierarchy, and intentional whitespace.
   - Verify real rendered output instead of assuming CSS looks right.

2. **Senior Engineering Discipline & Verification Gates (`addyosmani/agent-skills`)**
   - Never skip verification: run `npm run cf:build` and `npm run release:check` after changes.
   - Plan before editing, keep types strict, handle failure states gracefully (e.g., Cloudflare KV fallbacks, Dodo Payments fallback), and document runbooks clearly.

3. **Lean Code & YAGNI Minimalism (`DietrichGebert/ponytail`)**
   - The best code is the code you never wrote: avoid unnecessary npm bloat (prefer native `fetch()` REST APIs for Cloudflare KV, Upstash, Resend, and Dodo Payments over heavy SDKs).
   - Keep scope tight, refactor cleanly, and do not over-engineer abstractions.

4. **Growth Marketing, CRO, Positioning & SEO/AEO (`coreyhaines31/marketingskills`)**
   - Lead every page and tweet with a concrete buyer pain or sharp outcome, never generic corporate fluff.
   - Pair every technical feature with clear conversion mechanics (email continuity sync, Builder Certificate viral loop, Dodo Payments self-serve sponsor checkout, FAQPage + Course JSON-LD, `llms.txt`).

5. **Production Web Scraping & Data Extraction (`The-Web-Scraping-Insider/awesome-web-scraping-skills` & `sickn33/agentic-awesome-skills` HasData reference)**
   - Match the scraper tier to the target: simple HTTP/RSS/JSON APIs first, headless Playwright/Crawl4AI/Firecrawl for JS-rendered sites, and managed scraping APIs (Apify, HasData) for Google Maps, directories, and Meta/LinkedIn Ad Libraries.
   - Always teach rate limiting, clean JSON schema extraction, deduplication, and compliant public-data hygiene.

6. **Composable Agent Skills, Sub-Agents & MCP Tooling (`ComposioHQ/awesome-claude-skills` & `alirezarezvani/claude-skills`)**
   - Structure agent workflows around modular `SKILL.md` contracts, `CLAUDE.md` guardrails, and scoped Model Context Protocol (MCP) connectors (read/stage-only before human approval).
