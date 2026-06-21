"use client";
import { FileStack, TrendingUp, Award, Clock } from "lucide-react";

interface Candidate {
  hybrid_score: number;
  matched_skills: string[];
}

export default function StatsFooter({
  results,
  jdSkills,
  elapsedSeconds,
}: {
  results: Candidate[];
  jdSkills: string[];
  elapsedSeconds: number;
}) {
  const avgScore = results.length
    ? Math.round(results.reduce((sum, r) => sum + r.hybrid_score, 0) / results.length)
    : 0;

  const topSkills = jdSkills.slice(0, 3).join(", ") || "—";

  const stats = [
    { icon: FileStack, label: "Resumes analyzed", value: `${results.length}`, color: "#8B5CF6" },
    { icon: TrendingUp, label: "Avg. match score", value: `${avgScore}%`, color: "#34D399" },
    { icon: Award, label: "Top skills found", value: topSkills, color: "#FBBF24" },
    { icon: Clock, label: "Analysis time", value: `${elapsedSeconds.toFixed(1)}s`, color: "#38BDF8" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((s) => (
        <div key={s.label} className="rounded-2xl bg-bg-card border border-line p-4 flex items-start gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${s.color}1A` }}
          >
            <s.icon size={16} style={{ color: s.color }} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-ink-faint mb-0.5">{s.label}</p>
            <p className="text-[13.5px] font-bold text-ink truncate">{s.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
