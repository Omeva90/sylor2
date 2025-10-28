import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "Missing STRIPE_SECRET_KEY" }, { status: 500 });

  try {
    const stripe = new Stripe(key);
    const session = await stripe.checkout.sessions.retrieve(id, { expand: ["customer"] });

    return NextResponse.json({
      id: session.id,
      plan: session.metadata?.plan || null,
      email:
        (session.customer_details?.email as string | null) ||
        ((session.customer as any)?.email ?? null),
      status: session.status,
      payment_status: session.payment_status,
    });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Stripe error" }, { status: 500 });
  }
}
