import { Suspense } from "react";
import OnboardingClient from "../onboarding/onboarding-client";

export const dynamic = "force-dynamic";   // avoids static export prerend issues
export const revalidate = 0;              // always dynamic

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-gray-400">Loading…</div>}>
      <OnboardingClient />
    </Suspense>
  );
}
