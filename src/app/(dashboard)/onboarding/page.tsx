import { Suspense } from "react";
import OnboardingClient from "./onboarding-client";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-gray-400">Loading…</div>}>
      <OnboardingClient />
    </Suspense>
  );
}
