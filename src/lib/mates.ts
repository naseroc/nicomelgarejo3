import { componer, pegarPuntuacion } from './mathjax.mjs';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const PESO = '\uE000';

/**
 * Textos de un mini ensayo a HTML: "$...$" es fórmula, "\$" es signo peso y "\textbf{...}" es negrita.
 * Van todos juntos para que los símbolos repetidos se dibujen una sola vez.
 */
export function mates(textos: string[], prefijo: string) {
  const formulas: { tex: string }[] = [];
  const partes = new Map(
    textos.map((texto) => [
      texto,
      texto
        .replace(/\\\$/g, PESO)
        .split(/(\$[^$]+\$)/g)
        .map((p, i) => {
          if (p.length > 2 && p.startsWith('$') && p.endsWith('$')) return formulas.push({ tex: p.slice(1, -1).replaceAll(PESO, '\\$') }) - 1;
          return esc(i ? pegarPuntuacion(p) : p).replaceAll(PESO, '$').replace(/\\textbf\{([^}]*)\}/g, '<b>$1</b>').replace(/\n\s*(?=I{1,3}\))/g, '<br>');
        }),
    ]),
  );
  const { html, trazos } = componer(formulas, prefijo);
  return { trazos, html: (texto: string) => partes.get(texto)!.map((p) => (typeof p === 'number' ? html[p] : p)).join('') };
}
