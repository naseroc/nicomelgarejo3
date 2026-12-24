// ids de encabezados desde el texto fuente (igual que Docusaurus). Sin esto, los titulos con $formula$ cambian de ancla.
import Slugger from 'github-slugger'; import { toString } from 'mdast-util-to-string'; import { visit } from 'unist-util-visit';
export const remarkIds = () => (tree) => { const s = new Slugger(); visit(tree, 'heading', (n) => { n.data = { ...n.data, hProperties: { ...n.data?.hProperties, id: s.slug(toString(n)) } }; }); };
