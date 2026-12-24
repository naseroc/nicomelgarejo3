import type { APIContext } from 'astro';
import { posts } from '../../lib/blog';
const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const GET = ({ site }: APIContext) =>
  new Response(
    `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom"><id>${site}blog</id><title>Nico Melgarejo Blog</title><author><name>Nicolás Melgarejo</name></author><updated>${posts[0].data.fecha.toISOString()}</updated>${posts.map((p) => `<entry><title>${x(p.data.title)}</title><id>${site}blog/${p.id}</id><link href="${site}blog/${p.id}"/><updated>${p.data.fecha.toISOString()}</updated></entry>`).join('')}</feed>`,
    { headers: { 'content-type': 'application/atom+xml' } },
  );
