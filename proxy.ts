import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Simple in-memory rate limiter for a standard Cloudflare Edge Isolate instance
const ipCache = new Map<string, { count: number; resetTime: number }>();

export function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent")?.toLowerCase() || "";

  // 1. HARD BLOCK KNOWN AI BOT SCANNER STRINGS
  const aiBots = [
    "gptbot",
    "claude-webcrawler",
    "perplexitybot",
    "imagesiftbot",
    "chatgpt-user",
    "applebot-extended",
  ];
  if (aiBots.some((bot) => userAgent.includes(bot))) {
    return new NextResponse("AI Scanning and Scraping is strictly forbidden.", {
      status: 403,
    });
  }

  // 2. EDGE RATE LIMITER (Example: Max 60 requests per minute per IP)
  const ip = request.headers.get("cf-connecting-ip") || "anonymous";
  const now = Date.now();
  const windowMs = 60000; // 1 minute
  const maxRequests = 60;

  let ipData = ipCache.get(ip);

  if (!ipData || now > ipData.resetTime) {
    ipData = { count: 1, resetTime: now + windowMs };
    ipCache.set(ip, ipData);
  } else {
    ipData.count++;
  }

  if (ipData.count > maxRequests) {
    return new NextResponse("Too Many Requests. Please slow down.", {
      status: 429,
      headers: {
        "Retry-After": Math.ceil((ipData.resetTime - now) / 1000).toString(),
      },
    });
  }

  return NextResponse.next();
}

// Apply this defense to all routes except assets
export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
