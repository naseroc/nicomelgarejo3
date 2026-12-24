import type { APIContext } from 'astro';
// Conserva /sitemap.xml, la dirección que los buscadores ya conocen.
export const GET = ({ site }: APIContext) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${site}sitemap-0.xml</loc></sitemap></sitemapindex>`, { headers: { 'content-type': 'application/xml' } });
