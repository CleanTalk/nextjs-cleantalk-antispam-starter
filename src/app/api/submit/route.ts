import { NextResponse } from "next/server";
import { CleanTalk, getClientIp } from "cleantalk-antispam";

// One client for the whole app. The access key stays on the server.
const cleantalk = new CleanTalk({
  apiKey: process.env.CLEANTALK_API_KEY ?? "",
  agent: "nextjs-cleantalk-antispam-starter",
});

export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  if (!data || typeof data.email !== "string" || typeof data.message !== "string") {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
  if (!process.env.CLEANTALK_API_KEY) {
    return NextResponse.json({ ok: false, error: "CLEANTALK_API_KEY is not set" }, { status: 500 });
  }

  const verdict = await cleantalk.checkMessage({
    email: data.email,
    name: typeof data.name === "string" ? data.name : undefined,
    message: data.message,
    ip: getClientIp(req.headers) ?? "127.0.0.1",
    // Hidden field added by the Bot Detector script; the form sends it with the other fields.
    eventToken: typeof data.ct_bot_detector_event_token === "string" ? data.ct_bot_detector_event_token : undefined,
    senderInfo: {
      REFFERRER: req.headers.get("referer") ?? "",
      USER_AGENT: req.headers.get("user-agent") ?? "",
    },
  });

  if (verdict.isSpam) {
    // verdict.reason is a human-readable explanation, verdict.codes has the rule codes.
    return NextResponse.json({ ok: false, blocked: true, message: verdict.reason }, { status: 403 });
  }

  // Accepted: forward to your CRM, email service or database. The optional webhook below is one way.
  const webhook = process.env.SUBMISSION_WEBHOOK_URL;
  if (webhook) {
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        form: data.form === "order" ? "order" : "contact",
        name: data.name ?? "",
        email: data.email,
        message: data.message,
        cleantalk_request_id: verdict.requestId ?? null,
        cleantalk_skipped: verdict.skipped,
        received_at: new Date().toISOString(),
      }),
    }).catch(() => undefined);
  }

  return NextResponse.json({ ok: true, message: "Thanks, we will get back to you shortly.", skipped: verdict.skipped });
}
