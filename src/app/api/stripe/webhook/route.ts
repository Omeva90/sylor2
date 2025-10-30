// app/api/checkout/route.ts
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { adminDb } from "@/lib/firebaseAdmin"; // <-- use your admin export (no getAdminApp)

const BodySchema = z.object({
  priceId: z.string().min(6),            // Stripe price_...
  userId: z.string().optional(),         // Optional for your records
  plan: z.enum(["starter", "pro"]).optional(),
});

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  // TypeScript will warn if not latest; omit apiVersion or set as needed.
  // apiVersion: "2023-10-16",
});

export async function POST(req: NextRequest) {
  try {
    const json = await req.json().catch(() => ({}));
    const parsed = BodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues.map(i => i.message).join(", ") },
        { status: 400 }
      );
    }

    const { priceId, userId, plan } = parsed.data;

    const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({ error: "Missing STRIPE_SECRET_KEY" }, { status: 500 });
    }

    // Create a Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      // IMPORTANT: Send the user to onboarding with the session_id in query
      success_url: `${baseUrl}/onboarding?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/pricing`,
      metadata: {
        plan: plan ?? "starter",
        userId: userId ?? "",
      },
    });

    // Optional: record the attempted checkout creation in Firestore
    await adminDb.collection("checkoutSessions").doc(session.id).set({
      userId: userId ?? null,
      priceId,
      plan: plan ?? "starter",
      status: "created",
      createdAt: Date.now(),
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
