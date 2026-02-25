// File: components/ui/StepList.tsx
// Version: 2026.2.001 | Path: C:\Code\loanforge-docs\components\ui\StepList.tsx
// Step-by-step workflow component for documentation
// Powered by skipLogic™ · Edson Technologies

import type { ReactNode } from "react";

interface StepProps {
  title: string;
  children: ReactNode;
}

export function Step({ title, children }: StepProps) {
  return (
    <div className="relative pl-10 pb-8 last:pb-0 group">
      {/* Connector line */}
      <div className="absolute left-[15px] top-8 bottom-0 w-px bg-slate-800 group-last:hidden" />

      {/* Step number circle */}
      <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-amber-400 font-[family-name:var(--font-outfit)]">
        <span className="step-number" />
      </div>

      <h4 className="text-sm font-semibold text-white font-[family-name:var(--font-outfit)] mb-1.5 pt-1">
        {title}
      </h4>
      <div className="text-sm text-slate-400 leading-relaxed [&>p]:m-0">
        {children}
      </div>
    </div>
  );
}

interface StepListProps {
  children: ReactNode;
}

export function StepList({ children }: StepListProps) {
  return (
    <div className="my-6 [counter-reset:step] [&_.step-number]:before:content-[counter(step)] [&>div]:[counter-increment:step]">
      {children}
    </div>
  );
}
