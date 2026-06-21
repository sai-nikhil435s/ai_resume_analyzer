"use client";

interface Candidate {
  rank: number;
  filename: string;
  hybrid_score: number;
  semantic_score: number;
  keyword_score: number;
  llm_score: number;
  matched_skills: string[];
  missing_skills: string[];
}

export default function ComparisonTable({ candidates }: { candidates: Candidate[] }) {
  return (
    <div className="rounded-2xl bg-bg-card border border-line overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-bg-raised border-b border-line">
              {["Rank", "Resume", "Overall", "Semantic", "Keyword", "AI score", "Matched", "Missing"].map((h) => (
                <th key={h} className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-wide text-ink-faint whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {candidates.map((c) => (
              <tr key={c.filename} className="border-b border-line last:border-0 hover:bg-bg-raised/60 transition-colors">
                <td className="px-4 py-3 text-[12.5px] font-mono text-ink-faint">{c.rank}</td>
                <td className="px-4 py-3 text-[12.5px] text-ink max-w-[160px] truncate font-medium">{c.filename}</td>
                <td className="px-4 py-3 text-[13px] font-mono font-bold text-violet">{c.hybrid_score}</td>
                <td className="px-4 py-3 text-[12.5px] font-mono text-ink-soft">{c.semantic_score}</td>
                <td className="px-4 py-3 text-[12.5px] font-mono text-ink-soft">{c.keyword_score}</td>
                <td className="px-4 py-3 text-[12.5px] font-mono text-ink-soft">{c.llm_score}</td>
                <td className="px-4 py-3 text-[12.5px] font-mono text-ok font-semibold">{c.matched_skills.length}</td>
                <td className="px-4 py-3 text-[12.5px] font-mono text-bad font-semibold">{c.missing_skills.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
