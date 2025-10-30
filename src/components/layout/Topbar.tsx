"use client";

import { useSearchParams } from "next/navigation";

function titleFromTab(t?: string) {
  const tab = (t ?? "overview").toLowerCase();
  return tab.charAt(0).toUpperCase() + tab.slice(1);
}

export default function Topbar() {
  const sp = useSearchParams();
  const title = titleFromTab(sp.get("tab") ?? undefined);

  return (
    <header className="h-14 border-b border-[#1b1f24] bg-[#0f1216] sticky top-0 z-10">
      <div className="mx-auto w-full max-w-[1200px] h-full flex items-center justify-between px-6">
        <div className="text-[15px] text-neutral-300">{title}</div>
        <div className="text-xs text-neutral-300 bg-white/10 px-2 py-1 rounded-lg">Logged in</div>
      </div>
    </header>
  );
}
