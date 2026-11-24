// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: replace with the real domain before launch. It is used for canonical
// URLs, Open Graph tags, the sitemap and robots.txt.
const SITE_URL = 'https://www.harleighdover.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Keep utility pages out of the sitemap.
      filter: (page) => !page.includes('/contact/thank-you'),
    }),
  ],
});
