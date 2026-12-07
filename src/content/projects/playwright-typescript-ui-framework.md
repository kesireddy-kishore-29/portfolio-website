---
title: 'Playwright UI Automation Framework'
summary: 'A production-style UI framework with end-to-end, hybrid, mocked-state, visual, accessibility and performance tests, failure triage and governed self-healing.'
order: 2
group: 'Automation frameworks'
problem: 'UI suites drift into flaky tests that are hard to trace back to features, and failures often arrive without the evidence needed to fix them.'
workflow:
  - 'Every test carries a feature ID. A test without one fails CI.'
  - 'Suites run on every pull request and nightly: end-to-end, hybrid, mocked states, visual, accessibility and performance.'
  - 'When a test fails, triage reads the DOM at the moment of failure.'
  - 'Governed self-healing proposes one verified fix on a branch. A person decides whether to merge it.'
capabilities:
  - 'End-to-end, hybrid (API-seeded) and mocked-state UI tests'
  - 'Visual checks at 4 widths × 2 themes'
  - 'Accessibility checks with axe-core (WCAG 2.1 A/AA)'
  - 'Navigation-timing performance budgets'
  - 'Allure reports with trends'
  - 'Live smoke against dotstrap.com'
stack: ['TypeScript', 'Playwright', 'Allure', 'axe-core']
year: 2026
repo: 'https://github.com/kesireddy-kishore-29/playwright-typescript-ui-Dotstrap-Automation'
---

The UI member of a family of four automation frameworks that share feature IDs and an evidence layout.

## At a glance

- **64 runs** in `npm test` across desktop and mobile Chromium, visual and accessibility projects, plus a **28-check live smoke** against dotstrap.com
- **37 of 37** feature IDs traced to a test
- **0 flaky tests** over three verified runs (64/64 each)
- Pull-request and nightly pipelines on GitHub Actions

## What's covered

| Suite | What it verifies |
| --- | --- |
| E2E | Sign-in, inventory, cart, checkout and sign-out |
| Hybrid | Data seeded through the API, checked in the UI, cleaned up and **proven gone** |
| Mocked states | Expired session, server error with retry, empty, slow, failing widget, rate limited |
| Visual | 4 widths × 2 themes, no overflow, theme kept |
| Accessibility | axe (WCAG 2.1 A/AA) against a reviewed baseline |
| Performance | Navigation-timing budgets per page |

## Design decisions

- **Locator policy:** role and accessible name first.
- **Self-healing in practice:** a renamed test id produces one verified fix on a branch.
