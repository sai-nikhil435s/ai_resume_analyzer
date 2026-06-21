"use client";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";

export default function TopMatchRing({ score, label }: { score: number; label?: string }) {
  const [animated, setAnimated] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setAnimated(score), 150);
    return () => clearTimeout(t);
  }, [score]);

  const color = score >= 75 ? "#34D399" : score >= 50 ? "#FBBF24" : "#FB7185";
  const verdict = score >= 75 ? "Outstanding match" : score >= 50 ? "Decent match" : "Needs work";

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  return (
    <div className="pop-in rounded-3xl bg-gradient-to-br from-violet-soft via-bg-card to-bg-card border-2 border-violet/40 p-6 glow-violet">
      <div className="flex items-center gap-1.5 mb-4">
        <Star size={13} className="text-warn fill-warn" />
        <span className="text-[11px] font-bold text-ink-soft uppercase tracking-wide">Top match</span>
      </div>
      <div className="flex flex-col items-center text-center">
        <div className="relative w-36 h-36 mb-3">
          <svg width="144" height="144" viewBox="0 0 144 144" className="-rotate-90">
            <circle cx="72" cy="72" r={radius} fill="none" stroke="#262C3D" strokeWidth="10" />
            <circle
              cx="72" cy="72" r={radius} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
              strokeDasharray={circumference} strokeDashoffset={offset} className="ring-fill"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display font-extrabold text-[40px] text-ink tabular-nums leading-none">{animated}</span>
            <span className="text-[11px] font-mono text-ink-faint mt-0.5">out of 100</span>
          </div>
        </div>
        <p className="text-[14px] font-bold mb-1" style={{ color }}>{verdict}</p>
        {label && <p className="text-[11px] text-ink-faint font-mono truncate max-w-[200px]">{label}</p>}
      </div>
    </div>
  );
}
