export interface JuniorProject {
  id: string;
  weekSlot: number; // Rotates featured project every week automatically
  tier: "Starter (Weekend)" | "Builder (Portfolio)" | "Pro (Hire Magnet)";
  timeEstimate: string;
  title: string;
  businessProblem: string;
  outcome: string;
  freeStack: string[];
  steps: string[];
  failureMode: string;
  proofPostTemplate: string;
  relatedModuleSlug: string;
}

export const JUNIOR_PROJECTS: JuniorProject[] = [
  {
    id: "proj-icp-list",
    weekSlot: 1,
    tier: "Starter (Weekend)",
    timeEstimate: "2 hours",
    title: "Build a 100-Account Verified Ideal Customer Profile (ICP) List",
    businessProblem:
      "Sales teams waste hours emailing bad-fit companies with bouncing addresses because raw database exports are only 55% accurate.",
    outcome:
      "A clean, deduplicated CSV of 100 qualified companies with verified decision-maker emails, source tags, and zero hard bounces.",
    freeStack: ["Zintlr (Free Credits) or Apollo Free", "Google Sheets", "MillionVerifier"],
    steps: [
      "Pick one real B2B SaaS company and write down 4 strict ICP traits plus 3 hard disqualifiers.",
      "Pull 150 raw accounts using Zintlr Smart Lookup or Apollo.io and remove duplicate root domains.",
      "Manually inspect 30 websites and delete every company that breaks a disqualifier.",
      "Enrich 1 to 2 decision-makers per surviving company, verify emails, and add `source` and `enriched_at` columns.",
    ],
    failureMode:
      "Skipping manual review and emailing agencies or freelancers that snuck through generic industry tags.",
    proofPostTemplate:
      "Just built my first GTM Engineering project on GTMaxxing: took 150 raw accounts, applied strict ICP disqualifiers, and produced a 100-account verified decision-maker list (<1% bounce). Huge lesson: qualify BEFORE spending enrichment credits.",
    relatedModuleSlug: "data-engineering-enrichment",
  },
  {
    id: "proj-ai-research-brief",
    weekSlot: 2,
    tier: "Builder (Portfolio)",
    timeEstimate: "3 hours",
    title: "Automated 3-Bullet Company Research Brief Generator",
    businessProblem:
      "Sales Development Representatives (SDRs) spend 30 minutes researching each account before calling, burning 50 hours per 100 prospects.",
    outcome:
      "A workflow where dropping in a company domain automatically returns a structured JSON research brief with an UNKNOWN safety guardrail.",
    freeStack: ["Clay Free or n8n Local (npx n8n)", "OpenAI / Claude API", "Google Sheets"],
    steps: [
      "Create a 20-company test list (10 great ICP fits, 5 bad fits, 5 broken/thin websites).",
      "Fetch each homepage text via Claygent or an n8n HTTP Request node.",
      "Pass the text to an LLM with our strict JSON prompt from /prompts (requiring UNKNOWN when data is missing).",
      "Grade accuracy on all 20 rows and document the exact failure cases in a 1-page Notion write-up.",
    ],
    failureMode:
      "Not giving the AI an UNKNOWN option, causing it to hallucinate fake facts about unreachable websites.",
    proofPostTemplate:
      "Built an automated GTM account research pipeline this weekend using n8n + structured JSON prompts. Turns a raw domain into a 3-bullet sales brief in 8 seconds (tested on 20 real companies with an UNKNOWN guardrail to stop hallucinations).",
    relatedModuleSlug: "ai-layer-claude-mcp",
  },
  {
    id: "proj-inbound-router",
    weekSlot: 3,
    tier: "Builder (Portfolio)",
    timeEstimate: "4 hours",
    title: "Sub-5-Minute Inbound Lead Enricher & Slack Router",
    businessProblem:
      "Waiting even 30 minutes to reply to an inbound demo request cuts meeting conversion by over 50%.",
    outcome:
      "A live webhook workflow that catches a form submission, enriches company headcount, creates a HubSpot record, and alerts Slack in under 15 seconds.",
    freeStack: ["n8n Local (Free)", "HubSpot Free CRM", "Slack Free Workspace", "Zintlr API"],
    steps: [
      "Create a Webhook trigger in n8n and test sending a sample lead payload from Postman.",
      "Add an HTTP Request node to enrich the company domain (or mock enrichment if testing offline).",
      "Add an IF node: companies with 20+ employees route to Enterprise Slack channel; smaller ones route to SMB.",
      "Upsert the contact in HubSpot Free CRM without overwriting existing manually entered fields.",
    ],
    failureMode:
      "Personal Gmail signups breaking domain-based company lookups (always add a free-email check branch!).",
    proofPostTemplate:
      "Shipped a sub-5-minute Speed-to-Lead router in n8n + HubSpot Free CRM. New form lead -> webhook -> automatic enrichment -> territory routing -> instant Slack alert with direct dial. Built following the GTMaxxing curriculum.",
    relatedModuleSlug: "revops-speed-to-lead",
  },
  {
    id: "proj-cold-email-audit",
    weekSlot: 4,
    tier: "Starter (Weekend)",
    timeEstimate: "90 minutes",
    title: "4-Angle Cold Email Split-Test Matrix With Spintax",
    businessProblem:
      "Sending one identical 120-word sales pitch to 2,000 prospects triggers spam fingerprinting and gets under 0.2% replies.",
    outcome:
      "Four distinct sub-45-word cold email scripts (Free Sample, Proof Asset, Pain Point, Market Insight) each scoring 100/100 with 16+ Spintax permutations.",
    freeStack: ["GTMaxxing Cold Email Linter", "GTMaxxing Prompt Vault", "Google Docs"],
    steps: [
      "Write a front-end offer using Specific Outcome + Timeframe + Risk Reversal in under 15 words.",
      "Draft 4 completely different angles targeting the same Ideal Customer Profile (ICP).",
      "Run every draft through /tools/email-linter until all 4 hit 100/100 with lowercase subjects and soft CTAs.",
      "Verify each variant produces at least 16 natural-reading Spintax combinations.",
    ],
    failureMode:
      "Testing 4 versions of the exact same offer instead of testing genuinely different offers.",
    proofPostTemplate:
      "Rewrote 4 cold email angles from 120-word pitches down to 38-word value offers with 16+ Spintax permutations each (100/100 score on GTMaxxing's free Cold Email Linter). Ready to run a clean split test.",
    relatedModuleSlug: "offer-engineering",
  },
  {
    id: "proj-funnel-dashboard",
    weekSlot: 5,
    tier: "Builder (Portfolio)",
    timeEstimate: "3 hours",
    title: "Executive Outbound Pipeline & Contact-to-Lead Dashboard",
    businessProblem:
      "Founders only see vanity metrics like '10,000 emails sent' and have no idea which ICP segment actually creates closed revenue.",
    outcome:
      "A clean Looker Studio + SQL dashboard displaying Contact-to-Lead Ratio (CTL), Booked Meetings, Show Rate, and Pipeline by Segment.",
    freeStack: ["Google Sheets / BigQuery Free", "Looker Studio (Free)", "SQL"],
    steps: [
      "Build a realistic 500-row sample campaign dataset with columns: segment, variant, sent, reply, positive, meeting_booked, deal_value.",
      "Write 1 SQL query (from /prompts) grouping conversion rates by segment and script variant.",
      "Connect the sheet to Looker Studio and add 4 top scorecards (Contacts, Positive Replies, Meetings, CTL).",
      "Add a bar chart comparing Variant A vs. B vs. C so anyone can spot the winning script in 3 seconds.",
    ],
    failureMode:
      "Mixing created dates and closed dates or failing to define in writing what counts as a 'qualified meeting'.",
    proofPostTemplate:
      "Built an executive GTM Pipeline Dashboard in SQL + Looker Studio tracking Contact-to-Lead Ratio (CTL) and booked meetings by segment and email variant. Zero vanity open rates.",
    relatedModuleSlug: "campaign-math",
  },
  {
    id: "proj-unsolicited-pitch",
    weekSlot: 6,
    tier: "Pro (Hire Magnet)",
    timeEstimate: "1 weekend",
    title: "The Unsolicited Dream-Employer Mini-Pipeline (Hiring Magnet)",
    businessProblem:
      "Junior GTM applicants get ignored on LinkedIn Easy Apply because PDF resumes do not prove you can build working systems.",
    outcome:
      "A tailored 25-account enriched sample list + 90-second Loom video sent directly to the Head of Growth at 5 companies hiring right now.",
    freeStack: ["Zintlr / Apollo", "Clay Free", "Loom Free", "Notion"],
    steps: [
      "Find 5 B2B startups actively hiring for GTM Engineer, Growth Ops, or SDR Manager roles.",
      "Build a real 25-account qualified & verified sample prospect list tailored to their exact product.",
      "Record a crisp 90-second Loom walking through how you built it and how it scales to 5,000 accounts.",
      "Send a 40-word value email straight to their Head of Growth offering the sheet with zero strings.",
    ],
    failureMode:
      "Talking about tools for 5 minutes instead of showing the clean output list in the first 15 seconds of the Loom.",
    proofPostTemplate:
      "Instead of sending 100 generic resumes this week, I built 5 tailored 25-account verified prospect pipelines for startups hiring GTM Engineers and sent each Head of Growth a 90-second Loom. Proof of work beats PDFs.",
    relatedModuleSlug: "portfolio-career-roadmap",
  },
];

export function getCurrentWeekNumber(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diffDays = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.ceil((diffDays + start.getDay() + 1) / 7);
}
