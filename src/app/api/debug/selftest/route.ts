// app/api/debug/selftest/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import Stripe from "stripe";
import { adminDb } from "@/lib/firebaseAdmin";

type SelfTestOut = {
  stripe: { ok: boolean; livemode?: boolean; error?: string };
  firestore: { ok: boolean; id?: string; error?: string };
};

export async function GET() {
  const out: SelfTestOut = { stripe: { ok: false }, firestore: { ok: false } };

  // Stripe check
  try {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
    const stripe = new Stripe(key);
    const bal = await stripe.balance.retrieve();
    out.stripe = { ok: true, livemode: bal.livemode };
  } catch (e: any) {
    out.stripe = { ok: false, error: e?.message || String(e) };
  }

  // Firestore Admin check (adminDb is a Firestore INSTANCE)
  try {
    const t = adminDb.collection("healthchecks").doc();
    await t.set({ t: Date.now() });
    const doc = await t.get();
    out.firestore = { ok: doc.exists, id: t.id };
  } catch (e: any) {
    out.firestore = { ok: false, error: e?.message || String(e) };
  }

  return NextResponse.json(out);
}
