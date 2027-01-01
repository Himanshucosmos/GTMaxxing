// Custom Cloudflare Worker entrypoint wrapping OpenNext's generated fetch handler
// with strict HTTP security headers (CSP, HSTS, X-Frame-Options, etc.) and a native
// Cloudflare Cron Trigger (scheduled) for weekly Knowledge Vault refreshes.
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

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://cloudflareinsights.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const PRIVATE_API_PREFIXES = [
  "/api/admin",
  "/api/subscribe",
  "/api/sponsors",
  "/api/newsletter",
  "/api/clicks",
  "/api/progress",
];

function applySecurityHeaders(request: Request, response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set("Content-Security-Policy", CONTENT_SECURITY_POLICY);
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  headers.set("X-Frame-Options", "DENY");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.delete("x-powered-by");

  try {
    const { pathname } = new URL(request.url);
    if (PRIVATE_API_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
      headers.set("Cache-Control", "no-store, private");
    }
  } catch {
    // ignore malformed URL
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

const worker = {
  async fetch(request: Request, env: WorkerEnv, ctx: CfExecutionContext): Promise<Response> {
    try {
      const url = new URL(request.url);
      if (url.hostname === "www.gtmaxxing.org") {
        url.hostname = "gtmaxxing.org";
        url.protocol = "https:";
        return new Response(null, {
          status: 301,
          headers: {
            Location: url.toString(),
            "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
            "Cache-Control": "public, max-age=86400",
          },
        });
      }
      if (url.pathname === "/learn/clay-waterfalls-and-ai-enrichment") {
        url.pathname = "/learn/data-engineering-enrichment";
        return new Response(null, {
          status: 301,
          headers: {
            Location: url.toString(),
            "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
            "Cache-Control": "public, max-age=86400",
          },
        });
      }
    } catch {
      // ignore malformed URL
    }

    const response = await openNextHandler.fetch(request, env, ctx);
    return applySecurityHeaders(request, response);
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
