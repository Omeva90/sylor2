// app/api/twilio/voice/route.ts
import { NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest) {
  const xml = `<Response><Say>Forwarding your call. Please hold.</Say></Response>`;
  return new NextResponse(xml, { headers: { "Content-Type": "text/xml" } });
}
