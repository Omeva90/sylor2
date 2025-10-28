"use client";
import { useState } from "react";

export default function Pricing() {
  const [loading, setLoading] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function go(plan: "starter" | "pro") {
    setErr(null);
    setLoading(plan);
    try {
      const res = await fetch(`/api/checkout?plan=${plan}`, { method: "GET" });

      // Read as text first to avoid "Unexpected end of JSON"
      const text = await res.text();
      let data: any = null;
      try { data = JSON.parse(text); } catch { /* response wasn't JSON */ }

      if (!res.ok) {
        throw new Error(data?.error || text || `HTTP ${res.status}`);
      }
      if (!data?.url) {
        throw new Error("No URL returned from /api/checkout");
      }

      window.location.href = data.url; // this will be the Stripe Checkout URL
    } catch (e: any) {
      setLoading(null);
      setErr(e?.message || "Checkout failed");
    }
  }

  const cards = [
    { name: "Starter", price: "$149/mo", plan: "starter", bullets: [
      "150 AI conversations / month",
      "Instant SMS reply & booking",
      "Google Calendar sync",
      "Missed-call text back",
    ]},
    { name: "Pro", price: "$399/mo", plan: "pro", bullets: [
      "400 AI conversations / month",
      "Smart Scheduling (area + crew + travel)",
      "Review follow-ups",
      "Weekly analytics",
    ]},
  ] as const;

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Sylor Plans</h1>
      {err && <div className="mb-4 rounded bg-red-100 p-3 text-red-700 text-sm">{err}</div>}
      <div className="grid md:grid-cols-2 gap-6">
        {cards.map((c) => (
          <div key={c.plan} className="border rounded-lg p-6">
            <h2 className="text-xl font-semibold">{c.name}</h2>
            <p className="text-3xl font-bold mt-2">{c.price}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {c.bullets.map((b) => <li key={b}>• {b}</li>)}
            </ul>
            <button
              onClick={() => go(c.plan as "starter" | "pro")}
              className="mt-6 w-full bg-black text-white py-2 rounded"
            >
              {loading === c.plan ? "Redirecting..." : `Start ${c.name}`}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
