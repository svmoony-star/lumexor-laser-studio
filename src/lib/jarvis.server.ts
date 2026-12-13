// Sends a booking request to the owner's assistant "Джарвис" (CRM + WhatsApp follow-up).
// The key lives only in Lovable Secrets (JARVIS_LEAD_KEY) and never reaches browser code.
const DEFAULT_JARVIS_URL = "https://62-238-55-190.sslip.io";

export type JarvisLead = { name: string; phone: string; service: string; text: string };
export type JarvisResult = { ok: true } | { ok: false; reason: "not_configured" | "failed" };

export async function sendLeadToJarvis(lead: JarvisLead): Promise<JarvisResult> {
  const key = process.env["JARVIS_LEAD_KEY"];
  const base = (process.env["JARVIS_URL"] ?? DEFAULT_JARVIS_URL).replace(/\/+$/, "");
  if (!key) {
    console.error("Jarvis booking delivery is not configured");
    return { ok: false, reason: "not_configured" };
  }

  try {
    const response = await fetch(`${base}/lead/bot${encodeURIComponent(key)}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      console.error(`Jarvis request failed [${response.status}]`);
      return { ok: false, reason: "failed" };
    }
    const body = (await response.json()) as { ok?: boolean };
    return body.ok ? { ok: true } : { ok: false, reason: "failed" };
  } catch (error) {
    console.error(`Jarvis request error: ${String(error)}`);
    return { ok: false, reason: "failed" };
  }
}
