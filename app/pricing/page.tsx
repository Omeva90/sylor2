// app/pricing/page.tsx
"use client";
import { useState } from "react";
export default function Pricing() {
  const [loading, setLoading] = useState<string | null>(null);
  async function go(plan: "starter"|"pro") {
    setLoading(plan);
    const res = await fetch(`/api/checkout?plan=${plan}`);
    const data = await res.json();
    window.location.href = data.url;
  }
  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Sylor Plans</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {[
          {name:"Starter", price:"$149/mo", plan:"starter", bullets:[
            "150 AI conversations / month",
            "Instant SMS reply & booking",
            "Google Calendar sync",
            "Missed-call text back",
          ]},
          {name:"Pro", price:"$399/mo", plan:"pro", bullets:[
            "400 AI conversations / month",
            "Smart Scheduling (area + crew + travel)",
            "Review follow-ups",
            "Weekly analytics",
          ]}
        ].map(card=>(
          <div key={card.plan} className="border rounded-lg p-6">
            <h2 className="text-xl font-semibold">{card.name}</h2>
            <p className="text-3xl font-bold mt-2">{card.price}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {card.bullets.map(b=><li key={b}>• {b}</li>)}
            </ul>
            <button onClick={()=>go(card.plan as any)} className="mt-6 w-full bg-black text-white py-2 rounded">
              {loading===card.plan ? "Redirecting..." : `Start ${card.name}`}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
