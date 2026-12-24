import { getCollection } from 'astro:content';
export const proyectos = (await getCollection('proyectos')).sort((a, b) => a.data.anio - b.data.anio || a.id.localeCompare(b.id));
