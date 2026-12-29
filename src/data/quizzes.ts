export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MODULE_QUIZZES: Record<string, QuizQuestion[]> = {
  "mod-00": [
    {
      question: "Where does roughly 80% of outbound campaign performance actually come from?",
      options: [
        "Clever subject lines and AI-generated compliments",
        "Targeting the right companies, clean verified data, and a strong offer",
        "Buying 10 different automation tools at once",
      ],
      correctIndex: 1,
      explanation:
        "A mediocre email sent to a verified, high-fit list with a strong offer beats a brilliant email sent to the wrong companies every time.",
    },
    {
      question: "What should a GTM Engineer always define BEFORE picking Clay, n8n, or Python?",
      options: [
        "Which tool has the best dark mode UI",
        "The specific revenue bottleneck or manual sales problem being solved",
        "How many AI agents can be chained together",
      ],
      correctIndex: 1,
      explanation:
        "Tools are just implementation details. Start with the business bottleneck (e.g., saving 50 hours of manual research), then pick the simplest stack that fixes it.",
    },
  ],
  "mod-01": [
    {
      question: "Why do experienced GTM Engineers ignore Open Rate and track Contact-to-Lead Ratio (CTL) instead?",
      options: [
        "Open tracking pixels hurt deliverability and Apple/corporate scanners fake opens",
        "Sequencers cannot measure open rates anymore",
        "Open rate is only useful for B2C newsletters",
      ],
      correctIndex: 0,
      explanation:
        "Open tracking adds an invisible pixel that triggers spam filters, and security bots pre-open emails automatically. Contact-to-Lead Ratio measures real interested replies.",
    },
    {
      question: "Your campaign is sitting at a 4,000:1 Contact-to-Lead Ratio. What is the right diagnosis?",
      options: [
        "Double your daily send volume immediately",
        "Tweak the greeting from 'Hi' to 'Hey'",
        "Pause scaling and rethink your Ideal Customer Profile (ICP) or core offer",
      ],
      correctIndex: 2,
      explanation:
        "Above 2,500:1 indicates a systemic mismatch in targeting or offer. Scaling volume on a broken offer only burns domains faster.",
    },
  ],
  "mod-02": [
    {
      question: "Your database search shows 10,000 matching contacts. Applying the 60% Reality Rule, how many are realistically reachable?",
      options: ["10,000 contacts", "About 6,000 contacts", "About 1,500 contacts"],
      correctIndex: 1,
      explanation:
        "After removing duplicate domains, off-ICP companies, and bouncing emails, roughly 55% to 65% of any raw database count is truly reachable.",
    },
    {
      question: "Why should every Ideal Customer Profile (ICP) include explicit Hard Disqualifiers?",
      options: [
        "To prevent AI qualification passes and reps from approving bad-fit companies that waste sends",
        "Because CRMs require at least 5 exclusion fields to save a list",
        "To make your Total Addressable Market (TAM) look bigger",
      ],
      correctIndex: 0,
      explanation:
        "Without explicit disqualifiers (e.g., 'no agencies, no freelancers'), AI classifiers try to be helpful and approve marginal accounts that hurt your reply rate.",
    },
  ],
  "mod-03": [
    {
      question: "Which Call to Action (CTA) consistently earns the highest reply rate on cold email?",
      options: [
        "Can we hop on a 30-minute discovery call Tuesday at 2pm?",
        "Mind if I send over the 25-account sample list?",
        "Click here to book a free 20-step audit on my Calendly",
      ],
      correctIndex: 1,
      explanation:
        "A low-friction value CTA lets a busy executive say 'yes' in one word without surrendering calendar time to a stranger.",
    },
    {
      question: "Why do GTM Engineers wrap greetings and verbs in Spin Syntax (Spintax) like {Hey|Hi}?",
      options: [
        "To make the email longer than 100 words",
        "To prevent mailbox providers from fingerprinting thousands of identical email bodies",
        "To automatically translate emails into multiple languages",
      ],
      correctIndex: 1,
      explanation:
        "Google and Microsoft fingerprint repeated templates sent at scale. Spintax rotates phrasing on every send so your setup avoids pattern-based spam flags.",
    },
  ],
  "mod-04": [
    {
      question: "What is the exact golden order that saves up to 50% of your enrichment budget?",
      options: [
        "Enrich all emails first -> Launch campaign -> Qualify companies later",
        "Source companies -> Qualify against ICP -> Enrich surviving companies -> Verify emails",
        "Verify emails -> Buy domains -> Define ICP",
      ],
      correctIndex: 1,
      explanation:
        "Raw database filters contain 35% to 45% noise. Qualifying company websites BEFORE spending enrichment credits stops you from paying for bad-fit leads.",
    },
    {
      question: "Why does Waterfall Enrichment outperform relying on a single contact database?",
      options: [
        "No single provider has 100% coverage; cascading on misses typically lifts verified contacts by 20% to 35%",
        "It lets you skip email verification completely",
        "It automatically warms up your sending domains",
      ],
      correctIndex: 0,
      explanation:
        "Stacking a primary high-coverage source like Zintlr with a secondary fallback only on blank rows unlocks far more reachable decision-makers from the same account list.",
    },
  ],
  "mod-05": [
    {
      question: "You test an API call in Postman and receive HTTP Status Code 429. What happened?",
      options: [
        "The request succeeded cleanly",
        "Your API key is missing or invalid",
        "You hit the provider's rate limit and need to slow down or queue requests",
      ],
      correctIndex: 2,
      explanation:
        "200 means OK, 401 means Unauthorized (bad key), and 429 means Too Many Requests (rate limit).",
    },
    {
      question: "What is the best practice before wiring a brand-new API inside a multi-step n8n workflow?",
      options: [
        "Test the single HTTP request manually in Postman first to confirm the exact JSON response",
        "Run it across 10,000 live CRM rows immediately",
        "Hardcode random JSON fields and hope they match",
      ],
      correctIndex: 0,
      explanation:
        "Proving the single call works in Postman first eliminates 80% of workflow debugging time.",
    },
  ],
  "mod-06": [
    {
      question: "Why should you NEVER send cold outbound campaigns from your main company domain?",
      options: [
        "Main domains cost more per email sent",
        "If spam filters flag your campaign, your company's real invoices, support, and internal emails land in spam too",
        "Sequencers refuse to connect primary domains",
      ],
      correctIndex: 1,
      explanation:
        "Secondary lookalike domains isolate risk: if one secondary domain degrades, you swap it out for $11 without hurting your main business.",
    },
    {
      question: "How long should brand-new secondary inboxes run Automated Warmup before sending cold email #1?",
      options: ["24 hours", "At least 15 full days", "Warmup is optional if you use SPF"],
      correctIndex: 1,
      explanation:
        "Fifteen days of conversational warmup establishes inbox trust with Google and Microsoft before you ever email a stranger.",
    },
  ],
  "mod-07": [
    {
      question: "Your campaign shows a 4.5% bounce rate and 0.4% reply rate. What is the correct triage order?",
      options: [
        "Rewrite the email subject line first",
        "Pause immediately, fix list verification and deliverability before touching copy",
        "Add 4 more follow-up emails to the sequence",
      ],
      correctIndex: 1,
      explanation:
        "Always triage in strict order: Deliverability -> List Hygiene -> Offer -> Copy. A bounce rate above 3% is actively damaging your domains.",
    },
    {
      question: "What is a Weekly Variant Audit?",
      options: [
        "Checking individual email script performance, pausing the losers, and pushing volume into the top winner",
        "Changing your company logo every Friday",
        "Deleting all positive replies older than 7 days",
      ],
      correctIndex: 0,
      explanation:
        "Usually 1 of 4 script variants drives 70% of booked meetings. Killing the losers and routing sends into the winner often doubles campaign output immediately.",
    },
  ],
  "mod-08": [
    {
      question: "Which task should you handle with simple rules/SQL instead of an LLM AI agent?",
      options: [
        "Summarizing an unstructured company homepage",
        "Filtering out companies with fewer than 50 employees and deduplicating domains",
        "Classifying an incoming free-text email reply's intent",
      ],
      correctIndex: 1,
      explanation:
        "Deterministic filters and deduplication are instant, free, and 100% exact. Save AI for messy, unstructured text judgment.",
    },
    {
      question: "How do you stop an AI website-research prompt from inventing fake facts when a site is unreachable?",
      options: [
        "Explicitly instruct it to return 'UNKNOWN' when data is missing and validate on a 20-account sample",
        "Increase the AI temperature to maximum creativity",
        "Ask it to guess based on the company's domain name",
      ],
      correctIndex: 0,
      explanation:
        "Giving the model an explicit 'UNKNOWN' escape hatch and testing on 20 real rows stops hallucinated claims from reaching prospects.",
    },
  ],
  "mod-09": [
    {
      question: "Why do top GTM teams enforce a 5-minute Service Level Agreement (SLA) on positive email replies?",
      options: [
        "After 20 to 30 minutes, meeting conversion drops sharply because the prospect moves on to other tasks",
        "Gmail automatically deletes replies after 10 minutes",
        "HubSpot only logs leads within 5 minutes",
      ],
      correctIndex: 0,
      explanation:
        "Inside the 5-minute window, the buyer is literally at their desk thinking about your message. Fast Slack alerts + calling their direct dial dramatically lifts booked calls.",
    },
    {
      question: "What is better than replying to an interested lead with only a bare Calendly link?",
      options: [
        "Waiting 3 days so you look busy",
        "Proposing a specific day and time within 48 hours and following up with a quick call",
        "Sending a 12-page PDF brochure with no next step",
      ],
      correctIndex: 1,
      explanation:
        "Bare calendar links get clicked and forgotten. Proposing a concrete slot ('Free Thursday at 2pm EST?') inside 48 hours boosts both booking and show rates.",
    },
  ],
  "mod-10": [
    {
      question: "Beyond the meetings booked in Month 1, what is the biggest compounding asset a GTM Engineer builds?",
      options: [
        "A scored, enriched, continuously updated database of the company's entire addressable market",
        "A folder of 500 unused email templates",
        "Ten separate unverified spreadsheets",
      ],
      correctIndex: 0,
      explanation:
        "Owning a clean, scored market database means Month 4 starts from a warm, verified asset instead of starting from zero.",
    },
    {
      question: "Why does pairing cold calls (using verified direct dials) with cold email lift total meetings?",
      options: [
        "Email warms up awareness and captures replies while phone calls lock meetings with busy buyers",
        "Cold calling replaces the need for SPF and DKIM",
        "Phone calls do not require an Ideal Customer Profile",
      ],
      correctIndex: 0,
      explanation:
        "Multi-channel execution against the same scored universe routinely doubles booked meetings compared to email alone.",
    },
  ],
  "mod-11": [
    {
      question: "What beats a traditional PDF resume when applying for GTM Engineering roles?",
      options: [
        "Listing 20 tool logos you watched YouTube videos about",
        "Building a real 25-account enriched sample pipeline + a 2-minute Loom video sent straight to the Head of Growth",
        "Waiting until you have 5 years of enterprise software experience",
      ],
      correctIndex: 1,
      explanation:
        "GTM Engineering is a proof-of-work discipline. Sending an unsolicited, working mini-system tailored to the hiring company proves you can generate pipeline on Day 1.",
    },
    {
      question: "When interviewing with a founder or CRO, how should you frame your portfolio projects?",
      options: [
        "Focus on business outcomes: meetings booked, hours saved per rep, bounce rate reduced, and pipeline generated",
        "Spend 20 minutes explaining every single JSON bracket",
        "Emphasize how many certifications you completed",
      ],
      correctIndex: 0,
      explanation:
        "Revenue leaders hire for pipeline and efficiency outcomes. The technical stack is simply how you delivered the result.",
    },
  ],
  "mod-12": [
    {
      question: "What makes a Pain-Qualified Segment (PQS) stronger than a traditional firmographic list?",
      options: [
        "It isolates companies showing an externally observable operational problem right now, not just matching headcount and industry",
        "It always contains at least 500,000 contacts",
        "It requires buying an enterprise Salesforce license first",
      ],
      correctIndex: 0,
      explanation:
        "Firmographics (like 'Series A SaaS, 50 employees') are weak proxies for urgency. A PQS uses real external signals (job posts, reviews, regulatory filings, tech changes) to prove the pain exists today.",
    },
    {
      question: "What is the core test of a true Permissionless Value Proposition (PVP)?",
      options: [
        "It asks for a 15-minute calendar slot in sentence one",
        "The prospect gets immediate, standalone utility from your message or asset even if they never reply",
        "It uses 5 different fonts and an embedded PDF brochure",
      ],
      correctIndex: 1,
      explanation:
        "A PVP delivers a finished mini-deliverable (like a custom audit, benchmark, or fix) upfront so your data acts as the pitch.",
    },
  ],
  "mod-13": [
    {
      question: "What does a Reverse ETL tool (like Hightouch or Census) do in a Product-Led Sales (PLS) stack?",
      options: [
        "It deletes inactive user accounts every night",
        "It syncs modeled product-usage scores (PQLs) from your data warehouse back into your CRM and Slack so reps can act on them",
        "It replaces SPF and DKIM DNS records",
      ],
      correctIndex: 1,
      explanation:
        "Product telemetry lives in your warehouse (Postgres/Snowflake), while reps live in HubSpot/Salesforce. Reverse ETL bridges that gap with clean account-level signals.",
    },
    {
      question: "Which of these is a strong Product-Qualified Lead (PQL) expansion signal?",
      options: [
        "A free user signed up 6 months ago and never logged back in",
        "A free workspace invited 5 teammates and hit 85% of their monthly usage limit in 48 hours",
        "A user opened your marketing newsletter once",
      ],
      correctIndex: 1,
      explanation:
        "Multi-user team adoption combined with usage-limit friction is one of the highest-converting expansion triggers in B2B software.",
    },
  ],
  "mod-14": [
    {
      question: "Why should you filter website visitor de-anonymization webhooks (like RB2B) before alerting sales reps?",
      options: [
        "Because 90% of site traffic may be outside your ICP, existing customers, or job seekers browsing your careers page",
        "Because Slack cannot receive more than 1 message per day",
        "Because website visitors never buy B2B software",
      ],
      correctIndex: 0,
      explanation:
        "High-signal alerts only fire on high-intent pages (/pricing, /demo) after passing an ICP fit check and verifying no open deal already exists in the CRM.",
    },
    {
      question: "What is the safest way to combine Cold Email and LinkedIn (HeyReach) in a multichannel sequence?",
      options: [
        "Send 100 LinkedIn connection requests per day with a 3-paragraph sales pitch attached",
        "Run staggered light touches (profile view -> email -> short connection note) and auto-stop both channels the moment they reply",
        "Copy-paste the exact same 200-word email into a LinkedIn InMail on the same minute",
      ],
      correctIndex: 1,
      explanation:
        "Staggered touches build natural familiarity while daily caps (15 to 20/day) and cross-channel reply webhooks protect both your LinkedIn account and buyer experience.",
    },
  ],
  "mod-15": [
    {
      question: "What is the golden guardrail of 2026 agentic GTM workflows (Claude Code + MCP)?",
      options: [
        "AI drafts and stages; humans review and decide before live sends or production CRM writes",
        "Give every AI agent full admin delete permissions on your live Salesforce instance",
        "Never log agent outputs so the repo stays small",
      ],
      correctIndex: 0,
      explanation:
        "Human-in-the-Loop (HITL) staging files and read/stage-only MCP scopes prevent rogue loops from burning your domain reputation or corrupting CRM records.",
    },
    {
      question: "Why do top GTM engineers pipe sales call transcripts (Fathom/Gong) back into their outbound system?",
      options: [
        "To extract exact buyer pain language, real objections, and closed-won trigger patterns that sharpen next week's PQS and copy",
        "To make cold emails longer and more technical",
        "To replace email verification tools",
      ],
      correctIndex: 0,
      explanation:
        "Closing the feedback loop between real sales conversations and outbound targeting turns a static campaign into a self-improving revenue engine.",
    },
  ],
  "mod-16": [
    {
      question: "Why is scraping Meta or LinkedIn Ad Library so powerful for B2B lead generation?",
      options: [
        "It proves the target company has active marketing spend right now and reveals the exact offer they care about",
        "It automatically verifies personal email addresses",
        "It replaces the need for an Ideal Customer Profile",
      ],
      correctIndex: 0,
      explanation:
        "Active ad spend is one of the strongest public budget signals, and analyzing their ad landing page lets you pitch an immediate, specific fix.",
    },
    {
      question: "After scraping 500 local businesses from Google Maps, what must you do BEFORE sending outreach?",
      options: [
        "Blast all 500 generic info@ addresses immediately",
        "Filter by ICP criteria, enrich the actual founder/owner contact, and verify every email under a 2% bounce threshold",
        "Skip DNS warmup because they are local businesses",
      ],
      correctIndex: 1,
      explanation:
        "Raw directory scrapes are messy and often list unmonitored inboxes. Enriching decision-makers and verifying emails protects your domain reputation.",
    },
  ],
  "mod-17": [
    {
      question: "What is the right, compliant way to include WhatsApp in a B2B multichannel GTM engine?",
      options: [
        "Blast cold pitches to 1,000 scraped mobile numbers on Day 1",
        "Use Meta's official WhatsApp Cloud API for opt-in demo reminders, event follow-ups, or warm leads who engaged first",
        "Copy-paste 300-word brochures into WhatsApp",
      ],
      correctIndex: 1,
      explanation:
        "WhatsApp is a high-trust personal channel. Using it for warm confirmations, inbound speed-to-lead, and opt-in follow-ups drives 90%+ read rates without bans.",
    },
    {
      question: "What makes an 'Always-On Signal Radar' stronger than quarterly list pulls?",
      options: [
        "Scheduled cron jobs catch hiring spikes, funding, and leadership shifts within hours so you reach buyers while urgency is fresh",
        "It sends 10x more generic emails to the same list every day",
        "It requires zero ICP filtering",
      ],
      correctIndex: 0,
      explanation:
        "Timing beats volume. Reaching a new VP of Sales in Week 2 of their role outperforms cold outreach 6 months later.",
    },
  ],
  "mod-18": [
    {
      question: "What is the main purpose of an automated 'Self-Cleaning CRM' and Deal Inspection job?",
      options: [
        "To delete closed-lost deals permanently",
        "To auto-enrich blank fields, flag stalled deals with no next step, and keep revenue forecasts grounded in reality",
        "To replace Account Executives on discovery calls",
      ],
      correctIndex: 1,
      explanation:
        "Dirty CRM data ruins attribution and forecasting. Automated hygiene and stalled-deal Slack alerts keep pipeline trustworthy without nagging reps manually.",
    },
    {
      question: "Which signal belongs on a Customer Health & Churn Radar?",
      options: [
        "A paying account's weekly active usage drops 40% and their internal champion just changed jobs on LinkedIn",
        "A prospect visited your homepage for the first time",
        "Your newsletter open rate changed by 1%",
      ],
      correctIndex: 0,
      explanation:
        "Combining product usage decay with champion-departure alerts lets customer success intervene 60 days before renewal risk turns into churn.",
    },
  ],
  "mod-19": [
    {
      question: "Why do senior GTM engineers build small internal 'GTM Command Center' web apps (on Cloudflare Workers or Next.js)?",
      options: [
        "To turn brittle scripts and scattered spreadsheets into a clean, secure dashboard where founders and reps can inspect signals, triggers, and KPIs in one click",
        "Because Google Sheets is illegal in B2B",
        "To avoid using any CRM at all",
      ],
      correctIndex: 0,
      explanation:
        "A lightweight web app backed by KV/SQL and secured behind auth turns your GTM workflows into a real, durable company product.",
    },
    {
      question: "Where should API keys, CRM tokens, and webhook secrets live when deploying a GTM web app to Cloudflare Workers?",
      options: [
        "Hardcoded directly inside React client components",
        "Stored server-side as encrypted Cloudflare Worker secrets (wrangler secret put)",
        "Committed in a public GitHub README",
      ],
      correctIndex: 1,
      explanation:
        "Client-side code is visible to anyone inspecting the browser. Server-side Worker secrets keep your CRM and enrichment keys completely protected.",
    },
  ],
};
