import { getCollection, type CollectionEntry } from 'astro:content';

export type Item = {
  id: string;
  type: 'research' | 'project' | 'writing';
  kind: string; // the small label above the title
  green: boolean;
  title: string;
  summary: string;
  date: Date;
  tags: string[];
  links: { label: string; url: string }[];
  href?: string; // where the title links to
  hasAbstract: boolean;
  entry: CollectionEntry<'research'> | CollectionEntry<'projects'> | CollectionEntry<'writing'>;
};

const kindLabel = { paper: 'Research', report: 'Policy report', wip: 'In progress' } as const;

export function researchItem(e: CollectionEntry<'research'>): Item {
  const d = e.data;
  return {
    id: e.id,
    type: 'research',
    kind: `${kindLabel[d.kind]} · ${d.status}`,
    green: false,
    title: d.title,
    summary: d.summary,
    date: d.date,
    tags: d.tags,
    links: d.links,
    href: d.links[0]?.url,
    hasAbstract: Boolean(e.body && e.body.trim()),
    entry: e,
  };
}

export function projectItem(e: CollectionEntry<'projects'>): Item {
  const d = e.data;
  const hasWriteup = Boolean(e.body && e.body.trim());
  const links = [{ label: 'GitHub repo →', url: d.repo }];
  if (d.demo) links.push({ label: 'Live demo →', url: d.demo });
  if (hasWriteup) links.push({ label: 'Write-up →', url: `/projects/${e.id}/` });
  return {
    id: e.id,
    type: 'project',
    kind: `Project · ${d.date.getFullYear()}`,
    green: true,
    title: d.title,
    summary: d.summary,
    date: d.date,
    tags: d.tags,
    links,
    href: hasWriteup ? `/projects/${e.id}/` : d.repo,
    hasAbstract: false,
    entry: e,
  };
}

export function writingItem(e: CollectionEntry<'writing'>): Item {
  const d = e.data;
  const links = [{ label: 'Read →', url: `/writing/${e.id}/` }];
  if (d.substack) links.push({ label: 'Substack →', url: d.substack });
  if (d.linkedin) links.push({ label: 'LinkedIn →', url: d.linkedin });
  return {
    id: e.id,
    type: 'writing',
    kind: `Writing · ${d.date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`,
    green: true,
    title: d.title,
    summary: d.summary,
    date: d.date,
    tags: d.tags,
    links,
    href: `/writing/${e.id}/`,
    hasAbstract: false,
    entry: e,
  };
}

const live = <T extends { data: { draft: boolean } }>(x: T) => !x.data.draft;
const newest = (a: Item, b: Item) => b.date.getTime() - a.date.getTime();

export async function allItems() {
  const [r, p, w] = await Promise.all([
    getCollection('research', live),
    getCollection('projects', live),
    getCollection('writing', live),
  ]);
  return {
    research: r.map(researchItem).sort(newest),
    projects: p.map(projectItem).sort(newest),
    writing: w.map(writingItem).sort(newest),
    lead: r.find((e) => e.data.lead),
    featured: [
      ...r.filter((e) => e.data.featured && !e.data.lead).map(researchItem),
      ...p.filter((e) => e.data.featured).map(projectItem),
      ...w.filter((e) => e.data.featured).map(writingItem),
    ].sort(newest),
  };
}
