import type { CollectionEntry } from 'astro:content';

export type Nodo = { label: string; id?: string; dir?: string; pos: number; hijos?: Nodo[]; abierto?: boolean };

const ord = (a: Nodo[]): Nodo[] => {
  a.sort((x, y) => (x.dir && y.dir ? x.dir.localeCompare(y.dir, 'es') : (x.dir ? 1 : 0) - (y.dir ? 1 : 0) || x.pos - y.pos));
  a.forEach((x) => x.hijos && ord(x.hijos));
  return a;
};

/** Menú del manual, armado desde las carpetas de docs/. El número inicial de cada carpeta solo ordena. */
export function arbol(ls: CollectionEntry<'lecciones'>[], actual: string) {
  const raiz: Nodo[] = [];
  const porArchivo = [...ls].sort((a, b) => a.filePath!.localeCompare(b.filePath!, 'es', { numeric: true }));
  for (const l of porArchivo) {
    let nivel = raiz;
    for (const d of l.filePath!.replace(/^docs\//, '').split('/').slice(0, -1)) {
      let c = nivel.find((x) => x.dir === d);
      if (!c) nivel.push((c = { dir: d, label: d.replace(/^\d+\s+/, ''), pos: 0, hijos: [], abierto: false }));
      if (l.id === actual) c.abierto = true;
      nivel = c.hijos!;
    }
    nivel.push({ id: l.id, label: l.data.sidebar_label ?? l.data.title, pos: l.id === 'intro' ? -1 : (l.data.sidebar_position ?? 99) });
  }
  return ord(raiz);
}
export const enOrden = (n: Nodo[]): Nodo[] => n.flatMap((x) => (x.hijos ? enOrden(x.hijos) : [x]));
export function camino(n: Nodo[], id: string): Nodo[] | undefined {
  for (const x of n) {
    if (x.id === id) return [x];
    const r = x.hijos && camino(x.hijos, id);
    if (r) return [x, ...r];
  }
}
