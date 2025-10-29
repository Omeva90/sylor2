import { Suspense } from "react";
import SetupClient from "./setup-client";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function SetupPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-gray-400">Loading…</div>}>
      <SetupClient />
    </Suspense>
  );
}
