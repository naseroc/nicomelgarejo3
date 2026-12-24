import katex from 'katex';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const PESO = '\uE000';

/** Texto de un mini ensayo a HTML: "$...$" es fórmula, "\$" es signo peso y "\textbf{...}" es negrita. */
export const mates = (s = '') =>
  s
    .replace(/\\\$/g, PESO)
    .split(/(\$[^$]+\$)/g)
    .map((p) =>
      p.length > 2 && p.startsWith('$') && p.endsWith('$')
        ? katex.renderToString(p.slice(1, -1).replaceAll(PESO, '\\$'), { throwOnError: true, strict: false, macros: { '\\mbox': '\\text' } })
        : esc(p).replace(/\\textbf\{([^}]*)\}/g, '<b>$1</b>').replace(/\n\s*(?=I{1,3}\))/g, '<br>'),
    )
    .join('')
    .replaceAll(PESO, '$');
