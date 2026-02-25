// File: components/ui/Callout.tsx
// Version: 2026.2.001 | Path: C:\Code\loanforge-docs\components\ui\Callout.tsx
// Callout boxes for documentation content
// Powered by skipLogic™ · Edson Technologies

import type { ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb, Shield, Zap } from "lucide-react";

type CalloutType = "tip" | "warning" | "info" | "security" | "skiplogic";

const config: Record<
  CalloutType,
  { icon: typeof Info; border: string; bg: string; iconColor: string; label: string }
> = {
  tip: {
    icon: Lightbulb,
    border: "border-amber-500/30",
    bg: "bg-amber-500/5",
    iconColor: "text-amber-400",
    label: "Tip",
  },
  warning: {
    icon: AlertTriangle,
    border: "border-red-500/30",
    bg: "bg-red-500/5",
    iconColor: "text-red-400",
    label: "Warning",
  },
  info: {
    icon: Info,
    border: "border-blue-500/30",
    bg: "bg-blue-500/5",
    iconColor: "text-blue-400",
    label: "Note",
  },
  security: {
    icon: Shield,
    border: "border-emerald-500/30",
    bg: "bg-emerald-500/5",
    iconColor: "text-emerald-400",
    label: "Security",
  },
  skiplogic: {
    icon: Zap,
    border: "border-amber-500/30",
    bg: "bg-gradient-to-r from-amber-500/5 to-orange-500/5",
    iconColor: "text-amber-400",
    label: "skipLogic™",
  },
};

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}

export function Callout({ type = "info", title, children }: CalloutProps) {
  const { icon: Icon, border, bg, iconColor, label } = config[type];

  return (
    <div
      className={`my-6 rounded-lg border-l-[3px] ${border} ${bg} px-4 py-3.5`}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <Icon className={`w-4 h-4 ${iconColor} shrink-0`} />
        <span
          className={`text-xs font-semibold uppercase tracking-wider ${iconColor}`}
        >
          {title ?? label}
        </span>
      </div>
      <div className="text-sm text-slate-300 leading-relaxed [&>p]:m-0">
        {children}
      </div>
    </div>
  );
}
