export const runtime = "nodejs";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { adminDb } from "@/lib/firebaseAdmin";


export async function GET() {
const out: any = { stripe: null, firestore: null };


try {
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");
const bl = await stripe.balance.retrieve();
out.stripe = { ok: true, livemode: bl.livemode };
} catch (e: any) {
out.stripe = { ok: false, error: e?.message || String(e) };
}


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