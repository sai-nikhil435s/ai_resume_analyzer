"use client";

interface Segment {
  label: string;
  value: number;
  color: string;
}

export default function ScoreDonut({
  semantic,
  keyword,
  llm,
}: {
  semantic: number;
  keyword: number;
  llm: number;
}) {
  // Weighted contribution to overall score (40/20/40), shown as donut proportions
  const segments: Segment[] = [
    { label: "Semantic similarity", value: 40, color: "#8B5CF6" },
    { label: "Keyword overlap", value: 20, color: "#38BDF8" },
    { label: "AI recruiter score", value: 40, color: "#FBBF24" },
  ];

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <svg width="96" height="96" viewBox="0 0 96 96" className="-rotate-90 flex-shrink-0">
          <circle cx="48" cy="48" r={radius} fill="none" stroke="#1B2130" strokeWidth="12" />
          {segments.map((seg) => {
            const dash = (seg.value / 100) * circumference;
            const offset = circumference - dash;
            const rotation = (cumulative / 100) * 360;
            cumulative += seg.value;
            return (
              <circle
                key={seg.label}
                cx="48"
                cy="48"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{ transform: `rotate(${rotation}deg)`, transformOrigin: "48px 48px" }}
              />
            );
          })}
        </svg>

        <div className="flex-1 space-y-2">
          {segments.map((seg, i) => {
            const scoreValue = i === 0 ? semantic : i === 1 ? keyword : llm;
            return (
              <div key={seg.label} className="flex items-center gap-2 text-[11.5px]">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: seg.color }} />
                <span className="text-ink-soft flex-1 truncate">{seg.label}</span>
                <span className="font-mono font-semibold text-ink">{Math.round(scoreValue)}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
