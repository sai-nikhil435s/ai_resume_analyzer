"use client";
import { useEffect, useState } from "react";

const STAGES = [
  "Reading resume contents…",
  "Parsing job requirements…",
  "Comparing skill sets…",
  "Drafting suggestions…",
];

export default function AnalyzingState() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStage((s) => (s < STAGES.length - 1 ? s + 1 : s));
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fade-up">
      <div className="rounded-2xl bg-bg-card border border-line p-5 mb-4 flex items-center gap-3">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-violet" />
        </span>
        <span className="font-mono text-[12px] text-violet tracking-wide">{STAGES[stage]}</span>
      </div>

      <div className="space-y-3">
        <div className="shimmer h-24 rounded-2xl" />
        <div className="shimmer h-24 rounded-2xl" />
      </div>
    </div>
  );
}
