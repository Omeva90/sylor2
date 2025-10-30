// app/api/tenant/upsert/route.ts
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { adminDb } from "@/lib/firebaseAdmin";

const bodySchema = z.object({
  businessName: z.string().min(2),
  forwardPhone: z.string().min(8),
  baseZip: z.string().min(3),
  radiusMiles: z.coerce.number().min(0).max(200),
  crewSize: z.coerce.number().min(1).max(100),
  travelBufferMins: z.coerce.number().min(0).max(240),
});

function devJson(payload: any, status = 200) {
  // Always emit JSON (not HTML) so you can read the error in Network tab
  return NextResponse.json(payload, { status });
}

export async function POST(req: NextRequest) {
  const sessionId = new URL(req.url).searchParams.get("session_id");
  if (!sessionId) return devJson({ error: "Missing session_id" }, 400);

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) return devJson({ error: "Missing STRIPE_SECRET_KEY" }, 500);

  let parsedBody: z.infer<typeof bodySchema>;
  try {
    const data = await req.json();
    const parsed = bodySchema.safeParse(data);
    if (!parsed.success) {
      return devJson(
        { error: "Validation failed", issues: parsed.error.issues },
        400
      );
    }
    parsedBody = parsed.data;
  } catch (e: any) {
    return devJson({ error: "Invalid JSON", detail: e?.message || String(e) }, 400);
  }

  // --- Stripe: fetch the session
  let session: Stripe.Checkout.Session;
  let customerId: string | null = null;
  try {
    const stripe = new Stripe(stripeKey);
    session = await stripe.checkout.sessions.retrieve(sessionId);
    customerId = session.customer as string | null;
  } catch (e: any) {
    return devJson(
      { error: "Stripe session retrieve failed", detail: e?.message || String(e) },
      500
    );
  }

  if (!customerId) {
    return devJson({ error: "No Stripe customer in session" }, 400);
  }

  const plan = (session.metadata?.plan as string | undefined) ?? "starter";

  // --- Firestore: find or create tenant, then update settings
  try {
    const existing = await adminDb
      .collection("tenants")
      .where("stripeCustomerId", "==", customerId)
      .limit(1)
      .get();

    let tenantRef = existing.empty ? null : existing.docs[0].ref;

    if (!tenantRef) {
      tenantRef = adminDb.collection("tenants").doc();
      await tenantRef.set({
        stripeCustomerId: customerId,
        plan,
        createdAt: Date.now(),
        createdVia: "upsert-fallback", // means webhook hadn't created it yet
      });
    }

    await tenantRef.update({
      settings: parsedBody,
      updatedAt: Date.now(),
    });

    return devJson({ ok: true, tenantId: tenantRef.id });
  } catch (e: any) {
    return devJson(
      { error: "Firestore write failed", detail: e?.message || String(e) },
      500
    );
  }
}
