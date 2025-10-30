export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  // MVP: speak a greeting (later we’ll forward to owner)
  const xml = `<Response>
    <Say voice="Polly.Matthew">Thanks for calling Sylor. Please text this number with your ZIP code and service needed, and we'll book you in minutes.</Say>
    <Hangup/>
  </Response>`;
  return new NextResponse(xml, { headers: { "Content-Type": "text/xml" } });
}
