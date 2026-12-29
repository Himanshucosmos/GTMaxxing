export interface GlossaryTerm {
  id: string;
  acronym: string;
  fullForm: string;
  plainEnglish: string;
  example: string;
  category: "Business" | "Data & Tech" | "Outbound" | "AI & Ops";
}

export const GLOSSARY: GlossaryTerm[] = [
  {
    id: "gtm",
    acronym: "GTM",
    fullForm: "Go-To-Market",
    plainEnglish:
      "Everything a company does to find customers, explain its product, and turn strangers into paying buyers.",
    example:
      "Running cold emails, LinkedIn outreach, sales calls, and website signups are all parts of a company's Go-To-Market motion.",
    category: "Business",
  },
  {
    id: "b2b",
    acronym: "B2B",
    fullForm: "Business-to-Business",
    plainEnglish:
      "A company that sells its product or service to other companies instead of individual everyday consumers.",
    example:
      "Slack selling team chat software to a 200-person startup is B2B. Netflix selling to you is B2C (Business-to-Consumer).",
    category: "Business",
  },
  {
    id: "saas",
    acronym: "SaaS",
    fullForm: "Software as a Service",
    plainEnglish:
      "Software you access in your browser for a monthly or yearly subscription instead of buying a one-time disk.",
    example: "HubSpot, Zintlr, Clay, and Notion are all SaaS products.",
    category: "Business",
  },
  {
    id: "sdr",
    acronym: "SDR",
    fullForm: "Sales Development Representative",
    plainEnglish:
      "An entry-level sales role whose main job is researching prospects, sending outreach, and booking first meetings for senior salespeople.",
    example:
      "An SDR sends 60 emails and makes 40 calls a day to book demos for an Account Executive.",
    category: "Business",
  },
  {
    id: "ae",
    acronym: "AE",
    fullForm: "Account Executive",
    plainEnglish:
      "The salesperson who runs the actual product demo, negotiates pricing, and closes the contract after a meeting is booked.",
    example: "The GTM system books the call; the AE runs the call and signs the $15,000 deal.",
    category: "Business",
  },
  {
    id: "icp",
    acronym: "ICP",
    fullForm: "Ideal Customer Profile",
    plainEnglish:
      "A crystal-clear description of the exact type of company (and buyer) that gets the most value from your product and buys fastest.",
    example:
      "US-based B2B SaaS companies with 30 to 200 employees that use HubSpot and are actively hiring sales reps.",
    category: "Business",
  },
  {
    id: "tam",
    acronym: "TAM",
    fullForm: "Total Addressable Market",
    plainEnglish:
      "The total number of companies or people in the entire world that match your Ideal Customer Profile.",
    example:
      "If there are 18,000 US dental clinics with 5+ chairs, your Total Addressable Market is 18,000 accounts.",
    category: "Business",
  },
  {
    id: "crm",
    acronym: "CRM",
    fullForm: "Customer Relationship Management",
    plainEnglish:
      "The central database (like HubSpot or Salesforce) where a company stores every lead, company, email, call note, and active deal.",
    example:
      "When a prospect replies 'interested', your automation creates a contact and deal inside the CRM automatically.",
    category: "AI & Ops",
  },
  {
    id: "revops",
    acronym: "RevOps",
    fullForm: "Revenue Operations",
    plainEnglish:
      "The behind-the-scenes team or function that connects marketing, sales, and customer success data so no lead slips through the cracks.",
    example:
      "Setting up rules so every hot reply gets assigned to a sales rep in Slack within 60 seconds.",
    category: "AI & Ops",
  },
  {
    id: "ctl",
    acronym: "CTL",
    fullForm: "Contact-to-Lead Ratio",
    plainEnglish:
      "How many unique prospects you have to message to get 1 genuinely interested reply. Lower is better.",
    example:
      "If you email 300 prospects and 1 says 'Sure, send it over', your Contact-to-Lead ratio is 300:1.",
    category: "Outbound",
  },
  {
    id: "acv",
    acronym: "ACV",
    fullForm: "Average Contract Value",
    plainEnglish:
      "The average amount of money one customer pays you over a full year.",
    example: "If your software costs $1,000/month, your Average Contract Value is $12,000.",
    category: "Business",
  },
  {
    id: "cac",
    acronym: "CAC",
    fullForm: "Customer Acquisition Cost",
    plainEnglish:
      "How much money you spend on tools, data, and marketing to win 1 paying customer.",
    example:
      "If you spend $1,500 on outbound tools in a month and close 3 deals, your CAC is $500 per customer.",
    category: "Business",
  },
  {
    id: "roi",
    acronym: "ROI",
    fullForm: "Return on Investment",
    plainEnglish:
      "How many dollars you get back for every dollar you spend on a system or campaign.",
    example: "Spending $1,500 on tools and generating $15,000 in closed revenue is a 10x ROI.",
    category: "Business",
  },
  {
    id: "cta",
    acronym: "CTA",
    fullForm: "Call to Action",
    plainEnglish:
      "The final line of your email telling the reader the exact small next step you want them to take.",
    example:
      "Soft CTA: 'Mind if I send the 2-minute walkthrough?' (much better than 'Can we meet Tuesday at 2pm?').",
    category: "Outbound",
  },
  {
    id: "spintax",
    acronym: "Spintax",
    fullForm: "Spin Syntax",
    plainEnglish:
      "A simple curly-brace format like {Hey|Hi} that swaps synonyms automatically on every email so spam filters don't see 1,000 identical copies.",
    example:
      "'{Hey|Hi} Alex, {saw|noticed} you are hiring' generates 4 unique versions automatically.",
    category: "Outbound",
  },
  {
    id: "enrichment",
    acronym: "Waterfall Enrichment",
    fullForm: "Multi-Provider Waterfall Data Enrichment",
    plainEnglish:
      "Instead of trusting one contact database, you check Provider 1 first; if an email is missing, your workflow automatically asks Provider 2, then Provider 3.",
    example:
      "Check Zintlr first for verified email + direct dial; if blank, cascade to Prospeo so you find 25% more contacts.",
    category: "Data & Tech",
  },
  {
    id: "csv",
    acronym: "CSV",
    fullForm: "Comma-Separated Values",
    plainEnglish:
      "A plain spreadsheet file format (.csv) that almost every GTM tool uses to import and export prospect lists.",
    example:
      "You export 500 target companies as a CSV from Zintlr and upload it into your sequencer or Clay table.",
    category: "Data & Tech",
  },
  {
    id: "api",
    acronym: "API",
    fullForm: "Application Programming Interface",
    plainEnglish:
      "A structured doorway that lets two software apps talk to each other automatically without a human clicking buttons.",
    example:
      "n8n sends a company domain to the Zintlr API and receives back the CEO's verified email in JSON format.",
    category: "Data & Tech",
  },
  {
    id: "json",
    acronym: "JSON",
    fullForm: "JavaScript Object Notation",
    plainEnglish:
      "A clean, human-readable text format made of key-value pairs (like name: 'Acme') that APIs use to pass data between tools.",
    example: '{"company": "Acme", "employees": 120, "verified": true}',
    category: "Data & Tech",
  },
  {
    id: "sql",
    acronym: "SQL",
    fullForm: "Structured Query Language",
    plainEnglish:
      "A simple, English-like language for filtering, grouping, and counting thousands of rows inside a database in one second.",
    example:
      "SELECT industry, COUNT(*) FROM companies WHERE employees > 50 GROUP BY industry;",
    category: "Data & Tech",
  },
  {
    id: "webhook",
    acronym: "Webhook",
    fullForm: "Real-Time Event Notification URL",
    plainEnglish:
      "An instant doorbell between apps: the exact second an event happens (like a form submit or email reply), App A pings App B's URL with the data.",
    example:
      "When someone replies to your cold email, Smartlead fires a webhook to n8n so Slack alerts your rep in 5 seconds.",
    category: "Data & Tech",
  },
  {
    id: "dns",
    acronym: "DNS",
    fullForm: "Domain Name System",
    plainEnglish:
      "The internet's address book that controls where your website lives and proves to Google/Microsoft that your sending domain is legitimate.",
    example:
      "When you buy a secondary domain on Porkbun, you add 3 DNS text records (SPF, DKIM, DMARC) so emails don't go to spam.",
    category: "Outbound",
  },
  {
    id: "spf",
    acronym: "SPF",
    fullForm: "Sender Policy Framework",
    plainEnglish:
      "A DNS record listing which mail servers (like Google Workspace) are officially allowed to send email on behalf of your domain.",
    example: "v=spf1 include:_spf.google.com ~all",
    category: "Outbound",
  },
  {
    id: "dkim",
    acronym: "DKIM",
    fullForm: "DomainKeys Identified Mail",
    plainEnglish:
      "A digital tamper-proof signature attached to every email you send, proving nobody forged or altered the message in transit.",
    example:
      "You generate a DKIM key inside Google Workspace Admin and paste it into your domain registrar's DNS page.",
    category: "Outbound",
  },
  {
    id: "dmarc",
    acronym: "DMARC",
    fullForm: "Domain-based Message Authentication, Reporting & Conformance",
    plainEnglish:
      "A DNS policy telling receiving servers (Gmail, Outlook) what to do if an email fails SPF or DKIM checks.",
    example: "v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com",
    category: "Outbound",
  },
  {
    id: "warmup",
    acronym: "Warmup",
    fullForm: "Automated Inbox Warmup",
    plainEnglish:
      "Slowly sending friendly automated emails back and forth from a brand-new inbox for 15+ days so Google/Microsoft trusts it before you send cold outreach.",
    example:
      "Start at 5 warm emails on Day 1, ramp by +1/day until Day 15, then start cold sending at 5/day.",
    category: "Outbound",
  },
  {
    id: "bounce_rate",
    acronym: "Bounce Rate",
    fullForm: "Email Hard Bounce Percentage",
    plainEnglish:
      "The percentage of emails that failed to deliver because the email address doesn't exist. Always keep this strictly under 3%.",
    example:
      "If 50 out of 1,000 emails bounce (5%), Gmail starts flagging your domain as spam.",
    category: "Outbound",
  },
  {
    id: "sla",
    acronym: "SLA",
    fullForm: "Service Level Agreement",
    plainEnglish:
      "A strict internal response-time rule. In GTM, this usually means replying to any interested prospect within 5 minutes.",
    example: "Our team's speed-to-lead SLA is 5 minutes from positive reply to human follow-up.",
    category: "AI & Ops",
  },
  {
    id: "mcp",
    acronym: "MCP",
    fullForm: "Model Context Protocol",
    plainEnglish:
      "A modern open standard that lets AI assistants (like Claude Code) directly read and operate your GTM tools (CRM, Apollo, n8n) using plain English.",
    example:
      "Instead of clicking 10 filters manually, you tell Claude Code to pull 25 VP Sales contacts via MCP and save them to CSV.",
    category: "AI & Ops",
  },
  {
    id: "disc",
    acronym: "DISC / OCEAN",
    fullForm: "Buyer Personality Frameworks (used in Zintlr zPersonality)",
    plainEnglish:
      "Well-known psychology frameworks that classify how someone prefers to communicate, such as brief bottom-line bullets vs. detailed proof and data.",
    example:
      "A high-Dominance (D) founder wants a 30-word outcome pitch; a high-Conscientiousness (C) VP wants benchmarks and a case study.",
    category: "AI & Ops",
  },
  {
    id: "pqs",
    acronym: "PQS",
    fullForm: "Pain-Qualified Segment",
    plainEnglish:
      "A group of target companies identified by a specific, externally observable problem happening right now, rather than broad filters like company size or industry.",
    example:
      "Instead of targeting '50-person SaaS companies,' you target 'SaaS companies currently hiring 3+ SDRs while their G2 reviews mention slow onboarding.'",
    category: "Business",
  },
  {
    id: "pvp",
    acronym: "PVP",
    fullForm: "Permissionless Value Proposition",
    plainEnglish:
      "An outbound message or finished mini-deliverable so useful that the prospect gets value immediately without even needing to reply or book a call.",
    example:
      "Sending a VP of Marketing a 3-row audit showing the exact broken DNS or ad-landing errors found on their live site before asking for a meeting.",
    category: "Outbound",
  },
  {
    id: "pls",
    acronym: "PLS",
    fullForm: "Product-Led Sales",
    plainEnglish:
      "A hybrid sales motion where sales reps reach out only after a free-trial or freemium user hits specific high-intent usage milestones inside your software.",
    example:
      "When a free user invites 5 teammates and hits 80% of their monthly API quota, your GTM system alerts an Account Executive automatically.",
    category: "Business",
  },
  {
    id: "pql",
    acronym: "PQL",
    fullForm: "Product-Qualified Lead",
    plainEnglish:
      "A user or company already using your product whose in-app behavior proves they are ready to upgrade to a paid or enterprise plan.",
    example:
      "A workspace that created 3 live workflows and visited the Enterprise SSO pricing page twice in 48 hours.",
    category: "Business",
  },
  {
    id: "reverse_etl",
    acronym: "Reverse ETL",
    fullForm: "Reverse Extract, Transform, Load",
    plainEnglish:
      "Software (like Hightouch or Census) that takes clean product-usage data sitting inside your database or warehouse and syncs it back into HubSpot, Salesforce, or Slack so reps can act on it.",
    example:
      "Syncing a daily SQL 'PQL Score' from Postgres or Snowflake straight onto every Company record in HubSpot.",
    category: "Data & Tech",
  },
  {
    id: "deanonymization",
    acronym: "Visitor ID",
    fullForm: "Website Visitor De-anonymization",
    plainEnglish:
      "Matching anonymous visitors browsing your pricing or docs pages to their company domain or LinkedIn profile so you can follow up while intent is hot.",
    example:
      "Using RB2B or Warmly to detect that a Head of RevOps viewed your pricing page and sending a Slack alert within 60 seconds.",
    category: "Outbound",
  },
  {
    id: "multichannel",
    acronym: "Multichannel",
    fullForm: "Multichannel Outbound Orchestration",
    plainEnglish:
      "Coordinating email, LinkedIn touches, and direct phone calls in one synchronized sequence so a prospect sees you where they actually pay attention.",
    example:
      "Day 1 LinkedIn profile view, Day 2 plain-text email, Day 4 HeyReach connection note, Day 6 direct dial.",
    category: "Outbound",
  },
  {
    id: "hitl",
    acronym: "HITL",
    fullForm: "Human-in-the-Loop Governance",
    plainEnglish:
      "A safety guardrail where Artificial Intelligence (AI) researches, scores, and drafts outreach, while a human engineer reviews and approves before anything hits live prospects or the CRM.",
    example:
      "Claude Code writes 25 signal-based drafts into /reviews/pending_launch.md for a 3-minute human check before launching.",
    category: "AI & Ops",
  },
  {
    id: "abm",
    acronym: "ABM",
    fullForm: "Account-Based Marketing",
    plainEnglish:
      "Treating your top 50 to 100 dream accounts like individual markets by researching every decision-maker, running tailored plays, and coordinating ads, email, LinkedIn, and WhatsApp around each account.",
    example:
      "Building a custom 1-page teardown for 100 target Series B fintechs instead of blasting 10,000 generic leads.",
    category: "Business",
  },
  {
    id: "ads_library",
    acronym: "Ads Library",
    fullForm: "Meta & LinkedIn Public Ad Library Intelligence",
    plainEnglish:
      "Public searchable databases showing every active ad a company is paying to run right now, proving they have active marketing budget and showing the exact offer they are pushing.",
    example:
      "Scraping Meta Ad Library to find 200 D2C brands running 10+ active ads whose landing pages load slowly on mobile.",
    category: "Data & Tech",
  },
  {
    id: "scraping",
    acronym: "Web Scraping",
    fullForm: "Automated Public Web Data Extraction",
    plainEnglish:
      "Using scripts or tools (like Crawl4AI, Firecrawl, or Google Maps scrapers) to turn public websites, directories, and job boards into clean spreadsheets or JSON for lead generation.",
    example:
      "Extracting 500 dental clinics in Bengaluru from Google Maps with their website URL, rating, and review count.",
    category: "Data & Tech",
  },
  {
    id: "deal_inspection",
    acronym: "Deal Hygiene",
    fullForm: "Automated Pipeline Hygiene & Deal Inspection",
    plainEnglish:
      "Automatically scanning your CRM every week to flag stalled deals, missing close dates, missing next steps, or uncontacted leads before forecast numbers become fantasy.",
    example:
      "An n8n cron job pinging Slack every Monday with deals stuck in 'Proposal Sent' for more than 14 days.",
    category: "AI & Ops",
  },
  {
    id: "churn_radar",
    acronym: "Churn Radar",
    fullForm: "Customer Health & Churn Risk Detection",
    plainEnglish:
      "Monitoring drops in customer login frequency, champion job changes, or support ticket spikes so Account Managers can intervene 60 days before a renewal cancels.",
    example:
      "Triggering an urgent Slack alert when a paying customer's weekly active users drop by 40% for 2 straight weeks.",
    category: "Business",
  },
  {
    id: "whatsapp_api",
    acronym: "WhatsApp API",
    fullForm: "WhatsApp Business Cloud API",
    plainEnglish:
      "Meta's official programmatic API for sending opt-in B2B reminders, event updates, and high-trust follow-ups on WhatsApp (especially effective in India, APAC, EMEA, and LATAM markets).",
    example:
      "Sending an automated 1-line meeting confirmation and calendar reminder on WhatsApp 1 hour before a demo.",
    category: "Outbound",
  },
];

export function getGlossaryByIds(ids: string[]): GlossaryTerm[] {
  return ids
    .map((id) => GLOSSARY.find((t) => t.id === id))
    .filter((t): t is GlossaryTerm => Boolean(t));
}
