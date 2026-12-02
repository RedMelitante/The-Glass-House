// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.theghglass.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Leave out the thank-you and 404 pages and paginated archives (those are noindex, see src/lib/seo.ts).
      filter: (page) => !/\/(thank-you|404)\/?$/.test(page) && !/\/page\/\d+\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
