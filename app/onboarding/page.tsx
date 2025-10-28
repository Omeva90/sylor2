"use client";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type SessionInfo = {
  id?: string;
  plan?: string | null;
  email?: string | null;
};

export default function Onboarding() {
  const router = useRouter();
  const params = useSearchParams();
  const sessionId = params.get("session_id");

  const [info, setInfo] = useState<SessionInfo | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) return;
    (async () => {
      try {
        const r = await fetch(`/api/stripe/session?id=${encodeURIComponent(sessionId)}`, { cache: "no-store" });
        const j = await r.json();
        if (!r.ok) throw new Error(j?.error || "Failed to load session");
        setInfo(j);
      } catch (e: any) {
        setErr(e?.message || "Failed to load");
      }
    })();
  }, [sessionId]);

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Welcome to Sylor 🎉</h1>
      {!sessionId && <div className="rounded bg-yellow-100 text-yellow-900 p-3">Missing session id.</div>}
      {err && <div className="rounded bg-red-100 text-red-700 p-3 mb-4">{err}</div>}
      {info && (
        <div className="space-y-2">
          <p>Payment received ✅</p>
          <p><strong>Plan:</strong> {info.plan ?? "—"}</p>
          <p><strong>Email:</strong> {info.email ?? "—"}</p>
          <a className="inline-block mt-4 rounded bg-black text-white px-4 py-2"
             href={`/setup?session_id=${encodeURIComponent(sessionId!)}`}>
            Continue Setup
          </a>
        </div>
      )}
    </main>
  );
}
