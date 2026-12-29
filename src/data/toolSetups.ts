export interface ToolSetupGuide {
  id: string;
  name: string;
  category: string;
  url: string;
  isSponsor?: boolean;
  badge?: string;
  oneLiner: string;
  pricingNote: string;
  timeToSetup: string;
  steps: {
    title: string;
    detail: string;
  }[];
  beginnerMistake: string;
}

export const TOOL_SETUPS: Record<string, ToolSetupGuide> = {
  zintlr: {
    id: "zintlr",
    name: "Zintlr",
    category: "Data Enrichment & Sales Intelligence",
    url: "https://www.zintlr.com/?utm_source=gtmaxxing&utm_medium=setup_guide&utm_campaign=founding_partner",
    isSponsor: true,
    badge: "Founding Partner",
    oneLiner:
      "Finds verified work emails, direct phone numbers, company details, and AI personality insights (zPersonality) so you know who to contact and how to talk to them.",
    pricingNote: "Free starter credits available to test searches & enrichment before upgrading.",
    timeToSetup: "10 minutes",
    steps: [
      {
        title: "1. Create your account & install the Chrome Extension",
        detail:
          "Sign up at zintlr.com using your work email. Install the Zintlr Chrome Extension from the Chrome Web Store so you can reveal verified emails and direct dials right inside LinkedIn, company sites, or corporate registries (like Zaubacorp or Tofler).",
      },
      {
        title: "2. Run your first Ideal Customer Profile (ICP) search",
        detail:
          "Open Smart Lookup and apply 4 core filters first: Location, Industry, Employee Headcount (e.g., 20 to 200), and Job Title (e.g., Founder, Head of Sales). Use Zintlr's 50+ filters (including technographics and the Indian Data Suite for offline/regional businesses) to narrow down to 100 to 300 sharp accounts.",
      },
      {
        title: "3. Bulk enrich a CSV or connect your CRM",
        detail:
          "Already have a list of company websites? Go to Bulk Enrichment -> upload your CSV file -> map the Domain/Name column -> Zintlr fills in verified work emails, direct dials, and company firmographics automatically.",
      },
      {
        title: "4. Check zPersonality before writing outreach",
        detail:
          "Open 3 to 5 top prospects and inspect their zPersonality (DISC/OCEAN) profile. Notice whether your buyers lean 'Direct/Results' (use 30-word pitches) or 'Analytical' (lead with numbers and a proof asset).",
      },
      {
        title: "5. Optional: Grab your Developer API Key",
        detail:
          "When you're ready for automation (Module 04+), open Settings -> API Keys in Zintlr. You can call Zintlr's lookup and enrichment endpoints directly inside n8n or Python scripts.",
      },
    ],
    beginnerMistake:
      "Exporting 5,000 broad contacts on Day 1. Start with 100 to 250 laser-focused contacts, test your offer, and scale only after you see positive replies.",
  },
  n8n: {
    id: "n8n",
    name: "n8n",
    category: "Workflow Automation",
    url: "https://n8n.io",
    oneLiner:
      "Connects all your GTM apps (forms, Zintlr API, HubSpot, Slack, sequencers) like digital Lego blocks so data moves automatically 24/7.",
    pricingNote:
      "Free if self-hosted locally (Docker/Node); paid Cloud starts around ~$20/mo with a free trial.",
    timeToSetup: "15 minutes",
    steps: [
      {
        title: "1. Pick the fastest way to start (Cloud Trial or Local)",
        detail:
          "If you're a total beginner, start with n8n Cloud's free trial at n8n.io (zero terminal setup). If you want it 100% free on your Mac, run `npx n8n` in your terminal and open http://localhost:5678.",
      },
      {
        title: "2. Create your first workflow & add a Trigger node",
        detail:
          "Click 'Create Workflow' -> click '+' -> search for 'Webhook' (for real-time events like an email reply or form fill) or 'Manual Trigger' (to test a workflow by clicking Execute).",
      },
      {
        title: "3. Add an HTTP Request node to call any GTM API",
        detail:
          "Click '+' after your trigger -> add 'HTTP Request'. Paste an API endpoint (like Zintlr's enrichment API or HubSpot), add your API Key under Headers/Auth, and click 'Test Step' to see the live JSON response.",
      },
      {
        title: "4. Add an IF node (basic logic) & a Slack/Email alert",
        detail:
          "Add an 'IF' node to filter only qualified leads (e.g., employee_count >= 20). Connect the 'True' branch to a Slack node that posts the lead's name, company, and verified phone number to your sales channel.",
      },
      {
        title: "5. Toggle 'Active' and check Execution Logs",
        detail:
          "Once a manual test succeeds, flip the top-right switch to Active. Always check the 'Executions' tab on the left sidebar to inspect any failed runs.",
      },
    ],
    beginnerMistake:
      "Building a giant 25-node workflow before testing Node #1. Always test one node at a time and inspect its JSON output before adding the next step.",
  },
  clay: {
    id: "clay",
    name: "Clay",
    category: "Data Orchestration & AI Research Tables",
    url: "https://www.clay.com",
    oneLiner:
      "A supercharged spreadsheet where every column can scrape a website, ask AI if a company fits your ICP, and chain multiple email finders together.",
    pricingNote:
      "Free plan includes starter credits so you can build your first 100-row table for free.",
    timeToSetup: "15 minutes",
    steps: [
      {
        title: "1. Create a free workspace & start a Blank Table",
        detail:
          "Sign up at clay.com -> click '+ Create New' -> choose 'Table' -> 'Import Companies from CSV' (upload 50 to 100 company domains first, never 10,000 on your first test).",
      },
      {
        title: "2. Add an AI Qualification column (Qualify BEFORE enriching)",
        detail:
          "Click 'Add Enrichment' -> search for 'Claygent' (AI web researcher). Give it the company website column and ask: 'Visit this website. Is this a B2B SaaS company selling to sales teams? Return YES or NO and a 1-sentence reason. If unreachable, return UNKNOWN.'",
      },
      {
        title: "3. Filter out bad-fit companies",
        detail:
          "Create a Filter view where Qualification = YES. This stops you from wasting email-finding credits on companies that will never buy.",
      },
      {
        title: "4. Add a Waterfall Enrichment column",
        detail:
          "Click 'Add Enrichment' -> 'Work Email Waterfall'. Stack 2 to 3 providers cheapest-first (or plug in your Zintlr API via Clay's HTTP API column) and attach an email verifier at the end.",
      },
      {
        title: "5. Export clean verified rows",
        detail:
          "Filter to rows where Email Status = Valid, then export to CSV or push directly into HubSpot or Smartlead.",
      },
    ],
    beginnerMistake:
      "Running AI enrichment across 5,000 rows without testing on 10 rows first. Always run on the first 10 rows, read the AI's reasons, fix your prompt, then run the full table.",
  },
  apollo: {
    id: "apollo",
    name: "Apollo.io",
    category: "B2B Contact Database & TAM Sizing",
    url: "https://www.apollo.io",
    oneLiner:
      "A large searchable directory of companies and employees, great for quickly estimating how big your target market (TAM) is for free.",
    pricingNote: "Free tier lets you search and size markets; paid plans add larger exports.",
    timeToSetup: "8 minutes",
    steps: [
      {
        title: "1. Sign up for a free account",
        detail:
          "Create an account at apollo.io. Skip the automated email-sending setup wizard for now, because we only use Apollo for market sizing and sourcing.",
      },
      {
        title: "2. Size your Companies first (Companies tab)",
        detail:
          "Go to Search -> Companies. Apply Location, Employee Count, and Industry Keywords. Write down the total number of companies shown.",
      },
      {
        title: "3. Count your Decision-Makers (People tab)",
        detail:
          "Switch to the People tab with the same company filters, then add Job Titles (e.g., Founder, VP Sales, Head of Growth) and set Email Status = Verified.",
      },
      {
        title: "4. Apply the 60% Reality Rule",
        detail:
          "Multiply the contact count by 0.60. That's your realistic reachable Total Addressable Market (TAM) after removing bad-fit companies and bounced emails.",
      },
    ],
    beginnerMistake:
      "Trusting Apollo's 'Verified' badge blindly. Always run exported lists through a dedicated verifier (like MillionVerifier) or Zintlr's multi-layer verification before sending.",
  },
  porkbun_dns: {
    id: "porkbun_dns",
    name: "Porkbun + DNS (SPF, DKIM, DMARC)",
    category: "Secondary Outbound Domains",
    url: "https://porkbun.com",
    oneLiner:
      "Where you buy affordable secondary domains (so you never risk your main company domain) and set up the 3 security records that keep emails out of spam.",
    pricingNote: "~$10 to $11/year per .com domain.",
    timeToSetup: "20 minutes",
    steps: [
      {
        title: "1. Buy 2 to 3 clean lookalike .com domains",
        detail:
          "If your main site is acme.com, buy tryacme.com, getacme.com, and acmehq.com on Porkbun. Avoid hyphens or numbers because they look suspicious to spam filters.",
      },
      {
        title: "2. Forward each secondary domain to your main website",
        detail:
          "In Porkbun -> Domain Details -> URL Forwarding, redirect tryacme.com to https://acme.com so if a curious prospect types your email domain into their browser, they land on your real site.",
      },
      {
        title: "3. Add SPF, DKIM, and DMARC records in DNS",
        detail:
          "Open DNS Records in Porkbun. Add a TXT record for SPF (`v=spf1 include:_spf.google.com ~all`), paste your DKIM TXT record from Google Workspace Admin, and add a DMARC TXT record at host `_dmarc` (`v=DMARC1; p=none;`).",
      },
      {
        title: "4. Verify everything passes",
        detail:
          "Wait 15 minutes, then test your domain at mxtoolbox.com (SPF, DKIM, and DMARC checks). Never send an email until all three show green.",
      },
    ],
    beginnerMistake:
      "Sending cold emails from your main company domain. If a beginner mistake burns a secondary domain, you lose $11. If it burns your main domain, your whole company's emails hit spam.",
  },
  smartlead: {
    id: "smartlead",
    name: "Smartlead / Instantly",
    category: "Cold Email Sequencer & Warmup",
    url: "https://www.smartlead.ai",
    oneLiner:
      "Connects all your secondary email inboxes, warms them up automatically for 15 days, and rotates sends across them safely.",
    pricingNote: "Starts around ~$39 to $94/month for unlimited inbox connections.",
    timeToSetup: "15 minutes",
    steps: [
      {
        title: "1. Connect your secondary Google/Microsoft inboxes",
        detail:
          "Go to Email Accounts -> Add Account -> connect your 6 to 9 secondary mailboxes (3 mailboxes per secondary domain).",
      },
      {
        title: "2. Turn ON Automated Warmup for 15 full days",
        detail:
          "Open Warmup Settings on every inbox: start at 5 emails/day, ramp +1/day up to 20/day, with 70% reply rate. Do NOT send a single cold email during these first 15 days.",
      },
      {
        title: "3. Configure safe campaign defaults",
        detail:
          "Inside your first campaign settings: turn OFF Open Tracking (tracking pixels trigger spam filters), turn ON Plain Text Only, remove HTML unsubscribe links, and set sending window to Monday through Friday.",
      },
      {
        title: "4. Upload your verified CSV & ramp slowly",
        detail:
          "On Day 16, launch your verified list starting at just 5 cold sends per inbox per day, increasing by +1/day until you reach 15/inbox/day.",
      },
    ],
    beginnerMistake:
      "Leaving 'Track Email Opens' turned ON. The invisible tracking pixel hurts inbox placement and modern Apple/Google privacy tools fake open rates anyway.",
  },
  millionverifier: {
    id: "millionverifier",
    name: "MillionVerifier",
    category: "Email Verification",
    url: "https://www.millionverifier.com",
    oneLiner:
      "Checks every email address on your list before you hit send so dead or fake addresses don't bounce and ruin your sender reputation.",
    pricingNote: "Pay-as-you-go credits (~$37 for 10,000 verifications; credits never expire).",
    timeToSetup: "5 minutes",
    steps: [
      {
        title: "1. Upload your enriched CSV",
        detail:
          "Log into MillionVerifier -> click 'Upload File' -> select your prospect CSV and start verification.",
      },
      {
        title: "2. Download ONLY the 'Good / OK' emails",
        detail:
          "When finished, download the 'Good Only' file. Quarantine 'Invalid' and 'Disposable' rows immediately and never send to them.",
      },
      {
        title: "3. Handle 'Catch-All' addresses carefully",
        detail:
          "Some corporate domains accept all emails initially ('Catch-All'). As a beginner, skip Catch-Alls completely until you're comfortable keeping bounce rates strictly under 3%.",
      },
    ],
    beginnerMistake:
      "Skipping verification because your database said 'Verified'. Email addresses decay every month, and a 2-minute check saves weeks of burned domain recovery.",
  },
  postman: {
    id: "postman",
    name: "Postman",
    category: "API Testing Playground",
    url: "https://www.postman.com",
    oneLiner:
      "A free visual sandbox where you test any tool's Application Programming Interface (API) by hand before putting it into n8n or Python.",
    pricingNote: "Free forever for individual learners.",
    timeToSetup: "10 minutes",
    steps: [
      {
        title: "1. Create a free account & open a new HTTP Request",
        detail:
          "Sign up at postman.com (web or desktop app) -> click '+' to open a new request tab.",
      },
      {
        title: "2. Pick GET or POST and paste the URL",
        detail:
          "GET asks for data (like reading a HubSpot contact). POST sends data (like sending a domain to Zintlr's enrichment API).",
      },
      {
        title: "3. Add your API Key in the Authorization tab",
        detail:
          "Click the 'Authorization' tab -> choose 'Bearer Token' or 'API Key' (check the tool's docs) and paste your key.",
      },
      {
        title: "4. Click Send and read the Status Code + JSON",
        detail:
          "200 OK means it worked! 401 means your API key is wrong. 429 means you hit a rate limit. Once it returns clean JSON here, copy the exact setup into n8n.",
      },
    ],
    beginnerMistake:
      "Trying to debug a broken API inside a complex n8n workflow. Always prove the single API call works in Postman first; it cuts debugging time by 80%.",
  },
  hubspot: {
    id: "hubspot",
    name: "HubSpot CRM",
    category: "Customer Relationship Management (CRM)",
    url: "https://www.hubspot.com",
    oneLiner:
      "The most popular free-to-start CRM where you practice storing contacts, companies, deals, and automated lead routing.",
    pricingNote: "Free CRM tier is generous enough to build all 5 portfolio projects.",
    timeToSetup: "15 minutes",
    steps: [
      {
        title: "1. Spin up a free HubSpot CRM account",
        detail:
          "Sign up at hubspot.com with a personal or test email so you have a safe sandbox that never touches live customer data.",
      },
      {
        title: "2. Explore the 3 core Objects: Contacts, Companies, Deals",
        detail:
          "Open CRM in the left sidebar. Notice how a Contact (a person) is associated with a Company (the business) and a Deal (an active sales opportunity).",
      },
      {
        title: "3. Create 2 custom properties for GTM Engineering",
        detail:
          "Go to Settings -> Properties -> Create Property on Contacts: add `icp_fit_score` (Number) and `enrichment_source` (Single-line text).",
      },
      {
        title: "4. Generate a Private App Token for n8n",
        detail:
          "Go to Settings -> Integrations -> Private Apps -> Create Private App. Grant read/write scopes for Contacts and Companies so your n8n workflows can update HubSpot automatically.",
      },
    ],
    beginnerMistake:
      "Overwriting values that a human sales rep typed manually. In your enrichment workflows, always check if a field is blank BEFORE writing new data into the CRM.",
  },
  claude_mcp: {
    id: "claude_mcp",
    name: "Claude Code + MCP Servers",
    category: "AI Agent & Workflow Layer",
    url: "https://docs.anthropic.com/en/docs/claude-code",
    oneLiner:
      "Lets you operate your GTM tools (Apollo, HubSpot, n8n, and custom APIs like Zintlr) from plain English using Model Context Protocol (MCP) servers.",
    pricingNote: "Requires a Claude Pro/Max plan or Anthropic API credits.",
    timeToSetup: "15 minutes",
    steps: [
      {
        title: "1. Install Claude Code & create a dedicated GTM project folder",
        detail:
          "Create a folder on your laptop like `mkdir my-gtm-ops && cd my-gtm-ops` and launch Claude Code inside it.",
      },
      {
        title: "2. Write a CLAUDE.md context file first",
        detail:
          "Save a plain text file named `CLAUDE.md` in that folder containing your Ideal Customer Profile (ICP), hard disqualifiers, and preferred CSV columns so every AI session starts smart.",
      },
      {
        title: "3. Connect ONE MCP server to start",
        detail:
          "Run a single MCP add command (for example, Apollo's remote MCP or your n8n MCP server) and complete the OAuth login.",
      },
      {
        title: "4. Start with a small, read-only test job",
        detail:
          "Ask: 'Find 15 VP Sales contacts at US B2B SaaS companies with 50 to 200 employees and save them to test_list.csv.' Inspect every single row before scaling.",
      },
    ],
    beginnerMistake:
      "Giving an AI agent write access to a live company CRM on Day 1. Always start with read-only permissions and a test HubSpot portal.",
  },
  looker: {
    id: "looker",
    name: "Looker Studio",
    category: "GTM Pipeline & Funnel Reporting",
    url: "https://lookerstudio.google.com",
    oneLiner:
      "Google's free dashboard builder that turns messy CSV exports and SQL tables into clean executive funnel charts.",
    pricingNote: "100% free with any Google account.",
    timeToSetup: "10 minutes",
    steps: [
      {
        title: "1. Connect a clean Google Sheet or BigQuery table",
        detail:
          "Open lookerstudio.google.com -> click 'Create' -> 'Report' -> choose Google Sheets (easiest for beginners) containing your campaign rows.",
      },
      {
        title: "2. Add 4 Scorecards across the top",
        detail:
          "Display Total Contacts Reached, Positive Replies, Meetings Booked, and Contact-to-Lead Ratio (CTL).",
      },
      {
        title: "3. Add a Bar Chart broken down by Segment",
        detail:
          "Group your conversions by ICP Segment or Email Variant so anyone can see in 3 seconds which play is printing meetings.",
      },
    ],
    beginnerMistake:
      "Building dashboards full of vanity metrics like 'Total Emails Sent' with zero link to booked meetings or pipeline dollars.",
  },
  rb2b: {
    id: "rb2b",
    name: "RB2B (or Warmly / Vector)",
    category: "Website Visitor De-anonymization",
    url: "https://www.rb2b.com",
    oneLiner:
      "Identifies anonymous US B2B visitors browsing your pricing or product pages and streams their LinkedIn profile straight to Slack or a Webhook.",
    pricingNote: "Free starter tier for basic Slack alerts; paid plans add Webhook/Clay sync. Alternatives: Warmly, Vector, Clearbit Reveal.",
    timeToSetup: "8 minutes",
    steps: [
      {
        title: "1. Install the 1-line tracking script in your website header",
        detail:
          "Sign up at rb2b.com, copy your unique JavaScript pixel snippet, and paste it into your site layout or Google Tag Manager.",
      },
      {
        title: "2. Filter for high-intent pages only",
        detail:
          "Configure rules so alerts fire only on /pricing, /demo, or /case-studies (never flood Slack with blog or careers page visitors).",
      },
      {
        title: "3. Connect a Webhook to n8n or Clay",
        detail:
          "Send each resolved visitor payload into a Clay table or n8n webhook to verify they match your Ideal Customer Profile (ICP) before alerting reps.",
      },
      {
        title: "4. Follow up naturally (never be creepy)",
        detail:
          "Never say 'I saw you on our pricing page at 2:14 PM.' Reference the category problem they care about or connect warmly on LinkedIn.",
      },
    ],
    beginnerMistake:
      "Auto-enrolling every single website visitor into an aggressive cold email blast. Always filter by ICP fit and open CRM deals first.",
  },
  heyreach: {
    id: "heyreach",
    name: "HeyReach (or Expandi)",
    category: "LinkedIn Multichannel Automation",
    url: "https://www.heyreach.io",
    oneLiner:
      "Safely automates LinkedIn profile views, connection requests, and follow-up messages across multiple sender accounts with built-in daily safety limits.",
    pricingNote: "Paid plans start per sender account with free trial. Alternatives: Expandi, Dripify, or manual LinkedIn Sales Navigator.",
    timeToSetup: "15 minutes",
    steps: [
      {
        title: "1. Connect your LinkedIn sender profile with safe daily caps",
        detail:
          "Log in to HeyReach, connect one warmed LinkedIn account, and cap connection requests at 15 to 20 per day (never jump to 100/day).",
      },
      {
        title: "2. Build a 3-step soft sequence",
        detail:
          "Step 1: View profile (Day 1). Step 2: Send a blank or 1-sentence contextual connection request (Day 2). Step 3: Short value message 2 days after they accept.",
      },
      {
        title: "3. Sync with your email sequencer via Webhook",
        detail:
          "Use n8n or Clay to enroll a prospect into HeyReach only after Email #1 is sent (or trigger a stop-sequence webhook the second they reply on either channel).",
      },
    ],
    beginnerMistake:
      "Pitch-slapping a 3-paragraph sales brochure the exact second someone accepts your LinkedIn connection request.",
  },
  hightouch: {
    id: "hightouch",
    name: "Hightouch (or Census)",
    category: "Reverse ETL & Product-Led Sales",
    url: "https://hightouch.com",
    oneLiner:
      "Syncs clean SQL queries and Product-Qualified Lead (PQL) scores from your data warehouse (Postgres, Snowflake, BigQuery) straight into HubSpot, Salesforce, and Slack.",
    pricingNote: "Generous free tier for 1 destination sync. Alternatives: Census, Polytomic, or a scheduled n8n SQL node.",
    timeToSetup: "20 minutes",
    steps: [
      {
        title: "1. Connect your Source database (Postgres, Supabase, or Snowflake)",
        detail:
          "Open Hightouch -> Sources -> Add Source and enter read-only credentials for your product analytics database.",
      },
      {
        title: "2. Write a simple SQL Model for Product-Qualified Leads (PQLs)",
        detail:
          "Create a Model querying workspaces where `invited_users >= 3` or `usage_percent >= 80` in the last 7 days.",
      },
      {
        title: "3. Map columns to HubSpot or Slack Destination",
        detail:
          "Select 'Update existing records' on Company domain and map `pql_score` and `top_feature_used` into custom HubSpot properties.",
      },
      {
        title: "4. Set an hourly sync schedule",
        detail:
          "Run the sync every hour so Account Executives see hot expansion signals inside their CRM the same morning.",
      },
    ],
    beginnerMistake:
      "Syncing raw, unfiltered event logs (millions of button clicks) into HubSpot instead of aggregated account-level signals.",
  },
  fathom_gong: {
    id: "fathom_gong",
    name: "Fathom (or Gong / Fireflies)",
    category: "Call Transcript Feedback Loops",
    url: "https://fathom.video",
    oneLiner:
      "Records and transcribes sales discovery calls so GTM engineers can mine exact buyer objections, trigger words, and winning angles via webhook.",
    pricingNote: "Fathom has a generous free tier for individuals. Alternatives: Gong, Fireflies.ai, Grain.",
    timeToSetup: "10 minutes",
    steps: [
      {
        title: "1. Connect Fathom to Zoom or Google Meet",
        detail:
          "Install Fathom, link your calendar, and enable automatic transcription for external discovery and demo calls.",
      },
      {
        title: "2. Pipe completed call transcripts into n8n or a local folder",
        detail:
          "Use Fathom's Zapier/Webhook integration (or weekly export) to send transcript summaries into a structured Google Sheet or Notion database.",
      },
      {
        title: "3. Run a weekly AI objection & trigger extraction prompt",
        detail:
          "Feed the last 10 closed-won and closed-lost transcripts into Claude Code to extract the exact phrases buyers used to describe their pain, then paste those exact words into Module 03 email copy.",
      },
    ],
    beginnerMistake:
      "Writing cold emails using internal company buzzwords instead of copying the exact plain-English words real buyers say on discovery calls.",
  },
  crawl4ai_firecrawl: {
    id: "crawl4ai_firecrawl",
    name: "Crawl4AI (or Firecrawl)",
    category: "Open-Source AI Web Scraping",
    url: "https://github.com/unclecode/crawl4ai",
    oneLiner:
      "Turns any public prospect website, pricing page, or directory into clean LLM-ready Markdown and structured JSON for free.",
    pricingNote: "Crawl4AI is 100% free & open-source (Apache 2.0). Firecrawl offers 500 free credits/mo plus open-source self-hosting.",
    timeToSetup: "10 minutes",
    steps: [
      {
        title: "1. Install Crawl4AI locally (or grab a free Firecrawl API key)",
        detail:
          "Run `pip install crawl4ai && crawl4ai-setup` in your terminal, or sign up at firecrawl.dev for an instant cloud REST API key.",
      },
      {
        title: "2. Test on 3 target company websites first",
        detail:
          "Crawl each company's `/pricing` and `/about` pages into clean Markdown instead of brittle CSS selectors.",
      },
      {
        title: "3. Extract structured JSON fields",
        detail:
          "Pass the clean Markdown into a short LLM prompt asking for `{ has_free_trial: boolean, pricing_model: string, hiring_sales: boolean }`.",
      },
    ],
    beginnerMistake:
      "Scraping 50,000 pages at full speed without rate limiting or testing your JSON schema on 5 sample URLs first.",
  },
  apify_maps: {
    id: "apify_maps",
    name: "Google Maps & Ads Library Scrapers (GitHub / Apify)",
    category: "Local Directory & Ad Intelligence",
    url: "https://github.com/omkarcloud/google-maps-scraper",
    oneLiner:
      "Pulls local business directories (Google Maps) and active advertiser lists (Meta Ad Library) straight into CSV/JSON for targeted outreach.",
    pricingNote: "100% free open-source via `omkarcloud/google-maps-scraper` & `gosom/google-maps-scraper`, or Apify's $5/mo free cloud credit.",
    timeToSetup: "12 minutes",
    steps: [
      {
        title: "1. Pick your niche + geography query",
        detail:
          "Example: 'B2B logistics companies in Mumbai' or 'dental clinics in Austin TX' (narrow niches always convert higher).",
      },
      {
        title: "2. Run the open-source scraper or Apify Actor",
        detail:
          "Export company name, website URL, phone number, review count, and star rating into a clean CSV.",
      },
      {
        title: "3. Enrich decision-makers & verify emails",
        detail:
          "Upload the cleaned domain list into Zintlr, Apollo, or Clay to find the Founder/Owner email and run MillionVerifier before outreach.",
      },
    ],
    beginnerMistake:
      "Emailing generic `info@` or `hello@` addresses scraped from Google Maps instead of enriching the actual owner or founder.",
  },
  whatsapp_api: {
    id: "whatsapp_api",
    name: "WhatsApp Business Cloud API (via Meta / n8n)",
    category: "High-Trust Multichannel Messaging",
    url: "https://developers.facebook.com/docs/whatsapp/cloud-api",
    oneLiner:
      "Sends compliant, opt-in WhatsApp notifications, demo reminders, and warm follow-ups with 90%+ open rates in India, EMEA, and LATAM.",
    pricingNote: "Meta Cloud API gives 1,000 free service conversations/month; utility/marketing templates are billed per conversation.",
    timeToSetup: "20 minutes",
    steps: [
      {
        title: "1. Create a Meta Developer App & add WhatsApp product",
        detail:
          "Visit developers.facebook.com -> Create App -> Business -> add WhatsApp to get a free test phone number and temporary access token.",
      },
      {
        title: "2. Register 1 clean Utility Template",
        detail:
          "Submit a polite, opt-in meeting reminder or resource-delivery template (never send spammy cold blasts on WhatsApp).",
      },
      {
        title: "3. Trigger from n8n only after opt-in or positive email reply",
        detail:
          "Connect the native n8n WhatsApp node to send instant calendar confirmations or requested teardown links.",
      },
    ],
    beginnerMistake:
      "Blasting cold unsolicited messages to scraped phone numbers on WhatsApp, which gets your Business number permanently banned within hours.",
  },
  cloudflare_workers: {
    id: "cloudflare_workers",
    name: "Cloudflare Workers + KV + Cron Triggers",
    category: "Connected GTM Web Apps & Always-On Jobs",
    url: "https://developers.cloudflare.com/workers/",
    oneLiner:
      "Hosts your custom GTM command center web apps, webhook endpoints, KV databases, and scheduled Signal Radar cron jobs globally for free.",
    pricingNote: "Generous free tier (100,000 requests/day + Workers KV + Cron Triggers). Alternatives: Vercel, Railway, Render.",
    timeToSetup: "10 minutes",
    steps: [
      {
        title: "1. Install Wrangler & sign in",
        detail:
          "Run `npx wrangler login` in your project folder to link your Cloudflare account.",
      },
      {
        title: "2. Create a Workers KV namespace & bind secrets",
        detail:
          "Run `npx wrangler kv namespace create GTM_KV` and store API keys securely using `npx wrangler secret put ...`.",
      },
      {
        title: "3. Deploy globally with 1 command",
        detail:
          "Run `npm run cf:deploy` (for Next.js via OpenNext) or `npx wrangler deploy` (for standalone API/Cron workers).",
      },
    ],
    beginnerMistake:
      "Hardcoding API keys or CRM tokens inside frontend React files instead of storing them as server-side Cloudflare Worker secrets.",
  },
};
