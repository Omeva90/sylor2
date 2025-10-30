export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { PRICES } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const stripeKey = process.env.STRIPE_SECRET_KEY || "";
  const nextUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const url = new URL(req.url);
  const plan = (url.searchParams.get("plan") || "starter") as "starter" | "pro";

  if (!stripeKey) {
    return NextResponse.json({ error: "Missing STRIPE_SECRET_KEY in .env.local" }, { status: 400 });
  }
  if (!PRICES[plan] || !PRICES[plan].startsWith("price_")) {
    return NextResponse.json({ error: `Invalid price for plan "${plan}" in lib/pricing.ts` }, { status: 400 });
  }

  try {
    const stripe = new Stripe(stripeKey);
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: PRICES[plan], quantity: 1 }],
      success_url: `${nextUrl}/onboarding?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${nextUrl}/pricing`,
      metadata: { plan },
    });
    return NextResponse.json({ url: session.url }, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Stripe error" }, { status: 500 });
  }
}
