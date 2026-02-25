// File: app/docs/layout.tsx
// Version: 2026.2.001 | Path: C:\Code\loanforge-docs\app\docs\layout.tsx
// Documentation layout with sidebar navigation
// Powered by skipLogic™ · Edson Technologies

import type { ReactNode } from "react";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { source } from "@/lib/source";
import { Zap } from "lucide-react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.pageTree}
      nav={{
        title: (
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-md shadow-amber-500/20">
              <Zap className="w-3.5 h-3.5 text-slate-950" strokeWidth={2.5} />
            </div>
            <span className="font-[family-name:var(--font-outfit)] font-bold text-white tracking-tight">
              LoanForge
            </span>
            <span className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">
              Docs
            </span>
          </div>
        ),
        url: "/",
      }}
      sidebar={{
        banner: (
          <div className="px-3 py-2 mb-2 rounded-lg border border-amber-500/10 bg-amber-500/5 text-xs text-amber-400/80">
            <span className="font-semibold text-amber-400">skipLogic™</span>{" "}
            discovery engine documentation
          </div>
        ),
        footer: (
          <div className="px-3 py-3 border-t border-slate-800/50 text-[10px] text-slate-600 flex items-center justify-between">
            <span>© {new Date().getFullYear()} Edson Technologies</span>
            <a
              href="https://skiplogic.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500/60 hover:text-amber-500 transition-colors"
            >
              skipLogic™
            </a>
          </div>
        ),
      }}
      links={[
        {
          text: "LoanForge",
          url: "https://loanforge.io",
          active: "none",
        },
        {
          text: "skipLogic™",
          url: "https://skiplogic.ai",
          active: "none",
        },
      ]}
    >
      {children}
    </DocsLayout>
  );
}
