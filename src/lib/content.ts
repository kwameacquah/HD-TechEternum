import { getCollection, getEntry } from 'astro:content';

/** Site-wide settings from src/content/site/settings.md */
export async function getSettings() {
  const entry = await getEntry('site', 'settings');
  if (!entry) throw new Error('Missing src/content/site/settings.md');
  return entry.data;
}

/** Published services, sorted by `order` then title. */
export async function getServices() {
  const all = await getCollection('services', ({ data }) => !data.draft);
  return all.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

/** Main navigation (header). Footer adds the legal pages. */
export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const legalNav = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
];
