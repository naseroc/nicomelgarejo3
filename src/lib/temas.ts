export const TEMAS = [
  { id: 'matematica', nombre: 'Matemática' },
  { id: 'fisica', nombre: 'Física' },
  { id: 'paes', nombre: 'PAES' },
  { id: 'ia', nombre: 'Inteligencia artificial' },
  { id: 'diseno-instruccional', nombre: 'Diseño instruccional' },
  { id: 'lux', nombre: 'LUX' },
  { id: 'latex', nombre: 'LaTeX' },
] as const;
export const nombreTema = (id: string) => TEMAS.find((t) => t.id === id)?.nombre ?? id;
