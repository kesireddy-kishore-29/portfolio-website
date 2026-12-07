---
title: 'Playwright Test Plan Kit'
summary: 'An MCP server that connects Azure DevOps Test Plans to AI assistants, so they can read manual test cases, generate Playwright test skeletons, run the suite and report the results.'
order: 1
group: 'AI tooling'
featured: true
problem: 'Manual test cases live in Azure DevOps Test Plans and automated tests live in code. Moving between the two is copy-paste work, and an AI assistant can see neither without help.'
workflow:
  - 'An AI client (Claude Desktop, Claude Code or VS Code) calls the MCP server over stdio.'
  - 'The server reads plans, suites and test cases from the Azure DevOps REST API, with shared steps expanded.'
  - 'It generates a Playwright test skeleton, named after the manual test case it came from.'
  - 'An engineer completes and reviews the test; the assistant can then run the suite and summarize the results.'
capabilities:
  - 'Retrieve Azure DevOps test plans, suites and test cases'
  - 'Extract manual test steps and shared steps'
  - 'Generate Playwright test skeletons'
  - 'Run tests and retrieve execution results'
  - 'Extract candidate locators from a page'
  - 'Works with Claude Desktop, Claude Code and VS Code clients'
note: 'It generates test skeletons for an engineer to complete. It does not write finished tests on its own.'
stack: ['TypeScript', 'Node.js', 'Playwright', 'MCP', 'Azure DevOps REST API', 'Zod']
year: 2026
repo: 'https://github.com/kesireddy-kishore-29/playwright-testplan-kit'
---

## The MCP tools

Six tools, served over stdio:

| Tool | What it does |
| --- | --- |
| Run tests | Executes the Playwright suite |
| Summarize results | Reads the latest run and reports pass/fail |
| Fetch a test case | Pulls a test case and its steps from Azure DevOps |
| List a suite | Discovers the test cases in a suite |
| Generate a test skeleton | Creates a Playwright test skeleton from a manual test case |
| Suggest locators | Extracts candidate locators from a page |

## Traceability

Every generated test is named after its manual test case, for example `F:<feature>->TC:<id>_TC_<n> <title>`, so a result in the report always points back to a case in Azure DevOps.

## Around the server

- **Runs out of the box:** a bundled demo app means all **25 sample runs** (5 tests × 5 browser projects: Chromium, Firefox, WebKit, Pixel 5, iPhone 12) pass right after setup.
- **Page Object Model** with a reusable login fixture, environment-driven config, and HTML, JSON and JUnit reports.
- **Quality gates:** strict TypeScript, type-aware ESLint and `node:test` unit tests in one `npm run check`.
