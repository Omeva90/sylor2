export const dynamic = "force-dynamic";

import { KPI } from "@/components/kpi";
import { Sparkline } from "@/components/sparkline";
import { leads } from "@/data/leads";

export default function DashboardPage() {
  const totalLeads = leads.length;
  const bookings = leads.filter(l => l.status === "Booked").length;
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
              <li key={l.id} className="flex items-center justify-between rounded-lg bg-black/20 px-3 py-2">
                <span>{l.name} • {l.service}</span>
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
              <li key={i} className="flex items-center justify-between rounded-lg bg-black/20 px-3 py-2">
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
