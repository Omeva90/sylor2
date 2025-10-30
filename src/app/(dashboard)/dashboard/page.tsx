"use client";
export const dynamic = "force-dynamic";

import { useSearchParams } from "next/navigation";
import { KPI } from "@/components/kpi";
import { Sparkline } from "@/components/sparkline";
import { leads } from "@/data/leads";

/* ---------- OVERVIEW (old design, 1:1) ---------- */
function Overview() {
  const totalLeads = leads.length;
  const bookings = leads.filter((l) => l.status === "Booked").length;
  const winRate = totalLeads ? Math.round((bookings / totalLeads) * 100) : 0;
  const revenue = leads.reduce((sum, l) => sum + (l.value ?? 0), 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Dashboard</h1>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPI label="Leads" value={String(totalLeads)} sub="Sample data" />
        <KPI label="Conversations" value="742" sub="↑ 12%" />
        <KPI label="Bookings" value={String(bookings)} sub={`${winRate}% win rate`} />
        <KPI label="Revenue Impact" value={`$${revenue.toLocaleString()}`} sub="Est. client value" />
      </section>

      <section className="rounded-2xl border border-white/5 bg-white/5">
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <h2 className="text-lg font-semibold">Performance</h2>
          <span className="text-xs text-gray-400">Last 14 days</span>
        </div>
        <div className="p-4">
          <Sparkline />
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
          <h3 className="font-semibold mb-3">Recent Leads</h3>
          <ul className="space-y-2 text-sm">
            {leads.slice(-6).reverse().map((l) => (
              <li
                key={l.id}
                className="flex items-center justify-between rounded-lg bg-black/20 px-3 py-2"
              >
                <span>
                  {l.name} • {l.service}
                </span>
                <span className="text-gray-400">{l.city}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
          <h3 className="font-semibold mb-3">Upcoming Appointments</h3>
          <ul className="space-y-2 text-sm">
            {[
              { t: "Today 3:00 PM", n: "John D." },
              { t: "Tomorrow 10:30 AM", n: "Anna R." },
              { t: "Fri 1:00 PM", n: "Mike S." },
            ].map((a, i) => (
              <li
                key={i}
                className="flex items-center justify-between rounded-lg bg-black/20 px-3 py-2"
              >
                <span>{a.n}</span>
                <span className="text-gray-400">{a.t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

/* ---------- SHARED PANEL ---------- */
function Panel({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl border border-white/5 bg-white/5 p-6">{children}</div>;
}

/* ---------- LEADS TAB (real table, uses createdAt) ---------- */
function StatusBadge({ s }: { s: string }) {
  const map: Record<string, string> = {
    New: "bg-sky-900/40 text-sky-200 border-sky-600/30",
    Booked: "bg-emerald-900/40 text-emerald-200 border-emerald-600/30",
    Closed: "bg-purple-900/40 text-purple-200 border-purple-600/30",
    Contacted: "bg-amber-900/40 text-amber-200 border-amber-600/30",
  };
  return (
    <span
      className={`px-2 py-1 text-xs rounded-md border ${
        map[s] ?? "bg-white/10 text-gray-200 border-white/10"
      }`}
    >
      {s}
    </span>
  );
}

function LeadsTab() {
  const total = leads.length;
  const booked = leads.filter((l) => l.status === "Booked").length;

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold">Leads</h1>

      <div className="rounded-3xl border border-white/5 bg-white/5 overflow-hidden">
        {/* header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 text-sm text-gray-300">
          <span>
            {total} total • {booked} booked
          </span>
          <span className="text-gray-400">Most recent first</span>
        </div>

        {/* table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-300">
                <th className="text-left font-medium px-5 py-3">Lead</th>
                <th className="text-left font-medium px-5 py-3">Service</th>
                <th className="text-left font-medium px-5 py-3">City</th>
                <th className="text-left font-medium px-5 py-3">Created</th>
                <th className="text-left font-medium px-5 py-3">Status</th>
                <th className="text-right font-medium px-5 py-3">Value</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id} className="border-t border-white/5 hover:bg-white/5">
                  <td className="px-5 py-3">
                    <div className="font-medium">{l.name}</div>
                    <div className="text-xs text-gray-400">{l.id}</div>
                  </td>
                  <td className="px-5 py-3">{l.service}</td>
                  <td className="px-5 py-3">{l.city}</td>
                  <td className="px-5 py-3">{l.createdAt}</td>
                  <td className="px-5 py-3">
                    <StatusBadge s={l.status} />
                  </td>
                  <td className="px-5 py-3 text-right">
                    {l.value !== undefined ? `$${l.value.toLocaleString()}` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ---------- OTHER TABS (same panel look) ---------- */
function CalendarTab()     { return <Panel>Calendar here</Panel>; }
function AppointmentsTab() { return <Panel>Appointments here</Panel>; }
function MessagesTab()     { return <Panel>Messages here</Panel>; }
function SettingsTab()     { return <Panel>Settings here</Panel>; }
function BillingTab()      { return <Panel>Billing here</Panel>; }

/* ---------- Router via ?tab= ---------- */
export default function DashboardPage() {
  const sp = useSearchParams();
  const tab = (sp.get("tab") ?? "overview").toLowerCase();

  switch (tab) {
    case "leads":        return <LeadsTab />;
    case "calendar":     return <CalendarTab />;
    case "appointments": return <AppointmentsTab />;
    case "messages":     return <MessagesTab />;
    case "settings":     return <SettingsTab />;
    case "billing":      return <BillingTab />;
    default:             return <Overview />;
  }
}
