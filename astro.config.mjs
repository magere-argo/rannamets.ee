// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const hidden = ['/demo/', '/insights/'];

// https://astro.build/config
export default defineConfig({
  site: 'https://rannamets.ee',
  integrations: [sitemap({ filter: (page) => !hidden.includes(new URL(page).pathname) })],
});
