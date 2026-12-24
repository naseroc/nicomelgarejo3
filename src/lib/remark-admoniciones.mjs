// :::tip|note|info|warning|danger -> <aside class="admonicion">. Las directivas inline (":texto") vuelven a ser texto literal.
import { visit } from 'unist-util-visit';
const T = { note: 'Nota', tip: 'Tip', info: 'Info', warning: 'Atención', danger: 'Cuidado', caution: 'Precaución' };
export function remarkAdmoniciones() {
  return (tree, file) => visit(tree, (n, i, p) => {
    if (n.type === 'textDirective' || n.type === 'leafDirective') {
      const v = String(file.value).slice(n.position.start.offset, n.position.end.offset);
      p.children[i] = n.type === 'textDirective' ? { type: 'text', value: v } : { type: 'paragraph', children: [{ type: 'text', value: v }] };
    } else if (n.type === 'containerDirective' && T[n.name]) {
      const l = n.children[0]?.data?.directiveLabel ? n.children.shift().children : [{ type: 'text', value: T[n.name] }];
      n.children.unshift({ type: 'paragraph', data: { hProperties: { class: 'admonicion-titulo' } }, children: l });
      n.data = { hName: 'aside', hProperties: { class: `admonicion admonicion-${n.name}` } };
    }
  });
}
