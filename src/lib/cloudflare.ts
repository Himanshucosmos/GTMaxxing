import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface CloudflareKVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
  delete(key: string): Promise<void>;
}

export interface GTMaxxingCloudflareEnv {
  GTMAXXING_KV?: CloudflareKVNamespace;
  ADMIN_SECRET?: string;
  VAULT_PIN?: string;
  CRON_SECRET?: string;
  RESEND_API_KEY?: string;
  NEWSLETTER_FROM_EMAIL?: string;
  NEXT_PUBLIC_SITE_URL?: string;
  UPSTASH_REDIS_REST_URL?: string;
  UPSTASH_REDIS_REST_TOKEN?: string;
  DODO_PAYMENTS_API_KEY?: string;
  DODO_PAYMENTS_ENV?: string;
  DODO_WEBHOOK_SECRET?: string;
  DODO_PRODUCT_WEEKLY_SPOTLIGHT?: string;
  DODO_PRODUCT_NEWSLETTER_ISSUE?: string;
  DODO_PRODUCT_TOOL_SPONSOR?: string;
}

export async function getCloudflareEnv(): Promise<GTMaxxingCloudflareEnv | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    if (ctx && ctx.env) {
      return ctx.env as unknown as GTMaxxingCloudflareEnv;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getRuntimeSecret(
  key: keyof Omit<GTMaxxingCloudflareEnv, "GTMAXXING_KV">,
  fallback = ""
): Promise<string> {
  const cfEnv = await getCloudflareEnv();
  const cfVal = cfEnv?.[key];
  if (typeof cfVal === "string" && cfVal.trim()) {
    return cfVal.trim();
  }
  const procVal = process.env[key];
  if (typeof procVal === "string" && procVal.trim()) {
    return procVal.trim();
  }
  return fallback;
}
