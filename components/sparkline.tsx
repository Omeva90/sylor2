"use client";

type Props = {
  points?: number[]; // 0..100 range recommended
};

export function Sparkline({ points = [12, 18, 15, 22, 19, 27, 30, 26, 33, 40, 38, 44, 48, 52] }: Props) {
  const width = 560;
  const height = 96;
  const pad = 8;

  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const range = Math.max(max - min, 1);

  const step = (width - pad * 2) / (points.length - 1);
  const d = points
    .map((v, i) => {
      const x = pad + i * step;
      const y = height - pad - ((v - min) / range) * (height - pad * 2);
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="w-full rounded-xl bg-black/20 p-3">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-24 w-full"
        preserveAspectRatio="none"
        aria-label="Sparkline"
      >
        <path d={d} fill="none" stroke="currentColor" strokeWidth="2" className="opacity-80" />
        {/* subtle gradient fill under the line */}
        <defs>
          <linearGradient id="sylor-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`${d} L ${width - pad} ${height - pad} L ${pad} ${height - pad} Z`}
          fill="url(#sylor-grad)"
          className="opacity-50"
        />
      </svg>
    </div>
  );
}
