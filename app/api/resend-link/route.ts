import { supabaseAdmin } from "@/lib/supabase";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
// import { Resend } from "resend"; // npm install resend

// ─── Config ──────────────────────────────────────────────────────────────
const TELEGRAM_TABLE =
  process.env.SUPABASE_TELEGRAM_TABLE || "telegram_requests";
const ADMIN_CHAT_ID = process.env.TELEGRAM_CHAT_ID!;
const TELEGRAM_BOT_TOKEN_R = process.env.TELEGRAM_BOT_TOKEN_R!;
const RESEND_API_KEY = process.env.RESEND_API_KEY!; // optional if using Resend
const FROM_EMAIL = process.env.FROM_EMAIL || "noreply@yourdomain.com";

// ─── Helpers ─────────────────────────────────────────────────────────────
async function sendTelegramMessage(text: string) {
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN_R}/sendMessage`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: ADMIN_CHAT_ID,
        text,
        parse_mode: "Markdown",
      }),
    });
    if (!res.ok) console.error("Telegram send failed:", await res.text());
  } catch (err) {
    console.error("Failed to send Telegram notification:", err);
  }
}

// async function sendEmail(to: string, subject: string, html: string) {
//   // Option 1: Use Resend
//   if (RESEND_API_KEY) {
//     const resend = new Resend(RESEND_API_KEY);
//     await resend.emails.send({
//       from: FROM_EMAIL,
//       to,
//       subject,
//       html,
//     });
//   } else {
//     // Option 2: Fallback – just log (replace with your actual email provider)
//     // Console.log(`📧 Sending email to ${to} with subject "${subject}"`);
//     // Console.log(`HTML: ${html}`);
//   }
// }

// ─── POST handler ──────────────────────────────────────────────────────
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { requestId, email } = body;

    // Console.log("🔁 Resend request received:", { requestId, email });

    if (!requestId) {
      return NextResponse.json({ error: "Missing requestId" }, { status: 400 });
    }

    // 1. Query the row
    const { data, error } = await supabaseAdmin
      .from(TELEGRAM_TABLE)
      .select("secure_link")
      .eq("request_id", requestId)
      .maybeSingle();

    if (error) {
      console.error("DB error:", error);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    const secureLink = data?.secure_link;

    // 2. If link exists
    if (secureLink) {
      // // a) Send email to the user
      // if (email) {
      //   const subject = "Your secure link for verification";
      //   const html = `
      //     <p>Hello,</p>
      //     <p>Here is your secure link to complete the verification:</p>
      //     <p><a href="${secureLink}">${secureLink}</a></p>
      //     <p>This link is valid for a single use and expires after a short time.</p>
      //     <p>If you did not request this, please ignore this email.</p>
      //   `;
      //   await sendEmail(email, subject, html);
      // }

      // b) Notify admin (with the email address)
      await sendTelegramMessage(
        `🔄 *Resend requested*\n` +
          `Request: \`${requestId}\`\n` +
          `Email: ${email || "not provided"}\n` +
          `Link: ${secureLink}`,
      );

      return NextResponse.json({
        success: true,
        secureLink,
        message: email ? "Link resent to your email." : "Link retrieved.",
      });
    }

    // 3. Link does NOT exist – notify admin to provide one
    await sendTelegramMessage(
      `⚠️ *Secure link missing*\n` +
        `User *${email || "with no email"}* requested a link for request \`${requestId}\`.\n` +
        `Please provide a link using:\n` +
        `/link ${requestId} <your_secure_link>`,
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "The secure link is not ready yet. Kindly resend to request for one.",
      },
      { status: 404 },
    );
  } catch (err) {
    console.error("❌ Error in /api/resend-link:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
