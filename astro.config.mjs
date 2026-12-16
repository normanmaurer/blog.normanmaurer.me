// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://normanmaurer.me',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      // Dual themes: colours are switched via CSS variables (see global.css).
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      defaultColor: false,
      wrap: false,
    },
  },
  // Keep old URLs from the Awestruct era working.
  redirects: {
    '/aboutme': '/',
    '/talks': '/presentations',
    '/blog/2013/10/28/Less-known-concurrent-classes-Part-1':
      '/blog/2013/10/28/Lesser-known-concurrent-classes-Part-1',
    '/blog_in_progress/2013/11/07/Inline-all-the-Things': '/blog/2014/05/15/Inline-all-the-Things',
  },
});
