import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN_R;
const ADMIN_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { requestId, step, email, extra } = body;

    if (!requestId || !step) {
      return NextResponse.json(
        { error: "Missing requestId or step" },
        { status: 400 },
      );
    }

    if (!TELEGRAM_BOT_TOKEN || !ADMIN_CHAT_ID) {
      console.error("Missing Telegram credentials");
      return NextResponse.json(
        { error: "Server misconfigured" },
        { status: 500 },
      );
    }

    let message = `📢 **User Progress Update**\n\n🆔 Request ID: \`${requestId}\`\n📍 Step: ${step}`;
    if (email) message += `\n📧 Email: ${email}`;
    if (extra?.schoolName) message += `\n🏫 School: ${extra.schoolName}`;
    // add any other useful info

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: ADMIN_CHAT_ID,
        text: message,
        parse_mode: "Markdown",
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      console.error("Telegram send failed:", errText);
      return NextResponse.json(
        { error: "Telegram send failed" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in /api/notify:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
