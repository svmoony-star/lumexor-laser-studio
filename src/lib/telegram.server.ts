// Sends a plain-text message to the owner's Telegram chat through the Lovable connector gateway.
const GATEWAY_URL = "https://connector-gateway.lovable.dev/telegram";
// The owner's personal chat with the bot; TELEGRAM_CHAT_ID overrides it when set.
const OWNER_CHAT_ID = "765880087";

export type TelegramResult = { ok: true } | { ok: false; reason: "not_configured" | "failed" };

export async function sendOwnerTelegramMessage(text: string): Promise<TelegramResult> {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const telegramKey = process.env["TELEGRAM_API_KEY"];
  const chatId = process.env["TELEGRAM_CHAT_ID"] ?? OWNER_CHAT_ID;
  if (!lovableKey || !telegramKey) {
    console.error("Telegram booking delivery is not configured");
    return { ok: false, reason: "not_configured" };
  }

  const response = await fetch(`${GATEWAY_URL}/sendMessage`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": telegramKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ chat_id: chatId, text }),
  });

  if (!response.ok) {
    console.error(`Telegram request failed [${response.status}]: ${await response.text()}`);
    return { ok: false, reason: "failed" };
  }
  const body = (await response.json()) as { ok?: boolean; description?: string };
  if (!body.ok) {
    console.error(`Telegram rejected the message: ${body.description ?? "unknown"}`);
    return { ok: false, reason: "failed" };
  }
  return { ok: true };
}
