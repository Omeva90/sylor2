// app/api/twilio/inbound/route.ts
import { NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest) {
  const msg = `<Response><Message>Thanks! Our assistant will reply shortly.</Message></Response>`;
  return new NextResponse(msg, { headers: { "Content-Type": "text/xml" } });
}
