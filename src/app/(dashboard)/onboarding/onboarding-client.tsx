"use client";

import { useSearchParams } from "next/navigation";

export default function OnboardingClient() {
  const params = useSearchParams();
  const step = params.get("step") ?? "welcome";

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Onboarding</h1>
      <p className="text-sm text-gray-400">Current step: {step}</p>
      {/* ...rest of your onboarding UI... */}
    </div>
  );
}
