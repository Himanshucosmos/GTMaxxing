export interface LessonComparison {
  badTitle: string;
  badText: string;
  goodTitle: string;
  goodText: string;
}

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  comparison?: LessonComparison;
  workedExample?: {
    title: string;
    steps: string[];
    result: string;
  };
  callout?: {
    label: string;
    text: string;
    tone?: "cobalt" | "amber" | "zinc";
  };
}

export interface LessonModule {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  phase: "Foundations" | "Data & Tech" | "Execution" | "Scale & Career";
  readTime: string;
  lastVerified: string;
  status: "live" | "coming-soon";
  summary: string;
  analogy?: {
    title: string;
    body: string;
  };
  glossaryTerms?: string[];
  embeddedTool?: "funnel-calculator" | "email-linter" | "infra-calculator" | "metric-diagnoser";
  sections?: LessonSection[];
  buildTask?: {
    title: string;
    doneWhen: string;
    steps: string[];
  };
  setupGuideIds?: string[];
}

export const CURRICULUM: LessonModule[] = [
  {
    id: "mod-00",
    number: "00",
    slug: "what-is-gtm-engineering",
    title: "What Go-To-Market (GTM) Engineering Actually Is",
    shortTitle: "The Discipline",
    phase: "Foundations",
    readTime: "9 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Start here if you know zero about sales or marketing. Learn what Go-To-Market (GTM) means, why one engineer replaces a five-person manual outbound team, and how your first tools fit together.",
    analogy: {
      title: "Explain it like I'm brand new: The Bakery vs. The Factory",
      body: "Imagine you open a software company and need 500 other businesses to know you exist. The old way is hiring 5 people to manually Google companies, copy-paste emails into spreadsheets, and type messages one by one: like kneading every loaf of bread by hand. A Go-To-Market (GTM) Engineer builds the automated kitchen: software finds the right companies, verifies their contact details, sends tailored messages at scale, and rings a bell in Slack the exact second a buyer says 'I'm interested.'",
    },
    glossaryTerms: ["gtm", "b2b", "saas", "sdr", "ae", "crm", "revops", "api"],
    sections: [
      {
        heading: "1. What does 'Go-To-Market' actually mean?",
        paragraphs: [
          "Every Business-to-Business (B2B) company: meaning a company that sells to other businesses rather than everyday shoppers: has two big halves: building the product, and getting customers to buy it. That second half is called Go-To-Market (GTM).",
          "In a traditional company, Go-To-Market work was split across five different people. Someone paid for a contact database, an assistant cleaned messy spreadsheets, several Sales Development Representatives (SDRs) manually wrote cold emails and made cold calls, a Revenue Operations (RevOps) manager kept the Customer Relationship Management (CRM) database tidy, and a sales manager reported results at the end of the month.",
          "A Go-To-Market (GTM) Engineer is one modern, systems-minded operator who replaces 80% of that repetitive manual work using data tools, workflow automation, and Artificial Intelligence (AI): freeing human salespeople (called Account Executives, or AEs) to spend their entire day talking to buyers who already said yes.",
        ],
        table: {
          headers: ["The Old Manual Way (5+ People)", "The GTM Engineer Way (1 Person + Systems)"],
          rows: [
            [
              "Buying one static list of contacts and hoping emails work",
              "Pulling fresh data from multiple sources + automated waterfall enrichment (e.g., Zintlr + Clay)",
            ],
            [
              "Humans opening 500 websites to check if a company is a good fit",
              "AI agents reading websites in minutes and scoring every company automatically",
            ],
            [
              "Sales Development Representatives (SDRs) typing emails one by one",
              "Structured outbound campaigns reaching thousands of verified prospects safely",
            ],
            [
              "Checking an inbox once a day and losing hot leads",
              "n8n automation workflows routing positive replies to Slack & CRM in under 30 seconds",
            ],
            [
              "Guessing which message worked at the end of the quarter",
              "Real-time dashboards tracking exactly how many emails create 1 booked meeting",
            ],
          ],
        },
      },
      {
        heading: "2. Why companies pay $120K to $250K+ for this skill",
        paragraphs: [
          "Do the simple hiring math from a founder's perspective. Hiring 3 full-time Sales Development Representatives (SDRs) costs a US company over $200,000/year in salaries, commissions, software licenses, and training: and it takes 3 months before they ramp up.",
          "If one Go-To-Market (GTM) Engineer can build an automated prospecting, enrichment, and routing engine that books the same number of meetings for $1,500 to $3,000/month in software costs, hiring that engineer is an easy 'yes'. Because the job title only became mainstream around 2024, almost nobody has 10 years of experience: meaning a sharp beginner with 3 real portfolio builds can break in fast.",
        ],
        callout: {
          label: "The #1 Beginner Trap",
          text: "Do NOT spend your first 3 months watching random tool tutorials or collecting certificates. Companies pay you to solve revenue bottlenecks (finding better leads, saving rep research time, booking more meetings): not to show off how many buttons you know in Clay or n8n.",
          tone: "amber",
        },
      },
      {
        heading: "3. A real day-in-the-life example (The 50-Hour Research Problem)",
        paragraphs: [
          "Suppose a sales team wants to reach out to 100 target companies. Normally, a rep spends 30 minutes per company reading their website, checking LinkedIn, looking for recent news, and guessing what problem they have. That is 50 hours of work before sending a single email.",
        ],
        workedExample: {
          title: "How a GTM Engineer solves this in 1 afternoon",
          steps: [
            "Step 1 (Input): Drop the 100 company website domains into a table or workflow.",
            "Step 2 (Enrich): Call a Sales Intelligence tool like Zintlr (via bulk upload or Application Programming Interface / API) to pull company size, verified decision-maker emails, and direct phone numbers.",
            "Step 3 (AI Brief): Have an AI step read each company's homepage and summarize in 3 bullet points what they sell and why they might need your product.",
            "Step 4 (Deliver): Automatically push the clean 3-bullet brief + verified contact details straight into the sales rep's Customer Relationship Management (CRM) record.",
          ],
          result:
            "50 hours of manual Google searching collapses into 8 minutes of automated execution: and every rep walks into their calls better prepared.",
        },
      },
      {
        heading: "4. The exact order you should learn (and why)",
        paragraphs: [
          "Most beginners jump straight to writing clever cold emails or building complicated AI agents: and then wonder why nobody replies. In reality, roughly 80% of your results come from picking the right companies, verifying clean data, and having an offer people actually want.",
        ],
        comparison: {
          badTitle: "How most beginners start (and get stuck)",
          badText:
            "Sign up for 6 tools at once → scrape 5,000 random people → write a long salesy email → send from their main work email → land in spam → quit.",
          goodTitle: "The GTMaxxing Build Order",
          goodText:
            "Learn basic campaign math → define your exact Ideal Customer Profile (ICP) → craft a no-brainer offer → build a clean verified list → set up safe sending infrastructure → automate with n8n & AI.",
        },
      },
      {
        heading: "5. Who actually thrives in this job? (Sales DNA + Systems Thinking)",
        paragraphs: [
          "Here is something most GTM tool courses skip because they only want to sell software demos: tooling is only half the job. Coming from real sales before building automated pipelines, the biggest difference I see is between people who understand how a buyer thinks and people who only collect fancy Clay tables.",
          "If you have ever cold-called a busy founder, sat through an awkward discovery call, or chased a deal that stalled in procurement, you already have a massive head start. You know what real pain sounds like and why buyers ignore generic pitches. If you come from coding or ops instead, spend your first week listening to real sales calls and reading our Sales & Offers Vault before writing a single sequence.",
        ],
        bullets: [
          "Former SDRs, AEs, and founders: you already understand buyer psychology, objections, and offer framing. Learn clean data hygiene, APIs, and basic workflows and you become very hard to replace.",
          "Analysts, ops folks, and junior devs: you already know spreadsheets, webhooks, and debugging. Pair that with plain-English sales fundamentals (discovery, positioning, and risk reversal) so your automations book real revenue instead of vanity clicks.",
          "The 3 traits that win in this role: curiosity about why a company buys today, strict discipline around clean verified data, and the habit of shipping small working tests instead of building 40-step workflows nobody asked for.",
        ],
      },
    ],
    buildTask: {
      title: "Map your first real GTM bottleneck (Zero code required)",
      doneWhen:
        "You have a 1-page note identifying one manual sales problem at a real company and a 4-box workflow showing how you would automate it.",
      steps: [
        "Pick any real Business-to-Business (B2B) company (your current employer, a local agency, or a SaaS product you like).",
        "Write down 1 repetitive manual task their sales team does every week (e.g., finding founder emails, researching websites, or copying leads into HubSpot).",
        "Draw a simple 4-step pipeline on paper or Notion: Input → Enrich/Qualify → Action → Result.",
        "Open the Zintlr and n8n setup guides below so you understand how the actual tools connect.",
      ],
    },
    setupGuideIds: ["zintlr", "n8n", "clay"],
  },
  {
    id: "mod-01",
    number: "01",
    slug: "campaign-math",
    title: "Campaign Math: Forecasting Pipeline Before You Spend $1",
    shortTitle: "Campaign Math",
    phase: "Foundations",
    readTime: "8 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Learn the single number every GTM engineer manages: Contact-to-Lead Ratio (CTL): plus how to predict meetings, revenue, and Customer Acquisition Cost (CAC) with simple arithmetic.",
    analogy: {
      title: "Explain it like I'm brand new: The Lemonade Stand Math",
      body: "Before buying 500 lemons, you'd ask: 'If 100 people walk past my stand, how many stop to buy, and how much profit do I make per cup?' Outbound sales works the exact same way. Before buying domains or software, you calculate how many prospects you need to email to get 1 interested reply, how many replies turn into meetings, and how many meetings turn into paying customers.",
    },
    glossaryTerms: ["ctl", "acv", "cac", "roi", "b2b", "ae"],
    sections: [
      {
        heading: "1. Contact-to-Lead Ratio (CTL): The only north-star number",
        paragraphs: [
          "Beginners obsess over 'Open Rate' (what percentage of people opened an email). Here is a secret every experienced operator knows: Open Rate is broken. Modern Apple Mail and corporate security scanners pre-open emails automatically, creating fake open stats: and the invisible tracking pixel actually hurts your deliverability.",
          "Instead, GTM engineers manage one master ratio: Contact-to-Lead Ratio (CTL). It answers one brutally honest question: how many unique people do I have to contact to get ONE genuinely interested reply?",
          "Every other metric is just a diagnostic clue inside CTL: your total Reply Rate tells you if your emails are landing in the inbox (not spam), while your Positive Reply Rate tells you if your offer actually sounds appealing.",
        ],
        table: {
          headers: ["Contact-to-Lead (CTL)", "What It Means in Plain English", "Your Next Move"],
          rows: [
            [
              "Under 150:1",
              "Incredible: 1 interested buyer for every 150 people emailed",
              "Protect your domains and carefully scale volume",
            ],
            [
              "200:1 to 400:1",
              "Healthy B2B benchmark: solid, predictable machine",
              "Cut weak email variants and find lookalike accounts",
            ],
            [
              "500:1 to 1,000:1",
              "Workable floor (or normal for huge Enterprise deals)",
              "Improve your offer and tighten who you target before scaling",
            ],
            [
              "2,500:1 or worse",
              "Broken: almost nobody wants what you're pitching",
              "Stop tweaking wording; rethink the offer or audience completely",
            ],
          ],
        },
      },
      {
        heading: "2. Walking through a complete monthly funnel (Real Numbers)",
        paragraphs: [
          "Let's trace what happens when a beginner launches a conservative campaign at a 1,000:1 floor (meaning only 1 out of every 1,000 emails gets a positive reply: very mediocre!). Even at that floor, watch how the math compounds over 22 working days in a month:",
        ],
        workedExample: {
          title: "Conservative Floor Funnel (10,000 sends/day × 22 workdays)",
          steps: [
            "Monthly Emails Sent: 10,000 × 22 days = 220,000 emails",
            "Positive Replies (at 1,000:1 floor): 220 interested prospects",
            "Meetings Booked (25% of positive replies book a call): 55 meetings",
            "Qualified Calls Held (70% show up × 80% are truly qualified): 31 qualified demos",
            "Deals Closed (20% close rate by the Account Executive): ~6 new customers/month",
          ],
          result:
            "On ~$1,500/mo of sending infrastructure, 6 closed deals at a $10,000 Average Contract Value (ACV) equals $60,000/month in revenue: a 40x Return on Investment (ROI) and a $250 Customer Acquisition Cost (CAC). Hit the 300:1 benchmark instead of 1,000:1, and those numbers triple.",
        },
      },
      {
        heading: "3. When cold email math DOESN'T work",
        paragraphs: [
          "Good GTM engineers know when to say 'no'. If a company sells a $29/month app to consumers, spending $1,500/month on domains, enrichment, and sequencers will lose money: their Average Contract Value (ACV) is simply too small for outbound.",
          "Likewise, if you're selling to massive 10,000+ employee corporations, enterprise email firewalls mean your Contact-to-Lead (CTL) ratio will be roughly 3x higher (around 800:1 to 1,000:1). That still prints money if each deal is worth $50,000+, but you must know that trade-off before starting.",
        ],
        callout: {
          label: "Play With The Calculator Below",
          text: "Try clicking the four preset buttons below ('Top-Band Offer', 'Healthy Benchmark', 'Conservative Floor', 'Enterprise Motion') and watch how changing Contact-to-Lead Ratio (CTL) transforms your monthly revenue without sending a single extra email.",
          tone: "cobalt",
        },
      },
    ],
    embeddedTool: "funnel-calculator",
    buildTask: {
      title: "Build your first 3-scenario revenue forecast",
      doneWhen:
        "You have modeled Worst-Case (1,000:1), Benchmark (300:1), and Best-Case (150:1) numbers for one real product using the calculator above.",
      steps: [
        "Pick a real B2B product and find its approximate Average Contract Value (ACV: yearly price per customer).",
        "Enter that ACV into the calculator above and click 'Conservative Floor' (1,000:1).",
        "Check the Stack ROI: confirm the campaign is still profitable even in the worst-case scenario.",
        "Slide Daily Sends down until 'Meetings Booked' matches how many calls 1 to 2 salespeople can actually handle per month.",
      ],
    },
    setupGuideIds: ["zintlr"],
  },
  {
    id: "mod-02",
    number: "02",
    slug: "icp-tam-research",
    title: "Market Research: Ideal Customer Profile (ICP) & Total Addressable Market (TAM)",
    shortTitle: "ICP & TAM Research",
    phase: "Foundations",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Stop guessing who to email. Learn how to define a laser-sharp Ideal Customer Profile (ICP), calculate your true Total Addressable Market (TAM) in 20 minutes, and identify who actually signs the check.",
    analogy: {
      title: "Explain it like I'm brand new: Fishing With a Spear vs. a Giant Net",
      body: "Imagine trying to sell snow shovels. 'People who live in houses' is a terrible target: half of them live in Miami. Your Ideal Customer Profile (ICP) is 'Homeowners in Minnesota with large driveways right after a snowstorm.' Your Total Addressable Market (TAM) is the exact count of how many of those homeowners exist. Nail both before you ever buy a single fishing rod (tool).",
    },
    glossaryTerms: ["icp", "tam", "b2b", "saas", "crm", "csv"],
    sections: [
      {
        heading: "1. What is an Ideal Customer Profile (ICP): really?",
        paragraphs: [
          "Almost every beginner writes an Ideal Customer Profile (ICP) that is way too vague, like 'Software companies with 10 to 500 employees.' That describes over 100,000 wildly different businesses: a 12-person design app has nothing in common with a 450-person hospital billing platform.",
          "A real, usable Ideal Customer Profile (ICP) has 5 concrete layers: plus a list of explicit Disqualifiers (who you refuse to contact):",
        ],
        bullets: [
          "Firmographics (Company basics): Exact industry, employee count band (e.g., 25 to 150), revenue range, and country.",
          "Technographics (Tools they use): What software sits on their site or team (e.g., uses HubSpot, runs Shopify, or uses Salesforce).",
          "Trigger Event (Why NOW?): Something that just happened: they raised funding, are actively hiring salespeople, or launched a new product.",
          "Buying Committee (The actual humans): Companies don't buy; people do. Know who feels the daily pain (e.g., Sales Manager) vs. who controls the budget (e.g., VP of Sales or Founder).",
          "Hard Disqualifiers (Who is NOT a fit): E.g., 'No agencies, no solo freelancers, no companies with under 10 employees.'",
        ],
        comparison: {
          badTitle: "Weak Beginner ICP (Too Vague)",
          badText:
            "\"B2B SaaS companies in the US that want more leads.\" (Result: 80,000 random companies, generic emails, 0.1% reply rate.)",
          goodTitle: "Sharp GTM Engineer ICP (Actionable)",
          goodText:
            "\"US & UK B2B SaaS companies, 25 to 150 employees, using HubSpot, currently hiring 2+ Sales Development Representatives (SDRs) on LinkedIn. Decision-maker: VP of Sales or Founder. Disqualify: consulting agencies & B2C apps.\"",
        },
      },
      {
        heading: "2. Step 1 in the real world: Audit Closed-Won Deals",
        paragraphs: [
          "Never invent an Ideal Customer Profile (ICP) in a vacuum if the company already has customers. Open the company's Customer Relationship Management (CRM) system and look at the last 10 to 20 customers who paid AND renewed happily.",
          "Ask five questions: (1) Which industry closed fastest? (2) How many employees did they have? (3) What exact job title signed the contract? (4) What problem did they complain about on the first sales call? (5) Which customers churned (canceled) so we know who to avoid?",
        ],
      },
      {
        heading: "3. How to size your Total Addressable Market (TAM) in 20 minutes",
        paragraphs: [
          "Once your Ideal Customer Profile (ICP) is written down, you need to know how many total companies and people match it. That number is your Total Addressable Market (TAM). You can measure it for free in under 20 minutes using Zintlr's Smart Lookup or Apollo.io.",
          "Important beginner rule: The 60% Reality Discount: whatever number a database shows on screen, multiply it by 0.60. Why? Because after removing duplicate domains, companies that don't truly fit, and email addresses that bounce, roughly 60% of any raw database export is actually reachable.",
        ],
        table: {
          headers: ["Your Real Reachable TAM", "Strategy Name", "What Your Day-to-Day Looks Like"],
          rows: [
            [
              "Under 10,000 people",
              "Surgical",
              "Ultra-tight segments, deep personalized research, combine cold email + phone calls + LinkedIn",
            ],
            [
              "10,000 to 100,000 people",
              "Structured Testing",
              "Split into 3 to 5 clear segments, test offers in parallel, cover your whole market every 90 days",
            ],
            [
              "100,000+ people",
              "High-Velocity Broad",
              "Fast offer split-testing, automated buying-signal tiers, high daily sending volume",
            ],
          ],
        },
        callout: {
          label: "Why Zintlr helps with hidden markets",
          text: "LinkedIn-only databases miss huge chunks of real-world businesses (local trades, manufacturing, regional/Indian enterprises). Zintlr's 50+ smart filters and localized corporate registries let you size both classic SaaS markets and underrepresented offline industries.",
          tone: "cobalt",
        },
      },
    ],
    buildTask: {
      title: "Create your first ICP & TAM Brief",
      doneWhen:
        "You have a written Ideal Customer Profile (ICP) with at least 4 disqualifiers and a realistic (60%-adjusted) Total Addressable Market (TAM) count.",
      steps: [
        "Pick one product and write down: Industry, Employee Count, Geography, Required Tech, and 1 Buying Trigger.",
        "List 2 human job titles: the person who feels the pain and the person who approves the budget.",
        "Write 4 strict Disqualifiers (types of companies you will explicitly exclude).",
        "Follow either the Zintlr or Apollo.io setup guide below, plug in your filters, and multiply the raw contact count by 0.60 to get your real TAM.",
      ],
    },
    setupGuideIds: ["zintlr", "apollo"],
  },
  {
    id: "mod-03",
    number: "03",
    slug: "offer-engineering",
    title: "Offer Engineering & Cold Email Messaging Systems",
    shortTitle: "Offers & Messaging",
    phase: "Foundations",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Why a great offer beats fancy copywriting 10-to-1, how to write 35-word emails executives actually answer, and how Spin Syntax (Spintax) protects you from spam filters.",
    analogy: {
      title: "Explain it like I'm brand new: The Free Sample at Costco",
      body: "If a stranger walks up to you on the street and says 'Do you have 15 minutes Tuesday to discuss my full-service culinary solutions?', you walk away fast. If they hold out a warm, delicious free sample and say 'Want to try one?', you stop immediately. Cold email works the exact same way: stop asking strangers for 15 minutes of their calendar, and start offering a tiny, valuable front-end sample they can say 'yes' to in one word.",
    },
    glossaryTerms: ["cta", "spintax", "ctl", "disc", "b2b"],
    sections: [
      {
        heading: "1. Demand Capture vs. Demand Generation (Know what you sell)",
        paragraphs: [
          "Not all offers behave the same over cold email. Before writing a single word, figure out which bucket your product sits in:",
        ],
        table: {
          headers: ["Offer Category", "Plain-English Meaning", "Examples", "How to Win on Cold Email"],
          rows: [
            [
              "Demand Capture",
              "People only buy when their current solution breaks or they already have an urgent need",
              "Accounting, Cybersecurity, Insurance, Recruiting",
              "Harder on cold email: you MUST target timing signals (like recent funding or hiring)",
            ],
            [
              "Demand Generation",
              "Almost any business in your ICP wants the outcome right now",
              "More qualified leads, faster revenue, saving 20 hrs/week",
              "Strong fit: pair a no-brainer front-end offer with steady outbound volume",
            ],
          ],
        },
      },
      {
        heading: "2. The 3 Cold Offers that actually get replies",
        paragraphs: [
          "The #1 mistake beginners make is pitching their entire $20,000 service in Email #1, or offering a 'Free 20-step audit' (everyone knows an 'audit' is just a disguised 30-minute sales pitch). Instead, lead with one of these three low-friction offers:",
        ],
        bullets: [
          "The Free Sample (No Strings): Give them something tangible they can use in 60 seconds: e.g., 'Built a verified list of 40 hiring SaaS accounts for your reps. Want me to send the sheet?'",
          "The Proof Asset: Offer a 2-minute video or short case-study deck showing how a peer in their exact industry got a specific result.",
          "The Tiny Front-End Pilot: Instead of a 12-month contract, offer a small fixed-scope starter deliverable with clear risk reversal.",
        ],
        comparison: {
          badTitle: "Typical Beginner Cold Email (Ignored / Marked Spam)",
          badText:
            "Subject: REVOLUTIONIZE Your Pipeline Today! 🚀: 'Hi John, I hope this email finds you well! We are a full-service agency doing ads, SEO, and outbound. Can we hop on a 15-minute discovery call Thursday at 2pm?'",
          goodTitle: "High-Converting GTM Engineer Email (38 words)",
          goodText:
            "Subject: quick question: 'Hey John - put together a verified list of 40 hiring SaaS accounts for Acme. Did the same for another RevOps team last month and they booked 9 calls in 14 days. Mind if I send it over?'",
        },
      },
      {
        heading: "3. The 6 Rules of Cold Email Hygiene + Spin Syntax (Spintax)",
        paragraphs: [
          "Busy decision-makers skim cold emails on their phone in 5 seconds. Every single sentence must earn its place:",
        ],
        bullets: [
          "Keep it 25 to 55 words total (never over 65 words). Short reads like a real human.",
          "Subject line: 1 to 3 words, all lowercase, zero emojis, zero exclamation marks (e.g., 'quick question' or '{{company_name}}').",
          "Use a soft Call to Action (CTA): ask 'Mind if I send it over?' instead of demanding 'Do you have 15 minutes Tuesday?'",
          "Delete em dashes (, ): long dashes are one of the fastest giveaways that an AI chatbot wrote the email.",
          "Use Spin Syntax (Spintax): Email providers fingerprint identical templates sent thousands of times. Wrapping words like {Hey|Hi} and {built|put together} automatically creates dozens of unique variations so every send looks fresh.",
          "Match tone to buyer personality: Using Zintlr's zPersonality (DISC / OCEAN framework), you can see whether a buyer prefers ultra-brief bottom-line bullets or data-backed proof.",
        ],
        callout: {
          label: "Test Your Draft Live Below",
          text: "Use the Cold Email Linter right below. Click 'Load Bad Draft' vs. 'Load Strong Draft' to see every rule in action, then paste your own email and spin your Spintax variations.",
          tone: "cobalt",
        },
      },
      {
        heading: "4. Founder Sales Reality Check: Why Your Offer Beats Your Clay Table",
        paragraphs: [
          "In real sales, nobody buys because your webhook fired in 200 milliseconds or your Clay table had 18 enrichment columns. People buy because you spotted a real revenue leak and gave them a low-risk path to plug it fast.",
          "When campaigns stall at 0.2% replies, beginners keep tweaking subject lines and swapping sequencers. Nine times out of ten, the real culprit is the offer itself. Run every offer through this 4-part sales stress test before you spend a dollar on sending domains:",
        ],
        table: {
          headers: ["Offer Lever", "Weak Pitch (Ignored)", "Strong Sales Offer (Gets Replies)"],
          rows: [
            [
              "Specific Pain",
              "We help B2B companies grow faster with AI",
              "Cuts 40 hours/month of manual SDR account research for Series A SaaS teams",
            ],
            [
              "Proof of Outcome",
              "Best-in-class outbound systems tailored to your needs",
              "Booked 9 qualified demos in 14 days for a 30-person RevOps team",
            ],
            [
              "Time & Effort",
              "6-week onboarding + weekly alignment workshops",
              "Live in 7 days with a 25-account verified sample delivered upfront",
            ],
            [
              "Risk Reversal",
              "$4,000/month with a 6-month minimum lock-in",
              "$1,000 fixed 30-day pilot; only move to retainer if replies hit target",
            ],
          ],
        },
        callout: {
          label: "Deepen Your Sales & Offer Fundamentals",
          text: "Want the full reading list on Value Equations, B2B Positioning, Discovery Calls, and Buying Committees? Open the new Sales & Offers tab inside the Knowledge Vault (/vault).",
          tone: "amber",
        },
      },
    ],
    embeddedTool: "email-linter",
    buildTask: {
      title: "Write & lint 3 high-scoring cold email variants",
      doneWhen:
        "You have 3 distinct cold email drafts that each score 85+/100 in the Cold Email Linter above with at least 8 Spintax variations.",
      steps: [
        "Write one offer using this formula: Specific Outcome + Timeframe + Risk Reversal (under 15 words).",
        "Draft Variant A (Free Sample), Variant B (Case Study Proof), and Variant C (Observed Pain Point).",
        "Paste each draft into the Cold Email Linter above and fix any flagged warnings until you hit 85 to 100/100.",
        "Click 'Spin Variant' 3 times on each draft to confirm every randomized version reads naturally out loud.",
      ],
    },
    setupGuideIds: ["zintlr", "smartlead"],
  },
  {
    id: "mod-04",
    number: "04",
    slug: "data-engineering-enrichment",
    title: "Data Engineering: Sourcing, Qualifying & Waterfall Enrichment",
    shortTitle: "Data & Enrichment",
    phase: "Data & Tech",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Learn the exact 5-step pipeline that turns raw messy company names into clean, verified decision-maker lists: without wasting enrichment credits or burning domains.",
    analogy: {
      title: "Explain it like I'm brand new: Filtering Gold Before Polishing It",
      body: "Imagine digging up 1,000 rocks from a river. Only 500 of them actually contain gold. Would you pay a jeweler to polish all 1,000 rocks first, or throw away the 500 plain rocks BEFORE paying to polish the gold? In GTM Engineering, 'Qualifying' is throwing away bad-fit companies first, and 'Enriching' is paying credits to find verified emails and direct phone numbers ONLY for the gold accounts.",
    },
    glossaryTerms: ["enrichment", "csv", "icp", "crm", "api", "disc"],
    sections: [
      {
        heading: "1. The Golden Pipeline Order (Saves 50% of your budget)",
        paragraphs: [
          "Almost every beginner runs data engineering backwards: they export 10,000 contacts from a database, pay to enrich everyone, and immediately launch an email campaign. Because raw databases are only 50 to 60% accurate on niche filters, half those emails go to the wrong companies: burning both money and sender reputation.",
          "Always run your data pipeline in this exact order:",
        ],
        workedExample: {
          title: "The 5-Step Production Data Pipeline",
          steps: [
            "Step 1: Source Companies: Pull 500 raw target domains from Zintlr, Apollo, Google Maps, or an industry directory and remove duplicate websites.",
            "Step 2: Qualify BEFORE Enriching: Check every company website (manually for small lists, or with an AI qualification pass in Clay) against your Ideal Customer Profile (ICP) + Disqualifiers. Drop anything under 80% fit.",
            "Step 3: Find Decision-Makers: Only for the surviving 280 great-fit companies, look up 1 to 2 exact buyer titles (e.g., Founder, VP Sales).",
            "Step 4: Waterfall Enrichment: Check Provider #1 (e.g., Zintlr for verified work emails, direct dials & zPersonality). For any blank rows, automatically fall back to Provider #2 (e.g., Prospeo).",
            "Step 5: Final Verification: Run every email through an email verifier (like MillionVerifier) and quarantine invalid addresses so your campaign bounce rate stays strictly below 3%.",
          ],
          result:
            "Instead of emailing 500 sloppy contacts with a 12% bounce rate, you email 280 laser-targeted, double-verified decision-makers: cutting costs in half and doubling reply rates.",
        },
      },
      {
        heading: "2. The 4 Types of B2B Data You Need to Know",
        paragraphs: [
          "Whenever GTM engineers talk about 'enriching a list', they are filling columns across four specific data buckets:",
        ],
        table: {
          headers: ["Data Type", "What Columns It Fills", "Why It Matters"],
          rows: [
            [
              "Firmographic Data",
              "Industry, employee headcount, annual revenue, HQ location",
              "Proves the company is the right size and type to afford your product",
            ],
            [
              "Contact & Direct Data",
              "Verified work email, direct mobile dial, LinkedIn URL, seniority",
              "Lets you actually reach the human via email, phone, and LinkedIn",
            ],
            [
              "Technographic Data",
              "CRM (HubSpot/Salesforce), website platform, ad pixels",
              "Reveals tools they already pay for so your pitch feels tailored",
            ],
            [
              "Intent & Buying Signals",
              "Hiring for sales roles, fresh funding round, running paid ads",
              "Tells you WHO to email THIS WEEK instead of next year",
            ],
          ],
        },
      },
      {
        heading: "3. Why Waterfall Enrichment beats trusting one database",
        paragraphs: [
          "No single contact database covers 100% of the planet. One tool might find 62% of emails in US software companies, while another has much stronger mobile phone numbers or regional coverage.",
          "With Multi-Provider Waterfall Enrichment, you put your highest-accuracy, best-coverage source first: for example, Zintlr (which gives you multi-layer verified emails, direct dials, bulk CSV/CRM enrichment, plus deep coverage in underrepresented markets via its Indian Data Suite and corporate registries): and only pay a second provider when a row comes back empty. This routinely unlocks 20 to 30% more reachable buyers from the exact same company list.",
        ],
        callout: {
          label: "Essential Data Hygiene Habit",
          text: "Always keep two extra columns in every CSV spreadsheet: `source` (where the contact came from) and `enriched_at` (the date you verified it). B2B data decays ~30% per year as people change jobs: those two columns let you re-enrich old lists 6 months later for easy pipeline.",
          tone: "cobalt",
        },
      },
    ],
    buildTask: {
      title: "Build your first 100-row Qualified & Verified CSV",
      doneWhen:
        "You have a clean spreadsheet (.csv) of 50 to 100 verified decision-makers where every row has a domain, ICP fit reason, verified email, source, and date.",
      steps: [
        "Follow the Zintlr step-by-step setup guide below to pull 100 target companies matching your Module 02 ICP.",
        "Review 20 companies by hand (or run a Clay qualification column) and delete every company that hits one of your Disqualifiers.",
        "Enrich 1 to 2 decision-makers per surviving company (work email + direct dial).",
        "Verify every email with MillionVerifier (or Zintlr's multi-layer verification) and remove any invalid/bouncing rows.",
      ],
    },
    setupGuideIds: ["zintlr", "clay", "millionverifier"],
  },
  {
    id: "mod-05",
    number: "05",
    slug: "technical-fundamentals",
    title: "Technical Plumbing: APIs, JSON, Webhooks & SQL",
    shortTitle: "APIs, JSON & SQL",
    phase: "Data & Tech",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "You do not need a computer science degree. Learn how Application Programming Interfaces (APIs), JavaScript Object Notation (JSON), Webhooks, and Structured Query Language (SQL) connect your GTM stack.",
    analogy: {
      title: "Explain it like I'm brand new: The Restaurant Kitchen",
      body: "Think of a restaurant. You (your n8n workflow) sit at a table and hand an order to the waiter (the Application Programming Interface, or API). The order slip is written in a neat standard format (JavaScript Object Notation, or JSON). The kitchen cooks it and brings back your meal (verified contact data). And a Webhook is the kitchen bell that rings the instant a brand-new order arrives so you never have to keep asking 'Is it ready yet?'",
    },
    glossaryTerms: ["api", "json", "webhook", "sql", "csv", "crm"],
    sections: [
      {
        heading: "1. Application Programming Interfaces (APIs) in 5 plain concepts",
        paragraphs: [
          "No-code buttons only take you so far. Every serious Go-To-Market (GTM) Engineer eventually hits a moment where Tool A doesn't have a built-in button for Tool B. Learning 5 simple API concepts unlocks every tool on the internet:",
        ],
        table: {
          headers: ["API Concept", "Plain-English Meaning", "GTM Example"],
          rows: [
            ["GET vs. POST", "GET asks to read data; POST sends data to create or enrich something", "POST a company domain to Zintlr's API to receive verified decision-makers"],
            ["Headers & API Key", "Your secret password proving you have permission to call the tool", "Authorization: Bearer YOUR_API_KEY"],
            ["Status Codes", "A 3-digit traffic light telling you what happened", "200 = Success, 401 = Bad API Key, 429 = Too Fast (Rate Limit), 500 = Server Glitch"],
            ["JSON Payload", "Clean curly-brace key-value text returned by the API", '{"company": "Acme", "employees": 140, "email": "vp@acme.com"}'],
            ["Webhook", "A URL that listens 24/7 and fires automatically when an event happens", "New HubSpot lead triggers n8n instantly without manual checking"],
          ],
        },
        callout: {
          label: "Operator Rule #3",
          text: "Always test an API call once by hand inside Postman (free) BEFORE building it in n8n or Python. Seeing the real 200 OK response first saves hours of guessing.",
          tone: "cobalt",
        },
      },
      {
        heading: "2. Structured Query Language (SQL): Filtering 50,000 rows in 1 second",
        paragraphs: [
          "Spreadsheets freeze when you load 50,000 prospect rows. Structured Query Language (SQL) reads almost like plain English and lets you filter, count, and segment massive datasets instantly. You only need 6 keywords to handle 90% of GTM analytics: SELECT, FROM, WHERE, GROUP BY, ORDER BY, and COUNT.",
        ],
        workedExample: {
          title: "Reading a real GTM SQL query (zero coding background needed)",
          steps: [
            "SELECT industry, COUNT(*) AS total_accounts (Pick which columns to show and count rows)",
            "FROM companies (Look inside your 'companies' table)",
            "WHERE employee_count BETWEEN 50 AND 500 (Filter to your Ideal Customer Profile size)",
            "GROUP BY industry ORDER BY total_accounts DESC; (Group by industry, biggest segments first)",
          ],
          result:
            "In less than one second, SQL tells you which industries hold the most Ideal Customer Profile (ICP) accounts in your database.",
        },
      },
    ],
    buildTask: {
      title: "Make your first manual API call & connect two apps",
      doneWhen:
        "You have received a 200 OK JSON response in Postman and replicated that same call inside an n8n HTTP Request node.",
      steps: [
        "Follow the Postman setup guide below and send one free test GET request (or call Zintlr's API if you have a key).",
        "Inspect the JSON response and write down 3 field names (e.g., name, domain, email).",
        "Open n8n, add a Manual Trigger + HTTP Request node, and paste the exact same URL and header.",
        "Run the node and confirm you see the identical JSON fields inside n8n.",
      ],
    },
    setupGuideIds: ["postman", "n8n", "zintlr"],
  },
  {
    id: "mod-06",
    number: "06",
    slug: "sending-infrastructure",
    title: "Sending Infrastructure & Email Deliverability (From Scratch)",
    shortTitle: "Infra & Deliverability",
    phase: "Execution",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Step-by-step beginner guide to secondary domains, Domain Name System (DNS) security records (SPF, DKIM, DMARC), 15-day inbox warmup, and safe daily sending limits.",
    analogy: {
      title: "Explain it like I'm brand new: Getting a Passport Before Flying",
      body: "If you buy a brand-new email address today and immediately blast 500 strangers, Gmail and Outlook treat you like a scammer and throw every email into Spam. Setting up sending infrastructure is like getting a passport (SPF, DKIM, and DMARC records) and building a normal travel history (15 days of friendly warmup conversations) BEFORE taking your first business trip.",
    },
    glossaryTerms: ["dns", "spf", "dkim", "dmarc", "warmup", "ctl"],
    sections: [
      {
        heading: "1. Rule #1: Never send cold email from your main domain",
        paragraphs: [
          "If your company website is `acme.com`, you NEVER send cold outbound campaigns from `alex@acme.com`. If even one campaign gets flagged by spam filters, your entire company's everyday emails: invoices, customer support, investor updates: start landing in spam.",
          "Instead, GTM engineers buy clean lookalike secondary domains (like `tryacme.com` or `getacme.com`: no hyphens, no numbers) and create up to 3 mailboxes per secondary domain (e.g., `alex@tryacme.com`, `alex.m@tryacme.com`, `a.miller@tryacme.com`). That way, if one domain ever degrades, you simply swap it out without touching your main business.",
        ],
      },
      {
        heading: "2. The 3 Security Records (SPF, DKIM, DMARC) in plain English",
        paragraphs: [
          "When you buy a secondary domain on a registrar like Porkbun, you must add 3 short text lines in its Domain Name System (DNS) settings. They sound intimidating, but they are literally just copy-and-paste ID cards:",
        ],
        table: {
          headers: ["Record", "Full Name", "What It Proves (Plain English)"],
          rows: [
            [
              "SPF",
              "Sender Policy Framework",
              "\"Here is the exact list of mail servers (like Google) allowed to send email for my domain.\"",
            ],
            [
              "DKIM",
              "DomainKeys Identified Mail",
              "\"Here is my digital wax seal proving nobody forged or tampered with this email.\"",
            ],
            [
              "DMARC",
              "Domain-based Message Authentication, Reporting & Conformance",
              "\"Here is what Gmail/Outlook should do if an imposter fails my SPF or DKIM check.\"",
            ],
          ],
        },
      },
      {
        heading: "3. Safe daily limits, Warmup & Reserve Inboxes",
        paragraphs: [
          "Modern Google Workspace and Microsoft 365 spam filters are strict. Sending 100 cold emails a day from 1 inbox will get you burned in 48 hours. Instead, spread volume horizontally: send just 10 to 20 cold emails per inbox per day (15 is the sweet spot) across multiple warmed inboxes.",
          "Before sending a single cold email, every new inbox MUST run Automated Inbox Warmup for at least 15 full days inside a sequencer like Smartlead or Instantly. And keep at least 20 to 25% extra 'reserve' inboxes warming quietly in the background so if an inbox ever drops in performance, you swap it in 5 minutes instead of pausing campaigns for two weeks.",
        ],
        comparison: {
          badTitle: "How beginners accidentally burn their setup",
          badText:
            "Send 80 emails/day from 1 main-domain inbox on Day 2 with Open Tracking ON and zero warmup → spam folder within 72 hours.",
          goodTitle: "Production GTM Engineer Setup",
          goodText:
            "3 secondary domains × 3 Google inboxes = 9 mailboxes → 15 days warmup → Open Tracking OFF + Plain Text ON → ramp from 5 to 15 cold sends/inbox/day.",
        },
      },
    ],
    embeddedTool: "infra-calculator",
    buildTask: {
      title: "Plan your starter sending setup & 15-day warmup calendar",
      doneWhen:
        "You have copied your exact domain/inbox spec from the calculator above and walked through the Porkbun DNS + Smartlead setup guides below.",
      steps: [
        "Set Monthly Email Target in the calculator above to a beginner-friendly starter size (e.g., 5,000 to 10,000/mo).",
        "Set Warm Reserve Capacity to 25% and compare Reseller ($3/inbox) vs. Direct Google ($8/inbox) monthly cost.",
        "Click 'Copy Spec' to save your exact domain count and 15-day warmup ramp schedule.",
        "Expand both the 'Porkbun + DNS' and 'Smartlead / Instantly' setup guides below to see every click before you buy anything.",
      ],
    },
    setupGuideIds: ["porkbun_dns", "smartlead", "millionverifier"],
  },
  {
    id: "mod-07",
    number: "07",
    slug: "campaign-operations",
    title: "Campaign Operations, Triage & Weekly Variant Audits",
    shortTitle: "Campaign Ops",
    phase: "Execution",
    readTime: "9 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Launching a campaign is only Day 1. Learn safe campaign defaults, the strict 4-step diagnostic order when results dip, and how to double replies with a 10-minute weekly Variant Audit.",
    analogy: {
      title: "Explain it like I'm brand new: The Airplane Cockpit Dashboard",
      body: "Pilots don't guess why an engine sounds weird; they read four gauges in strict order. When a cold email campaign stops booking meetings, beginners panic and rewrite the email copy. Experienced GTM Engineers check four gauges in strict order: 1. Deliverability -> 2. List Hygiene -> 3. Offer -> 4. Copy. Copy is almost never the first thing broken.",
    },
    glossaryTerms: ["bounce_rate", "ctl", "spintax", "cta", "warmup"],
    sections: [
      {
        heading: "1. Non-negotiable safe campaign settings",
        paragraphs: [
          "Before clicking Launch on any sequencer (Smartlead, Instantly, or EmailBison), verify these six settings every single time:",
        ],
        table: {
          headers: ["Setting", "Required Value", "Why Beginners Get Burned Otherwise"],
          rows: [
            ["Open Tracking", "OFF", "Invisible tracking pixels trigger spam filters and modern mail apps fake opens anyway"],
            ["Plain Text Only", "ON", "Zero HTML templates, zero images, zero heavy signatures so it looks like a human email"],
            ["Unsubscribe Link", "OFF (Use written opt-out)", "Links hurt inbox placement. Write a casual line like 'Reply pass if not relevant' instead"],
            ["Sending Days", "Monday to Friday", "Randomize start times so you don't blast at 9:00 AM sharp alongside every spammer"],
            ["Follow-Ups", "1 short follow-up (2 to 3 days later)", "60%+ of replies come from Email 1; spend your remaining volume on fresh verified contacts"],
          ],
        },
      },
      {
        heading: "2. The Weekly Variant Audit (Free pipeline in 10 minutes)",
        paragraphs: [
          "Suppose you launch 4 different email angles (Variants A, B, C, and D) to 2,000 contacts total. After one week, open your campaign analytics and look at each variant individually. Almost every time, 1 of the 4 variants is generating 70% of your positive replies while the other 3 are dead weight.",
          "Pause the 3 losing variants and push 100% of your daily sends into the winner. You just doubled your booked meetings without buying a single extra domain or contact.",
        ],
        callout: {
          label: "Diagnose Your Campaign Below",
          text: "Use the interactive Campaign Triage & Metric Diagnoser right below. Try clicking the four presets ('High Bounce', 'Spam Folder', 'Weak Offer', 'Healthy') to train your instinct on what to fix first.",
          tone: "cobalt",
        },
      },
    ],
    embeddedTool: "metric-diagnoser",
    buildTask: {
      title: "Run your first Campaign Triage & Ops Checklist",
      doneWhen:
        "You've tested all 4 failure scenarios in the Metric Diagnoser above and saved a weekly operations checklist.",
      steps: [
        "Click all 4 presets in the Metric Diagnoser above and read why bounce rate and deliverability always outrank copy.",
        "Confirm your sequencer has Open Tracking OFF and Plain Text Only ON.",
        "Set a recurring Friday calendar reminder: check Bounce Rate (<3%), Reply Rate (>1%), and prune losing email variants.",
        "Set a 4-week reminder to rotate fresh email angles before copy fatigue sets in.",
      ],
    },
    setupGuideIds: ["smartlead", "millionverifier", "zintlr"],
  },
  {
    id: "mod-08",
    number: "08",
    slug: "ai-layer-claude-mcp",
    title: "The AI Layer: Structured Prompts, Claude Code & Model Context Protocol (MCP)",
    shortTitle: "AI & MCP Layer",
    phase: "Execution",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Know when to use Artificial Intelligence (AI) vs. simple rules, how to stop AI from hallucinating fake prospect facts, and how to connect your GTM stack with Claude Code and Model Context Protocol (MCP).",
    analogy: {
      title: "Explain it like I'm brand new: A Brilliant Intern Who Needs Guardrails",
      body: "Imagine hiring a super-fast intern who can read 500 company websites in 3 minutes. If you give vague instructions, they'll guess and make things up just to please you. If you give them a strict checklist, a clear JSON output form, and tell them 'Write UNKNOWN if you aren't sure', they become a superpower. That is how GTM Engineers use AI.",
    },
    glossaryTerms: ["mcp", "json", "api", "icp", "crm", "webhook"],
    sections: [
      {
        heading: "1. When to use AI, and when to SKIP it",
        paragraphs: [
          "The biggest beginner mistake in 2026 and 2027 is throwing an AI model at tasks that simple math or rules solve faster, cheaper, and with 100% accuracy:",
        ],
        table: {
          headers: ["GTM Task", "Use AI?", "Why"],
          rows: [
            ["Check if company has 50+ employees", "NO", "A simple number filter is instant, free, and 100% exact"],
            ["Remove duplicate website domains", "NO", "Spreadsheet deduplication or SQL never hallucinates"],
            ["Summarize what a company sells from its homepage", "YES", "AI excels at turning messy webpage text into a 2-line brief"],
            ["Score if a company fits a nuanced ICP", "YES (with checks)", "Great at judgment, as long as you give explicit disqualifiers"],
            ["Classify an email reply as Interested vs. OOO", "YES", "Fast, accurate intent routing into Slack within seconds"],
          ],
        },
      },
      {
        heading: "2. The 2027 Superpower: Claude Code + Model Context Protocol (MCP)",
        paragraphs: [
          "Instead of clicking through five different browser tabs every morning, modern GTM Engineers connect their tools to Claude Code via Model Context Protocol (MCP) servers. MCP is simply a universal plug that lets an AI agent search Apollo, update HubSpot, trigger n8n workflows, or call Zintlr's enrichment API directly from plain English.",
        ],
        workedExample: {
          title: "How to keep AI workflows accurate in production",
          steps: [
            "Always require structured JSON output (fixed fields like fit_score, reason, confidence).",
            "Explicitly forbid invention: instruct the prompt to return 'UNKNOWN' whenever a webpage is blank or unreachable.",
            "Test every prompt on 20 real companies (10 good fits, 10 bad fits) and grade its accuracy before running 5,000 rows.",
            "Use cheap, fast models to filter out obvious misses first, and save smarter models for your top accounts.",
          ],
          result:
            "You get reliable, low-cost AI research that reps actually trust instead of embarrassing hallucinated icebreakers.",
        },
      },
    ],
    buildTask: {
      title: "Build a guardrail-protected AI research prompt",
      doneWhen:
        "You have tested a structured JSON qualification prompt on 10 real company websites and verified it returns UNKNOWN instead of guessing.",
      steps: [
        "Write a short `CLAUDE.md` file with your Ideal Customer Profile (ICP) and 4 hard disqualifiers.",
        "Draft an AI prompt that outputs JSON: `{ is_fit: true/false, reason: string, confidence: high/low/unknown }`.",
        "Test it on 5 great-fit companies and 5 bad-fit companies (like a local bakery or agency).",
        "Follow the Claude Code + MCP setup guide below to connect your first read-only GTM tool.",
      ],
    },
    setupGuideIds: ["claude_mcp", "n8n", "zintlr"],
  },
  {
    id: "mod-09",
    number: "09",
    slug: "revops-speed-to-lead",
    title: "Revenue Operations (RevOps), Multi-Channel & Speed to Lead",
    shortTitle: "RevOps & Speed",
    phase: "Scale & Career",
    readTime: "8 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Getting a reply is only half the battle. Learn the 5-minute Service Level Agreement (SLA), why pairing cold calls with email doubles booked meetings, and how to lift show rates to 75%+.",
    analogy: {
      title: "Explain it like I'm brand new: Answering the Doorbell While They're Still Standing There",
      body: "When a prospect replies 'Sure, send me more info', they are literally sitting at their desk thinking about you right now. If you reply in 3 minutes (and call their direct dial), they pick up and book the meeting. If you reply tomorrow afternoon, they've already moved on to 40 other priorities.",
    },
    glossaryTerms: ["revops", "sla", "crm", "webhook", "ae"],
    sections: [
      {
        heading: "1. The 5-Minute Rule & Automated Slack Routing",
        paragraphs: [
          "Data across thousands of B2B campaigns is crystal clear: responding to a positive reply within 5 minutes converts 2x to 4x more meetings than waiting even 30 minutes. That is why GTM Engineers build a simple n8n Reply Router:",
          "Sequencer Webhook -> AI Intent Classifier (Interested / Question / Out of Office) -> Instant Slack Alert with the prospect's message, company summary, and verified direct phone number from Zintlr -> Automatic HubSpot CRM deal creation.",
        ],
        comparison: {
          badTitle: "Slow Manual Handoff (Loses 60% of Hot Leads)",
          badText:
            "Rep checks inbox once at 4 PM, sends a bare Calendly link ('Pick a time here'), prospect forgets to click, deal dies.",
          goodTitle: "Sub-5-Minute Multi-Channel Handoff",
          goodText:
            "Slack pings rep in 15 seconds with direct dial + drafted reply proposing two specific times ('Free Thursday at 2pm EST?'). Rep sends and dials immediately.",
        },
      },
      {
        heading: "2. Why Email + Direct Dials beat Email alone",
        paragraphs: [
          "Cold email warms up the room and finds who is curious; picking up the phone locks the calendar slot. Having verified direct mobile numbers alongside work emails (which is why Zintlr's multi-layer direct dial enrichment is so valuable) routinely doubles total meetings booked from the exact same prospect list.",
        ],
        bullets: [
          "Always propose a specific day and time instead of dropping a bare calendar link.",
          "Book the call within 48 hours: meetings scheduled 2 weeks out have double the no-show rate.",
          "Send a 4-touch pre-call reminder sequence (On booking + 24 hours + 2 hours + 10 minutes before) to lift show rates from ~30% to 75%+.",
        ],
      },
    ],
    buildTask: {
      title: "Draft your 3 reply templates & HubSpot CRM fields",
      doneWhen:
        "You have saved 3 ready-to-use reply templates (Interested, Send Info, Pricing) and configured your free HubSpot sandbox.",
      steps: [
        "Follow the HubSpot CRM setup guide below to spin up your free sandbox portal.",
        "Create custom properties for `icp_fit_score` and `enrichment_source`.",
        "Write 3 short reply templates proposing a concrete day/time (never a bare link).",
        "Sketch an n8n workflow: Webhook -> Slack Alert -> HubSpot Contact Upsert.",
      ],
    },
    setupGuideIds: ["hubspot", "n8n", "zintlr"],
  },
  {
    id: "mod-10",
    number: "10",
    slug: "end-to-end-capstone",
    title: "End-to-End Capstone: Zero to 50+ Booked Meetings",
    shortTitle: "Full System Build",
    phase: "Scale & Career",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "See how every single module connects into one live, repeatable revenue engine, from raw market sizing to enriched multi-channel outreach and executive dashboards.",
    analogy: {
      title: "Explain it like I'm brand new: Seeing the Finished Car Drive Off the Lot",
      body: "Over the last 10 modules you learned how the engine, wheels, fuel, and dashboard work separately. Now let's bolt every piece together on one real B2B example so you can see how a single GTM Engineer builds a complete 50-meeting pipeline machine from scratch.",
    },
    glossaryTerms: ["gtm", "icp", "tam", "enrichment", "ctl", "crm", "sla"],
    sections: [
      {
        heading: "The Complete 6-Stage Blueprint in Action",
        paragraphs: [
          "Suppose a fast-growing B2B software company hires you with zero outbound motion on Day 1. Here is the exact sequence you execute across 60 days:",
        ],
        table: {
          headers: ["Stage", "What You Build", "Module Used"],
          rows: [
            ["1. Math & ICP", "Lock Ideal Customer Profile (ICP), hard disqualifiers & 300:1 Contact-to-Lead target", "Modules 01 & 02"],
            ["2. Sourcing", "Map full Total Addressable Market (TAM) across Zintlr, niche directories & Google Maps", "Modules 02 & 04"],
            ["3. Qualify & Enrich", "Cut off-ICP noise first, then waterfall-enrich verified work emails + direct dials", "Module 04"],
            ["4. Infrastructure", "Spin up secondary domains with SPF/DKIM/DMARC + 15 days automated warmup", "Module 06"],
            ["5. Launch & Triage", "Ship 4 sub-50-word Spintax variants, audit weekly, kill losers, scale the winner", "Modules 03 & 07"],
            ["6. RevOps & Reporting", "Route replies to Slack in <5 min, pair calls with email, track pipeline in Looker Studio", "Modules 08 & 09"],
          ],
        },
        callout: {
          label: "The Compounding Asset",
          text: "Month 1 meetings are great, but the bigger asset is the scored, verified database of your entire market that you own going into Month 4.",
          tone: "cobalt",
        },
      },
    ],
    buildTask: {
      title: "Assemble your end-to-end GTM architecture spec",
      doneWhen:
        "You have a 1-page blueprint connecting your ICP brief, 100-row verified list, 3 linted email variants, and infra budget into one cohesive system.",
      steps: [
        "Combine your Module 01 forecast, Module 02 ICP brief, and Module 04 verified CSV into one project folder.",
        "Attach your 3 lint-passing Module 03 email variants and your Module 06 domain/warmup spec.",
        "Follow the Looker Studio setup guide below to build a 4-scorecard campaign dashboard.",
        "Record a 2-minute Loom walkthrough explaining the business problem and how your system solves it.",
      ],
    },
    setupGuideIds: ["looker", "zintlr", "n8n"],
  },
  {
    id: "mod-11",
    number: "11",
    slug: "portfolio-career-roadmap",
    title: "The 90-Day Path & Hiring Portfolio That Beats Any Resume",
    shortTitle: "Portfolio & Career",
    phase: "Scale & Career",
    readTime: "9 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Nobody hires GTM Engineers off paper resumes. Follow this concrete 90-day plan and build 3 undeniable portfolio projects that get hiring managers replying to you.",
    analogy: {
      title: "Explain it like I'm brand new: Show the Working Prototype, Not a Certificate",
      body: "If you wanted to hire a chef, would you hire the person with 4 online certificates, or the person who walks in and hands you an unforgettable plate of food? In GTM Engineering, building a working mini-pipeline for your dream employer and sending them a 2-minute video of it puts you in the top 1% of applicants overnight.",
    },
    glossaryTerms: ["gtm", "icp", "sdr", "revops", "crm", "roi"],
    sections: [
      {
        heading: "1. Your 90-Day Beginner Execution Plan",
        paragraphs: [
          "You do not need 12 months of theory. Follow this 12-week cadence and ship real systems every single month:",
        ],
        table: {
          headers: ["Timeline", "Focus", "Concrete Output You Own"],
          rows: [
            ["Days 1 to 30", "Foundations + First Verified List", "1-page ICP & TAM brief, 250-account qualified & verified CSV (Zintlr + Clay), 3 linted email variants"],
            ["Days 31 to 60", "Live Infrastructure + First Campaign", "2 to 3 secondary domains warmed 15 days, first live test sequence, first real CTL measurement"],
            ["Days 61 to 90", "Automation, AI & Public Proof", "n8n reply-routing workflow into HubSpot/Slack, Looker Studio dashboard, 3 written portfolio case studies"],
          ],
        },
      },
      {
        heading: "2. The 3 Portfolio Projects That Get You Hired",
        paragraphs: [
          "Document each of these three builds with a short Notion page (Problem -> Architecture -> Tools Used -> Sample Output -> Limitations) plus a crisp 2-minute Loom video:",
        ],
        bullets: [
          "Project 1: ICP Prospecting & Waterfall Enrichment System (shows you can source, qualify, enrich with Zintlr/Clay, and verify under 3% bounce).",
          "Project 2: Automated Inbound Lead Enrichment & Slack/CRM Router in n8n (shows you know APIs, JSON, Webhooks, and Speed-to-Lead RevOps).",
          "Project 3: GTM Funnel & Pipeline Attribution Dashboard in Looker Studio / SQL (shows you think in revenue and ROI, not vanity clicks).",
        ],
        callout: {
          label: "The Unsolicited Pitch Move",
          text: "Pick 10 companies hiring GTM Engineers right now. Build a real 25-account enriched sample list for each company using Zintlr and a 90-second Loom showing how you'd automate their pipeline. Send it straight to their Head of Growth. That single habit beats 200 cold LinkedIn job applications.",
          tone: "cobalt",
        },
      },
      {
        heading: "3. How to Land Your First 3 Paid Clients (4 Industry-Specific Playbooks)",
        paragraphs: [
          "If you want freelance or agency clients rather than a full-time job, stop pitching 'full-stack GTM engineering' to random founders. Nobody pays $3,000/month to a stranger with zero logos. Instead, pick ONE industry, send a finished mini-deliverable upfront, run a tight 15-minute discovery call, and close a fixed 30-day pilot.",
        ],
        table: {
          headers: ["Industry Vertical", "Who Signs the Check", "Free Proof Asset (Trojan Horse)", "Starter Pilot -> Retainer"],
          rows: [
            [
              "B2B SaaS ($1M to $15M ARR)",
              "Founder / VP Sales / Head of Growth",
              "25-account Pain-Qualified list (companies hiring their target persona) + 90s Loom",
              "$1,000 30-day outbound setup -> $2,500/mo",
            ],
            [
              "Recruiting & Staffing Agencies",
              "Managing Partner / Agency Owner",
              "Live scrape of 25 companies with 3+ open roles sitting unfilled for 45+ days + hiring manager emails",
              "$750 automated job-signal feed -> $2,000/mo",
            ],
            [
              "Dev, AI & Design Agencies",
              "Agency Founder / Partner",
              "25 freshly funded Seed/Series A startups with product-hiring spikes + direct founder emails",
              "$1,000 outbound sprint -> $2,500/mo",
            ],
            [
              "Logistics, Freight & Industrial B2B",
              "VP Operations / Sales Director",
              "Google Maps + regional directory scrape of 40 verified shippers/warehouses with direct dials",
              "$1,500 territory data engine -> $3,000/mo",
            ],
          ],
        },
        bullets: [
          "Step 1 (Send proof, never a calendar link): 'Hey Sarah - scraped 25 companies in Texas with 3+ engineering roles open over 45 days and verified the hiring managers. Mind if I drop the sheet here?'",
          "Step 2 (Run a real 15-minute sales call): Spend 10 minutes asking how their team currently finds accounts, how many hours reps lose each week, and what one closed client is worth. Never pitch before they agree the gap is real.",
          "Step 3 (Close a fixed-scope pilot): Offer one clear 30-day deliverable with zero long-term lock-in. Deliver early, document the numbers, and turn that first client into the case study that closes clients #2 and #3.",
        ],
      },
    ],
    buildTask: {
      title: "Publish Portfolio Project #1 & send 5 unsolicited pitches",
      doneWhen:
        "You have published one complete Notion portfolio write-up with a 2-minute Loom and sent tailored proof to 5 target hiring managers.",
      steps: [
        "Write up your Module 04 or Module 09 build using the 5-part structure: Problem, Architecture, Tools, Sample Output, Next Improvements.",
        "Record a crisp 2-minute screen-share walkthrough (keep it focused on business results, not just clicking buttons).",
        "Share your build publicly on LinkedIn or X (hiring managers actively search for builders documenting real systems).",
        "Use Zintlr to find the verified email of 5 Heads of Growth / VP Sales at target startups and send them a tailored mini-sample.",
      ],
    },
    setupGuideIds: ["zintlr", "hubspot", "looker"],
  },
  {
    id: "mod-12",
    number: "12",
    slug: "pain-qualified-segments-pvp",
    title: "Pain-Qualified Segments (PQS) & Permissionless Value Propositions (PVP)",
    shortTitle: "PQS & PVP Signals",
    phase: "Data & Tech",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Master the highest-converting outbound framework in modern GTM: isolate companies experiencing an observable problem today using public data, then send a finished mini-deliverable upfront.",
    analogy: {
      title: "Explain it like I'm brand new: The Plumber With a Leak Detector",
      body: "An average plumber knocks on 1,000 random doors asking 'Need any plumbing work?' (broad firmographic outreach). A GTM Engineer uses public water-meter spikes to find the 30 houses leaking water right now (a Pain-Qualified Segment) and hands each homeowner a 1-page diagram showing exactly which pipe is dripping before asking to be hired (a Permissionless Value Proposition).",
    },
    glossaryTerms: ["pqs", "pvp", "icp", "tam", "api"],
    sections: [
      {
        heading: "1. Why firmographics ('Series A, 50 employees') stopped working",
        paragraphs: [
          "Traditional outbound filters by company size, industry, and location. The problem is that two 80-person Software-as-a-Service (SaaS) companies in Austin can look identical on paper while one is drowning in a problem you solve and the other has zero urgency for the next 18 months.",
          "Pioneered by Jordan Crawford's Cannonball GTM methodology, a Pain-Qualified Segment (PQS) flips list building backward from closed-won deals: what external, publicly detectable data point proves a company has this exact headache today?",
          "Contrast two winning GTM philosophies: The Printing Strategy (Growth Engine X style, reaching 100k+ accounts with tight message-market fit) vs. The Mona Lisa Strategy (Cannonball GTM style, shrinking your list to 500 to 1,500 hyper-acute accounts where the data itself is the pitch).",
        ],
        table: {
          headers: ["Pain Signal Category", "Where to Pull the Data", "What Pain It Proves Today"],
          rows: [
            [
              "Hiring Velocity & Job Text",
              "LinkedIn Jobs, Greenhouse/Lever boards, Clay job scrapers",
              "Hiring 4+ SDRs while mentioning 'manual Salesforce cleanup' in the job description",
            ],
            [
              "Public Reviews & Support Friction",
              "G2, Capterra, Trustpilot, App Store 1 to 3 star reviews",
              "Customers publicly complaining about slow onboarding or broken integrations",
            ],
            [
              "Technographic & DNS Changes",
              "BuiltWith, Wappalyzer, DNS TXT / MX lookups, Clay HTTP API",
              "Company just dropped a competitor pixel or has a misconfigured DMARC record",
            ],
            [
              "Regulatory & Public Filings",
              "SEC filings, OSHA/FDA notices, municipal building permits, state registries",
              "Mandatory compliance deadline or active physical expansion creating immediate budget",
            ],
          ],
        },
      },
      {
        heading: "2. Engineering a Permissionless Value Proposition (PVP)",
        paragraphs: [
          "A Permissionless Value Proposition (PVP) is a first-touch email or mini-asset so useful that the recipient benefits even if they never reply or book a call. You do not ask for 15 minutes first; you deliver a finished unit of insight generated from your PQS data.",
          "When your data does the heavy lifting, your email drops from 150 words of self-centered fluff to 55 words of undeniable proof.",
        ],
        comparison: {
          badTitle: "Lazy Firmographic Pitch (Deleted in 2 Seconds)",
          badText:
            "Hi Sarah, congrats on raising your Series B! We help fast-growing SaaS teams like Acme optimize their outbound deliverability and book 3x more meetings. Would you be open to a quick 15-minute chat next Tuesday?",
          goodTitle: "PQS + PVP First Touch (Instant Reply)",
          goodText:
            "sarah, ran a quick dns check across acme's 4 outbound domains while researching fintech teams hiring sdrs. two of your sending domains (getacme.io and tryacme.io) are missing dmarc alignment, which silently routes ~25% of outlook sends to spam. happy to send over the exact 2 txt records to fix it if helpful?",
        },
      },
      {
        heading: "3. Worked Example: Building a 300-Account PQS in 45 Minutes",
        paragraphs: [
          "Never try to boil the ocean. Pick ONE observable pain signal, verify it on 25 rows manually, and then automate the full 300-account run.",
        ],
        workedExample: {
          title: "Targeting B2B SaaS Teams With Broken Pricing-Page Conversion",
          steps: [
            "Pull 1,000 US B2B SaaS companies (20 to 200 employees) from Zintlr or Apollo.io.",
            "Run a Clay HTTP/Claygent step checking each company's /pricing page for two signals: no interactive calculator AND a 9+ field demo form.",
            "Filter out the 70% that already have clean self-serve pricing, leaving 280 Pain-Qualified accounts.",
            "Pull the VP of Marketing or Head of Growth via waterfall enrichment (Zintlr + Apollo) and verify with MillionVerifier.",
            "Send a 60-word PVP showing their exact form-field count and a 1-paragraph benchmark from peers in their vertical.",
          ],
          result: "280 ultra-targeted prospects routinely outperform 10,000 generic cold emails by 4x to 6x in positive reply rate.",
        },
      },
    ],
    buildTask: {
      title: "Design 1 Pain-Qualified Segment & write its 60-word PVP",
      doneWhen:
        "You have identified 1 externally verifiable pain signal, filtered 25 real companies down to at least 8 Pain-Qualified accounts, and passed your PVP draft through the Cold Email Linter with a score of 85+.",
      steps: [
        "Pick a real B2B product you know well and write down 1 pain point that leaves a public footprint (job post, DNS record, G2 review, or tech tag).",
        "Pull 25 companies in that category using Zintlr or Apollo.io and manually verify which ones exhibit the signal today.",
        "Draft a plain-text Permissionless Value Proposition under 75 words delivering one specific data point upfront.",
        "Paste your draft into GTMaxxing's Cold Email Linter (/tools/email-linter) and refine until you score 85 or higher.",
      ],
    },
    setupGuideIds: ["clay", "zintlr", "apollo"],
  },
  {
    id: "mod-13",
    number: "13",
    slug: "pls-reverse-etl-expansion",
    title: "Product-Led Sales (PLS), Reverse ETL & Expansion Engines",
    shortTitle: "PLS & Reverse ETL",
    phase: "Data & Tech",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Cold outbound is only half of GTM engineering. Learn how to turn free-trial product telemetry into Product-Qualified Leads (PQLs) using SQL and Reverse ETL tools like Hightouch and Census.",
    analogy: {
      title: "Explain it like I'm brand new: The VIP Wristband at a Free Concert",
      body: "Thousands of users try a free software plan every month, just like fans walking into a free festival. Sales reps cannot talk to all 5,000 users. Product-Led Sales (PLS) puts a quiet sensor on the backstage door: the second a free workspace invites 5 teammates and hits 80% of its usage limit, Reverse ETL hands them a glowing VIP wristband inside HubSpot so an Account Executive calls them at the exact moment they want to upgrade.",
    },
    glossaryTerms: ["pls", "pql", "reverse_etl", "crm", "sql", "sla"],
    sections: [
      {
        heading: "1. Why Product-Qualified Leads (PQLs) close 3x to 5x faster than cold leads",
        paragraphs: [
          "In Product-Led Growth (PLG) companies (think Slack, Figma, Clay, PostHog, or Vercel), buyers try the product before they ever talk to sales. The highest-value work a GTM Engineer can do at these companies is connecting product-usage telemetry to the sales team.",
          "The technical snag is that product events live in an engineering database or data warehouse (Postgres, Supabase, Snowflake, or BigQuery), while sales reps live inside a Customer Relationship Management (CRM) tool like HubSpot or Salesforce. Without a bridge, reps are flying blind.",
        ],
        table: {
          headers: ["PQL Usage Signal", "What It Means", "Automated GTM Action"],
          rows: [
            [
              "Team Viral Threshold (3+ users from same domain)",
              "Organic bottom-up adoption is spreading inside a target company",
              "Enrich company domain via Clay/Zintlr; route to Enterprise Account Executive",
            ],
            [
              "Usage Limit Friction (>= 80% of free tier quota)",
              "User is getting real value and about to hit a paywall",
              "Trigger helpful upgrade email + Slack alert with exact usage stats",
            ],
            [
              "Enterprise Feature Click (SSO, Audit Logs, RBAC)",
              "Security or IT procurement is evaluating a company-wide rollout",
              "Create high-priority CRM task with 15-minute Speed-to-Lead SLA",
            ],
            [
              "Executive Signup (VP / C-Level work email)",
              "Decision-maker personally testing the tool",
              "Instant Slack alert + personalized Loom walkthrough from founder or AE",
            ],
          ],
        },
      },
      {
        heading: "2. What Reverse ETL actually does (in plain English)",
        paragraphs: [
          "Traditional Extract, Transform, Load (ETL) moves data from apps INTO a central data warehouse for analytics dashboards. Reverse ETL (tools like Hightouch, Census, or Polytomic) flips the arrow: it runs a clean Structured Query Language (SQL) query against your warehouse every hour and pushes the resulting account scores OUT into HubSpot, Salesforce, Slack, or your email sequencer.",
          "The #1 beginner rule for Reverse ETL: never sync raw clickstream logs (millions of button clicks) into a CRM. Always aggregate up to the Workspace or Company level first using SQL.",
        ],
        workedExample: {
          title: "Simple SQL Model That Scores Product-Qualified Accounts",
          steps: [
            "Start with a `workspace_usage` table in Postgres or Snowflake.",
            "Aggregate active users and quota percentage per company domain over the last 7 days.",
            "Assign a clean 0 to 100 `pql_score` (e.g., +40 for 3+ active teammates, +40 for >= 80% quota, +20 for visiting /enterprise).",
            "Point Hightouch or an hourly n8n SQL node at this query and upsert `pql_score` onto the matching Company record in HubSpot.",
          ],
          result: "Every morning at 9:00 AM, reps open one HubSpot view sorted by `pql_score DESC` and work the 15 hottest expansion accounts first.",
        },
      },
      {
        heading: "3. Combining PQL Signals with Firmographic Enrichment",
        paragraphs: [
          "A solo student hitting 90% of a free tier is NOT the same as a Director of Engineering at a 500-person SaaS company hitting 90% of a free tier. Always cross-reference PQL usage with company enrichment (headcount, funding, revenue) before routing to a human rep.",
        ],
        callout: {
          label: "The 2x2 Routing Matrix",
          text: "High Usage + High ICP Fit = Immediate Human AE Outreach (under 15 min). High Usage + Low ICP Fit = Automated Self-Serve Stripe Upgrade Email. Low Usage + High ICP Fit = Helpful Onboarding Sequence.",
          tone: "cobalt",
        },
      },
    ],
    buildTask: {
      title: "Write a PQL Scoring Rubric & Reverse ETL Sync Blueprint",
      doneWhen:
        "You have defined 3 concrete usage triggers, written a working SQL scoring query, and mapped the exact 3 CRM fields you would sync into HubSpot.",
      steps: [
        "Pick a SaaS product with a free tier (like Clay, n8n, or Notion) and list 3 in-app actions that signal real buying intent.",
        "Assign point weights (0 to 100) so any workspace crossing 70 points triggers a Product-Qualified Lead (PQL) alert.",
        "Draft a 10-line SQL `SELECT` query grouping by `company_domain` to calculate `pql_score` and `active_users_7d`.",
        "Create the matching custom properties (`pql_score`, `pql_trigger_reason`) in your free HubSpot developer portal.",
      ],
    },
    setupGuideIds: ["hightouch", "hubspot", "n8n"],
  },
  {
    id: "mod-14",
    number: "14",
    slug: "multichannel-linkedin-visitors",
    title: "Multichannel Orchestration: LinkedIn (HeyReach), RB2B & Direct Dials",
    shortTitle: "Multichannel & Visitors",
    phase: "Execution",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Stop relying on cold email alone. Learn how to de-anonymize high-intent website visitors with RB2B, run safe LinkedIn sequences with HeyReach, and layer direct dials to double booked meetings.",
    analogy: {
      title: "Explain it like I'm brand new: The Three-Lane Highway",
      body: "Some executives read every email, some live on LinkedIn DMs, and some only pick up their cell phone between meetings. If you only send cold emails, you are closing two lanes of a three-lane highway. Multichannel orchestration gently coordinates a profile view, a crisp email, a short LinkedIn note, and a direct call so you meet each buyer on the channel they actually check.",
    },
    glossaryTerms: ["multichannel", "deanonymization", "sla", "webhook", "disc"],
    sections: [
      {
        heading: "1. Capturing the 97% of website visitors who never fill out a form",
        paragraphs: [
          "Roughly 97% of B2B buyers read your pricing page, docs, or case studies and leave without ever submitting a 'Book a Demo' form. Website Visitor De-anonymization tools like RB2B (person-level US identification), Warmly, or Vector resolve anonymous traffic into LinkedIn profiles and company domains in real time.",
          "The secret is strict filtering. Never blast every website visitor. Stream the RB2B webhook into Clay or n8n, check three gates (1. Did they view a high-intent page like /pricing? 2. Do they match our Ideal Customer Profile? 3. Is there no open deal in HubSpot?), and ONLY then fire a Slack alert or soft outreach.",
        ],
        comparison: {
          badTitle: "Creepy Visitor Follow-Up (Kills Trust Instantly)",
          badText:
            "Hey Mark, our tracking pixel alerted me that you spent 2 minutes and 14 seconds on our pricing page at 11:04 AM today! Want to hop on a call right now?",
          goodTitle: "Natural High-Context Follow-Up (Converts Quietly)",
          goodText:
            "mark, noticed a few folks in revops at acme exploring outbound automation lately. put together a 2-minute teardown of how similar 100-person teams automate hubspot routing without adding headcount. want me to drop the link here?",
        },
      },
      {
        heading: "2. The Synchronized 7-Day Multichannel Cadence",
        paragraphs: [
          "When you combine Cold Email (Smartlead/Instantly), LinkedIn Automation (HeyReach/Expandi), and Direct Dials (Zintlr mobile numbers + Nooks/Orum), the golden rule is cross-channel state sync: the second a prospect replies on Email, a webhook MUST pause their LinkedIn sequence and cancel their call task (and vice versa).",
        ],
        table: {
          headers: ["Day", "Channel", "Exact Action", "Safety / Conversion Rule"],
          rows: [
            [
              "Day 1",
              "LinkedIn (HeyReach)",
              "Automated profile view (silent warm-up)",
              "Puts your face and headline in their notifications with zero pitch",
            ],
            [
              "Day 2",
              "Cold Email (Smartlead)",
              "Plain-text Email #1 (Pain-Qualified PVP, <75 words)",
              "No links, no images, soft CTA",
            ],
            [
              "Day 4",
              "LinkedIn (HeyReach)",
              "Blank or 1-sentence connection request",
              "Cap strictly at 15 to 20 requests/day per LinkedIn sender",
            ],
            [
              "Day 5",
              "Direct Dial (Zintlr Phone)",
              "30-second permission-based cold call to non-openers/clickers",
              "Reference the exact problem from Email #1, never 'did you get my email?'",
            ],
            [
              "Day 7",
              "Email + LinkedIn DM",
              "Short reply-thread bump OR casual 2-line LinkedIn follow-up",
              "Stop all channels immediately upon any positive or negative reply",
            ],
          ],
        },
      },
      {
        heading: "3. Avoiding LinkedIn Bans & Channel Fatigue",
        paragraphs: [
          "LinkedIn aggressively restricts accounts that suddenly jump from 0 to 80 connection requests per day or send identical copy-paste pitches. Always warm up LinkedIn profiles gradually, keep acceptance rates above 25% by targeting real Pain-Qualified Segments, and use buyer personality context (like DISC/zPersonality) to match tone on calls and DMs.",
        ],
        callout: {
          label: "Cross-Channel Stop Webhook",
          text: "Always wire an n8n webhook from Smartlead 'Lead Replied' -> HeyReach 'Pause Lead' and from HeyReach 'Reply Received' -> Smartlead 'Pause Lead'. Nothing screams amateur automation faster than pitching someone on LinkedIn two hours after they already booked a meeting by email.",
          tone: "amber",
        },
      },
      {
        heading: "4. The Inbound Half of Modern GTM: SEO + Answer Engine Optimization (AEO)",
        paragraphs: [
          "Cold outbound works 3x harder when prospects Google your brand or ask ChatGPT, Perplexity, or Google AI Overviews about your category and immediately see you cited as the authority. In 2027, strong GTM teams treat Search Engine Optimization (SEO) and Answer Engine Optimization (AEO) as an engineering channel that feeds their outbound loop.",
          "Skip generic 2,000-word blog essays. Buyers and AI answer engines reward structured tools, crisp definitions, honest comparisons, and clean technical foundations:",
        ],
        table: {
          headers: ["SEO / AEO Lever", "What You Ship", "Why It Drives Pipeline"],
          rows: [
            [
              "Engineering as Marketing",
              "Free zero-login browser calculators (ROI, warmup, stack cost, linter)",
              "Ranks fast on bottom-of-funnel queries and earns organic backlinks without ad spend",
            ],
            [
              "Answer Engine Readiness (AEO)",
              "Root /llms.txt, clean robots.txt allowing AI search bots, and JSON-LD (Organization, FAQ, WebApplication)",
              "Makes ChatGPT Search, Perplexity, and Google AI Overviews cite your exact numbers and URLs",
            ],
            [
              "High-Intent Comparison & Glossary Pages",
              "Plain-English glossary terms plus honest Tool A vs. Tool B comparison tables",
              "Captures buyers actively evaluating solutions right before booking a call",
            ],
            [
              "Technical Hygiene + Inbound-to-Outbound",
              "Self-referencing canonical tags on every page, www -> apex 301 redirect, GSC + Bing Webmaster sitemaps, wired into RB2B",
              "Every organic or AI search visitor hitting /pricing or /tools triggers real-time ICP routing",
            ],
          ],
        },
        callout: {
          label: "Explore the SEO & AEO Vault",
          text: "Filter by SEO & AEO inside the Knowledge Vault (/vault) for the full llms.txt spec, Princeton GEO citation benchmarks, and Pain-Point SEO playbooks.",
          tone: "cobalt",
        },
      },
    ],
    buildTask: {
      title: "Architect a Visitor-to-Multichannel Webhook Flow",
      doneWhen:
        "You have mapped an end-to-end flow from a /pricing page visitor (RB2B) through ICP qualification (Clay/n8n) to a synchronized 7-day Email + LinkedIn + Stop-Webhook cadence.",
      steps: [
        "Set up a free RB2B or test n8n webhook receiving a sample JSON visitor payload (`linkedin_url`, `company_domain`, `page_url`).",
        "Add an IF filter node in n8n that drops any visit not matching `/pricing` or `/demo`.",
        "Draft the 3 synchronized touches (Day 2 Email, Day 4 LinkedIn note, Day 5 20-second phone opener) for one target persona.",
        "Document the exact cross-channel Stop Webhook rule so replying on either channel halts the other automatically.",
      ],
    },
    setupGuideIds: ["rb2b", "heyreach", "zintlr", "n8n"],
  },
  {
    id: "mod-15",
    number: "15",
    slug: "ai-sdr-governance-feedback",
    title: "AI SDR Guardrails, Call Feedback Loops & Self-Improving GTM",
    shortTitle: "AI Guardrails & Loops",
    phase: "Scale & Career",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Build production-grade AI GTM workflows that never hallucinate or corrupt your CRM. Master Human-in-the-Loop (HITL) staging files, MCP permission scopes, and automated sales-call transcript feedback loops.",
    analogy: {
      title: "Explain it like I'm brand new: Autopilot With a Pilot in the Cockpit",
      body: "Modern commercial airplanes fly 90% of the trip on autopilot, yet a trained pilot always checks the flight plan before takeoff and takes over during landing. In 2026 GTM engineering, Artificial Intelligence (AI) researches accounts, scores leads, and drafts personalized messages in seconds, while a human GTM engineer reviews the staging file before anything reaches real buyers or modifies live CRM deals.",
    },
    glossaryTerms: ["hitl", "mcp", "crm", "icp", "api"],
    sections: [
      {
        heading: "1. The Golden Rule of 2026 Agentic Outbound: AI Drafts, Humans Decide",
        paragraphs: [
          "The biggest mistake teams made in 2024 and 2025 was turning on fully autonomous 'black-box AI SDR' tools that hallucinated fake compliments and spammed thousands of executives unsupervised. Top 2026 GTM engineers run auditable, local or workflow-driven AI loops (using Claude Code + Model Context Protocol servers) with strict Human-in-the-Loop (HITL) checkpoints.",
          "Instead of letting an agent hit 'Send' or overwrite live Salesforce/HubSpot records directly, your agent writes every batch into a clean staging file (`/reviews/pending_launch.md` or a 'Staging' Google Sheet) where you spend 3 minutes auditing edge cases before approving.",
        ],
        table: {
          headers: ["Production Guardrail", "What Happens Without It", "How to Implement It"],
          rows: [
            [
              "Pre-Launch Staging File",
              "One bad AI prompt sends 500 hallucinated emails and burns 6 domains",
              "Force Claude Code / n8n to write drafts to `/reviews/pending_launch.md` for sign-off",
            ],
            [
              "Read/Stage-Only MCP Scopes",
              "A rogue loop overwrites active AE deal stages or deletes contacts",
              "Grant CRM MCP tokens read + draft-only scopes; block destructive writes",
            ],
            [
              "Strict `CLAUDE.md` Context Contract",
              "AI drifts into generic buzzwords ('synergy', 'delve', long em dashes)",
              "Pin ICP disqualifiers, banned words, and max sentence limits in `CLAUDE.md`",
            ],
            [
              "Structured Run Logs",
              "You cannot trace why a bad company slipped into a campaign",
              "Log every run's score, source URL, and timestamp to `/logs/run_YYYY-MM-DD.json`",
            ],
          ],
        },
      },
      {
        heading: "2. Closing the Loop: Mining Sales Call Transcripts for Outbound Gold",
        paragraphs: [
          "Most outbound teams write messaging once and hope it sticks. Strong GTM teams run a weekly feedback loop: every Friday, transcripts from real discovery calls (via Fathom, Gong, or Fireflies) go through a structured extraction prompt to pull three things:",
        ],
        bullets: [
          "Exact buyer pain phrases (word-for-word sentences prospects used to describe why they took the call).",
          "Top 3 objections raised on lost calls (so you can pre-handle or disqualify them upstream in your PQS).",
          "Hidden trigger events mentioned by closed-won customers (revealing brand-new external signals to scrape next week).",
        ],
        workedExample: {
          title: "Weekly 15-Minute Self-Improving Outbound Loop",
          steps: [
            "Export the last 10 discovery call transcripts from Fathom or Gong via webhook into a weekly folder.",
            "Run a Claude Code prompt asking for: (a) verbatim pain quotes, (b) top 3 disqualifying objections, and (c) 2 new Pain-Qualified Segment ideas.",
            "Update your `CLAUDE.md` scoring rubric and Module 03 cold email variants with the exact customer wording.",
            "Compare next week's Contact-to-Lead Ratio (CTL) against this week's baseline.",
          ],
          result: "Every sales call sharpens next week's targeting and copy automatically.",
        },
      },
      {
        heading: "3. Separating Research, Copy & QA Sub-Agents (Why 1 Prompt Fails)",
        paragraphs: [
          "A common beginner mistake is asking one single AI prompt to research a company, write a cold email, AND check its own quality. When one prompt tries to do all three, it makes up facts and slips into robotic phrasing. Split the job into 3 focused sub-agents instead:",
        ],
        table: {
          headers: ["Sub-Agent Role", "Why It Is Necessary", "Exact Input -> Output"],
          rows: [
            [
              "1. Research Sub-Agent",
              "Isolates factual signal extraction so copywriting never invents fake news",
              "Company URL -> Verified JSON (`signal`, `source_url`, `confidence`)",
            ],
            [
              "2. Copywriter Sub-Agent",
              "Focuses purely on short, human plain-text messaging using `CLAUDE.md` voice rules",
              "Verified JSON + Offer -> 60-word plain-text draft + 3 Spintax variants",
            ],
            [
              "3. QA Critic Sub-Agent",
              "Acts as a ruthless editor rejecting any draft with buzzwords, >80 words, or unverified claims",
              "Draft -> `PASS` (moves to `/reviews/pending_launch.md`) or `REJECT` with exact fix",
            ],
          ],
        },
      },
      {
        heading: "4. Git-Diffing Your Revenue Strategy Like Software",
        paragraphs: [
          "When your ICP definitions, scoring rubrics, prompt templates, and campaign briefs live as plain markdown files inside a Git repository, you can diff exactly what changed between a 500:1 CTL month and a 220:1 CTL month. That makes outbound repeatable instead of guesswork.",
        ],
        callout: {
          label: "The Production Readiness Check",
          text: "Before any AI-assisted campaign goes live, verify 4 boxes: (1) Every email passed MillionVerifier (<2% bounce), (2) Zero open CRM deals in the list, (3) 10 random AI-written rows read aloud by a human, (4) Reply-stop webhooks verified.",
          tone: "cobalt",
        },
      },
    ],
    buildTask: {
      title: "Build a `CLAUDE.md` Guardrail Contract & Call-Transcript Extractor",
      doneWhen:
        "You have created a strict `CLAUDE.md` outbound safety file with banned words + staging rules, and extracted 3 verbatim buyer pain phrases from a real or sample discovery call transcript.",
      steps: [
        "Copy the `CLAUDE.md` starter from GTMaxxing's Prompt Vault (/prompts) and add 3 hard safety guardrails (staging-file requirement, banned buzzwords, CRM read-only rule).",
        "Take 2 real discovery call transcripts (from Fathom/Gong) or 2 public customer case-study interviews.",
        "Run an extraction prompt to list the top 5 exact phrases buyers used to describe their problem.",
        "Rewrite one cold email opening line using a verbatim buyer phrase instead of corporate jargon.",
      ],
    },
    setupGuideIds: ["claude_mcp", "fathom_gong", "hubspot"],
  },
  {
    id: "mod-16",
    number: "16",
    slug: "custom-scraping-ads-maps",
    title: "Custom Scraping: Google Maps, Directories, Competitor Audiences & Ads Library",
    shortTitle: "Scraping, Maps & Ads",
    phase: "Data & Tech",
    readTime: "11 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Go beyond standard lead databases. Learn how to build custom scraping pipelines for Google Maps, niche directories, competitor social audiences, and Meta/LinkedIn Ad Libraries using free open-source GitHub tools.",
    analogy: {
      title: "Explain it like I'm brand new: Fishing Outside the Crowded Pond",
      body: "Everyone in B2B sales buys contacts from the exact same 3 databases, which means the same VP gets 40 cold emails a day. Custom web scraping lets you walk over to a brand-new lake nobody else is fishing in: companies actively spending money on Meta ads right now, local businesses expanding on Google Maps, or buyers engaging with your competitor's posts.",
    },
    glossaryTerms: ["scraping", "ads_library", "pqs", "icp", "api"],
    sections: [
      {
        heading: "1. The 4 Highest-Converting Public Scraping Sources",
        paragraphs: [
          "You do not need an expensive enterprise data contract to build lists that beat legacy databases. Public web sources reveal live buying intent that static databases miss by 6 to 12 months.",
          "Always match the scraping tier to the target: simple HTTP/RSS/JSON requests first, open-source LLM crawlers (`Crawl4AI` or `Firecrawl`) for company websites, and purpose-built open-source scrapers (`omkarcloud/google-maps-scraper`, `gosom/google-maps-scraper`, `omkarcloud/facebook-ad-library-scraper`) for directories and ad libraries.",
        ],
        table: {
          headers: ["Public Source", "Open-Source / Free Tool", "Why Buyers Respond Fast"],
          rows: [
            [
              "Meta & LinkedIn Ad Libraries",
              "`omkarcloud/facebook-ad-library-scraper` or Apify",
              "Proves active marketing spend today and exposes the exact landing page & offer",
            ],
            [
              "Google Maps & Local Directories",
              "`omkarcloud/google-maps-scraper` or `gosom/google-maps-scraper`",
              "Captures local/SMB niches (clinics, agencies, logistics) completely missing from Apollo",
            ],
            [
              "Competitor Engaged Audiences",
              "LinkedIn post likers/commenters + event attendee lists",
              "Prospects are publicly raising their hand around your exact problem category this week",
            ],
            [
              "Target Website Pricing & Careers Pages",
              "`unclecode/crawl4ai` or `firecrawl/firecrawl`",
              "Turns messy HTML into clean Markdown so AI can extract structured JSON signals",
            ],
          ],
        },
      },
      {
        heading: "2. The Clean 4-Step Scraping-to-Outreach Pipeline",
        paragraphs: [
          "Raw scraped data is ALWAYS messy. Beginners fail because they upload raw scraped CSVs straight into an email sequencer. Run every scrape through a strict 4-step hygiene gate before sending a single message.",
        ],
        workedExample: {
          title: "Ads Library Intelligence Play (Zero-Cost Open-Source Stack)",
          steps: [
            "Run `omkarcloud/facebook-ad-library-scraper` for your target vertical (e.g., B2B SaaS or D2C brands running 8+ active ads).",
            "Crawl each active ad's destination landing page using `unclecode/crawl4ai` to check page speed, offer headline, or missing trust elements.",
            "Enrich the domain in Zintlr, Apollo, or Clay to pull the Founder or Head of Growth (never email generic `info@` addresses).",
            "Verify every email in MillionVerifier (<2% bounce) and send a 60-word plain-text email referencing their exact active ad angle.",
          ],
          result: "Every prospect already has active ad budget, making your outreach feel like a custom audit instead of spam.",
        },
      },
      {
        heading: "3. Ethical, Compliant Scraping & Rate-Limit Hygiene",
        paragraphs: [
          "Only collect publicly accessible business information, respect rate limits and backoff delays, never store sensitive personal data, and deduplicate against your existing CRM before enriching so you never pay twice for the same company.",
        ],
        callout: {
          label: "The Rule of 5 Rows",
          text: "Never run a 10,000-row scraper job overnight on your first try. Always test your scraper and JSON extraction prompt on 5 real URLs, inspect every column manually, and only scale once 5/5 rows are spotless.",
          tone: "amber",
        },
      },
    ],
    buildTask: {
      title: "Run 1 Open-Source Scrape (Maps or Ads Library) & Clean 25 Leads",
      doneWhen:
        "You have extracted 25 real companies from Google Maps, Meta Ad Library, or Crawl4AI, enriched their decision-maker emails, and verified every row under 2% bounce.",
      steps: [
        "Clone or run either `omkarcloud/google-maps-scraper` or `unclecode/crawl4ai` on 25 target businesses in one specific niche.",
        "Remove duplicates and drop any business without a working website domain.",
        "Upload the clean domains into Zintlr or Apollo.io to pull Founder/Owner contacts.",
        "Verify all 25 emails in MillionVerifier and export your outreach-ready CSV.",
      ],
    },
    setupGuideIds: ["crawl4ai_firecrawl", "apify_maps", "zintlr", "millionverifier"],
  },
  {
    id: "mod-17",
    number: "17",
    slug: "abm-signal-radar-whatsapp",
    title: "Always-On Signal Radar, 100-Account ABM Agents & WhatsApp Orchestration",
    shortTitle: "ABM, Radar & WhatsApp",
    phase: "Execution",
    readTime: "11 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Build an always-on Signal Radar that catches hiring, funding, and ad shifts automatically, run deep 100-account Account-Based Marketing (ABM) research plays, and add compliant WhatsApp Business touches alongside Email and LinkedIn.",
    analogy: {
      title: "Explain it like I'm brand new: Air Traffic Control for Dream Accounts",
      body: "Instead of manually checking LinkedIn news every Monday hoping a dream client announced something, an Always-On Signal Radar works like air traffic control: scheduled cron jobs watch your top 100 dream accounts 24/7 and light up your Slack screen the exact hour one of them hires a new VP, launches ads, or raises funding.",
    },
    glossaryTerms: ["abm", "whatsapp_api", "multichannel", "webhook", "sla"],
    sections: [
      {
        heading: "1. Always-On Signal Radar (Time & Event-Triggered GTM Jobs)",
        paragraphs: [
          "Static outbound campaigns decay every month because lists go stale. An Always-On Signal Radar runs scheduled cron jobs (in n8n or Cloudflare Workers Cron Triggers) every morning to detect fresh buying events across your target market:",
        ],
        bullets: [
          "Leadership Shifts: A new VP of Sales, CMO, or Head of RevOps joins a target account (their first 90 days are peak tool-buying season).",
          "Hiring Spikes: A company opens 3+ sales, marketing, or engineering roles in the same department.",
          "Advertising & Launch Shifts: A brand starts running new paid campaigns in Meta/LinkedIn Ad Libraries or launches a new pricing tier.",
          "Event & Retargeting Interest: A prospect registers for a webinar, downloads a guide, or visits your pricing page twice in 7 days.",
        ],
      },
      {
        heading: "2. Account-Based Marketing (ABM) for Your Top 100 Dream Accounts",
        paragraphs: [
          "For high Average Contract Value (ACV) deals ($25K+), generic volume outbound wastes your best prospects. Build a dedicated 100-Account ABM Agent: use Firecrawl or Crawl4AI + Claude Code to generate a structured 1-page account dossier for every dream company (buying committee, current tech stack, public initiatives, and tailored value hypothesis) before launching coordinated multi-touch outreach.",
        ],
        table: {
          headers: ["Channel", "Best Role in a 100-Account ABM Play", "Compliance / Safety Cap"],
          rows: [
            [
              "Plain-Text Cold Email",
              "Deliver the tailored Permissionless Value Proposition (PVP) to 2 to 3 buying-committee roles",
              "Max 30 sends/inbox/day, verified <2% bounce",
            ],
            [
              "LinkedIn (HeyReach / Manual)",
              "Warm profile views, thoughtful post engagement, and 1-line contextual connection notes",
              "Max 15 to 20 connection requests/day",
            ],
            [
              "WhatsApp Business Cloud API",
              "High-trust opt-in demo confirmations, event reminders, and warm follow-ups (90%+ read rate)",
              "Strict opt-in / warm-reply only; never cold-blast scraped numbers",
            ],
            [
              "Retargeting & Nurture",
              "Sync your 100-account domain list into LinkedIn/Meta custom audiences so buyers see proof",
              "Refresh audience list weekly via CRM sync",
            ],
          ],
        },
      },
      {
        heading: "3. Why WhatsApp + Email + LinkedIn Wins Across India, APAC, EMEA & LATAM",
        paragraphs: [
          "In markets like India, Southeast Asia, Europe, and Latin America, founders and executives often clear WhatsApp in 2 minutes while letting email sit for 3 days. The key to using WhatsApp professionally is permission and timing: capture opt-in via inbound forms, events, or positive email replies, then use Meta's official WhatsApp Cloud API inside n8n to send crisp calendar confirmations and requested assets.",
        ],
        callout: {
          label: "Zero-Ban WhatsApp Rule",
          text: "Never blast cold unsolicited pitches to scraped phone numbers on WhatsApp. Use WhatsApp exclusively for inbound speed-to-lead, event attendees, and warm prospects who already opted in or replied positively.",
          tone: "cobalt",
        },
      },
    ],
    buildTask: {
      title: "Build a 10-Account Mini ABM Dossier & Always-On Cron Trigger",
      doneWhen:
        "You have built a scheduled n8n or Cloudflare Cron job that watches 10 dream accounts for 1 live signal and outputs a structured ABM brief to Slack.",
      steps: [
        "Pick 10 dream B2B accounts and list their domain, LinkedIn URL, and 2 buying-committee titles in a sheet or JSON file.",
        "Set up a weekly or daily cron trigger in n8n (or Cloudflare Workers) that checks each company's careers/news page via Firecrawl or Crawl4AI.",
        "Prompt Claude to summarize any new hiring or product launch into a 3-bullet ABM brief.",
        "Route the brief to Slack alongside a warm Email + LinkedIn + opt-in WhatsApp follow-up template.",
      ],
    },
    setupGuideIds: ["n8n", "crawl4ai_firecrawl", "whatsapp_api", "heyreach"],
  },
  {
    id: "mod-18",
    number: "18",
    slug: "crm-hygiene-forecasting-churn",
    title: "Self-Cleaning CRM, Deal Inspection, Forecasting & Churn / Health Radar",
    shortTitle: "CRM Hygiene & Churn",
    phase: "Scale & Career",
    readTime: "10 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Generating leads is pointless if deals rot inside a messy CRM. Master CRM lifecycle architecture, self-cleaning auto-enrichment, automated stalled-deal inspection, weighted forecasting, and customer churn/expansion radars.",
    analogy: {
      title: "Explain it like I'm brand new: The Self-Maintaining Engine Dashboard",
      body: "Imagine pouring high-octane fuel into a race car whose dashboard gauges are broken and whose oil has never been changed. A Self-Cleaning CRM is your automated pit crew: it fills in missing company details automatically, flashes a warning light in Slack when a deal stalls for 14 days, and alerts your team 60 days before a paying customer is at risk of churning.",
    },
    glossaryTerms: ["crm", "deal_inspection", "churn_radar", "revops", "sql", "sla"],
    sections: [
      {
        heading: "1. Designing a Clean CRM Architecture & Self-Cleaning Auto-Enrichment",
        paragraphs: [
          "Most startups break their CRM (HubSpot, Salesforce, or open-source Twenty CRM) in Year 1 by creating 80 random custom fields and letting reps skip lifecycle stages. Every clean B2B CRM needs only 6 disciplined lifecycle stages (`Lead -> MQL -> SQL -> Opportunity -> Customer -> Expansion`) and strict ownership rules.",
          "To build a Self-Cleaning CRM, wire a webhook on `Contact Created` and `Company Created`: whenever a new record enters with a blank employee count, industry, or LinkedIn URL, n8n/Clay enriches ONLY the blank fields (never overwriting human rep notes!) and logs the `enrichment_source` and timestamp.",
        ],
        table: {
          headers: ["Automated RevOps Job", "Trigger / Schedule", "Exact Business Outcome"],
          rows: [
            [
              "Self-Cleaning Auto-Enrichment",
              "Real-time webhook on new CRM contact",
              "100% of inbound/outbound records have clean ICP fit score and firmographics",
            ],
            [
              "Stalled-Deal Inspection Alert",
              "Every Monday 09:00 AM cron job",
              "Flags any open deal with zero activity for 14+ days or missing a Next Step date",
            ],
            [
              "Weighted Pipeline Forecasting",
              "Daily SQL/CRM rollup to dashboard",
              "Models Commit, Best-Case, and Worst-Case revenue scenarios honestly",
            ],
            [
              "Customer Health & Churn Radar",
              "Daily product usage + champion check",
              "Alerts Customer Success 60 days early when logins drop 40% or a champion leaves",
            ],
          ],
        },
      },
      {
        heading: "2. Automated Deal Inspection & Honest Revenue Forecasting",
        paragraphs: [
          "Founders hate surprise missed quarters. Instead of trusting gut-feel spreadsheets, GTM engineers automate deal inspection: pull every open Opportunity from HubSpot or Twenty CRM, check 3 hygiene rules (`has_next_step_date`, `last_activity_days <= 14`, `decision_maker_attached`), and calculate weighted pipeline by stage conversion rate.",
        ],
        workedExample: {
          title: "Simple Weighted Forecast & Stalled-Deal Hygiene Formula",
          steps: [
            "Stage weights based on historical close rates: Discovery (15%), Demo Completed (30%), Proposal Sent (55%), Negotiation (80%).",
            "Automatically discount any deal with `days_since_last_activity > 14` into a 'At-Risk / Needs Inspection' bucket.",
            "Post a crisp Monday morning Slack digest to each Account Executive listing their 3 highest-value stalled deals with 1-click CRM links.",
            "Pair closed-won deals with an automated Sales-to-Success onboarding handoff doc (goals, buying trigger, key stakeholders) so customers never repeat themselves.",
          ],
          result: "Forecast accuracy jumps immediately and zero hot deals silently slip through the cracks.",
        },
      },
      {
        heading: "3. Protecting Revenue: Upsell Radar & Churn Alerts",
        paragraphs: [
          "Keeping and expanding existing customers is 5x cheaper than acquiring new ones. Combine PostHog/warehouse product telemetry (Module 13) with LinkedIn champion job-change tracking to run two automated plays: an **Upsell Radar** when seat usage crosses 85%, and a **Churn Radar** when weekly active usage drops sharply for 2 consecutive weeks.",
        ],
        callout: {
          label: "The Sales-to-Onboarding Handoff",
          text: "When a deal moves to `Closed-Won`, trigger an automated n8n workflow that creates the customer's onboarding folder, posts their discovery-call goals into the Customer Success Slack channel, and schedules their kickoff call within 24 hours.",
          tone: "cobalt",
        },
      },
    ],
    buildTask: {
      title: "Audit a CRM Portal & Build 1 Stalled-Deal Slack Alert",
      doneWhen:
        "You have audited a CRM (HubSpot Free or Twenty CRM) for missing ICP fields and built a scheduled workflow flagging stalled deals cleanly.",
      steps: [
        "Open HubSpot Free (or self-host open-source `twentyhq/twenty`) and verify your 6 clean deal stages with clear exit criteria.",
        "Add 3 hygiene fields: `icp_fit_score`, `next_step_date`, and `health_status` (Green / Yellow / Red).",
        "Build a scheduled n8n workflow that queries open deals with no activity in 14 days and formats a clean Slack alert.",
        "Draft a 5-line Sales-to-Success handoff summary triggered automatically on `Closed-Won`.",
      ],
    },
    setupGuideIds: ["hubspot", "n8n", "hightouch", "looker"],
  },
  {
    id: "mod-19",
    number: "19",
    slug: "gtm-command-center-webapp",
    title: "Build & Deploy a Connected GTM Command Center Web App",
    shortTitle: "GTM Command Center",
    phase: "Scale & Career",
    readTime: "12 min",
    lastVerified: "Dec 2026",
    status: "live",
    summary:
      "Graduate from scattered scripts to shipping real internal GTM software. Turn your scrapers, signal radars, and pipeline metrics into a secure, deployed GTM Command Center web app running on Cloudflare Workers.",
    analogy: {
      title: "Explain it like I'm brand new: From Garage Scripts to a Real Control Room",
      body: "A junior GTM operator runs 12 disconnected spreadsheets and terminal scripts that only they understand. A senior builder wraps those workflows into a clean, password-protected web dashboard (a Command Center) where founders and sales reps click one button to inspect signals, trigger syncs, and track weekly ROI.",
    },
    glossaryTerms: ["api", "webhook", "mcp", "hitl", "sla"],
    sections: [
      {
        heading: "1. What Belongs Inside a Production GTM Command Center App",
        paragraphs: [
          "You do not need a 10-engineer product team to build an internal GTM web app anymore. With Next.js, Claude Code, and Cloudflare Workers (`@opennextjs/cloudflare` + Workers KV + Cron Triggers), a single GTM Engineer can ship a live, globally hosted control center in one weekend.",
          "In fact, the very platform you are reading right now (`gtmaxxing.org`) is a live example of this exact architecture: interactive GTM tools, a Cloudflare KV backend, a PIN-protected Founder Studio (`/admin`), tracked outbound click analytics (`/api/go`), and a Monday 09:00 UTC Cloudflare Cron Trigger!",
        ],
        table: {
          headers: ["Command Center Layer", "Recommended Stack", "Production Responsibility"],
          rows: [
            [
              "Frontend UI & Dashboards",
              "Next.js + Tailwind CSS (clean high-contrast tables & forms)",
              "Lets non-technical founders and reps inspect signals, approve drafts, and view KPIs",
            ],
            [
              "Serverless Edge Backend & Auth",
              "Cloudflare Workers (`@opennextjs/cloudflare`) + Secret PIN / OAuth",
              "Keeps CRM tokens, API keys, and subscriber PII strictly server-side",
            ],
            [
              "Fast Persistent Storage",
              "Cloudflare Workers KV or D1 SQLite (or Supabase Postgres)",
              "Stores leads, click logs, approval queues, and weekly snapshots reliably",
            ],
            [
              "Always-On Scheduled Jobs",
              "Cloudflare Cron Triggers (`scheduled()` handler)",
              "Runs weekly/daily scraping, feed syncs, and CRM hygiene checks automatically",
            ],
          ],
        },
      },
      {
        heading: "2. Pre-Launch Security, Testing & Performance Checklist",
        paragraphs: [
          "Before sharing your GTM Command Center with your team or clients, run a strict 5-point production release check (inspired by senior engineering verification gates):",
        ],
        bullets: [
          "Zero Exposed Secrets: Every API key (`ADMIN_SECRET`, `RESEND_API_KEY`, CRM tokens) lives in `wrangler secret put`, never in client-side code.",
          "Auth-Gated Admin Endpoints: Verify unauthenticated `GET` requests to private data routes return HTTP `401 Unauthorized`.",
          "Graceful Fallbacks: If an external scraping or enrichment API times out, log the error cleanly instead of crashing the whole dashboard.",
          "Automated Smoke Check: Run a quick Node release script verifying build output, route HTTP 200 status codes, and cron configuration before every deploy.",
          "Human-in-the-Loop Approval: Keep a staging queue for AI-generated outreach or community submissions before anything goes live.",
        ],
      },
      {
        heading: "3. Deploying Globally in Under 3 Minutes (No Complex DevOps)",
        paragraphs: [
          "Once your Next.js GTM app builds cleanly with `npm run cf:build`, create a Cloudflare KV namespace (`npx wrangler kv namespace create GTM_KV`), set your encrypted secrets with `npx wrangler secret put`, and deploy straight to the edge with `npm run cf:deploy`. You now own a real, zero-cost-tier production GTM platform.",
        ],
        callout: {
          label: "Your Ultimate Hiring & Agency Differentiator",
          text: "Showing up to an interview or client pitch with a live, deployed GTM Command Center URL on your own domain instantly separates you from 99% of applicants who only show screenshots of Clay tables.",
          tone: "cobalt",
        },
      },
    ],
    buildTask: {
      title: "Deploy a Live GTM Mini-App on Cloudflare Workers",
      doneWhen:
        "You have deployed a live Next.js or Worker GTM utility (signal viewer, calculator, or webhook dashboard) to Cloudflare Workers with KV storage and secret-protected API routes.",
      steps: [
        "Initialize a Next.js app with `@opennextjs/cloudflare` and `wrangler.jsonc`.",
        "Create a Cloudflare KV namespace (`npx wrangler kv namespace create GTM_KV`) and wire one POST/GET API route.",
        "Protect your admin/read endpoint with an `x-admin-pin` header checked against `wrangler secret put ADMIN_SECRET`.",
        "Deploy live with `npm run cf:deploy` and verify HTTP 200 on public routes and HTTP 401 on unauthenticated admin routes.",
      ],
    },
    setupGuideIds: ["cloudflare_workers", "claude_mcp", "n8n"],
  },
];

export function getLessonBySlug(slug: string): LessonModule | undefined {
  return CURRICULUM.find((m) => m.slug === slug);
}

export const SPONSOR_SLOTS = [
  {
    category: "Data Enrichment & Sales Intelligence",
    status: "Claimed: Founding Partner",
    partner: "Zintlr",
    description:
      "Featured across Modules 00 to 04, beginner tool setup guides, and data-enrichment playbooks.",
    url: "https://www.zintlr.com/?utm_source=gtmaxxing&utm_medium=sponsor_grid&utm_campaign=founding",
    claimed: true,
  },
  {
    category: "Cold Email Sequencer & Infra",
    status: "Open Slot",
    partner: null,
    description:
      "Own the featured placement inside Module 06 and the standalone Sending Infrastructure Calculator.",
    url: "/sponsors#apply",
    claimed: false,
  },
  {
    category: "Workflow Orchestration & Automation",
    status: "Open Slot",
    partner: null,
    description:
      "Featured across technical plumbing, webhook routing, and AI agent orchestration modules.",
    url: "/sponsors#apply",
    claimed: false,
  },
  {
    category: "Deliverability & Email Verification",
    status: "Open Slot",
    partner: null,
    description:
      "Featured inside the Cold Email Linter, list hygiene checklists, and placement monitoring guides.",
    url: "/sponsors#apply",
    claimed: false,
  },
];
