import INITIAL_VAULT_SEED from "@/data/vaultSeed.json";
import { getCloudflareEnv, getRuntimeSecret } from "@/lib/cloudflare";

const KEY_PREFIX = "gtmaxxing:v1:";

export interface Subscriber {
  email: string;
  subscribedAt: string;
  source: string;
}

export interface ChangelogEntry {
  id: string;
  date: string;
  version: string;
  items: string[];
  createdAt: string;
}

export interface SponsorInquiry {
  id: string;
  company: string;
  email: string;
  slot: string;
  website?: string;
  amountUsd?: number;
  paymentStatus?: "paid-dodo" | "pending-checkout" | "inquiry";
  dodoSessionId?: string;
  createdAt: string;
}

export interface BroadcastLog {
  id: string;
  subject: string;
  body: string;
  recipientCount: number;
  mode: "resend-live" | "dry-run";
  sentAt: string;
}

export interface VaultItem {
  id: string;
  creatorName: string;
  platform: "YouTube" | "X" | "Founder Dump" | "Article";
  handle: string;
  sourceUrl: string;
  specialty: string;
  title: string;
  category:
    | "Sales & Offers"
    | "SEO & AEO"
    | "Cold Email"
    | "Clay & Data"
    | "Deliverability"
    | "AI & MCP"
    | "RevOps & PLG"
    | "Career & Agency";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  tldr: string;
  keyPlaybook: string[];
  toolsMentioned: string[];
  addedAt: string;
}

export interface ClickEvent {
  id: string;
  slug: string;
  label: string;
  destination: string;
  placement: string;
  clickedAt: string;
}

export interface VaultSuggestion {
  id: string;
  title: string;
  creatorName: string;
  handle: string;
  sourceUrl: string;
  category: VaultItem["category"];
  tldr: string;
  submittedBy: string;
  submittedAt: string;
}

export interface LearnerProgress {
  email: string;
  lastSlug: string;
  lastTitle: string;
  lastNumber: string;
  completedModules: string[];
  passedQuizzes: string[];
  updatedAt: string;
}

export interface SiteStats {
  visitors: number;
  learners: number;
  toolsRun: number;
  updatedAt: string;
}

export interface LearnerNote {
  id: string;
  name: string;
  handle: string;
  role: string;
  quote: string;
  approved: boolean;
  createdAt: string;
}

const DEFAULT_CHANGELOG: ChangelogEntry[] = [
  {
    id: "v0-5",
    date: "Jan 2027",
    version: "v0.5 | Sales & Offers Vault, SEO/AEO Guide, Industry Client Playbooks & Weekly Project Archive",
    items: [
      "Added a dedicated Sales & Offers category to the Knowledge Vault (/vault) covering value equations, positioning, discovery fundamentals, risk reversal, and Founder Sales Field Notes.",
      "Added a dedicated SEO & AEO (Answer Engine Optimization) category to the Knowledge Vault plus a full SEO/AEO playbook inside Module 14.",
      "Added 4 industry-specific playbooks for landing your first paid GTM clients (B2B SaaS, Recruiting, Dev/AI Agencies, Logistics/Industrial) inside Module 11.",
      "Added a Previous Weeks Archive glimpse strip to Weekly Projects (/projects) so builders can preview and jump straight into past weekly challenges.",
      "Sharpened Module 00 (Who Actually Thrives in GTM: Sales DNA + Systems Thinking) and Module 03 (Founder Sales Reality Check), built from early community learner feedback.",
    ],
    createdAt: "2027-01-02T00:00:00.000Z",
  },
  {
    id: "v0-4",
    date: "Dec 2026",
    version: "v0.4 | Cloudflare Workers Backend, SEO Engine & Builder Certificates",
    items: [
      "Upgraded backend storage to native Cloudflare Workers KV (GTMAXXING_KV) with Upstash REST and local JSON fallbacks.",
      "Added native Cloudflare Cron Trigger worker support (0 9 * * 1) for weekly GTM creator feed refreshes.",
      "Secured Founder Studio (/admin) and subscriber/sponsor APIs behind Founder PIN authentication using Cloudflare Worker secrets.",
      "Added tracked outbound sponsor links (/api/go) with live weekly click analytics inside /admin.",
      "Shipped dynamic Open Graph social preview cards, sitemap.xml, robots.txt, JSON-LD schema, Builder Certificates (/certificate), Budget GTM Stack Picker (/tools/stack-picker), and community Vault submissions.",
    ],
    createdAt: "2026-12-26T06:00:00.000Z",
  },
  {
    id: "v0-3",
    date: "Dec 2026",
    version: "v0.3 | Backend Dispatch, Weekly Sponsors & Dark Mode Polish",
    items: [
      "Launched real backend APIs for newsletter subscriptions, dynamic changelog publishing, weekly sponsor inquiries, and email broadcasts.",
      "Added the Founder Dispatch Studio (/admin) to publish changelog updates, export subscriber CSVs, and send newsletter blasts via Resend.",
      "Switched to a rotating Weekly Sponsor model so the curriculum stays the main character.",
      "Refined Dark Mode surface separation, border hierarchy, and button contrast across every tool and lesson.",
    ],
    createdAt: "2026-12-24T12:00:00.000Z",
  },
  {
    id: "v0-2",
    date: "Dec 2026",
    version: "v0.2 | All 12 Modules Live, Prompt Vault & Cmd+K Search",
    items: [
      "Shipped all 12 curriculum modules live (Modules 00 through 11) with plain-English analogies, full-form acronyms, and click-by-click setup guides.",
      "Launched the Production GTM Prompt & SQL Vault (/prompts) with live variable substitution.",
      "Added 2-question Active-Recall Mastery Quizzes to every module and global Cmd+K search.",
    ],
    createdAt: "2026-12-24T08:00:00.000Z",
  },
  {
    id: "v0-1",
    date: "Dec 2026",
    version: "v0.1 | Initial Launch",
    items: [
      "Launched GTMaxxing with the Outbound Funnel Calculator, Cold Email Linter + Spintax Tester, Sending Infrastructure Planner, and Metric Diagnoser.",
    ],
    createdAt: "2026-12-23T18:00:00.000Z",
  },
];

const BUNDLED_VAULT_ITEMS = INITIAL_VAULT_SEED as unknown as VaultItem[];

async function getUpstashConfig(): Promise<{ url: string; token: string } | null> {
  const url = await getRuntimeSecret("UPSTASH_REDIS_REST_URL");
  const token = await getRuntimeSecret("UPSTASH_REDIS_REST_TOKEN");
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

export async function getStorageMode(): Promise<"cloudflare-kv" | "upstash-kv" | "local-json"> {
  const cfEnv = await getCloudflareEnv();
  if (cfEnv?.GTMAXXING_KV) return "cloudflare-kv";
  const upstash = await getUpstashConfig();
  if (upstash) return "upstash-kv";
  return "local-json";
}

function getBundledSeed<T>(filename: string, fallback: T): T {
  if (filename === "vault.json" && Array.isArray(BUNDLED_VAULT_ITEMS) && BUNDLED_VAULT_ITEMS.length > 0) {
    return BUNDLED_VAULT_ITEMS as unknown as T;
  }
  return fallback;
}

async function upstashGet<T>(key: string, cfg: { url: string; token: string }): Promise<T | null> {
  try {
    const res = await fetch(`${cfg.url}/get/${encodeURIComponent(KEY_PREFIX + key)}`, {
      headers: { Authorization: `Bearer ${cfg.token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const payload = (await res.json()) as { result?: string | null };
    if (!payload.result) return null;
    return JSON.parse(payload.result) as T;
  } catch {
    return null;
  }
}

async function upstashSet<T>(key: string, data: T, cfg: { url: string; token: string }): Promise<boolean> {
  try {
    const res = await fetch(`${cfg.url}/set/${encodeURIComponent(KEY_PREFIX + key)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(JSON.stringify(data)),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function readJson<T>(filename: string, fallback: T): Promise<T> {
  // Tier 1: Native Cloudflare Workers KV binding (GTMAXXING_KV)
  const cfEnv = await getCloudflareEnv();
  if (cfEnv?.GTMAXXING_KV) {
    const raw = await cfEnv.GTMAXXING_KV.get(KEY_PREFIX + filename);
    if (raw) {
      try {
        return JSON.parse(raw) as T;
      } catch {
        // fall through to seed
      }
    }
    const seed = getBundledSeed(filename, fallback);
    await cfEnv.GTMAXXING_KV.put(KEY_PREFIX + filename, JSON.stringify(seed));
    return seed;
  }

  // Tier 2: Upstash Redis REST API (optional external store)
  const upstash = await getUpstashConfig();
  if (upstash) {
    const remote = await upstashGet<T>(filename, upstash);
    if (remote !== null) return remote;
    const seed = getBundledSeed(filename, fallback);
    await upstashSet(filename, seed, upstash);
    return seed;
  }

  // Tier 3: Local JSON file storage for localhost development
  try {
    const fs = await import("fs/promises");
    const path = await import("path");
    const dataDir = path.join(process.cwd(), "data");
    await fs.mkdir(dataDir, { recursive: true });
    const filePath = path.join(dataDir, filename);
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      return JSON.parse(raw) as T;
    } catch {
      const seed = getBundledSeed(filename, fallback);
      await fs.writeFile(filePath, JSON.stringify(seed, null, 2), "utf-8");
      return seed;
    }
  } catch {
    return getBundledSeed(filename, fallback);
  }
}

export async function writeJson<T>(filename: string, data: T): Promise<void> {
  // Tier 1: Native Cloudflare Workers KV binding (GTMAXXING_KV)
  const cfEnv = await getCloudflareEnv();
  if (cfEnv?.GTMAXXING_KV) {
    await cfEnv.GTMAXXING_KV.put(KEY_PREFIX + filename, JSON.stringify(data));
    return;
  }

  // Tier 2: Upstash Redis REST API
  const upstash = await getUpstashConfig();
  if (upstash) {
    await upstashSet(filename, data, upstash);
    return;
  }

  // Tier 3: Local JSON file storage
  const fs = await import("fs/promises");
  const path = await import("path");
  const dataDir = path.join(process.cwd(), "data");
  await fs.mkdir(dataDir, { recursive: true });
  const filePath = path.join(dataDir, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function getSubscribers(): Promise<Subscriber[]> {
  return readJson<Subscriber[]>("subscribers.json", []);
}

export async function getChangelogEntries(): Promise<ChangelogEntry[]> {
  const stored = await readJson<ChangelogEntry[]>("changelog.json", DEFAULT_CHANGELOG);
  const existingIds = new Set(stored.map((entry) => entry.id));
  const missing = DEFAULT_CHANGELOG.filter((entry) => !existingIds.has(entry.id));
  return missing.length > 0 ? [...missing, ...stored] : stored;
}

export async function getSponsorInquiries(): Promise<SponsorInquiry[]> {
  return readJson<SponsorInquiry[]>("sponsor-inquiries.json", []);
}

export async function getBroadcastLogs(): Promise<BroadcastLog[]> {
  return readJson<BroadcastLog[]>("broadcasts.json", []);
}

export async function getVaultItems(): Promise<VaultItem[]> {
  const stored = await readJson<VaultItem[]>("vault.json", BUNDLED_VAULT_ITEMS);
  const existingIds = new Set(stored.map((item) => item.id));
  const missing = BUNDLED_VAULT_ITEMS.filter((item) => !existingIds.has(item.id));
  return missing.length > 0 ? [...missing, ...stored] : stored;
}

export async function getClickEvents(): Promise<ClickEvent[]> {
  return readJson<ClickEvent[]>("sponsor-clicks.json", []);
}

export async function getVaultSuggestions(): Promise<VaultSuggestion[]> {
  return readJson<VaultSuggestion[]>("vault-suggestions.json", []);
}

export async function getLearnerProgressMap(): Promise<Record<string, LearnerProgress>> {
  return readJson<Record<string, LearnerProgress>>("learner-progress.json", {});
}

export async function getSiteStats(): Promise<SiteStats> {
  return readJson<SiteStats>("site-stats.json", {
    visitors: 0,
    learners: 0,
    toolsRun: 0,
    updatedAt: new Date().toISOString(),
  });
}

export async function getLearnerNotes(): Promise<LearnerNote[]> {
  return readJson<LearnerNote[]>("learner-notes.json", []);
}
