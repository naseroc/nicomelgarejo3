// Reemplaza las fórmulas que marca remark-math por su dibujo en SVG.
import { fromHtml } from 'hast-util-from-html';
import { toText } from 'hast-util-to-text';
import { visitParents } from 'unist-util-visit-parents';
import { componer, pegarPuntuacion } from './mathjax.mjs';

export const rehypeMathJax = () => (tree, file) => {
  const usos = [];
  visitParents(tree, 'element', (n, padres) => {
    const clases = [n.properties?.className ?? []].flat();
    if (!clases.includes('language-math')) return;
    const bloque = clases.includes('math-display') || padres.at(-1)?.tagName === 'pre';
    const nodo = padres.at(-1)?.tagName === 'pre' ? padres.at(-1) : n;
    usos.push({ nodo, padre: nodo === n ? padres.at(-1) : padres.at(-2), tex: toText(n, { whitespace: 'pre' }), bloque });
  });
  if (!usos.length) return;
  let r;
  try {
    r = componer(usos);
  } catch (e) {
    file.fail(e.message);
  }
  const hast = (h) => fromHtml(h, { fragment: true }).children;
  usos.forEach(({ nodo, padre }, i) => {
    const k = padre.children.indexOf(nodo), sigue = padre.children[k + 1];
    // El signo que viene después de una fórmula no debe quedar solo al comienzo de la línea siguiente.
    if (sigue?.type === 'text') sigue.value = pegarPuntuacion(sigue.value);
    padre.children.splice(k, 1, ...hast(r.html[i]));
  });
  tree.children.push(...hast(r.trazos));
};
