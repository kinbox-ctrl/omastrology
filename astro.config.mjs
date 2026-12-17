import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.omastrology1973.com',
  integrations: [sitemap()],
});
