"use client";
import { useEffect, useState } from "react";
import { Trophy, Users } from "lucide-react";

interface TopCandidate {
  filename: string;
  hybrid_score: number;
  semantic_score: number;
  keyword_score: number;
  llm_score: number;
}

export default function HeroScore({ top, count }: { top: TopCandidate; count: number }) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(top.hybrid_score), 200);
    return () => clearTimeout(t);
  }, [top.hybrid_score]);

  const color = top.hybrid_score >= 75 ? "#34D399" : top.hybrid_score >= 50 ? "#FBBF24" : "#FB7185";
  const verdict =
    top.hybrid_score >= 75 ? "Outstanding match" : top.hybrid_score >= 50 ? "Decent match" : "Needs improvement";

  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  return (
    <div className="fade-up relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-soft via-bg-card to-bg-card border border-violet/25 px-8 py-10">
      {/* ambient glow */}
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ backgroundColor: color }}
      />

      <div className="relative flex flex-col md:flex-row items-center md:items-stretch gap-8">
        {/* Big ring */}
        <div className="relative w-[180px] h-[180px] flex-shrink-0 mx-auto md:mx-0">
          <svg width="180" height="180" viewBox="0 0 180 180" className="-rotate-90">
            <circle cx="90" cy="90" r={radius} fill="none" stroke="#262C3D" strokeWidth="14" />
            <circle
              cx="90" cy="90" r={radius} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round"
              strokeDasharray={circumference} strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.16,1,0.3,1)" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display font-extrabold text-[52px] text-ink tabular-nums leading-none">
              {animated}
            </span>
            <span className="text-[12px] font-mono text-ink-faint mt-0.5">/ 100</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-center text-center md:text-left">
          <span
            className="inline-flex items-center gap-1.5 self-center md:self-start text-[12.5px] font-bold px-3.5 py-1.5 rounded-full mb-3 w-fit"
            style={{ color, backgroundColor: `${color}1F` }}
          >
            <Trophy size={14} /> {verdict}
          </span>
          <h2 className="font-display font-extrabold text-[24px] text-ink mb-1.5 truncate">
            {top.filename}
          </h2>
          <p className="text-[13.5px] text-ink-soft mb-5 flex items-center justify-center md:justify-start gap-1.5">
            <Users size={14} className="text-ink-faint" />
            Top candidate out of {count} resume{count !== 1 ? "s" : ""} analyzed
          </p>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto md:mx-0">
            <div className="bg-bg-raised/60 rounded-xl px-3 py-2.5 text-center md:text-left">
              <p className="text-[10px] font-semibold text-ink-faint uppercase tracking-wide mb-0.5">Semantic</p>
              <p className="text-[16px] font-display font-bold text-violet">{top.semantic_score}</p>
            </div>
            <div className="bg-bg-raised/60 rounded-xl px-3 py-2.5 text-center md:text-left">
              <p className="text-[10px] font-semibold text-ink-faint uppercase tracking-wide mb-0.5">Keyword</p>
              <p className="text-[16px] font-display font-bold text-cyan">{top.keyword_score}</p>
            </div>
            <div className="bg-bg-raised/60 rounded-xl px-3 py-2.5 text-center md:text-left">
              <p className="text-[10px] font-semibold text-ink-faint uppercase tracking-wide mb-0.5">AI score</p>
              <p className="text-[16px] font-display font-bold text-warn">{top.llm_score}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
