import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { posts } from '../../lib/blog';
import { resumen } from '../../lib/texto';
export const GET = (c: APIContext) =>
  rss({
    title: 'Nico Melgarejo Blog', description: 'Notas de Nico Melgarejo', site: c.site!, trailingSlash: false, customData: '<language>es-CL</language>',
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.fecha, description: p.data.description ?? resumen(p.body), link: `/blog/${p.id}` })),
  });
