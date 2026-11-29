import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const encoder = new TextEncoder();
const clients = new Set<ReadableStreamDefaultController<Uint8Array>>();
const telegramTable =
  process.env.SUPABASE_TELEGRAM_TABLE || "telegram_requests";
const ADMIN_CHAT_ID = process.env.TELEGRAM_CHAT_ID!;

// ─── SSE broadcast ──────────────────────────────────────────────────────
function broadcast(message: string) {
  clients.forEach((client) => {
    try {
      client.enqueue(encoder.encode(message));
    } catch {
      clients.delete(client);
    }
  });
}

// ─── DB helpers ─────────────────────────────────────────────────────────
async function persistAction(
  requestId: string,
  status: "approved" | "rejected" | "photos_approved",
) {
  const { error } = await supabaseAdmin.from(telegramTable).upsert(
    {
      request_id: requestId,
      status,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "request_id" },
  );
  return error ?? null;
}

async function storeSecureLink(requestId: string, secureLink: string) {
  const { error } = await supabaseAdmin
    .from(telegramTable)
    .update({ secure_link: secureLink, updated_at: new Date().toISOString() })
    .eq("request_id", requestId);
  return error ?? null;
}

// ─── Telegram helpers ──────────────────────────────────────────────────
async function answerTelegramCallbackQuery(queryId: string, text: string) {
  const TELEGRAM_BOT_TOKEN_R = process.env.TELEGRAM_BOT_TOKEN_R!;
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN_R}/answerCallbackQuery`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ callback_query_id: queryId, text }),
  });
  if (!res.ok)
    console.error(`Failed to answer callback query: ${await res.text()}`);
}

async function sendTelegramMessage(chatId: string, text: string) {
  const TELEGRAM_BOT_TOKEN_R = process.env.TELEGRAM_BOT_TOKEN_R!;
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN_R}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
  if (!res.ok) console.error(`Failed to send message: ${await res.text()}`);
}

// ─── SSE GET endpoint ──────────────────────────────────────────────────
export async function GET() {
  let controllerRef: ReadableStreamDefaultController<Uint8Array> | null = null;
  let keepAlive: ReturnType<typeof setInterval> | null = null;

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controllerRef = controller;
      clients.add(controller);
      controller.enqueue(encoder.encode(":\n\n"));
      keepAlive = setInterval(() => {
        controller.enqueue(encoder.encode(":\n\n"));
      }, 15000);
    },
    cancel() {
      if (keepAlive) clearInterval(keepAlive);
      if (controllerRef) clients.delete(controllerRef);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

// ─── POST handler (webhook) ────────────────────────────────────────────
export async function POST(req: Request) {
  try {
    const body = await req.json();

    // ── 1. Handle callback queries (inline button clicks) ──
    const callbackQuery = body?.callback_query;
    if (callbackQuery?.data) {
      const [action, requestId] = String(callbackQuery.data).split(":");
      if (!requestId || (action !== "approve" && action !== "reject")) {
        return new Response("Bad Request", { status: 400 });
      }
      const status = action === "approve" ? "approved" : "rejected";
      const persistError = await persistAction(requestId, status);
      if (persistError) {
        console.error("Failed to persist action:", persistError);
        return new Response("Error", { status: 500 });
      }

      // Broadcast via SSE (optional)
      if (status === "approved") broadcast("data: APPROVED\n\n");
      else broadcast("data: REJECTED\n\n");

      await answerTelegramCallbackQuery(
        callbackQuery.id,
        status === "approved" ? "✅ Approved" : "❌ Rejected",
      );
      return new Response("ok");
    }

    // ── 2. Handle text messages from the admin ──
    const message = body?.message;
    if (message?.text && String(message.chat.id) === ADMIN_CHAT_ID) {
      const text = message.text.trim();

      // Command: /link <requestId> <secure_link>
      const linkMatch = text.match(/^\/link\s+(\S+)\s+(.+)$/);
      if (linkMatch) {
        const requestId = linkMatch[1];
        const secureLink = linkMatch[2];
        const error = await storeSecureLink(requestId, secureLink);
        if (error) {
          console.error("Failed to store secure link:", error);
          await sendTelegramMessage(
            message.chat.id,
            "❌ Failed to store link.",
          );
        } else {
          await sendTelegramMessage(
            message.chat.id,
            `✅ Link stored for request ${requestId}.`,
          );
        }
        return new Response("ok");
      }

      // Optional: also support /approve and /reject commands
      const cmdMatch = text.match(/^\/(approve|reject)\s+(\S+)/);
      if (cmdMatch) {
        const action = cmdMatch[1];
        const requestId = cmdMatch[2];
        const status = action === "approve" ? "approved" : "rejected";
        const error = await persistAction(requestId, status);
        if (error) {
          console.error("Failed to persist action:", error);
          await sendTelegramMessage(message.chat.id, "❌ Failed to approve.");
        } else {
          // Console.log(
          //   `✅ Status updated to ${status} for request ${requestId}`,
          // );
          await sendTelegramMessage(
            message.chat.id,
            `✅ Request ${requestId} ${status}.`,
          );
        }
        return new Response("ok");
      }

      // Inside the text message handler, after the /link and /approve|/reject blocks

      const photoApproveMatch = text.match(/^\/approve_photos\s+(\S+)/);
      if (photoApproveMatch) {
        const requestId = photoApproveMatch[1];
        const error = await persistAction(requestId, "photos_approved");
        if (error) {
          await sendTelegramMessage(
            message.chat.id,
            "❌ Failed to approve photos.",
          );
        } else {
          await sendTelegramMessage(
            message.chat.id,
            `✅ Photos approved for request ${requestId}.`,
          );
        }
        return new Response("ok");
      }
    }

    // If nothing matched, just return "ok" (keep Telegram happy)
    return new Response("ok");
  } catch (error) {
    console.error("Error processing Telegram webhook:", error);
    return new Response("Error", { status: 500 });
  }
}
