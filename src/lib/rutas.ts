// Replica de numberPrefix.js + slug.js de Docusaurus 3 (parser de prefijos por defecto).
export const quitarPrefijo = (s: string) => /^\d+[-_.]\d+/.test(s) ? s : (/^(\d+)\s*[-_.]+\s*([^-_.\s].*)$/.exec(s)?.[2] ?? s);
export function rutaDoc(entry: string, slug?: string) {
  if (slug?.startsWith('/')) return slug.slice(1);
  const seg = entry.replace(/\.mdx?$/, '').split('/').map(quitarPrefijo);
  if (slug) seg[seg.length - 1] = slug;
  return seg.join('/');
}
export function rutaPost(entry: string, slug?: string) {
  if (slug) return slug.replace(/^\//, '');
  const [, a, m, d, nombre] = /^(\d{4})-(\d{2})-(\d{2})-([^/]+)/.exec(entry)!;
  return `${a}/${m}/${d}/${nombre}`;
}
// Docusaurus usa _.kebabCase(tag): sin tildes ni ene.
export const slugTag = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
