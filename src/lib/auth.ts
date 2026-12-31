import { NextResponse } from "next/server";
import { getCloudflareEnv, getRuntimeSecret } from "@/lib/cloudflare";

function constantTimeEqual(a: string, b: string): boolean {
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i += 1) {
    const ca = i < a.length ? a.charCodeAt(i) : 0;
    const cb = i < b.length ? b.charCodeAt(i) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}

export async function getExpectedAdminPin(): Promise<string> {
  const adminSecret = await getRuntimeSecret("ADMIN_SECRET");
  if (adminSecret) return adminSecret;
  const vaultPin = await getRuntimeSecret("VAULT_PIN");
  if (vaultPin) return vaultPin;

  // Fail closed on Cloudflare Workers production if secrets are unset;
  // allow local default only on localhost development without CF KV.
  const cfEnv = await getCloudflareEnv();
  if (cfEnv?.GTMAXXING_KV) {
    return "";
  }
  return "1984";
}

export function extractAdminPin(request: Request, bodyPin?: unknown): string {
  const headerPin =
    request.headers.get("x-admin-pin") ||
    request.headers.get("x-vault-pin") ||
    "";
  if (headerPin.trim()) return headerPin.trim();

  const auth = request.headers.get("authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }

  if (typeof bodyPin === "string" && bodyPin.trim()) {
    return bodyPin.trim();
  }

  return "";
}

export async function isAuthorizedAdmin(request: Request, bodyPin?: unknown): Promise<boolean> {
  const provided = extractAdminPin(request, bodyPin);
  const expected = await getExpectedAdminPin();
  if (!provided || !expected) return false;
  return constantTimeEqual(provided, expected);
}

export function unauthorizedAdminResponse() {
  return NextResponse.json(
    {
      error: "Unauthorized. Provide a valid Founder PIN via the x-admin-pin header.",
    },
    { status: 401 }
  );
}
