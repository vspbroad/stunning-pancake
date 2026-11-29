import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const telegramTable =
  process.env.SUPABASE_TELEGRAM_TABLE || "telegram_requests";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const requestId = searchParams.get("requestId");

  if (!requestId) {
    return NextResponse.json(
      { error: "Missing requestId" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const { data, error } = await supabaseAdmin
    .from(telegramTable)
    .select("status, updated_at, secure_link") // include secure_link
    .eq("request_id", requestId)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { error: "Failed to load status" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }

  const status = String(data?.status || "pending").toLowerCase();
  const secureLink = data?.secure_link || null;

  return NextResponse.json(
    { status, secureLink },
    { headers: { "Cache-Control": "no-store" } },
  );
}
