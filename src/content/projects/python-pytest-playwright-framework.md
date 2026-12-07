---
title: 'Python Pytest Playwright Framework'
summary: 'A Python framework for UI, API and hybrid testing with strict pydantic contracts, self-cleaning fixtures and failure evidence from video, traces and API transcripts.'
order: 5
group: 'Automation frameworks'
problem: 'UI and API checks often live in separate suites, and test data left behind makes later runs unreliable.'
workflow:
  - 'Strict pydantic models define the API contracts, RFC 7807 problems included.'
  - 'Hybrid tests seed data through the API, check the page, then check the API again.'
  - 'yield fixtures delete their data and prove it is gone.'
  - 'One RECORD_MODE switch controls video, tracing and screenshots for failure evidence.'
capabilities:
  - '58 tests by default: 13 API, 9 UI and 36 framework unit tests'
  - '5-test smoke gate'
  - '15-run live smoke against dotstrap.com'
  - 'One recorded requests.Session with redacted transcripts'
  - 'ruff and strict mypy'
stack: ['Python', 'Pytest', 'Playwright', 'Requests', 'Pydantic', 'Allure']
year: 2026
repo: 'https://github.com/kesireddy-kishore-29/Python-pytest-playwright-Dotstrap-Automation'
---

The Python member of my family of four automation frameworks.

## At a glance

- **0 flaky tests** over two verified runs (58/58 each)
- The live smoke checks pages, console errors, security headers and overflow
- Pull-request and nightly pipelines on GitHub Actions
