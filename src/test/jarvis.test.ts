import { afterEach, describe, expect, it, vi } from "vitest";
import { sendLeadToJarvis } from "@/lib/jarvis.server";

const lead = {
  name: "Иван",
  phone: "+359 88 123 4567",
  service: "Премахване на татуировка",
  text: "t",
};

describe("Jarvis lead delivery", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("is not configured without a key", async () => {
    vi.stubEnv("JARVIS_LEAD_KEY", "");
    expect(await sendLeadToJarvis(lead)).toEqual({ ok: false, reason: "not_configured" });
  });

  it("posts the lead to the keyed endpoint", async () => {
    vi.stubEnv("JARVIS_LEAD_KEY", "k123");
    vi.stubEnv("JARVIS_URL", "https://jarvis.test/");
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    expect(await sendLeadToJarvis(lead)).toEqual({ ok: true });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://jarvis.test/lead/botk123/sendMessage");
    expect(JSON.parse(String(init.body))).toMatchObject({ name: "Иван", service: lead.service });
  });

  it("reports a failure when Jarvis is down", async () => {
    vi.stubEnv("JARVIS_LEAD_KEY", "k123");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("x", { status: 500 })),
    );
    expect(await sendLeadToJarvis(lead)).toEqual({ ok: false, reason: "failed" });
  });
});
