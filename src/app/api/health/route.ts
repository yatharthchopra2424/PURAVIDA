import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { isMailerConfigured, verifyTransport, type MailIdentity } from "@/lib/mailer";

export const dynamic = "force-dynamic";

/**
 * Uptime and deploy check.
 *   GET /api/health          -> 200 when the app runs
 *   GET /api/health?db=1     -> also reads one product row (503 if the database fails)
 *   GET /api/health?mail=1   -> also logs in to each configured SMTP account without
 *                               sending; needs header x-health-key = CRON_SECRET,
 *                               because it reveals which mail accounts work.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const result: Record<string, unknown> = { ok: true, time: new Date().toISOString() };
  let status = 200;

  if (params.get("db") === "1") {
    try {
      const { error } = await getSupabaseServerClient().from("products").select("id").limit(1);
      result.db = error ? "error" : "ok";
      if (error) status = 503;
    } catch {
      result.db = "error";
      status = 503;
    }
  }

  if (params.get("mail") === "1") {
    const key = process.env.CRON_SECRET?.trim();
    if (!key || request.headers.get("x-health-key") !== key) {
      return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
    }
    const mail: Record<string, string> = {};
    for (const identity of ["domestic", "export", "pk"] as MailIdentity[]) {
      if (!isMailerConfigured(identity)) { mail[identity] = "not configured"; continue; }
      const check = await verifyTransport(identity);
      mail[identity] = check.ok ? "ok" : `error: ${check.error.slice(0, 160)}`;
      if (!check.ok) status = 503;
    }
    result.mail = mail;
  }

  if (status !== 200) result.ok = false;
  return NextResponse.json(result, { status, headers: { "Cache-Control": "no-store" } });
}
