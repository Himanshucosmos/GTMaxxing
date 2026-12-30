export interface FaqItem {
  id: string;
  category:
    | "Getting Started"
    | "Tools & Budget"
    | "Cold Email & Deliverability"
    | "Using GTMaxxing"
    | "Sponsors & Free Model";
  question: string;
  answer: string;
  relatedHref?: string;
  relatedLabel?: string;
  featuredOnHome?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-gtm-engineering",
    category: "Getting Started",
    question: "What is Go-To-Market (GTM) engineering?",
    answer:
      "Go-To-Market (GTM) engineering is the practice of using data enrichment, Application Programming Interfaces (APIs), automation tools, and Artificial Intelligence (AI) to build repeatable B2B pipeline instead of relying on manual cold outreach. A GTM engineer connects lead databases, verification filters, email sequencers, and Customer Relationship Management (CRM) systems into one measurable revenue engine.",
    relatedHref: "/learn/what-is-gtm-engineering",
    relatedLabel: "Read Module 00",
    featuredOnHome: true,
  },
  {
    id: "do-i-need-to-code",
    category: "Getting Started",
    question: "Do I need to know how to code before starting GTMaxxing?",
    answer:
      "No, you do not need prior coding experience to learn GTM engineering on GTMaxxing. Over 80% of modern GTM workflows run in visual tools like Clay, n8n, Smartlead, and HubSpot, and we teach every technical concept like Webhooks, JavaScript Object Notation (JSON), and Structured Query Language (SQL) from scratch with plain-English analogies.",
    relatedHref: "/learn/apis-webhooks-n8n",
    relatedLabel: "Read Module 06",
    featuredOnHome: true,
  },
  {
    id: "how-long-to-complete",
    category: "Getting Started",
    question: "How long does it take to complete the 20 Zero-to-Pro GTMaxxing modules?",
    answer:
      "Start with the 4 Day 0 Foundations modules in your first weekend, then work through all 20 Zero-to-Pro modules (including custom Google Maps & Ads Library scraping, PQS/PVP signals, Reverse ETL, 100-account ABM + WhatsApp, self-cleaning CRMs, and deploying a Cloudflare GTM Command Center app) in 3 to 5 weeks at 45 minutes per day.",
    relatedHref: "/projects",
    relatedLabel: "Open Weekly Project Lab",
    featuredOnHome: true,
  },
  {
    id: "gtm-engineer-salary-career",
    category: "Getting Started",
    question: "How do beginners land their first GTM engineer role or freelance client?",
    answer:
      "Hiring managers and agency founders hire GTM engineers based on working systems, not resumes. Build 3 live systems (such as a buying-signal enrichment table, an automated reply router in n8n, and a verified outbound campaign teardown), document them in short Loom videos, and share your GTMaxxing Builder Certificate on LinkedIn and X.",
    relatedHref: "/learn/gtm-career-portfolio",
    relatedLabel: "Read Module 11",
  },
  {
    id: "minimum-budget-stack",
    category: "Tools & Budget",
    question: "What is the cheapest GTM engineering tool stack for a beginner?",
    answer:
      "You can start learning and running your first 100 targeted prospects for $0 to $35 per month using free tiers of Zintlr or Apollo.io for leads, MillionVerifier pay-as-you-go credits, one secondary domain on Porkbun, self-hosted n8n for automation, and HubSpot Free CRM. Use our Budget GTM Stack Picker to compare $0 Starter, $250 Solo, and $1,500 Agency stacks.",
    relatedHref: "/tools/stack-picker",
    relatedLabel: "Open Budget Stack Picker",
    featuredOnHome: true,
  },
  {
    id: "clay-vs-apollo-vs-zintlr",
    category: "Tools & Budget",
    question: "What is the difference between Clay, Apollo.io, and Zintlr?",
    answer:
      "Apollo.io and Zintlr are B2B contact and company databases (with Zintlr also providing direct dials and zPersonality buyer insights), whereas Clay is a waterfall orchestration spreadsheet that chains dozens of databases and AI research agents together. Most GTM engineers pull raw Ideal Customer Profile (ICP) lists from a database, qualify them, and then enrich only the best accounts in a waterfall.",
    relatedHref: "/learn/list-building-enrichment",
    relatedLabel: "Read Module 03",
  },
  {
    id: "n8n-vs-make-vs-zapier",
    category: "Tools & Budget",
    question: "Should beginners learn n8n, Make.com, or Zapier for GTM automation?",
    answer:
      "Learn n8n first if you want the highest ceiling and lowest cost at scale, because n8n supports custom webhooks, AI agent nodes, and self-hosting for free. Make.com is a great visual alternative for quick prototypes, while Zapier becomes expensive quickly once you process thousands of enriched leads per week.",
    relatedHref: "/learn/apis-webhooks-n8n",
    relatedLabel: "Read Module 06",
  },
  {
    id: "how-many-domains-inboxes",
    category: "Cold Email & Deliverability",
    question: "How many secondary domains and inboxes do I need to send cold emails safely?",
    answer:
      "Keep each warmed inbox capped at 25 to 35 cold emails per day with 2 to 3 inboxes per secondary domain, and never send cold outbound from your primary company domain. For example, sending 300 cold emails per day safely requires 4 secondary domains and 12 active inboxes (plus 25% warmed reserve inboxes).",
    relatedHref: "/tools/infra-calculator",
    relatedLabel: "Open Infra & Warmup Planner",
    featuredOnHome: true,
  },
  {
    id: "healthy-ctl-and-bounce-rate",
    category: "Cold Email & Deliverability",
    question: "What is a good Contact-to-Lead Ratio (CTL) and maximum bounce rate?",
    answer:
      "A healthy cold email Contact-to-Lead Ratio (CTL) sits between 250:1 and 400:1 (meaning 1 interested positive reply for every 250 to 400 contacts reached), and your hard bounce rate must stay strictly below 2%. Always debug failing campaigns in strict triage order: Deliverability -> List Quality -> Offer -> Copy.",
    relatedHref: "/tools/metric-diagnoser",
    relatedLabel: "Open Metric Diagnoser",
  },
  {
    id: "how-long-warmup-takes",
    category: "Cold Email & Deliverability",
    question: "How many days should I warm up new email domains before launching campaigns?",
    answer:
      "Warm up every new secondary domain and inbox for at least 15 full days after configuring Sender Policy Framework (SPF), DomainKeys Identified Mail (DKIM), and Domain-based Message Authentication, Reporting, and Conformance (DMARC) records. Start live sends at 5 emails per inbox on Day 15 and ramp gradually to 30 per day.",
    relatedHref: "/learn/sending-infrastructure",
    relatedLabel: "Read Module 04",
  },
  {
    id: "best-cold-email-length",
    category: "Cold Email & Deliverability",
    question: "How long should a cold email be and should it include links or images?",
    answer:
      "Keep cold email #1 strictly under 80 words in plain text with zero images, zero links, zero open-tracking pixels, a 2 to 4 word lowercase subject line, and one low-friction soft Call to Action (CTA). Paste your draft into our Cold Email Linter to check your score out of 100 and generate Spintax variants.",
    relatedHref: "/tools/email-linter",
    relatedLabel: "Open Cold Email Linter",
  },
  {
    id: "how-to-save-and-resume-progress",
    category: "Using GTMaxxing",
    question: "How do I pick up where I left off or sync my progress across devices?",
    answer:
      "GTMaxxing automatically remembers your last visited lesson, completed build checklists, and passed quizzes in your browser so you see a one-click Resume button whenever you return. To sync your learning continuity between your phone and laptop, enter your email in the Continue Learning bar (no password required) and restore your progress anytime.",
    relatedHref: "/curriculum",
    relatedLabel: "Open Progress & Resume Bar",
    featuredOnHome: true,
  },
  {
    id: "how-to-get-certificate",
    category: "Using GTMaxxing",
    question: "How do I earn and download the GTMaxxing Builder Certificate?",
    answer:
      "As you check off hands-on module build tasks and pass the 2-question active-recall quizzes inside each lesson, your progress unlocks higher tiers (Foundation Builder, Pipeline Architect, and Certified GTM Engineer). Visit /certificate anytime to generate and download a crisp 1200x675 PNG card for X and LinkedIn.",
    relatedHref: "/certificate",
    relatedLabel: "Open Builder Certificate",
  },
  {
    id: "how-often-vault-updates",
    category: "Using GTMaxxing",
    question: "How often is the Open GTM Knowledge Vault updated?",
    answer:
      "The Knowledge Vault automatically syncs fresh drops from 20 top GTM creators every Monday at 09:00 UTC via Cloudflare Cron Triggers, alongside live founder field notes and community-submitted playbooks. Every item includes full creator credit and direct links back to the original YouTube video or X post.",
    relatedHref: "/vault",
    relatedLabel: "Browse Knowledge Vault",
  },
  {
    id: "is-gtmaxxing-really-free",
    category: "Sponsors & Free Model",
    question: "Why is GTMaxxing 100% free and how does it make money?",
    answer:
      "GTMaxxing is free forever for learners and funded by rotating 1-week sponsorships from B2B GTM software companies. Every sponsor placement is explicitly labeled as This Week's Sponsor, the curriculum always stays the main character, and every tool category includes non-sponsor alternatives.",
    relatedHref: "/sponsors",
    relatedLabel: "View Weekly Sponsorships",
  },
  {
    id: "how-to-sponsor-gtmaxxing",
    category: "Sponsors & Free Model",
    question: "How can someone sponsor GTMaxxing for a week?",
    answer:
      "Anyone (SaaS tool, agency, newsletter, solo founder, or creator) can claim one of our 5 rotating Weekly Site Sponsor slots for $20 per week directly on the Sponsors page or by emailing himanshu.cosmos9@gmail.com. Every sponsor gets featured across the homepage, tools, curriculum, and bi-weekly changelog, plus verified click counts from our privacy-first redirect ledger.",
    relatedHref: "/sponsors#apply",
    relatedLabel: "Claim a $20/wk Slot",
  },
];
