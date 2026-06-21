"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap } from "lucide-react";

export default function MobileTopBar() {
  const pathname = usePathname();

  return (
    <div className="lg:hidden sticky top-0 z-30 bg-bg-panel/95 backdrop-blur-md border-b border-line">
      <div className="px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-violet flex items-center justify-center">
            <Zap size={13} className="text-white fill-white" />
          </span>
          <span className="font-display font-bold text-[14px] text-ink">AI Resume Analyzer</span>
        </Link>
        <div className="flex gap-1 bg-bg-card rounded-full p-1 border border-line">
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-full text-[12px] font-medium ${
              pathname === "/" ? "bg-violet text-white" : "text-ink-soft"
            }`}
          >
            Analyze
          </Link>
          <Link
            href="/history"
            className={`px-3 py-1.5 rounded-full text-[12px] font-medium ${
              pathname === "/history" ? "bg-violet text-white" : "text-ink-soft"
            }`}
          >
            History
          </Link>
        </div>
      </div>
    </div>
  );
}
