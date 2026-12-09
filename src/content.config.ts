// Content collections. Text that differs by language is stored as { en, es } next to each other;
// facts that don't (dates, stack, links, colours) are stored once.
// Placeholders are written in [square brackets], as in the design.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ en: z.string().min(1), es: z.string().min(1) });
const localizedList = z.object({ en: z.array(z.string().min(1)), es: z.array(z.string().min(1)) });
const year = z.string().regex(/^\d{4}(-\d{2})?$/, 'Use "YYYY" or "YYYY-MM"');
const colour = z.enum(['highlight', 'primary', 'accent', 'accent3']);

/** One entry per role. Sorted by `start` (newest first) at query time. */
const experience = defineCollection({
  loader: file('src/content/experience.yaml'),
  schema: z
    .object({
      company: z.string(),
      role: localized,
      start: year,
      end: year.nullable(), // null = current role, shows "Now"
      location: z.string(),
      workMode: z.enum(['onsite', 'hybrid', 'remote']).optional(),
      employment: z.enum(['full-time', 'part-time', 'freelance', 'internship']),
      summary: localized,
      wins: localizedList,
      stack: z.array(z.string()),
    })
    .refine((job) => job.end === null || job.end >= job.start, { message: '`end` is before `start`', path: ['end'] }),
});

/** One folder per project: src/content/projects/<slug>/project.yaml (id = folder name). */
const projects = defineCollection({
  loader: glob({
    pattern: '*/project.yaml',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0]!,
  }),
  schema: ({ image }) =>
    z
      .object({
        title: localized,
        category: localized, // "Web app", "Online shop"…
        year: z.number().int(),
        summary: localized, // case study intro + card text
        featured: z.boolean().default(false), // shows on the home pin board
        order: z.number().int(), // board order and "Next project" order
        cardStyle: z.enum(['highlight', 'primary', 'accent', 'accent3', 'terminal']),
        pin: colour,
        /** Shown in the terminal card style instead of a cover. */
        terminal: z.object({ command: z.string(), output: z.string() }).optional(),
        cover: image().optional(), // relative to project.yaml; without one, the card shows its striped colour block
        coverAlt: localized.optional(),
        role: localized,
        stack: z.array(z.string()),
        timeline: localized,
        liveUrl: z.url().optional(),
        repoUrl: z.url().optional(),
        results: z.array(z.object({ value: z.string(), label: localized })).max(3).optional(),
        caseStudy: z.boolean().default(true), // false = card links straight to liveUrl / repoUrl
        draft: z.boolean().default(false), // true = only in `pnpm dev`: no page, card or sitemap entry in the build
      })
      .superRefine((p, ctx) => {
        if (p.cardStyle === 'terminal' && !p.terminal)
          ctx.addIssue({ code: 'custom', path: ['terminal'], message: 'cardStyle "terminal" needs a `terminal` block' });
        if (p.cover && !p.coverAlt)
          ctx.addIssue({ code: 'custom', path: ['coverAlt'], message: 'A cover needs `coverAlt` (en + es)' });
        if (!p.caseStudy && !p.liveUrl && !p.repoUrl)
          ctx.addIssue({ code: 'custom', path: ['caseStudy'], message: 'Without a case study the card needs `liveUrl` or `repoUrl`' });
      }),
});

/** Case study write-ups: src/content/projects/<slug>/<lang>.mdx (id = "<slug>/<lang>"). */
const caseStudies = defineCollection({
  loader: glob({ pattern: '*/{en,es}.mdx', base: './src/content/projects' }),
  schema: z.object({}),
});

export const collections = { experience, projects, caseStudies };
