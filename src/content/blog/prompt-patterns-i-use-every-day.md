---
title: '5 prompt patterns I use every day'
description: 'Small, reusable prompt patterns that make AI output more reliable, from role and context to asking for a plan before the answer.'
date: 2026-11-15
tags: ['prompting', 'ai-workflows']
draft: true
---

> ✏️ **Sample post:** swap in the patterns that actually work for you.

Good prompts are less about magic words and more about **giving the model what a smart new teammate would need**. These five patterns cover most of my day.

## 1. Context first, question last

Put the material (code, docs, data) at the top and the question at the end. The model reads everything before it sees what you want.

## 2. Say what "good" looks like

Instead of *"summarize this"*, try:

```text
Summarize this for a busy engineering manager.
3 bullet points max. Lead with the decision they need to make.
```

## 3. Ask for a plan before the answer

For anything multi-step, ask the model to outline its approach first. You can correct the plan in seconds instead of rewriting a wrong answer.

## 4. Give one example

One concrete example of the output format beats a paragraph describing it.

## 5. Ask it to check itself

End with: *"Before answering, list anything you're unsure about."* You'll be surprised how often it flags the exact thing you should double-check.

---

None of these are tricks. They're just clear communication, which is why they keep working as models get better.
