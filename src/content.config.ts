import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { rutaDoc, rutaPost } from './lib/rutas';
import { TEMAS } from './lib/temas';

const lecciones = defineCollection({
  loader: glob({ base: './docs', pattern: '**/*.{md,mdx}', generateId: ({ entry, data }) => rutaDoc(entry, data.slug as string) }),
  schema: z.object({
    title: z.string(),
    sidebar_label: z.string().optional(),
    sidebar_position: z.number().optional(),
    description: z.string().optional(),
    keywords: z.array(z.string()).default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ base: './blog', pattern: '**/*.{md,mdx}', generateId: ({ entry, data }) => rutaPost(entry, data.slug as string) }),
  schema: z.object({
    title: z.string(),
    fecha: z.coerce.date(),
    description: z.string().optional(),
    image: z.url().optional(),
    tags: z.array(z.string()).default([]),
    authors: z.array(z.string()),
    borrador: z.boolean().default(false),
  }),
});

const tema = z.enum(TEMAS.map((t) => t.id) as [string, ...string[]]);
const base = {
  title: z.string().max(80),
  resumen: z.string().max(240),
  anio: z.number().int(),
  temas: z.array(tema).min(1),
  figura: z.enum(['planta', 'flores', 'abeja', 'hongos', 'gato', 'caracol']).default('caracol'),
  enlace: z.object({ url: z.string(), texto: z.string() }).optional(),
};
// strictObject: un campo no previsto, por ejemplo "cliente", detiene la publicación.
const proyectos = defineCollection({
  loader: glob({ base: './proyectos', pattern: ['*.{md,mdx}', '!_*'] }),
  schema: z.discriminatedUnion('visibilidad', [
    z.strictObject({ ...base, visibilidad: z.literal('publico') }),
    z.strictObject({ ...base, visibilidad: z.literal('anonimizado'), revisado: z.coerce.date() }),
  ]),
});

export const collections = { lecciones, blog, proyectos };
