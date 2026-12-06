// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Site de usuário do GitHub Pages: servido na raiz do domínio.
  site: 'https://lucasr-pinheiro.github.io',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/routes/') })],
});
