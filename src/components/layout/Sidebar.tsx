"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home, Users, Calendar, ClipboardList, MessageSquare, Settings, CreditCard,
} from "lucide-react";

const items = [
  { label: "Dashboard", tab: "overview", icon: Home },
  { label: "Leads", tab: "leads", icon: Users },
  { label: "Calendar", tab: "calendar", icon: Calendar },
  { label: "Appointments", tab: "appointments", icon: ClipboardList },
  { label: "Messages", tab: "messages", icon: MessageSquare },
  { label: "Settings", tab: "settings", icon: Settings },
  { label: "Billing", tab: "billing", icon: CreditCard },
];

export default function Sidebar() {
  const router = useRouter();
  const sp = useSearchParams();
  const active = (sp.get("tab") ?? "overview").toLowerCase();

  return (
    <aside className="w-[240px] shrink-0 border-r border-[#1b1f24] bg-[#0f1216] p-3">
      <div className="text-sm text-neutral-400 px-2 mt-1 mb-2">Navigation</div>
      <nav className="space-y-1">
        {items.map(({ label, tab, icon: Icon }) => {
          const is = active === tab;
          return (
            <button
              key={tab}
              onClick={() => router.replace(`/dashboard?tab=${tab}`)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition",
                "hover:bg-white/5",
                is && "bg-white/10"
              )}
            >
              <Icon size={18} className="text-neutral-300" />
              <span className="text-[15px]">{label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
