import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN_R;
const ADMIN_CHAT_ID = process.env.TELEGRAM_CHAT_ID;
const TELEGRAM_TABLE =
  process.env.SUPABASE_TELEGRAM_TABLE || "telegram_requests";

export async function POST(req: NextRequest) {
  try {
    // ── 1. Validate environment ──────────────────────────────────────
    if (!TELEGRAM_BOT_TOKEN) {
      console.error("❌ Missing TELEGRAM_BOT_TOKEN_R environment variable");
      return NextResponse.json(
        { error: "Server configuration error: missing bot token" },
        { status: 500 },
      );
    }
    if (!ADMIN_CHAT_ID) {
      console.error("❌ Missing ADMIN_CHAT_ID environment variable");
      return NextResponse.json(
        { error: "Server configuration error: missing admin chat ID" },
        { status: 500 },
      );
    }

    const body = await req.json();
    const { schoolName, studentId, schoolEmail, dateOfBirth } = body;

    if (!schoolName || !studentId || !schoolEmail || !dateOfBirth) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 },
      );
    }

    // ── 2. Generate requestId ──────────────────────────────────────────
    const requestId = crypto.randomUUID();

    // ── 3. Insert into Supabase ─────────────────────────────────────────
    const { error: insertError } = await supabaseAdmin
      .from(TELEGRAM_TABLE)
      .insert({
        request_id: requestId,
        status: "pending",
        metadata: { schoolName, studentId, schoolEmail, dateOfBirth },
        secure_link: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

    if (insertError) {
      console.error("❌ Supabase insert failed:", insertError);
      return NextResponse.json(
        { error: "Could not create verification request" },
        { status: 500 },
      );
    }

    // ── 4. Send Telegram message ────────────────────────────────────────
    const message = `
🔔 **New Verification Request**

🏫 School: ${schoolName}
🆔 Student ID: ${studentId}
📧 School Email: ${schoolEmail}
🎂 Date of Birth: ${dateOfBirth}
🆔 Request ID: \`${requestId}\`

Please approve or reject:
`;

    const inlineKeyboard = {
      inline_keyboard: [
        [
          { text: "✅ Approve", callback_data: `approve:${requestId}` },
          { text: "❌ Reject", callback_data: `reject:${requestId}` },
        ],
      ],
    };

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    let telegramOk = false;
    try {
      const response = await fetch(telegramUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: ADMIN_CHAT_ID,
          text: message,
          parse_mode: "Markdown",
          reply_markup: inlineKeyboard,
        }),
      });

      if (response.ok) {
        telegramOk = true;
      } else {
        const errorText = await response.text();
        console.error(`❌ Telegram API error (${response.status}):`, errorText);
      }
    } catch (fetchError) {
      console.error("❌ Failed to send Telegram message:", fetchError);
      // We'll still return the requestId, but the admin won't get notified.
      // You could decide to delete the pending request, but we'll let it stay.
    }

    // ── 5. Respond ──────────────────────────────────────────────────────
    return NextResponse.json(
      {
        requestId,
        telegramSent: telegramOk,
        message: telegramOk
          ? "Verifying your information against your school records."
          : "Request created but verification failed. Please contact support.",
      },
      { status: telegramOk ? 200 : 207 }, // 207 Multi-Status indicates partial success
    );
  } catch (error) {
    console.error("❌ Unhandled error in /api/verify:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
