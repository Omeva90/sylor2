"use client";

import { useEffect, useState } from "react";

type SessionInfo = {
  id: string;
  plan: string | null;
  email: string | null;
  status: string | null;
  payment_status: string | null;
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
          Missing session id. If you reached this page directly, please purchase a plan from the{" "}
          <a className="underline" href="/pricing">pricing page</a>.
        </div>
      )}

      {err && <div className="rounded bg-red-100 text-red-700 p-3 mb-4">{err}</div>}

      {info && (
        <div className="space-y-3">
          <p>Payment received. ✅</p>
          <p>
            <strong>Plan:</strong> {info.plan ?? "—"}
          </p>
          <p>
            <strong>Email:</strong> {info.email ?? "—"}
          </p>
          <p>
            <strong>Stripe session:</strong> {info.id}
          </p>

          <div className="rounded bg-blue-50 p-4">
            <p className="mb-2">
              We’re provisioning your Sylor number and workspace now. This usually completes within seconds after Stripe confirms the checkout.
            </p>
            <ol className="list-decimal ml-5 space-y-1">
              <li>Tenant is created in Firestore.</li>
              <li>Twilio subaccount + phone number are auto-provisioned.</li>
              <li>SMS and Voice webhooks are set.</li>
            </ol>
          </div>

          <div className="mt-6 flex gap-3">
            <a href="/pricing" className="px-4 py-2 rounded border">Back to Pricing</a>
            {/* Placeholder for the real onboarding flow we’ll add next */}
            <a href="/setup" className="px-4 py-2 rounded bg-black text-white">Continue Setup</a>
          </div>
        </div>
      )}
    </main>
  );
}
