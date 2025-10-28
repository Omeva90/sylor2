"use client";

import { useEffect, useState } from "react";

type SessionInfo = {
  id?: string;
  plan?: string | null;
  email?: string | null;
  status?: string | null;
  payment_status?: string | null;
};

export default function Onboarding({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  const sessionId = searchParams?.session_id;
  const [info, setInfo] = useState<SessionInfo | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    async function run() {
      if (!sessionId) return;
      try {
        const res = await fetch(`/api/stripe/session?id=${sessionId}`, { cache: "no-store" });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Failed to load session");
        setInfo(data);
      } catch (e: any) {
        setErr(e?.message || "Failed to load");
      }
    }
    run();
  }, [sessionId]);

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Welcome to Sylor 🎉</h1>
      {!sessionId && (
        <div className="rounded bg-yellow-100 text-yellow-900 p-3">
          Missing session id. Go to <a className="underline" href="/pricing">pricing</a>.
        </div>
      )}
      {err && <div className="rounded bg-red-100 text-red-700 p-3 mb-4">{err}</div>}
      {info && (
        <div className="space-y-2">
          <p>Payment received. ✅</p>
          <p><strong>Plan:</strong> {info.plan ?? "—"}</p>
          <p><strong>Email:</strong> {info.email ?? "—"}</p>
          <p><strong>Stripe session:</strong> {info.id}</p>
        </div>
      )}
    </main>
  );
}
