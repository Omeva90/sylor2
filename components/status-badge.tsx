"use client";

type Props = { status: "New" | "Contacted" | "Booked" | "Closed" | "Lost" };

const MAP: Record<Props["status"], string> = {
  New: "bg-sky-500/15 text-sky-300 border-sky-500/20",
  Contacted: "bg-yellow-500/15 text-yellow-300 border-yellow-500/20",
  Booked: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
  Closed: "bg-purple-500/15 text-purple-300 border-purple-500/20",
  Lost: "bg-rose-500/15 text-rose-300 border-rose-500/20",
};

export function StatusBadge({ status }: Props) {
  return (
    <span className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-xs ${MAP[status]}`}>
      {status}
    </span>
  );
}
