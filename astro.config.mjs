// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Site address (sitemap, canonical URLs, social previews).
// Dev build is the default; for production run:  SITE_URL=https://www.aceseniorliving.com npm run build
const SITE_URL = process.env.SITE_URL ?? 'https://dev.aceseniorliving.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
