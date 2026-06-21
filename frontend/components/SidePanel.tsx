"use client";
import { CheckCircle2, XCircle } from "lucide-react";
import TopMatchRing from "./TopMatchRing";
import ScoreDonut from "./ScoreDonut";

interface Candidate {
  filename: string;
  hybrid_score: number;
  semantic_score: number;
  keyword_score: number;
  llm_score: number;
  matched_skills: string[];
  missing_skills: string[];
}

export default function SidePanel({ results }: { results: Candidate[] }) {
  const top = results[0];
  if (!top) return null;

  // Aggregate unique matched/missing across all candidates for a holistic view
  const allMatched = Array.from(new Set(results.flatMap((r) => r.matched_skills)));
  const allMissing = Array.from(new Set(results.flatMap((r) => r.missing_skills))).filter(
    (s) => !allMatched.includes(s)
  );

  return (
    <div className="space-y-4">
      <TopMatchRing score={top.hybrid_score} label={top.filename} />

      <div className="rounded-2xl bg-bg-card border border-line p-5">
        <p className="text-[11px] font-semibold text-ink-soft uppercase tracking-wide mb-3">
          Score breakdown
        </p>
        <ScoreDonut semantic={top.semantic_score} keyword={top.keyword_score} llm={top.llm_score} />
      </div>

      <div className="rounded-2xl bg-bg-card border border-line p-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] font-semibold text-ok uppercase tracking-wide flex items-center gap-1.5">
            <CheckCircle2 size={13} /> Matched skills
          </p>
          <span className="text-[11px] font-mono font-bold text-ok">{allMatched.length}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {allMatched.length === 0 && <span className="text-[11px] text-ink-faint">None</span>}
          {allMatched.slice(0, 12).map((s) => (
            <span key={s} className="text-[11px] bg-ok-soft text-ok px-2.5 py-1 rounded-full font-medium">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-bg-card border border-line p-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] font-semibold text-bad uppercase tracking-wide flex items-center gap-1.5">
            <XCircle size={13} /> Missing skills
          </p>
          <span className="text-[11px] font-mono font-bold text-bad">{allMissing.length}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {allMissing.length === 0 && <span className="text-[11px] text-ink-faint">Full coverage</span>}
          {allMissing.slice(0, 10).map((s) => (
            <span key={s} className="text-[11px] bg-bad-soft text-bad px-2.5 py-1 rounded-full font-medium">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
