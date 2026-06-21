"use client";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Sparkles, Loader2, Trophy, ListChecks } from "lucide-react";
import MultiUploadZone from "@/components/MultiUploadZone";
import AnalyzingState from "@/components/AnalyzingState";
import CandidateCard from "@/components/CandidateCard";
import ComparisonTable from "@/components/ComparisonTable";
import SidePanel from "@/components/SidePanel";
import StatsFooter from "@/components/StatsFooter";
import HeroScore from "@/components/HeroScore";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface RankResponse {
  jd_skills: string[];
  results: any[];
}

export default function HomePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<RankResponse | null>(null);
  const [elapsed, setElapsed] = useState(0);

  const handleRank = async () => {
    if (files.length === 0) return toast.error("Upload at least one resume");
    if (!jd.trim() || jd.trim().length < 50)
      return toast.error("Paste a fuller job description (50+ characters)");

    setLoading(true);
    setData(null);
    const startTime = performance.now();

    const formData = new FormData();
    files.forEach((f) => formData.append("resumes", f));
    formData.append("job_description", jd);

    try {
      const res = await axios.post(`${API_URL}/api/rank`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setData(res.data);
      setElapsed((performance.now() - startTime) / 1000);
      toast.success(`Ranked ${res.data.results.length} resume${res.data.results.length > 1 ? "s" : ""}`);
    } catch (err: any) {
      toast.error(err?.response?.data?.detail || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // ── Empty state: input is the hero, full width, centered ──
  if (!data && !loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-14">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 bg-violet-soft text-violet text-[11.5px] font-semibold px-3 py-1.5 rounded-full mb-5">
            <Sparkles size={12} /> AI recruiter dashboard
          </span>
          <h1 className="font-display font-extrabold text-[34px] leading-[1.1] text-ink mb-3">
            Find the perfect match
          </h1>
          <p className="text-ink-soft text-[15px] max-w-md mx-auto">
            Upload resumes, paste a job description, and get a calibrated AI ranking in seconds.
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl bg-bg-card border border-line p-6">
            <p className="text-[11px] font-semibold text-ink-soft uppercase tracking-wide mb-3">
              Resumes <span className="text-ink-faint normal-case font-normal">(up to 8)</span>
            </p>
            <MultiUploadZone files={files} onFiles={setFiles} />
          </div>

          <div className="rounded-2xl bg-bg-card border border-line p-6">
            <p className="text-[11px] font-semibold text-ink-soft uppercase tracking-wide mb-3">
              Job description
            </p>
            <textarea
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              placeholder="Paste the full job posting here…"
              rows={7}
              className="w-full bg-bg-raised border border-line rounded-xl p-3.5 text-[13.5px] text-ink placeholder-ink-faint resize-none focus:outline-none focus:border-violet/60 transition-colors leading-relaxed"
            />
            <div className="flex justify-between mt-1.5">
              <span className="font-mono text-[10px] text-ink-faint">{jd.trim().length} chars</span>
              {jd.trim().length > 0 && jd.trim().length < 50 && (
                <span className="font-mono text-[10px] text-bad">min 50</span>
              )}
            </div>
          </div>

          <button
            onClick={handleRank}
            className="w-full bg-violet hover:bg-violet-dim text-white font-display font-bold text-[15px] py-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <Sparkles size={17} />
            {files.length > 1 ? "Rank resumes" : "Run analysis"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      {loading && (
        <div className="max-w-3xl mx-auto py-10">
          <AnalyzingState />
        </div>
      )}

      {data && !loading && (
        <div className="space-y-6">
          {/* HERO — the score dominates */}
          <HeroScore top={data.results[0]} count={data.results.length} />

          <div className="grid lg:grid-cols-[1fr_320px] gap-6">
            <div className="space-y-5 min-w-0">
              {data.jd_skills.length > 0 && (
                <div className="fade-up rounded-2xl bg-bg-card border border-line p-5">
                  <p className="text-[11px] font-semibold text-ink-soft uppercase tracking-wide mb-3 flex items-center gap-1.5">
                    <ListChecks size={13} className="text-warn" /> Skills detected in job description
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {data.jd_skills.map((s) => (
                      <span key={s} className="text-[11px] bg-bg-raised border border-line text-ink-soft px-2.5 py-1 rounded-full font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-[11px] font-semibold text-ink-soft uppercase tracking-wide mb-3 flex items-center gap-1.5">
                  <Trophy size={13} className="text-warn" /> Ranked candidates
                </p>
                <div className="space-y-3">
                  {data.results.map((c, i) => (
                    <CandidateCard key={c.filename + i} candidate={c} delay={i * 60} />
                  ))}
                </div>
              </div>

              {data.results.length > 1 && (
                <div>
                  <p className="text-[11px] font-semibold text-ink-soft uppercase tracking-wide mb-3">
                    Quick comparison
                  </p>
                  <ComparisonTable candidates={data.results} />
                </div>
              )}

              <StatsFooter results={data.results} jdSkills={data.jd_skills} elapsedSeconds={elapsed} />

              <button
                onClick={() => { setData(null); setFiles([]); setJd(""); }}
                className="text-[12.5px] text-ink-faint hover:text-violet transition-colors font-medium"
              >
                ← Start a new analysis
              </button>
            </div>

            <div className="lg:sticky lg:top-8 lg:self-start">
              <SidePanel results={data.results} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
