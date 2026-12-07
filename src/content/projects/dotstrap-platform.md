---
title: 'Dotstrap'
summary: 'An AI-native business front desk concept. I designed its architecture and engineering workspace with Claude Code, then paused development before implementing the business logic.'
order: 7
group: 'Product concept'
status: 'Paused'
problem: 'People and businesses want to be reachable without publishing their contact details. Dotstrap gives them a permanent address where an AI front desk meets every visitor, hands over a short brief, and leaves the owner to decide who hears back.'
workflow:
  - 'An engineering constitution and seven Architecture Decision Records, frozen before any code.'
  - 'Two surfaces: web (Next.js SSR) and app (Flutter).'
  - 'Exactly three deployable services: core, ai-gateway and conversation-engine.'
  - 'Shared API and event contracts, design tokens and Terraform infrastructure.'
  - 'CI guardrails: tenant isolation, a transactional outbox for events, and AI calls only through the gateway.'
capabilities:
  - 'Architecture package: constitution, ADR-001 to ADR-007, principles, diagrams and a readiness report'
  - 'Monorepo skeleton for every deployable and shared package'
  - 'Bootstrap, doctor and dev scripts for Bash and PowerShell'
  - 'The public site at dotstrap.com'
note: 'Paused at the engineering-skeleton stage. No business logic was implemented.'
stack: ['Claude Code', 'Next.js', 'Flutter', 'TypeScript', 'Terraform', 'pnpm monorepo']
year: 2026
repo: 'https://github.com/Dotstrap-app/dotstrap-platform'
demo: 'https://dotstrap.com'
demoLabel: 'dotstrap.com'
---

## What I took from it

- **Claude Code is strong at architecture and scaffolding:** ADRs, structure, scripts and CI guardrails came together in days rather than weeks.
- **A frozen architecture makes later decisions easier to check.** If the code and the architecture disagree, the architecture wins and the code is corrected.
- **dotstrap.com lives on** as the live-smoke target for my four automation frameworks.
