import { getCollection } from 'astro:content';
import * as yaml from 'js-yaml';
import t from '../../blog/tags.yml?raw';
import a from '../../blog/authors.yml?raw';
import { slugTag } from './rutas';

export const tagsYml = yaml.load(t) as Record<string, { label: string; description?: string }>;
export const autores = yaml.load(a) as Record<string, { name: string; title: string; image_url: string }>;
/** Los borradores se ven en "npm run dev" y no se publican. */
export const posts = (await getCollection('blog', (p) => import.meta.env.DEV || !p.data.borrador)).sort((x, y) => +y.data.fecha - +x.data.fecha);
export const nombreTag = (k: string) => tagsYml[k]?.label ?? k;
export const tags = [...new Set(posts.flatMap((p) => p.data.tags))].map((k) => ({
  slug: slugTag(k),
  label: nombreTag(k),
  description: tagsYml[k]?.description,
  posts: posts.filter((p) => p.data.tags.includes(k)),
}));
