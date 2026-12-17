import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bombobombone.github.io',
  output: 'static',
  compressHTML: true,
  build: { inlineStylesheets: 'always' },
  // Inline small page scripts to avoid extra requests on GitHub Pages.
  vite: { build: { assetsInlineLimit: 10240 } },
  markdown: { shikiConfig: { theme: 'github-dark-high-contrast', langAlias: { bbcode: 'plaintext' } } },
  integrations: [sitemap({ filter: url => !new URL(url).pathname.startsWith('/unmapped/') })],
});
