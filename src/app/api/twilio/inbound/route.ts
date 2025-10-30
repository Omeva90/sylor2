export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebaseAdmin";
import OpenAI from "openai";

// Optional: set in Vercel/OpenAI Dashboard
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const from = String(form.get("From") ?? "");
  const to = String(form.get("To") ?? "");
  const body = String(form.get("Body") ?? "").trim();

  // Minimal: find which tenant owns this "To" number
  const snap = await adminDb.collection("tenants").where("twilio.phoneNumber", "==", to).limit(1).get();
  const tenant = snap.empty ? null : { id: snap.docs[0].id, ...snap.docs[0].data() } as any;

  let reply = "Thanks! Our assistant will reply shortly.";
  if (OPENAI_API_KEY) {
    try {
      const client = new OpenAI({ apiKey: OPENAI_API_KEY });
      const system = `You are Sylor, a polite SMS assistant for a local service business.
You gather: name, zip code, service needed, availability. Keep replies to 1-2 sentences.`;
      const user = `From: ${from}
To: ${to}
Tenant: ${tenant?.id ?? "unknown"}
Message: "${body}"
Reply in a friendly, concise way and ask one clarifying question if helpful.`;
      const r = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: system }, { role: "user", content: user }],
        temperature: 0.5,
      });
      reply = r.choices[0].message.content ?? reply;
    } catch (e) {
      // keep fallback reply
    }
  }

  const twiml = `<Response><Message>${escapeXml(reply)}</Message></Response>`;
  return new NextResponse(twiml, { headers: { "Content-Type": "text/xml" } });
}

function escapeXml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
