// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.eclipxia.com',
  adapter: vercel(),
  trailingSlash: 'always',
  redirects: { '/blog/carpeta-maestra-ia-empresa/': '/blog/cerebro-operativo-ia/' },
  vite: { build: { chunkSizeWarningLimit: 600 } }, // three.js (chunk perezoso de /propuesta/)
  integrations: [sitemap({ filter: (page) => !page.includes('/propuesta/') })],
});
