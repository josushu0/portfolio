// Queries over the content collections, returning plain objects already resolved to one language.
// Components never deal with { en, es } pairs or sorting rules.
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { localePath, useTranslations, type Lang } from '../i18n/ui';

type Colour = 'highlight' | 'primary' | 'accent' | 'accent3';

/** Experience tab colours cycle in this order, by position (newest first). */
const TAB_COLOURS: Colour[] = ['primary', 'accent', 'accent3', 'highlight'];

/** "2025" → "2025"; "2025-03" → "2025" (the design shows years only). */
const yearOf = (value: string) => value.slice(0, 4);

// ---------- Experience ----------

export interface Job {
  id: string;
  company: string;
  role: string;
  years: string; // "2025 — 2026", "2025 — Now"
  current: boolean;
  place: string; // "Querétaro, Qro · Hybrid · Full-time"
  summary: string;
  wins: string[];
  stack: string[];
  colour: Colour;
}

export async function getExperience(lang: Lang): Promise<Job[]> {
  const t = useTranslations(lang);
  const entries = await getCollection('experience');
  return entries
    .sort((a, b) => b.data.start.localeCompare(a.data.start))
    .map(({ id, data }, i) => ({
      id,
      company: data.company,
      role: data.role[lang],
      years: `${yearOf(data.start)} — ${data.end ? yearOf(data.end) : t('exp.now')}`,
      current: data.end === null,
      place: [data.location, data.workMode && t(`exp.${data.workMode}`), t(`exp.${data.employment}`)]
        .filter(Boolean)
        .join(' · '),
      summary: data.summary[lang],
      wins: data.wins[lang],
      stack: data.stack,
      colour: TAB_COLOURS[i % TAB_COLOURS.length]!,
    }));
}

// ---------- Projects ----------

type ProjectData = CollectionEntry<'projects'>['data'];

export interface Project {
  slug: string;
  number: string; // "01", by board order
  title: string;
  category: string;
  year: number;
  summary: string;
  featured: boolean;
  cardStyle: ProjectData['cardStyle'];
  pin: Colour;
  terminal?: ProjectData['terminal'];
  cover?: ProjectData['cover'];
  coverAlt?: string;
  role: string;
  stack: string[];
  timeline: string;
  liveUrl?: string;
  repoUrl?: string;
  results: { value: string; label: string }[];
  caseStudy: boolean;
  /** Where the card links: the case study page, else the live site, else the repo. */
  href: string;
  external: boolean;
}

function toProject(entry: CollectionEntry<'projects'>, index: number, lang: Lang): Project {
  const d = entry.data;
  const caseStudyHref = localePath(lang, `/work/${entry.id}/`);
  const outside = d.liveUrl ?? d.repoUrl;
  return {
    slug: entry.id,
    number: String(index + 1).padStart(2, '0'),
    title: d.title[lang],
    category: d.category[lang],
    year: d.year,
    summary: d.summary[lang],
    featured: d.featured,
    cardStyle: d.cardStyle,
    pin: d.pin,
    terminal: d.terminal,
    cover: d.cover,
    coverAlt: d.coverAlt?.[lang],
    role: d.role[lang],
    stack: d.stack,
    timeline: d.timeline[lang],
    liveUrl: d.liveUrl,
    repoUrl: d.repoUrl,
    results: (d.results ?? []).map((r) => ({ value: r.value, label: r.label[lang] })),
    caseStudy: d.caseStudy,
    href: d.caseStudy || !outside ? caseStudyHref : outside,
    external: !d.caseStudy && Boolean(outside),
  };
}

/** All projects in board order (`order`, then newest year). Drafts only show up in dev. */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const entries = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return entries
    .sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year)
    .map((entry, i) => toProject(entry, i, lang));
}

/** Projects on the home pin board. */
export async function getFeaturedProjects(lang: Lang): Promise<Project[]> {
  return (await getProjects(lang)).filter((p) => p.featured);
}

/** Projects that get a /work/<slug>/ page, each with its write-up and the next one (wrapping). */
export async function getCaseStudies(lang: Lang) {
  const withPages = (await getProjects(lang)).filter((p) => p.caseStudy);
  return Promise.all(
    withPages.map(async (project, i) => {
      const body = await getEntry('caseStudies', `${project.slug}/${lang}`);
      if (!body) {
        throw new Error(
          `Project "${project.slug}" has caseStudy: true but no src/content/projects/${project.slug}/${lang}.mdx`,
        );
      }
      const next = withPages.length > 1 ? withPages[(i + 1) % withPages.length]! : undefined;
      return { project, body, next };
    }),
  );
}
