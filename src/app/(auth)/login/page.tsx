"use client";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const sp = useSearchParams();
  const cb = sp.get("callbackUrl") ?? "/dashboard";
  return (
    <main className="min-h-screen grid place-items-center p-6">
      <div className="w-full max-w-sm rounded-2xl bg-neutral-900 p-6 shadow-xl space-y-4">
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <button
          onClick={() =>
            (window.location.href =
              `/api/auth/signin/google?callbackUrl=${encodeURIComponent(cb)}`)
          }
          className="w-full rounded-xl bg-white text-black py-2.5 hover:opacity-90"
        >
          Continue with Google
        </button>
      </div>
    </main>
  );
}
