---
title: 'Automating research with an AI agent pipeline'
description: 'A simple search → read → summarize → report pipeline that turns a question into a sourced brief in minutes.'
date: 2026-10-30
tags: ['agents', 'automation', 'ai-workflows']
draft: true
---

> ✏️ **Sample post:** describe one of your own automations here.

Research used to eat my afternoons: open twenty tabs, skim, copy notes, lose track of sources. Now an agent pipeline does the first pass, and I review the result.

## The pipeline

1. **Search:** turn the question into 3–5 focused search queries.
2. **Read:** fetch the top results and extract only the relevant passages.
3. **Summarize:** have the model write findings *with a source link for every claim*.
4. **Report:** produce a one-page brief with open questions at the end.

```python
def research(question: str) -> str:
    queries = plan_queries(question)          # LLM: question -> search queries
    pages = [fetch(url) for q in queries for url in search(q)[:3]]
    notes = [extract(page, question) for page in pages]
    return write_brief(question, notes)       # LLM: notes -> sourced brief
```

## What made it reliable

- **Citations are mandatory.** If a claim has no source, it gets cut.
- **Small steps.** Each stage does one job, so failures are easy to spot.
- **A human at the end.** The agent drafts; I decide.

## Results

What took me ~2 hours now takes ~10 minutes of reviewing. The quality is better too, because every claim is traceable.
