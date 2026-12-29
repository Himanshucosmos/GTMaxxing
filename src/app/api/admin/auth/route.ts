import { NextResponse } from "next/server";
import { isAuthorizedAdmin, unauthorizedAdminResponse } from "@/lib/auth";
import { getStorageMode } from "@/lib/store";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  if (!(await isAuthorizedAdmin(request, body?.pin))) {
    return unauthorizedAdminResponse();
  }
  const storageMode = await getStorageMode();
  return NextResponse.json({
    ok: true,
    storageMode,
  });
}
