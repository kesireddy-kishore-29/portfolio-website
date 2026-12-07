---
title: 'My daily AI coding workflow'
description: 'How I pair with an AI agent from first idea to merged code: plan, build in small steps, verify, and keep the human in charge.'
date: 2026-11-28
tags: ['ai-workflows', 'claude', 'productivity']
draft: true
---

> ✏️ **Sample post:** replace this with your own workflow. Keep the structure if it helps.

AI didn't replace how I write software. It changed **where my attention goes**. I spend less time typing boilerplate and more time deciding *what* to build and checking that it's right. Here's the loop I use almost every day.

## 1. Start with a plan, not code

Before the agent touches a file, I ask it to read the relevant code and propose a plan. That catches wrong assumptions early, while they're still cheap to fix.

```text
Read src/api and src/lib. I want to add rate limiting to the public endpoints.
Propose a plan first: which files change, what the approach is, and what could break.
Don't write code yet.
```

## 2. Build in small, reviewable steps

Big changes are hard to review, for humans and for AI alike. I split the work so every step leaves the project in a working state:

- One feature or fix per step
- Run the tests after each step
- Commit when a step is green

## 3. Make it verify its own work

My most useful habit: **never accept "done" without proof.** I ask the agent to run the tests, start the dev server, or open the page and check it.

```bash
npm test && npm run build
```

If it can't show that something works, it isn't done.

## 4. Keep context in files, not in my head

I keep a short `CLAUDE.md` (or `README`) in each project with the commands, conventions and gotchas. The agent reads it at the start of every session, so I never repeat myself.

## What changed for me

| Before | After |
| --- | --- |
| Hours on boilerplate | Minutes |
| Context switching to docs | Ask, then verify |
| Big risky PRs | Small, tested steps |

The biggest win isn't speed. It's that I finish more of the things I start.
