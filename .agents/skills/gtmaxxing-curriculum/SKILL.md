---
name: gtmaxxing-curriculum
description: >-
  Editorial, pedagogical, visual, and communication standards for GTMaxxing: a free,
  beginner-first interactive learning platform for Go-To-Market (GTM) engineers.
  Always read and follow this skill before authoring or updating any GTMaxxing
  lesson, interactive tool, glossary entry, UI component, or chat response.
---

# GTMaxxing Curriculum, Design & Communication Standards

GTMaxxing exists for **true beginners**: people who know nothing about Go-To-Market (GTM) engineering and want to take their first confident step into building real revenue systems.

## 1. Zero Long Hyphens / Em-Dash Rule (STRICT, NON-NEGOTIABLE)
- **NEVER use em dashes, en dashes, or double hyphens anywhere:**
  - Not in website copy, headings, labels, tables, metadata, or lessons.
  - Not in skill files, plans, or artifacts.
  - **Not in assistant chat replies to the user.**
- Always use commas, colons, parentheses, periods, or clean slashes (`/`) instead.
- The ONLY permitted exception is inside code regexes that detect em dashes in user-pasted drafts (specifically inside `ColdEmailLinter.tsx`).

## 2. Zero-Jargon / Full-Form Rule
- **Never drop an unexplained acronym.** Always write the full form first followed by the acronym in parentheses: e.g., `Ideal Customer Profile (ICP)`, `Total Addressable Market (TAM)`, `Sales Development Representative (SDR)`, `Customer Relationship Management (CRM)`, `Average Contract Value (ACV)`, `Contact-to-Lead (CTL)`, `Call to Action (CTA)`, `Application Programming Interface (API)`, `Domain Name System (DNS)`, `Sender Policy Framework (SPF)`.
- Link every lesson to its Acronyms Decoded strip (`glossaryTerms` in `src/data/curriculum.ts`) and lead every lesson with a plain-English analogy.

## 3. True Depth & Mandatory Click-by-Click Tool Setup Guides
- Every live module MUST include: plain-English analogy, interactive acronym decoder, 2 to 4 substantial sections with real worked examples and Good vs. Bad comparisons, an interactive tool or hands-on build checklist (`Done when:`), and expandable click-by-click tool setup guides (`setupGuideIds` from `src/data/toolSetups.ts`).
- Never just drop a link to a tool (`Zintlr`, `n8n`, `Clay`, `Apollo.io`, `Postman`, `HubSpot`, `Smartlead`, `Porkbun DNS`, `MillionVerifier`, `Claude Code + MCP`, `Looker Studio`) without a beginner setup guide.

## 4. Design System: Crisp White + Electric Cobalt Blue (#0038C8) on 0px Swiss Layout
- **Never use generic AI-slop SaaS patterns** (no rounded pill bubbles, no soft drop shadows, no neon lime/purple gradients).
- Follow GTMaxxing's **approved Crisp White + Electric Cobalt Blue 0px Swiss system**:
  - **Global `0px` square geometry** (`border-radius: 0 !important` everywhere).
  - **Light Mode (Default):** `#FAFAFA` canvas, `#FFFFFF` workspaces, `#EEF3FF` ice-blue soft tints, `#0038C8` electric cobalt primary buttons/accents/live badges, `#09090B` primary ink, `#52525B` muted text, `#E4E4E7` 1px hairlines.
  - **Dark Mode (Toggle):** deep midnight navy `#050914` canvas, `#0B1120` cards, `#0F172A` sunken panels, `#1E293B` borders, `#F8FAFC` crisp white text, `#94A3B8` muted text, `#2563EB` electric blue primary buttons with white text, and `#60A5FA` sky-blue highlights.
  - **Typography:** `Geist` weight `500` (Medium) with tight negative tracking + `Geist Mono` + `tabular-nums`, and snappy `75ms` `active:scale-[0.96]` press physics.

## 5. Original Content & Weekly Rotating Sponsor Model (Curriculum Is Always Main Character)
- Never copy text verbatim from third-party playbooks or courses.
- **The curriculum and interactive tools are always the main character.** Never plaster any single sponsor across the hero, footer, or lesson sidebars.
- Use a clean, rotating **Weekly Sponsor** model (`This Week's Sponsor`) where companies sponsor GTMaxxing and the newsletter for 1 week and then rotate out cleanly. Zintlr is featured as the current weekly sponsor and listed as one equal data tool alongside Clay, Apollo, n8n, and MillionVerifier inside relevant setup guides.
- Always label sponsor placements explicitly and always include non-sponsor alternatives in every category.

## 6. World-Class Motion Design & Unbroken Groove Standards (NON-NEGOTIABLE)
- **ZERO REPEATED MOTION TEMPLATES:** Never recycle the same motion-graphics template across videos (never repeat the same dark-grid text intro -> 4-bar bottom progress cover-flow -> tilted 2-column isometric mosaic -> blue end card formula). Every new film MUST invent fresh, bespoke motion metaphors tailored to its story (e.g. animated SVG circuit/node pipelines, live-scrubbing interactive calculators, real-time email linter rewrites, kinetic tabular counters, tactile acronym flip decks, precision drafting shutters, macro-cropped UI details, and tactile cursor click choreography).
- **UNIFIED VISUAL CONSISTENCY:** Keep ONE cohesive visual language and surface hierarchy across the entire film (Crisp White `#FAFAFA` / `#FFFFFF` + Electric Cobalt `#0038C8` + Ice Blue `#EEF3FF` + `0px` Swiss geometry). Never mix cramped, unreadable zoomed-out full-page screenshots with mismatched dark/light browser chrome; prefer bold, 100% legible native-vector UI simulations and clean macro-cropped product shots where every word reads clearly on a phone (`>= 24px` reading floor on `1080x1350`).
- **ZERO SCREEN SHAKE:** Never apply distracting camera shake or kick-drum stage scaling jitter. Express musicality through crisp downbeat cuts, precision SVG signal pulses, kinetic counter/slider animations, and smooth `expo.out` deceleration easing.
- **UNBROKEN CONTINUOUS AUDIO GROOVE:** Always listen to and audit the exact audio slice by ear before rendering. Never start mid-stutter, mid-vocal-echo, or across a silent dropout break. Pick an unbroken, continuous bar-aligned groove section (exact BPM verified via PCM kick detection), align every scene transition and micro-motion to the exact bar/beat grid, and add a smooth musical fade-out at the end.
- **Twitter/X Aspect Ratio (LOCKED):** Render all new motion videos in **`4:3` (`1440x1080`)** at 30fps H.264 + 192kbps stereo AAC (preferred over tall 4:5 for cleaner X/Twitter feed framing, unless another ratio is explicitly requested).
- **Audio Freshness:** Use the user's supplied house track when provided; otherwise pull a fresh royalty-free track from `https://mixkit.co/free-stock-music/` per video (never repeat the same stock loop across videos).
