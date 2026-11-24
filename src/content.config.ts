/**
 * Content collections.
 *
 * Everything a non-developer edits lives in `src/content/`. The schemas below
 * check those files at build time, so a typo (for example a missing title)
 * stops the build with a clear message instead of breaking the live site.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Icon names available in src/components/Icon.astro */
const iconName = z.enum([
  'document',
  'building',
  'ledger',
  'payroll',
  'chart',
  'shield',
  'handshake',
  'clock',
  'lock',
  'chat',
  'calendar',
  'award',
  'check',
  'people',
  'laptop',
  'scale',
]);

const link = z.object({
  label: z.string(),
  href: z.string(),
});

/** Site-wide details: contact info, hours, footer. One file: site/settings.md */
const site = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/site' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    description: z.string(),
    phone: z.string(),
    phoneHref: z.string(),
    email: z.string(),
    address: z.array(z.string()),
    hours: z.array(z.string()),
    serviceArea: z.string().optional(),
    social: z.array(link).default([]),
  }),
});

/** Home page sections. One file: home/home.md */
const home = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/home' }),
  schema: z.object({
    seoTitle: z.string(),
    seoDescription: z.string(),
    hero: z.object({
      eyebrow: z.string().optional(),
      heading: z.string(),
      intro: z.string(),
      primaryCta: link,
      secondaryCta: link,
    }),
    credentials: z.array(z.string()),
    services: z.object({
      heading: z.string(),
      intro: z.string(),
    }),
    whyUs: z.object({
      heading: z.string(),
      intro: z.string().optional(),
      points: z
        .array(z.object({ title: z.string(), text: z.string(), icon: iconName }))
        .length(6, 'The "Why clients choose us" section needs exactly 6 points.'),
    }),
    testimonials: z.object({
      heading: z.string(),
      items: z.array(
        z.object({ quote: z.string(), name: z.string(), detail: z.string().optional() }),
      ),
    }),
    closingCta: z.object({
      heading: z.string(),
      text: z.string(),
      button: link,
    }),
  }),
});

/** One Markdown file per service in services/ */
const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(200, 'Keep the summary under 200 characters; it appears on cards.'),
    icon: iconName,
    order: z.number().default(100),
    highlights: z.array(z.string()).default([]),
    seoDescription: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

/** Simple text pages: about, privacy policy, disclaimer */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    seoDescription: z.string(),
    intro: z.string().optional(),
    lastUpdated: z.coerce.date().optional(),
  }),
});

export const collections = { site, home, services, pages };
