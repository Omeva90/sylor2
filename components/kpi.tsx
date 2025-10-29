"use client";

type Props = {
  label: string;
  value: string;
  sub?: string;
};

export function KPI({ label, value, sub }: Props) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
      <p className="text-sm text-gray-400">{label}</p>
      <h3 className="text-2xl font-semibold mt-1">{value}</h3>
      {sub && <p className="text-xs text-gray-500 mt-1">{sub}</p>}
    </div>
  );
}