/* ---------- LEADS TAB (smaller, rounder, color-matched) ---------- */
import { leads } from "@/data/leads";

function StatusBadge({ s }: { s: string }) {
  // closer to prod hues + opacities
  const map: Record<string, string> = {
    New: "bg-[#0b3340]/60 text-[#bfe9f6] border-[#3aa2c4]/30",
    Booked: "bg-[#0d3325]/65 text-[#bff3d8] border-[#3cc07e]/35",
    Closed: "bg-[#2a1f3a]/60 text-[#d7c6ff] border-[#7c5bd6]/35",
    Contacted: "bg-[#3a2c0f]/60 text-[#ffe8aa] border-[#e5b21e]/35",
  };
  return (
    <span
      className={`px-2 py-1 text-[11px] leading-[1] rounded-md border ${map[s] ?? "bg-white/10 text-gray-200 border-white/10"}`}
    >
      {s}
    </span>
  );
}

export function LeadsTab() {
  const total = leads.length;
  const booked = leads.filter((l) => l.status === "Booked").length;

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold">Leads</h1>

      {/* Panel container — smaller + rounder */}
      <div className="mx-auto max-w-[1100px] rounded-[22px] border border-white/10 bg-white/[0.045] overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,.35)]">
        {/* header */}
        <div className="flex items-center justify-between px-4 md:px-5 py-2.5 border-b border-white/10 text-[13px] text-gray-300">
          <span>{total} total • {booked} booked</span>
          <span className="text-gray-400">Most recent first</span>
        </div>

        {/* table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-300">
                <th className="text-left font-medium px-4 md:px-5 py-2.5">Lead</th>
                <th className="text-left font-medium px-4 md:px-5 py-2.5">Service</th>
                <th className="text-left font-medium px-4 md:px-5 py-2.5">City</th>
                <th className="text-left font-medium px-4 md:px-5 py-2.5">Created</th>
                <th className="text-left font-medium px-4 md:px-5 py-2.5">Status</th>
                <th className="text-right font-medium px-4 md:px-5 py-2.5">Value</th>
              </tr>
            </thead>

            <tbody className="text-[13.5px]">
              {leads.map((l, idx) => (
                <tr
                  key={l.id}
                  className={`border-t border-white/10 ${
                    idx % 2 === 1 ? "bg-white/[0.028]" : ""
                  } hover:bg-white/[0.06] transition-colors`}
                >
                  <td className="px-4 md:px-5 py-3">
                    <div className="font-medium">{l.name}</div>
                    <div className="text-[12px] text-gray-400 leading-tight">{l.id}</div>
                  </td>
                  <td className="px-4 md:px-5 py-3">{l.service}</td>
                  <td className="px-4 md:px-5 py-3">{l.city}</td>
                  <td className="px-4 md:px-5 py-3">{l.createdAt}</td>
                  <td className="px-4 md:px-5 py-3">
                    <StatusBadge s={l.status} />
                  </td>
                  <td className="px-4 md:px-5 py-3 text-right">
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
