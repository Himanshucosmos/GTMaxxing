// Custom Cloudflare Worker entrypoint wrapping OpenNext's generated fetch handler
// with a native Cloudflare Cron Trigger (scheduled) for weekly Knowledge Vault refreshes.
// @ts-expect-error Generated at build time by @opennextjs/cloudflare
import openNextHandler from "./.open-next/worker.js";

interface WorkerEnv {
  CRON_SECRET?: string;
  ADMIN_SECRET?: string;
  NEXT_PUBLIC_SITE_URL?: string;
}

interface CfExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

interface CfScheduledController {
  cron: string;
  scheduledTime: number;
  noRetry(): void;
}

const worker = {
  async fetch(request: Request, env: WorkerEnv, ctx: CfExecutionContext): Promise<Response> {
    return openNextHandler.fetch(request, env, ctx);
  },

  async scheduled(
    _controller: CfScheduledController,
    env: WorkerEnv,
    ctx: CfExecutionContext
  ): Promise<void> {
    const baseUrl = (env.NEXT_PUBLIC_SITE_URL || "https://gtmaxxing.org").replace(/\/+$/, "");
    const token = env.CRON_SECRET || env.ADMIN_SECRET || "cloudflare-scheduled";
    const req = new Request(`${baseUrl}/api/vault/sync`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "x-cloudflare-cron": "1",
      },
    });
    ctx.waitUntil(openNextHandler.fetch(req, env, ctx));
  },
};

export default worker;
