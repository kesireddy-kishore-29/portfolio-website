---
title: 'A multi-agent harness that writes, reviews, runs and heals tests'
description: 'One orchestrator and five specialist agents turn a feature into a reviewed, passing test, with independent review, bounded self-healing and you in the loop. Designed for any project, UI or API.'
order: 1
context: 'Any project · UI or API'
tools: ['GitHub Copilot custom agents', 'Agent skills', 'VS Code', 'PowerShell']
results:
  - value: '490+'
    label: 'test cases validated through AI-assisted automation'
diagram: 'multi-agent-harness'
phases:
  - name: 'Set up'
    owner: 'Orchestrator'
    steps:
      - name: 'Start a session'
        detail: 'A new folder for this request. Read the limits, switches and models from config.json.'
      - name: 'Recall'
        detail: 'Read only the past learnings that match this feature.'
      - name: 'Requirements'
        detail: 'Write numbered acceptance criteria: what the test must prove.'
  - name: 'Explore'
    owner: 'Explorer'
    steps:
      - name: 'Map the application or API'
        detail: 'Only if needed, and read-only: the controls, endpoints and data the test needs.'
  - name: 'Develop and review'
    owner: 'Developer · Reviewer'
    steps:
      - name: 'Develop'
        detail: 'Reuse before adding. Every change is recorded with its before and after, as PROPOSED.'
      - name: 'Independent review'
        detail: 'Ten questions, then APPROVED or REJECTED. After three rejections the session stops as BLOCKED.'
  - name: 'Run and heal'
    owner: 'Executor · Healer · You'
    steps:
      - name: 'Build and run'
        detail: 'Build once, run only the named tests once, keep the evidence.'
      - name: 'Ask you'
        detail: 'On a failure, ask what you saw on screen. Your answer is saved word for word.'
      - name: 'Classify and heal'
        detail: 'Automation defect: one minimal fix, reviewed, then a full rerun. Anything else: stop and report. At most three attempts.'
  - name: 'Close'
    owner: 'Orchestrator'
    steps:
      - name: 'Learnings'
        detail: 'Check each candidate lesson before it joins the knowledge file.'
      - name: 'Report and close'
        detail: 'A final report of changes, reviews, runs and feedback. No report, no close.'
---

## Why I built it

A single chat prompt tends to **guess locators, weaken assertions to make a test pass, or "fix" a real product bug away.** I wanted the speed of AI without losing trust in the suite, so every agent has one job and clear limits.

## Built for any project

The agents know nothing about a particular application. What they know comes from **skills**, the framework's conventions, locators, test data and build steps, and from **one config file**. To point the harness at another project, UI or API, you change those, not the agents.

## The independent review

The agent that wrote a change never approves it, and nothing is built before an **APPROVED** review.

- The Reviewer gets the requirement, the original code, the change and any run results.
- It answers ten questions: does it meet the requirement, fit the framework, reuse what exists, assert something meaningful, use the right locators and waits, and avoid side effects?
- A Critical or Major issue means **REJECTED**. After three rounds the session stops as **BLOCKED** and the findings come to you.

## Failures and self-healing

A failed run never leads straight to a code change. You are asked what you saw, then the Healer classifies the failure:

| Failure | What happens |
| --- | --- |
| **Automation defect**: locator, timing, test data, test logic | One minimal fix, reviewed, then the whole test runs again |
| **Application defect**: the app behaves differently from the expected result | Stop. No code change. Reported with the step, expected, observed and evidence |
| **Environment failure**: login, network, device, browser or driver | Stop. Reported with what must be fixed outside the test |
| **Uncertain** | You are asked for the missing evidence. No guessed fix |

The loop stops after three attempts, when you say stop, or when the same failure repeats twice. A failure is never reported as fixed without a passing run in the same session.

## One file to configure

`config.json` holds the limits (review rounds, healing attempts), the switches (your feedback, review, build, run, learnings) and the model for each agent. The orchestrator applies it at the start of every session, so a change needs no script or reload.

## Sessions and evidence

Every request gets its own folder: requirements, exploration, changes, every review, build logs, run results, your feedback, healing attempts and the final report. Each change moves through **PROPOSED → APPROVED → VERIFIED** (or REVERTED), and its "before" snippet is how it is undone. Agents never restore files with git.

## Memory that is earned

At the end of a session each candidate lesson is checked: verified facts go into the knowledge file, single sightings are kept as observations, and guesses as hypotheses that are never acted on. The next session reads only the entries that match its feature.

## Guardrails

- **Independence:** no agent approves its own change; the Reviewer cannot edit files.
- **Honest results:** no claim of a pass or a fix without the evidence file; failed tests are not rerun to get a pass.
- **Test integrity:** no weakened or deleted assertions, no skipped tests, no masked product bugs.
- **You in the loop:** asked on every failure; ambiguous or destructive changes need your decision.
- **Safety:** no credentials in any file, no destructive git commands, configuration folders read-only.
- **Framework respect:** search before writing, reuse before adding, no new packages or restructuring.
