"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { History, Clock, Inbox, Trash2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface HistoryItem {
  id: number;
  resume_filename: string;
  job_title: string;
  match_score: number;
  summary: string;
  matched_skills: string[];
  missing_skills: string[];
  created_at: string;
}

function ScoreTag({ score }: { score: number }) {
  const color = score >= 75 ? "#34D399" : score >= 50 ? "#FBBF24" : "#FB7185";
  const bg = score >= 75 ? "#102B22" : score >= 50 ? "#2E2410" : "#2E1620";
  return (
    <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full" style={{ color, backgroundColor: bg }}>
      {score}
    </span>
  );
}

export default function HistoryPage() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/history`);
      setItems(res.data);
    } catch {
      toast.error("Could not load history");
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/api/history/${id}`);
      setItems((prev) => prev.filter((i) => i.id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="mb-8">
        <p className="text-[11px] font-semibold text-violet uppercase tracking-wide mb-2 flex items-center gap-1.5">
          <History size={13} /> Past runs
        </p>
        <h1 className="font-display font-extrabold text-[26px] text-ink">Analysis history</h1>
      </div>

      {loading && (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="shimmer h-24 rounded-2xl" />
          ))}
        </div>
      )}

      {!loading && items.length === 0 && (
        <div className="rounded-2xl border border-dashed border-line flex flex-col items-center justify-center text-center px-8 py-20">
          <Inbox size={26} className="text-ink-faint mb-3" />
          <p className="text-ink-faint text-[13px]">No analyses yet — run one from the Analyze tab.</p>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="space-y-3">
          {items.map((item, i) => (
            <div
              key={item.id}
              className="fade-up rounded-2xl bg-bg-card border border-line p-5 hover:border-violet/30 transition-colors"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <h2 className="font-display font-bold text-[14.5px] text-ink truncate">{item.job_title}</h2>
                    <ScoreTag score={item.match_score} />
                  </div>
                  <p className="text-[11px] text-ink-faint font-mono mb-2.5 flex items-center gap-1.5">
                    <Clock size={11} /> {new Date(item.created_at).toLocaleDateString()} · {item.resume_filename}
                  </p>
                  <p className="text-[12.5px] text-ink-soft leading-relaxed line-clamp-2 mb-3">{item.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.matched_skills.slice(0, 5).map((s) => (
                      <span key={s} className="text-[11px] bg-ok-soft text-ok px-2.5 py-1 rounded-full font-medium">
                        {s}
                      </span>
                    ))}
                    {item.missing_skills.slice(0, 3).map((s) => (
                      <span key={s} className="text-[11px] bg-bad-soft text-bad px-2.5 py-1 rounded-full font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => deleteItem(item.id)}
                  className="text-ink-faint hover:text-bad hover:bg-bad-soft transition-colors p-2 rounded-lg flex-shrink-0"
                  aria-label="Delete analysis"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
