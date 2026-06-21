"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, FilePlus2, History, Zap } from "lucide-react";

const NAV = [
  { href: "/", label: "Analyze", icon: FilePlus2 },
  { href: "/history", label: "History", icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[230px] flex-shrink-0 border-r border-line bg-bg-panel min-h-screen px-4 py-6 hidden lg:flex lg:flex-col">
      <Link href="/" className="flex items-center gap-2.5 px-2 mb-8">
        <span className="w-8 h-8 rounded-lg bg-violet flex items-center justify-center flex-shrink-0">
          <Zap size={15} className="text-white fill-white" />
        </span>
        <span className="font-display font-bold text-[15px] text-ink leading-tight">
          AI Resume<br />Analyzer
        </span>
      </Link>

      <nav className="flex flex-col gap-1">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-colors ${
                active
                  ? "bg-violet-soft text-violet border border-violet/30"
                  : "text-ink-soft hover:bg-bg-card hover:text-ink"
              }`}
            >
              <item.icon size={17} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-2 pt-6 border-t border-line">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-ok animate-pulse" />
          <span className="text-[11px] font-semibold text-ink-soft">Live · Groq + embeddings</span>
        </div>
        <p className="text-[10.5px] text-ink-faint leading-relaxed">
          Free hybrid AI scoring — no API costs to run.
        </p>
      </div>
    </aside>
  );
}
