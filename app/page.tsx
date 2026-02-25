// File: app/page.tsx
// Version: 2026.2.002 | Path: C:\Code\loanforge-docs\app\page.tsx
// Landing page — LoanForge Documentation Platform
// Powered by skipLogic™ · Edson Technologies

import Link from "next/link";
import {
  Zap,
  Users,
  Shield,
  Wrench,
  BookOpen,
  ArrowRight,
  Search,
  HardHat,
  FileText,
  LayoutDashboard,
  Workflow,
  Briefcase,
  Settings,
  Brain,
  Server,
  Plug,
  Store,
  ShieldCheck,
} from "lucide-react";

const sections = [
  {
    icon: BookOpen,
    title: "Getting Started",
    description: "Tenant setup, user provisioning, your first loan walkthrough",
    href: "/docs/getting-started",
    accent: "from-amber-500/20 to-amber-600/5",
    iconColor: "text-amber-400",
  },
  {
    icon: Users,
    title: "Borrower Workflows",
    description: "Discovery flow, applications, document uploads, signatures, fast-track",
    href: "/docs/borrower-workflows",
    accent: "from-blue-500/20 to-blue-600/5",
    iconColor: "text-blue-400",
  },
  {
    icon: Briefcase,
    title: "Loan Officer Workflows",
    description: "Dashboard, pipeline, conditions, scoring, document review",
    href: "/docs/loan-officer-workflows",
    accent: "from-cyan-500/20 to-cyan-600/5",
    iconColor: "text-cyan-400",
  },
  {
    icon: HardHat,
    title: "Construction Management",
    description: "Milestones, draws, inspections, budget, change orders, permits",
    href: "/docs/construction-management",
    accent: "from-orange-500/20 to-orange-600/5",
    iconColor: "text-orange-400",
  },
  {
    icon: Settings,
    title: "Admin Configuration",
    description: "Tenant settings, user management, fees, reports, automation rules",
    href: "/docs/admin-configuration",
    accent: "from-emerald-500/20 to-emerald-600/5",
    iconColor: "text-emerald-400",
  },
  {
    icon: Zap,
    title: "skipLogic\u2122 Engine",
    description: "Questions, routing, rates, thresholds, needs lists, field policies",
    href: "/docs/skiplogic-engine",
    accent: "from-yellow-500/20 to-yellow-600/5",
    iconColor: "text-yellow-400",
  },
  {
    icon: FileText,
    title: "Document Management",
    description: "Templates, generation, AI classification, verification, admin",
    href: "/docs/document-management",
    accent: "from-violet-500/20 to-violet-600/5",
    iconColor: "text-violet-400",
  },
  {
    icon: Store,
    title: "Marketplace",
    description: "Browse, install, manage, and publish skipLogic\u2122 rule packs",
    href: "/docs/marketplace",
    accent: "from-pink-500/20 to-pink-600/5",
    iconColor: "text-pink-400",
  },
  {
    icon: Brain,
    title: "AI Intelligence",
    description: "Document AI, program prediction, pre-qualification, underwriting assist",
    href: "/docs/ai-intelligence",
    accent: "from-indigo-500/20 to-indigo-600/5",
    iconColor: "text-indigo-400",
  },
  {
    icon: Server,
    title: "Platform Operations",
    description: "Multi-tenant management, onboarding, analytics, billing, monitoring",
    href: "/docs/platform-operations",
    accent: "from-slate-500/20 to-slate-600/5",
    iconColor: "text-slate-300",
  },
  {
    icon: Plug,
    title: "Integrations",
    description: "Azure services, Entra ID, Communication Services, Maps, Blob Storage",
    href: "/docs/integrations",
    accent: "from-teal-500/20 to-teal-600/5",
    iconColor: "text-teal-400",
  },
  {
    icon: ShieldCheck,
    title: "Security & Compliance",
    description: "Security architecture, RBAC, encryption, audit logging, data isolation",
    href: "/docs/security-compliance",
    accent: "from-red-500/20 to-red-600/5",
    iconColor: "text-red-400",
  },
  {
    icon: Wrench,
    title: "Tools & Utilities",
    description: "Intake questionnaire builder and specialized utility tools",
    href: "/docs/tools",
    accent: "from-lime-500/20 to-lime-600/5",
    iconColor: "text-lime-400",
  },
  {
    icon: LayoutDashboard,
    title: "Reference",
    description: "API docs, glossary, troubleshooting, changelog, keyboard shortcuts",
    href: "/docs/reference",
    accent: "from-rose-500/20 to-rose-600/5",
    iconColor: "text-rose-400",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Top nav */}
      <nav className="fixed top-0 inset-x-0 z-40 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/30 transition-shadow">
              <Zap className="w-4 h-4 text-slate-950" strokeWidth={2.5} />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-[family-name:var(--font-outfit)] text-lg font-bold text-white tracking-tight">
                LoanForge
              </span>
              <span className="text-xs font-medium text-slate-500 tracking-wide uppercase">
                Docs
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/docs"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              Documentation
            </Link>
            <a
              href="https://loanforge.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              loanforge.io
            </a>
            <a
              href="https://skiplogic.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-amber-500 hover:text-amber-400 transition-colors font-medium"
            >
              skipLogic™
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative pt-16">
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-radial from-amber-500/[0.07] via-transparent to-transparent blur-3xl" />
          <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-gradient-radial from-blue-500/[0.04] via-transparent to-transparent blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16">
          <div className="flex justify-center mb-8 lf-animate-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-400 text-xs font-medium tracking-wide">
              <Zap className="w-3 h-3" />
              Powered by skipLogic™
            </div>
          </div>

          <h1
            className="text-center font-[family-name:var(--font-outfit)] text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] lf-animate-in"
            style={{ animationDelay: "0.05s" }}
          >
            LoanForge
            <br />
            <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              Documentation
            </span>
          </h1>

          <p
            className="mt-6 text-center text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed lf-animate-in"
            style={{ animationDelay: "0.1s" }}
          >
            Everything you need to master the LoanForge lending platform.
            <br className="hidden sm:block" />
            From first discovery to funded deal.
          </p>

          <div
            className="mt-10 max-w-xl mx-auto lf-animate-in"
            style={{ animationDelay: "0.15s" }}
          >
            <Link
              href="/docs"
              className="group flex items-center gap-3 px-5 py-3.5 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900 transition-all"
            >
              <Search className="w-4 h-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
              <span className="text-slate-500 group-hover:text-slate-400 transition-colors text-sm">
                Search documentation…
              </span>
              <kbd className="ml-auto hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium text-slate-600 bg-slate-800 rounded border border-slate-700">
                ⌘K
              </kbd>
            </Link>
          </div>

          <div
            className="mt-8 flex justify-center gap-4 lf-animate-in"
            style={{ animationDelay: "0.2s" }}
          >
            <Link
              href="/docs/getting-started"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-semibold transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/docs/borrower-workflows"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-slate-700 hover:border-slate-600 bg-slate-900/50 hover:bg-slate-800/50 text-sm font-medium text-slate-300 transition-all"
            >
              <Workflow className="w-4 h-4" />
              Borrower Workflows
            </Link>
          </div>
        </div>

        {/* Section cards — 4-column grid for 14 sections */}
        <div className="relative max-w-7xl mx-auto px-6 pb-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {sections.map((section, i) => (
              <Link
                key={section.href}
                href={section.href}
                className="group relative p-5 rounded-xl border border-slate-800/60 bg-slate-900/30 hover:border-slate-700 hover:bg-slate-900/50 transition-all lf-animate-in"
                style={{ animationDelay: `${0.25 + i * 0.04}s` }}
              >
                <div
                  className={`absolute inset-0 rounded-xl bg-gradient-to-br ${section.accent} opacity-0 group-hover:opacity-100 transition-opacity`}
                />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="w-9 h-9 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center group-hover:border-slate-600 transition-colors">
                      <section.icon className={`w-[18px] h-[18px] ${section.iconColor}`} />
                    </div>
                    <h2 className="font-[family-name:var(--font-outfit)] text-sm font-semibold text-white">
                      {section.title}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {section.description}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-500 group-hover:text-amber-500 transition-colors">
                    Explore
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-800/50 py-8">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span>© {new Date().getFullYear()} Edson Technologies</span>
              <span>·</span>
              <span>Building the future of lending technology</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              Powered by
              <a
                href="https://skiplogic.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-500 hover:text-amber-400 font-medium transition-colors"
              >
                skipLogic™
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
