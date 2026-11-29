export async function sendToTelegram(data: Record<string, any>) {
  const TELEGRAM_BOT_TOKEN_C = process.env.TELEGRAM_BOT_TOKEN_C;
  const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;
  function toCamelCaseAndCapitalize(key: string): string {
    const words = key
      .replace(/[_\s\-]+/g, " ") // handle snake_case, kebab-case, etc.
      .trim()
      .toLowerCase()
      .split(" ");

    if (!words.length) return "";

    // Capitalize the first word and camelCase the rest
    return (
      words[0][0].toUpperCase() +
      words[0].slice(1) +
      words
        .slice(1)
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join("")
    );
  }

  function escapeHtml(text: any) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  const message = Object.entries(data)
    .map(([key, value]) => {
      const formattedKey = toCamelCaseAndCapitalize(key);
      return `<b>${escapeHtml(formattedKey)}:</b> ${escapeHtml(value)}`;
    })
    .join("\n");

  const res = await fetch(
    `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN_C}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "HTML",
      }),
    }
  );

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Telegram Error: ${errorText}`);
  }
}
