"use client";
import { useState } from "react";
import { ChevronDown, Star, CheckCircle2, XCircle, Sparkles, Lightbulb, Crown } from "lucide-react";

interface Candidate {
  rank: number;
  filename: string;
  hybrid_score: number;
  semantic_score: number;
  keyword_score: number;
  llm_score: number;
  matched_skills: string[];
  missing_skills: string[];
  extra_skills: string[];
  strengths: string[];
  gaps: string[];
  recommendation: string;
  improvement_tips: string[];
}

function scoreColor(score: number) {
  return score >= 75 ? "#34D399" : score >= 50 ? "#FBBF24" : "#FB7185";
}

export default function CandidateCard({ candidate, delay }: { candidate: Candidate; delay: number }) {
  const [open, setOpen] = useState(candidate.rank === 1);
  const color = scoreColor(candidate.hybrid_score);
  const isTop = candidate.rank === 1;

  return (
    <div
      className={`pop-in rounded-3xl overflow-hidden transition-all ${
        isTop
          ? "bg-gradient-to-br from-violet-soft via-bg-card to-bg-card border-2 border-violet/50 glow-violet"
          : "bg-bg-card border border-line"
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <button onClick={() => setOpen(!open)} className="w-full flex items-center gap-5 px-6 py-5 text-left">
        {/* Rank */}
        <div className="flex flex-col items-center gap-1 flex-shrink-0 w-9">
          {isTop ? (
            <Crown size={20} className="text-warn fill-warn" />
          ) : (
            <span className="w-7 h-7 rounded-full bg-bg-raised border border-line flex items-center justify-center font-mono text-[12px] font-bold text-ink-soft">
              {candidate.rank}
            </span>
          )}
        </div>

        {/* Dominant score */}
        <div className="flex flex-col items-center justify-center flex-shrink-0 w-[88px]">
          <span
            className="font-display font-extrabold tabular-nums leading-none"
            style={{ color, fontSize: isTop ? "44px" : "34px" }}
          >
            {Math.round(candidate.hybrid_score)}
          </span>
          <span className="text-[10px] font-mono text-ink-faint mt-0.5">/ 100</span>
        </div>

        {/* Identity */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <p className={`font-bold text-ink truncate ${isTop ? "text-[17px]" : "text-[14.5px]"}`}>
              {candidate.filename}
            </p>
            {isTop && (
              <span className="inline-flex items-center gap-1 text-[10.5px] font-bold bg-warn/15 text-warn px-2.5 py-0.5 rounded-full flex-shrink-0">
                <Star size={10} className="fill-warn" /> Best match
              </span>
            )}
          </div>
          <p className="text-[12px] text-ink-faint mb-1.5">
            {candidate.matched_skills.length} skills matched · {candidate.missing_skills.length} missing
          </p>
          {candidate.recommendation && (
            <p className={`text-ink-soft leading-relaxed max-w-2xl ${isTop ? "text-[13px]" : "text-[12px]"} line-clamp-2`}>
              {candidate.recommendation}
            </p>
          )}
        </div>

        <ChevronDown size={20} className={`text-ink-faint flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {/* Mini stat strip */}
      <div className="flex items-center gap-6 px-6 pb-4 -mt-1">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-violet" />
          <span className="text-[11px] text-ink-faint">Semantic</span>
          <span className="text-[11.5px] font-mono font-bold text-ink">{candidate.semantic_score}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
          <span className="text-[11px] text-ink-faint">Keywords</span>
          <span className="text-[11.5px] font-mono font-bold text-ink">{candidate.keyword_score}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-warn" />
          <span className="text-[11px] text-ink-faint">AI score</span>
          <span className="text-[11.5px] font-mono font-bold text-ink">{candidate.llm_score}</span>
        </div>
      </div>

      {open && (
        <div className="px-6 pb-6 pt-2 border-t border-line/60 space-y-4">
          <div className="grid md:grid-cols-3 gap-3 pt-4">
            <div>
              <p className="text-[11px] font-bold text-ok uppercase tracking-wide mb-2 flex items-center gap-1">
                <CheckCircle2 size={13} /> Matched
              </p>
              <div className="flex flex-wrap gap-1.5">
                {candidate.matched_skills.length === 0 && <span className="text-[11px] text-ink-faint">None</span>}
                {candidate.matched_skills.map((s) => (
                  <span key={s} className="text-[11px] bg-ok-soft text-ok px-2.5 py-1 rounded-full font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold text-bad uppercase tracking-wide mb-2 flex items-center gap-1">
                <XCircle size={13} /> Missing
              </p>
              <div className="flex flex-wrap gap-1.5">
                {candidate.missing_skills.length === 0 && (
                  <span className="text-[11px] text-ink-faint">Full coverage</span>
                )}
                {candidate.missing_skills.map((s) => (
                  <span key={s} className="text-[11px] bg-bad-soft text-bad px-2.5 py-1 rounded-full font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold text-violet uppercase tracking-wide mb-2 flex items-center gap-1">
                <Sparkles size={13} /> Bonus
              </p>
              <div className="flex flex-wrap gap-1.5">
                {candidate.extra_skills.length === 0 && <span className="text-[11px] text-ink-faint">None</span>}
                {candidate.extra_skills.slice(0, 8).map((s) => (
                  <span key={s} className="text-[11px] bg-violet-soft text-violet px-2.5 py-1 rounded-full font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {(candidate.strengths.length > 0 || candidate.gaps.length > 0) && (
            <div className="grid md:grid-cols-2 gap-3">
              {candidate.strengths.length > 0 && (
                <div className="bg-ok-soft/50 rounded-xl p-3.5">
                  <p className="text-[10.5px] font-bold text-ok uppercase tracking-wide mb-2">Strengths</p>
                  <ul className="space-y-1.5">
                    {candidate.strengths.map((s, i) => (
                      <li key={i} className="text-[12px] text-ink-soft leading-relaxed flex gap-1.5">
                        <span className="text-ok mt-1 text-[8px] flex-shrink-0">●</span>{s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {candidate.gaps.length > 0 && (
                <div className="bg-bad-soft/50 rounded-xl p-3.5">
                  <p className="text-[10.5px] font-bold text-bad uppercase tracking-wide mb-2">Gaps</p>
                  <ul className="space-y-1.5">
                    {candidate.gaps.map((g, i) => (
                      <li key={i} className="text-[12px] text-ink-soft leading-relaxed flex gap-1.5">
                        <span className="text-bad mt-1 text-[8px] flex-shrink-0">●</span>{g}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {candidate.improvement_tips.length > 0 && (
            <div className="bg-warn-soft/50 rounded-xl p-3.5">
              <p className="text-[10.5px] font-bold text-warn uppercase tracking-wide mb-2 flex items-center gap-1">
                <Lightbulb size={12} /> Improvement tips
              </p>
              <ul className="space-y-1.5">
                {candidate.improvement_tips.map((t, i) => (
                  <li key={i} className="text-[12px] text-ink-soft leading-relaxed flex gap-1.5">
                    <span className="text-warn mt-1 text-[8px] flex-shrink-0">→</span>{t}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
