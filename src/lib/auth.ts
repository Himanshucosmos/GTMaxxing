import { NextResponse } from "next/server";
import { getRuntimeSecret } from "@/lib/cloudflare";

export async function getExpectedAdminPin(): Promise<string> {
  const adminSecret = await getRuntimeSecret("ADMIN_SECRET");
  if (adminSecret) return adminSecret;
  const vaultPin = await getRuntimeSecret("VAULT_PIN");
  if (vaultPin) return vaultPin;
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
  if (!provided) return false;
  const expected = await getExpectedAdminPin();
  return provided === expected;
}

export function unauthorizedAdminResponse() {
  return NextResponse.json(
    {
      error:
        "Unauthorized. Provide a valid Founder PIN via x-admin-pin header (set ADMIN_SECRET via wrangler secret put ADMIN_SECRET, local default: 1984).",
    },
    { status: 401 }
  );
}
