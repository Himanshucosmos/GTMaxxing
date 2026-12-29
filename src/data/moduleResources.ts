export interface ModuleResource {
  title: string;
  url: string;
  kind: "GitHub" | "Docs" | "Playbook" | "Tool";
  note: string;
}

export const MODULE_RESOURCES: Record<string, ModuleResource[]> = {
  "mod-00": [
    {
      title: "coreyhaines31/marketingskills",
      url: "https://github.com/coreyhaines31/marketingskills",
      kind: "GitHub",
      note: "Open-source GTM, positioning, copywriting, and launch skills for AI coding agents.",
    },
    {
      title: "ComposioHQ/awesome-claude-skills",
      url: "https://github.com/ComposioHQ/awesome-claude-skills",
      kind: "GitHub",
      note: "Curated directory of agent skills and tool workflows to automate GTM tasks.",
    },
    {
      title: "GTMaxxing Zero-Jargon Glossary",
      url: "/glossary",
      kind: "Playbook",
      note: "Plain-English definitions of every GTM, sales, and technical acronym in one place.",
    },
  ],
  "mod-01": [
    {
      title: "GTMaxxing Outbound Funnel Calculator",
      url: "/tools/funnel-calculator",
      kind: "Tool",
      note: "Model daily sends, Contact-to-Lead Ratio (CTL), CAC, and monthly pipeline ROI live.",
    },
    {
      title: "PostHog Open-Source Product & Funnel Analytics",
      url: "https://github.com/PostHog/posthog",
      kind: "GitHub",
      note: "Open-source analytics suite for tracking conversion funnels from first touch to revenue.",
    },
    {
      title: "GTMaxxing Budget GTM Stack Picker",
      url: "/tools/stack-picker",
      kind: "Tool",
      note: "Compare $0 Starter, $250 Solo, and $1,500 Agency monthly software budgets.",
    },
  ],
  "mod-02": [
    {
      title: "coreyhaines31/marketingskills (Positioning & ICP)",
      url: "https://github.com/coreyhaines31/marketingskills",
      kind: "GitHub",
      note: "Proven positioning and Ideal Customer Profile (ICP) frameworks you can run locally.",
    },
    {
      title: "Clay University: Audience & Segmentation",
      url: "https://www.clay.com/university",
      kind: "Docs",
      note: "Free official walkthroughs on building scored Total Addressable Market (TAM) tables.",
    },
  ],
  "mod-03": [
    {
      title: "GTMaxxing Cold Email Linter & Spintax Tester",
      url: "/tools/email-linter",
      kind: "Tool",
      note: "Score any draft out of 100 for length, AI buzzwords, em-dash tells, and Spintax variants.",
    },
    {
      title: "GTMaxxing Production Prompt Vault",
      url: "/prompts",
      kind: "Playbook",
      note: "Copy-paste plain-text cold email, Spintax, and Claygent personalization templates.",
    },
  ],
  "mod-04": [
    {
      title: "unclecode/crawl4ai",
      url: "https://github.com/unclecode/crawl4ai",
      kind: "GitHub",
      note: "Free Apache 2.0 AI web crawler for enriching target company websites at zero API cost.",
    },
    {
      title: "firecrawl/firecrawl",
      url: "https://github.com/firecrawl/firecrawl",
      kind: "GitHub",
      note: "Convert entire prospect websites into clean Markdown and JSON for waterfall enrichment.",
    },
    {
      title: "The-Web-Scraping-Insider/awesome-web-scraping-skills",
      url: "https://github.com/The-Web-Scraping-Insider/awesome-web-scraping-skills",
      kind: "GitHub",
      note: "Curated web scraping and data extraction agent skills directory.",
    },
  ],
  "mod-05": [
    {
      title: "n8n-io/n8n",
      url: "https://github.com/n8n-io/n8n",
      kind: "GitHub",
      note: "Open-source node-based workflow orchestrator with webhooks, HTTP nodes, and AI agents.",
    },
    {
      title: "Postman API Learning Center",
      url: "https://learning.postman.com/docs/getting-started/overview/",
      kind: "Docs",
      note: "Beginner-friendly reference for REST GET/POST requests, headers, and JSON bodies.",
    },
    {
      title: "dbt-labs/dbt-core",
      url: "https://github.com/dbt-labs/dbt-core",
      kind: "GitHub",
      note: "Industry-standard open-source SQL transformation framework used in modern GTM data stacks.",
    },
  ],
  "mod-06": [
    {
      title: "domainaware/checkdmarc",
      url: "https://github.com/domainaware/checkdmarc",
      kind: "GitHub",
      note: "Industry-standard open-source Python validator for SPF and DMARC DNS records.",
    },
    {
      title: "domainaware/parsedmarc",
      url: "https://github.com/domainaware/parsedmarc",
      kind: "GitHub",
      note: "Free self-hosted DMARC aggregate report parser feeding Postgres or Grafana dashboards.",
    },
    {
      title: "JumpsecLabs/AsyncMailChecker",
      url: "https://github.com/JumpsecLabs/AsyncMailChecker",
      kind: "GitHub",
      note: "Audit SPF, DKIM, and DMARC across hundreds of secondary sending domains in seconds.",
    },
    {
      title: "GTMaxxing Sending Infrastructure & 15-Day Warmup Planner",
      url: "/tools/infra-calculator",
      kind: "Tool",
      note: "Size secondary domains, reserve inboxes, and copy your 15-day warmup calendar.",
    },
  ],
  "mod-07": [
    {
      title: "GTMaxxing Campaign Triage & Metric Diagnoser",
      url: "/tools/metric-diagnoser",
      kind: "Tool",
      note: "Pinpoint Deliverability -> List -> Offer -> Copy bottlenecks in 10 seconds.",
    },
    {
      title: "CERT-Polska/mailgoose",
      url: "https://github.com/CERT-Polska/mailgoose",
      kind: "GitHub",
      note: "Open-source email domain security and deliverability posture checker.",
    },
  ],
  "mod-08": [
    {
      title: "modelcontextprotocol/servers",
      url: "https://github.com/modelcontextprotocol/servers",
      kind: "GitHub",
      note: "Official open-source Model Context Protocol (MCP) reference servers for AI agents.",
    },
    {
      title: "firecrawl/firecrawl-mcp-server",
      url: "https://github.com/firecrawl/firecrawl-mcp-server",
      kind: "GitHub",
      note: "Official MCP connector letting Claude Code scrape and map prospect sites on demand.",
    },
    {
      title: "alirezarezvani/claude-skills",
      url: "https://github.com/alirezarezvani/claude-skills",
      kind: "GitHub",
      note: "Production Claude Code skills, sub-agents, and slash-command blueprints.",
    },
  ],
  "mod-09": [
    {
      title: "twentyhq/twenty",
      url: "https://github.com/twentyhq/twenty",
      kind: "GitHub",
      note: "Modern open-source CRM alternative to Salesforce with clean GraphQL and REST APIs.",
    },
    {
      title: "calcom/cal.com",
      url: "https://github.com/calcom/cal.com",
      kind: "GitHub",
      note: "Open-source round-robin scheduling engine for sub-60-second inbound speed-to-lead.",
    },
  ],
  "mod-10": [
    {
      title: "GTMaxxing Weekly Junior GTM Project Lab",
      url: "/projects",
      kind: "Playbook",
      note: "Step-by-step hands-on portfolio projects with Proof-of-Work X/LinkedIn templates.",
    },
    {
      title: "addyosmani/agent-skills",
      url: "https://github.com/addyosmani/agent-skills",
      kind: "GitHub",
      note: "Senior software engineering planning, testing, and verification gates for complex builds.",
    },
  ],
  "mod-11": [
    {
      title: "GTMaxxing Builder Certificate Generator",
      url: "/certificate",
      kind: "Tool",
      note: "Export a crisp 1200x675 PNG Proof-of-Work card once you complete modules and quizzes.",
    },
    {
      title: "GTMaxxing Open Knowledge Vault (49+ Credited Playbooks)",
      url: "/vault",
      kind: "Playbook",
      note: "Weekly refreshed breakdowns from top GTM engineers on YouTube and X.",
    },
  ],
  "mod-12": [
    {
      title: "unclecode/crawl4ai",
      url: "https://github.com/unclecode/crawl4ai",
      kind: "GitHub",
      note: "Mine public pricing pages, job boards, and regulatory filings to isolate Pain-Qualified Segments.",
    },
    {
      title: "sadiuysal/crawl4ai-mcp-server",
      url: "https://github.com/sadiuysal/crawl4ai-mcp-server",
      kind: "GitHub",
      note: "Connect Crawl4AI straight to Claude Code via MCP for rapid PVP research.",
    },
  ],
  "mod-13": [
    {
      title: "PostHog/posthog",
      url: "https://github.com/PostHog/posthog",
      kind: "GitHub",
      note: "Capture free-tier product telemetry and team-invite milestones for Product-Led Sales.",
    },
    {
      title: "dbt-labs/dbt-core",
      url: "https://github.com/dbt-labs/dbt-core",
      kind: "GitHub",
      note: "Model clean account-level Product-Qualified Lead (PQL) scores in SQL before Reverse ETL.",
    },
    {
      title: "Hightouch Reverse ETL Documentation",
      url: "https://hightouch.com/docs",
      kind: "Docs",
      note: "Step-by-step docs for syncing SQL warehouse PQL models into HubSpot, Salesforce, and Slack.",
    },
  ],
  "mod-14": [
    {
      title: "n8n-io/n8n (Webhook & Cross-Channel Routing)",
      url: "https://github.com/n8n-io/n8n",
      kind: "GitHub",
      note: "Wire RB2B visitor webhooks and Smartlead <-> HeyReach cross-channel stop-webhooks.",
    },
    {
      title: "HeyReach API & Webhook Docs",
      url: "https://www.heyreach.io",
      kind: "Docs",
      note: "Safe multi-sender LinkedIn sequencing limits and webhook event schemas.",
    },
  ],
  "mod-15": [
    {
      title: "DietrichGebert/ponytail",
      url: "https://github.com/DietrichGebert/ponytail",
      kind: "GitHub",
      note: "Lean YAGNI coding agent discipline to keep GTM automation repos minimal and auditable.",
    },
    {
      title: "mhenry3164/twenty-crm-mcp-server",
      url: "https://github.com/mhenry3164/twenty-crm-mcp-server",
      kind: "GitHub",
      note: "Reference implementation for exposing CRM objects safely to Claude Code via MCP.",
    },
  ],
  "mod-16": [
    {
      title: "omkarcloud/google-maps-scraper",
      url: "https://github.com/omkarcloud/google-maps-scraper",
      kind: "GitHub",
      note: "Top open-source Python Google Maps scraper for local/niche B2B lead generation and email enrichment.",
    },
    {
      title: "gosom/google-maps-scraper",
      url: "https://github.com/gosom/google-maps-scraper",
      kind: "GitHub",
      note: "Ultra-fast Go Google Maps scraper with CLI, REST API, and built-in MCP server support.",
    },
    {
      title: "omkarcloud/facebook-ad-library-scraper",
      url: "https://github.com/omkarcloud/facebook-ad-library-scraper",
      kind: "GitHub",
      note: "Pull active Meta Ad Library creatives, landing pages, and spend signals into clean CSV/JSON.",
    },
    {
      title: "The-Web-Scraping-Insider/awesome-web-scraping-skills",
      url: "https://github.com/The-Web-Scraping-Insider/awesome-web-scraping-skills",
      kind: "GitHub",
      note: "Complete catalog of anti-bot, proxy, and structured web scraping skills for AI agents.",
    },
  ],
  "mod-17": [
    {
      title: "WhatsApp Cloud API Official Docs (Meta)",
      url: "https://developers.facebook.com/docs/whatsapp/cloud-api",
      kind: "Docs",
      note: "Official Meta Cloud API reference for compliant B2B WhatsApp templates and webhook replies.",
    },
    {
      title: "n8n-io/n8n (Cron & Always-On Signal Jobs)",
      url: "https://github.com/n8n-io/n8n",
      kind: "GitHub",
      note: "Run scheduled hourly/daily Signal Radar jobs detecting hiring, funding, and ad shifts.",
    },
    {
      title: "firecrawl/firecrawl-mcp-server",
      url: "https://github.com/firecrawl/firecrawl-mcp-server",
      kind: "GitHub",
      note: "Power 100-account ABM research agents that read newsrooms, pricing pages, and 10-K filings.",
    },
  ],
  "mod-18": [
    {
      title: "twentyhq/twenty",
      url: "https://github.com/twentyhq/twenty",
      kind: "GitHub",
      note: "Study clean open-source CRM schema design, lifecycle stages, and custom pipeline objects.",
    },
    {
      title: "PostHog/posthog",
      url: "https://github.com/PostHog/posthog",
      kind: "GitHub",
      note: "Track customer health drops, login decay, and seat-utilization signals for churn alerts.",
    },
    {
      title: "dbt-labs/dbt-core",
      url: "https://github.com/dbt-labs/dbt-core",
      kind: "GitHub",
      note: "Build automated CRM hygiene audits, stalled-deal flags, and weighted pipeline forecasts.",
    },
  ],
  "mod-19": [
    {
      title: "opennextjs/opennextjs-cloudflare",
      url: "https://github.com/opennextjs/opennextjs-cloudflare",
      kind: "GitHub",
      note: "Deploy Next.js GTM command center web apps natively onto Cloudflare Workers + KV + Cron.",
    },
    {
      title: "Leonxlnx/taste-skill",
      url: "https://github.com/Leonxlnx/taste-skill",
      kind: "GitHub",
      note: "Design taste rules so your internal GTM web apps look crisp and executive-ready, never AI slop.",
    },
    {
      title: "addyosmani/agent-skills",
      url: "https://github.com/addyosmani/agent-skills",
      kind: "GitHub",
      note: "Production testing, performance, and release-check workflows before shipping GTM web apps.",
    },
  ],
};
