// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://kesireddykishore.com',
  // The maintenance page is only shown while the site is closed, so it stays out of the sitemap
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/maintenance') })],
  vite: {
    plugins: [tailwindcss()],
  },
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
