// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production URL: Cloudflare Pages project "pokemon-odekake"
// If a custom domain is attached later, update
// `site` to that domain so canonical/sitemap URLs follow it.
export default defineConfig({
  site: 'https://pokemon-odekake.pages.dev',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
