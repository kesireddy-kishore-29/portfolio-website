import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts live in src/content/blog/*.md (the blog is parked; see README)
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Independent projects live in src/content/projects/*.md
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // One or two sentences, shown in lists
    summary: z.string(),
    // Position in every list (1 = first)
    order: z.number(),
    // Groups on the Projects page
    group: z.enum(['AI tooling', 'Automation frameworks', 'Delivery tooling', 'Product concept']),
    // Featured projects get the large treatment on the home and Projects pages
    featured: z.boolean().default(false),
    // The problem it addresses
    problem: z.string(),
    // How it works, as short ordered steps
    workflow: z.array(z.string()).default([]),
    // What it can do
    capabilities: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    // Only shown when set, e.g. 'Paused'
    status: z.enum(['Active', 'Paused', 'Archived']).optional(),
    // A scope note shown beside the capabilities, e.g. what it does not do
    note: z.string().optional(),
    year: z.number(),
    repo: z.string().optional(),
    demo: z.string().optional(),
    demoLabel: z.string().default('Website'),
  }),
});

// AI workflow case studies live in src/content/workflows/*.md
const workflows = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/workflows' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(1),
    // A short context line, e.g. 'Agentic automation · UI and API'
    context: z.string(),
    tools: z.array(z.string()).default([]),
    // Headline numbers, shown large at the top
    results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    // The workflow, grouped into phases and drawn as a pipeline
    phases: z
      .array(
        z.object({
          name: z.string(),
          owner: z.string(),
          steps: z.array(z.object({ name: z.string(), detail: z.string() })),
        }),
      )
      .default([]),
    // A hand-drawn architecture diagram to show, if any
    diagram: z.enum(['multi-agent-harness']).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects, workflows };
