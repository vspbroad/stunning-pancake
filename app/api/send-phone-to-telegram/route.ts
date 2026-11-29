import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
function escapeMarkdown(text: string) {
  return text.replace(/[_*[\]()~`>#+\-=|{}.!]/g, "\\$&");
}

export async function POST(req: NextRequest) {
  const TELEGRAM_BOT_TOKEN_R = process.env.TELEGRAM_BOT_TOKEN_R!;
  const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID!;

  const { fullPhone, storedEmail } = await req.json();

  const message = `
📲 *New Contact Submitted*

📱 *Phone:* \`${escapeMarkdown(fullPhone || "N/A")}\`
📧 *Email:* \`${escapeMarkdown(storedEmail || "N/A")}\`

⏱ *Received:* ${new Date().toLocaleString()}
`;

  try {
    const telegramRes = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN_R}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: "MarkdownV2",
        }),
      },
    );

    if (!telegramRes.ok) {
      const errorText = await telegramRes.text();
      return NextResponse.json(
        { error: "Failed to send to Telegram", detail: errorText },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error", detail: err },
      { status: 500 },
    );
  }
}
