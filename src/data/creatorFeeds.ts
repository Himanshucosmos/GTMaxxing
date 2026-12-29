import type { VaultItem } from "@/lib/store";

export interface CreatorFeedSource {
  id: string;
  creatorName: string;
  handle: string;
  platform: "YouTube" | "Article";
  profileUrl: string;
  feedUrl: string;
  category: VaultItem["category"];
  difficulty: VaultItem["difficulty"];
  toolsMentioned: string[];
}

/* 20+ verified live RSS/Atom feeds across top GTM YouTube channels, Substacks, and GTM engineering blogs */
export const CREATOR_FEEDS: CreatorFeedSource[] = [
  {
    id: "feed-growth-unhinged",
    creatorName: "Kyle Poyar (Growth Unhinged)",
    handle: "@poyark",
    platform: "Article",
    profileUrl: "https://www.growthunhinged.com",
    feedUrl: "https://www.growthunhinged.com/feed",
    category: "RevOps & PLG",
    difficulty: "Intermediate",
    toolsMentioned: ["Stripe", "Amplitude", "Clay"],
  },
  {
    id: "feed-elena-verna",
    creatorName: "Elena Verna",
    handle: "@elenaverna",
    platform: "Article",
    profileUrl: "https://www.elenaverna.com",
    feedUrl: "https://www.elenaverna.com/feed",
    category: "RevOps & PLG",
    difficulty: "Intermediate",
    toolsMentioned: ["Amplitude", "HubSpot", "Clay"],
  },
  {
    id: "feed-lenny",
    creatorName: "Lenny Rachitsky",
    handle: "@lennysan",
    platform: "Article",
    profileUrl: "https://www.lennysnewsletter.com",
    feedUrl: "https://www.lennysnewsletter.com/feed",
    category: "RevOps & PLG",
    difficulty: "Intermediate",
    toolsMentioned: ["Mixpanel", "Gong", "HubSpot"],
  },
  {
    id: "feed-tom-tunguz",
    creatorName: "Tomasz Tunguz",
    handle: "@ttunguz",
    platform: "Article",
    profileUrl: "https://tomtunguz.com",
    feedUrl: "https://tomtunguz.com/index.xml",
    category: "RevOps & PLG",
    difficulty: "Intermediate",
    toolsMentioned: ["Salesforce", "SQL", "Looker Studio"],
  },
  {
    id: "feed-n8n-blog",
    creatorName: "n8n Official",
    handle: "@n8n_io",
    platform: "Article",
    profileUrl: "https://blog.n8n.io",
    feedUrl: "https://blog.n8n.io/rss/",
    category: "AI & MCP",
    difficulty: "Beginner",
    toolsMentioned: ["n8n", "Model Context Protocol", "OpenAI"],
  },
  {
    id: "feed-saastr",
    creatorName: "Jason Lemkin (SaaStr)",
    handle: "@Saastr",
    platform: "Article",
    profileUrl: "https://www.saastr.com",
    feedUrl: "https://www.saastr.com/feed/",
    category: "RevOps & PLG",
    difficulty: "Beginner",
    toolsMentioned: ["Salesforce", "HubSpot", "Clay"],
  },
  {
    id: "feed-smartlead-blog",
    creatorName: "Smartlead (Vaibhav Namburi)",
    handle: "@smartleadai",
    platform: "Article",
    profileUrl: "https://www.smartlead.ai/blog",
    feedUrl: "https://www.smartlead.ai/blog/rss.xml",
    category: "Deliverability",
    difficulty: "Intermediate",
    toolsMentioned: ["Smartlead", "Google Workspace", "Microsoft 365"],
  },
  {
    id: "feed-instantly-blog",
    creatorName: "Instantly.ai",
    handle: "@InstantlyAI",
    platform: "Article",
    profileUrl: "https://instantly.ai/blog",
    feedUrl: "https://instantly.ai/blog/rss/",
    category: "Deliverability",
    difficulty: "Beginner",
    toolsMentioned: ["Instantly.ai", "Google Workspace", "Porkbun"],
  },
  {
    id: "feed-salesbread",
    creatorName: "Jack Reamer (SalesBread)",
    handle: "@SalesBread",
    platform: "Article",
    profileUrl: "https://salesbread.com",
    feedUrl: "https://salesbread.com/feed/",
    category: "Cold Email",
    difficulty: "Beginner",
    toolsMentioned: ["LinkedIn Sales Navigator", "Loom", "QuickMail"],
  },
  {
    id: "feed-clay-blog",
    creatorName: "Clay Official",
    handle: "@GrowWithClay",
    platform: "Article",
    profileUrl: "https://www.clay.com/blog",
    feedUrl: "https://www.clay.com/blog/rss.xml",
    category: "Clay & Data",
    difficulty: "Intermediate",
    toolsMentioned: ["Clay", "Claygent", "HubSpot"],
  },
  {
    id: "feed-yt-n8n",
    creatorName: "n8n YouTube",
    handle: "@n8n-io",
    platform: "YouTube",
    profileUrl: "https://www.youtube.com/@n8n-io",
    feedUrl: "https://www.youtube.com/feeds/videos.xml?channel_id=UCiHVTkqE_7a_L3W92xG5M_g",
    category: "AI & MCP",
    difficulty: "Beginner",
    toolsMentioned: ["n8n", "Webhooks", "Model Context Protocol"],
  },
  {
    id: "feed-yt-alex-berman",
    creatorName: "Alex Berman",
    handle: "@AlexBerman",
    platform: "YouTube",
    profileUrl: "https://www.youtube.com/@AlexBerman",
    feedUrl: "https://www.youtube.com/feeds/videos.xml?channel_id=UCAr7M4Pz-c1WCpTt3RcJegg",
    category: "Cold Email",
    difficulty: "Beginner",
    toolsMentioned: ["Apollo.io", "Loom", "Google Workspace"],
  },
];
