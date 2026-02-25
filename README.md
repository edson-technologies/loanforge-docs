# LoanForge Documentation

> **Version:** 2026.2.2
> **Platform:** [docs.loanforge.io](https://docs.loanforge.io)
> **Framework:** [Fumadocs](https://fumadocs.vercel.app) + Next.js 16

Complete operational documentation for the LoanForge lending platform. Powered by skipLogic™.

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Content Structure

All documentation lives in `content/docs/` as `.mdx` files with YAML frontmatter:

```
content/docs/
├── meta.json                    # Top-level sidebar ordering
├── getting-started/             # 5 docs — Onboarding & first steps
├── borrower-workflows/          # 13 docs — Apply app (borrower-facing)
├── loan-officer-workflows/      # 14 docs — Portal (LO operations)
├── construction-management/     # 8 docs — Construction loan lifecycle
├── admin-configuration/         # 9 docs — Tenant admin screens
├── skiplogic-engine/            # 8 docs — Discovery engine config
├── document-management/         # 7 docs — Doc lifecycle & templates
├── marketplace/                 # 4 docs — Rule pack marketplace
├── ai-intelligence/             # 12 docs — AI features & config
├── platform-operations/         # 7 docs — Super-admin operations
├── integrations/                # 7 docs — Azure service configs
├── security-compliance/         # 7 docs — Security architecture
├── tools/                       # 2 docs — Utility tools
└── reference/                   # 5 docs — API, glossary, changelog
```

**Total: 108 content pages + 14 section index pages = 122 .mdx files**

## Adding New Docs

1. Create `content/docs/{section}/{slug}.mdx` with frontmatter:
```mdx
---
title: "Page Title"
description: "Brief description for SEO and sidebar"
---

Your content here...
```

2. Add the slug to the section's `meta.json` → `pages` array to control sidebar order.

## Custom MDX Components

Available in all docs pages:

- `<Callout type="tip|warning|info|security|skiplogic">` — Styled callout boxes
- `<StepList>` / `<Step title="...">` — Numbered step-by-step workflows

## AI Chat Widget

The embedded documentation assistant uses Azure OpenAI. Configure via environment variables (see `.env.example`). Gracefully falls back to "browse the docs" when not configured.

## Environment Variables

Copy `.env.example` to `.env.local` for local development. For production, configure in your hosting provider.

## Deployment

Auto-deploys via Vercel (or Azure Static Web Apps) on push to `main`.

## Repository

- **Daily dev:** `ledson400/loanforge-docs` (private)
- **Milestone publish:** `edsontechnologies/loanforge-docs` (public)

---

© Edson Technologies · Powered by skipLogic™
