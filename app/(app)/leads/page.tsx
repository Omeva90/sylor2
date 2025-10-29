import { leads } from "@/data/leads";
import { StatusBadge } from "@/components/status-badge";

export const dynamic = "force-dynamic";

export default function LeadsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Leads</h1>

      <div className="rounded-2xl border border-white/5 bg-white/5 overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <div className="text-sm text-gray-400">
            {leads.length} total • {leads.filter(l => l.status === "Booked").length} booked
          </div>
          <div className="text-xs text-gray-400">Most recent first</div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-black/20">
              <tr className="text-left">
                <th className="px-4 py-3 font-medium">Lead</th>
                <th className="px-4 py-3 font-medium">Service</th>
                <th className="px-4 py-3 font-medium">City</th>
                <th className="px-4 py-3 font-medium">Created</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Value</th>
              </tr>
            </thead>
            <tbody>
              {leads
                .slice()
                .reverse()
                .map((l) => (
                  <tr key={l.id} className="border-t border-white/5">
                    <td className="px-4 py-3">
                      <div className="font-medium">{l.name}</div>
                      <div className="text-xs text-gray-400">{l.id}</div>
                    </td>
                    <td className="px-4 py-3">{l.service}</td>
                    <td className="px-4 py-3">{l.city}</td>
                    <td className="px-4 py-3">{new Date(l.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={l.status} />
                    </td>
                    <td className="px-4 py-3">{l.value ? `$${l.value.toLocaleString()}` : "—"}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
