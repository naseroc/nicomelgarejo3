import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import { remarkIds } from './src/lib/remark-ids.mjs';
import { remarkAdmoniciones } from './src/lib/remark-admoniciones.mjs';
import { rehypeMathJax } from './src/lib/rehype-mathjax.mjs';

export default defineConfig({
  site: 'https://nicomelgarejo.com',
  // Las direcciones quedan iguales a las del sitio anterior: docs/x/index.html, enlazadas sin barra final.
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  // El procesador por defecto de Astro 7 no ejecuta plugins de remark/rehype, y las fórmulas dependen de ellos.
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath, remarkIds, remarkDirective, remarkAdmoniciones],
      rehypePlugins: [rehypeMathJax],
      smartypants: false,
    }),
  },
  integrations: [
    mdx(),
    sitemap({ filter: (u) => !u.includes('/buscar'), serialize: (i) => ({ ...i, url: i.url.replace(/(?<=\.com\/.+)\/$/, '') }) }),
  ],
  // Páginas de relleno de la plantilla antigua.
  redirects: { '/markdown-page': '/', '/resoluciones/prueba': '/docs/intro' },
});
