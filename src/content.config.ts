import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string() });

// Papers, policy reports and work in progress.
// The text below the front matter (between the --- lines) is the abstract.
const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['paper', 'report', 'wip']),
    status: z.coerce.string(), // e.g. "Published 2019", "Working paper"
    date: z.coerce.date(), // used for sorting, newest first
    summary: z.string(), // the one-liner shown on cards
    venue: z.string().optional(),
    coauthors: z.string().optional(),
    tags: z.array(z.string()).default([]),
    links: z.array(link).default([]),
    featured: z.boolean().default(false), // show on the home page
    lead: z.boolean().default(false), // the big card at the top of the home page
    draft: z.boolean().default(false), // true = hidden from the site
  }),
});

// Code projects. Each links to its GitHub repo; the text below the front matter is an optional write-up.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    repo: z.string(),
    demo: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

// Write-ups that you can cross-post to Substack and LinkedIn.
const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    substack: z.string().optional(),
    linkedin: z.string().optional(),
    featured: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

export const collections = { research, projects, writing };
