/** Primer párrafo legible de un archivo MDX: sirve de descripción cuando el autor no escribió una. */
export function resumen(cuerpo = '', max = 155) {
  const parrafo = cuerpo
    .replace(/```[\s\S]*?```|\$\$[\s\S]*?\$\$|\{\/\*[\s\S]*?\*\/\}|<!--[\s\S]*?-->/g, '')
    .split(/\n\s*\n/)
    .map((p) => p.replace(/<[^>]+>/g, '').trim())
    .find((p) => p.length > 60 && !/^(#|import |export |[-*|>!:]|\d+\.)/.test(p));
  if (!parrafo) return undefined;
  const t = parrafo
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\*\*|__|`|\\+$/g, '')
    .replace(/\$[^$]*\$/g, (m) => m.slice(1, -1).replace(/\\[a-z]+|[{}\\]/g, ''))
    .replace(/\s+/g, ' ')
    .trim();
  return t.length <= max ? t : t.slice(0, t.lastIndexOf(' ', max)).replace(/[,;:.]$/, '') + '…';
}
export const minutos = (cuerpo = '') => Math.max(1, Math.round(cuerpo.split(/\s+/).length / 200));
