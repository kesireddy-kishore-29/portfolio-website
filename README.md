# Portfolio — Agentic AI Automation Engineer

Personal portfolio built with [Astro](https://astro.build). Pages: Home, About, Experience, Projects (with a page per project), AI Workflows (with case-study pages), and a contact band at the bottom of every page.

## Run it locally

```powershell
npm install      # first time only
npm run dev      # open http://localhost:4321
```

## Where everything lives

| What | Where |
| --- | --- |
| Name, role, email, social links, menu | `src/site.config.ts` → `SITE`, `NAV` |
| Hero: the two giant lines, your name, headline, description, the corner stats, letter, portrait | `src/site.config.ts` → `HERO` |
| The line under the hero | `src/site.config.ts` → `INTRO` |
| Siemens roles, focus, bullet points, impact numbers (Experience page) | `src/site.config.ts` → `SIEMENS` |
| The orchestrator, five specialists and 16 skills of the harness (home page, its architecture diagram) | `src/site.config.ts` → `HARNESS` |
| Education, grouped skills, certifications | `src/site.config.ts` → `EDUCATION`, `SKILLS`, `CERTIFICATIONS` |
| About page story | `src/pages/about.astro` |
| Contact band (bottom of every page) | `src/components/ContactBand.astro` |
| Independent projects | `src/content/projects/*.md` |
| AI workflow write-ups (the harness and how it works) | `src/content/workflows/*.md` |
| AI Workflows: the six building blocks and the prompting-vs-engineering table | `src/lib/practices.ts` |
| AI Workflows: the interactive 3D flows, their blocks and every scenario's steps | `src/lib/flows/harness.ts` (six harness runs) and `src/lib/flows/schedule.ts` (scheduled runs); engine: `src/components/flow/FlowExplorer.tsx` |
| Harness architecture diagram | `src/components/HarnessDiagram.astro` (reads `HARNESS`) |
| MCP diagram for Test Plan Kit | `src/components/McpFlow.astro` |
| The hero component itself | `src/components/ui/elias-author-hero.tsx` |
| Colours & fonts | `src/styles/global.css` (top of file) |
| Your domain (before deploying) | `astro.config.mjs` → `site` |

## Add an independent project

Create `src/content/projects/my-project.md`. Every field except the optional ones shows up on the project's page:

```md
---
title: 'My Project'
summary: 'One or two sentences, shown in lists.'
order: 8                      # position in every list
group: 'AI tooling'           # AI tooling | Automation frameworks | Delivery tooling | Product concept
featured: false               # true = the large treatment on Home and Projects
problem: 'The problem it addresses.'
workflow:                     # how it works, in order
  - 'First step.'
  - 'Second step.'
capabilities:
  - 'What it can do.'
note: 'Optional scope note, e.g. what it does not do.'
stack: ['TypeScript', 'Playwright']
status: 'Paused'              # optional: Active | Paused | Archived
year: 2026
repo: 'https://github.com/...'   # optional
demo: 'https://...'              # optional
demoLabel: 'example.com'         # optional, the demo button's text
---

## Optional details

Anything longer goes here, in Markdown.
```

## Add an AI workflow case study

Create `src/content/workflows/my-workflow.md`. `phases` are drawn as a pipeline; `results` as big numbers:

```md
---
title: 'Self-healing locators with an AI agent'
description: 'One or two sentences.'
order: 2
context: 'Independent project'        # a short context line
tools: ['Playwright', 'Claude Code']
results:
  - value: '12'
    label: 'what the number means'
phases:
  - name: 'Plan'
    owner: 'Coordinator agent'
    steps:
      - name: 'Capture acceptance criteria'
        detail: 'What happens in this step.'
---

## Why I built it
## How it works
## Results
```

## The blog (switched off)

The blog pages are parked in `src/pages/_blog`, `_tags` and `_rss.xml.ts` (names starting with `_` are not published). To bring it back, rename them without the `_`, add a Blog link to `NAV`, and write posts in `src/content/blog/*.md`.

## Build for production

```powershell
npm run build    # outputs the static site to dist/
npm run preview  # preview the built site
```

## Live site and deploys (Cloudflare)

The site runs at **https://kesireddykishore.com** as a Cloudflare Worker that serves the built `dist/` folder (`wrangler.jsonc`, `worker/index.ts`). `www.kesireddykishore.com` redirects to it.

- **Automatic:** with the GitHub repository connected in Cloudflare (Workers & Pages → portfolio-website → Settings → Build), every push to `main` builds (`npm run build`) and deploys (`npx wrangler deploy`).
- **By hand:** `npx wrangler login` once, then `npm run deploy`.

## Maintenance switch (site on / off)

One variable closes the whole site and shows the maintenance page (`src/pages/maintenance.astro`), with a 503 so search engines treat it as temporary:

1. Cloudflare dashboard → **Workers & Pages → portfolio-website → Settings → Variables and Secrets**
2. Add or edit the text variable **`MAINTENANCE_MODE`**: `on` closes the site, `off` opens it again
3. Press **Deploy**; it takes effect in seconds, with no rebuild or push

Deploys keep whatever the switch is set to (`keep_vars` in `wrangler.jsonc`). The switch covers every page and the resume; the build's CSS, scripts, fonts and images stay reachable so the maintenance page can use them.

## Costs and caching

The site is built to stay inside Cloudflare's free allowances:

- **Static files are free.** Everything under `/_astro/` (CSS, JS, fonts, images) and the icon is served by Cloudflare's asset server without running the Worker (`run_worker_first` in `wrangler.jsonc`), and those requests are free and unlimited.
- **Only page views run the Worker**, about one request per page opened. The Workers Free plan allows 100,000 a day; past that Cloudflare answers with an error until midnight UTC, it does not charge.
- **Browsers cache the fixed files for a year** (`public/_headers`): their names change whenever their content does, so a new deploy is never hidden by an old copy. Pages are revalidated on each visit (a small "not changed" reply when nothing changed), so updates show at once.
- **Logs** (`observability` in `wrangler.jsonc`): on the Free plan Cloudflare stops collecting at the daily allowance rather than charging.

Keep the Workers plan on **Free** (Workers & Pages → Plans). The only bill to expect is the yearly domain renewal. To see the maintenance page locally: `npm run build`, then `npx wrangler dev --var MAINTENANCE_MODE:on` and open http://localhost:8787.
