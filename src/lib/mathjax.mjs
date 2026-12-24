// LaTeX a SVG con MathJax 4, al compilar el sitio. El navegador recibe el dibujo listo, sin JavaScript,
// y un MathML oculto para los lectores de pantalla.
import { liteAdaptor } from '@mathjax/src/js/adaptors/liteAdaptor.js';
import { AssistiveMmlHandler } from '@mathjax/src/js/a11y/assistive-mml.js';
import { HTMLHandler } from '@mathjax/src/js/handlers/html/HTMLHandler.js';
import { mathjax } from '@mathjax/src/js/mathjax.js';
import { TeX } from '@mathjax/src/js/input/tex.js';
import { SVG } from '@mathjax/src/js/output/svg.js';
import { MathJaxNewcmFont } from '@mathjax/mathjax-newcm-font/js/svg.js';
import '@mathjax/src/js/input/tex/base/BaseConfiguration.js';
import '@mathjax/src/js/input/tex/ams/AmsConfiguration.js';
import '@mathjax/src/js/input/tex/boldsymbol/BoldsymbolConfiguration.js';
import '@mathjax/src/js/input/tex/cancel/CancelConfiguration.js';
import '@mathjax/src/js/input/tex/color/ColorConfiguration.js';
import '@mathjax/src/js/input/tex/configmacros/ConfigMacrosConfiguration.js';
import '@mathjax/src/js/input/tex/textmacros/TextMacrosConfiguration.js';

/** 'TeX': letras en cursiva, como en un libro. 'upright': letras derechas, como unicode-math con math-style=upright. */
const ESTILO_DE_LETRAS = 'TeX';

/** Funciones con su nombre en español, como las define babel. */
const MACROS = {
  sen: '\\operatorname{sen}',
  tg: '\\operatorname{tg}',
  cosec: '\\operatorname{cosec}',
  cotg: '\\operatorname{cotg}',
  mcm: '\\operatorname{mcm}',
  mcd: '\\operatorname{mcd}',
};

const ERRORES = {
  UndefinedControlSequence: 'usa un comando que MathJax no conoce',
  UnknownEnv: 'usa un entorno que MathJax no conoce',
  MissingCloseBrace: 'le falta cerrar una llave',
  ExtraOpenMissingClose: 'le falta cerrar una llave',
  ExtraCloseMissingOpen: 'le sobra una llave de cierre',
  MissingArgFor: 'le falta el argumento de un comando',
};

const adaptor = liteAdaptor();
mathjax.asyncLoad ??= (archivo) => import(archivo);
const salida = new SVG({
  fontData: MathJaxNewcmFont,
  fontCache: 'global', // cada símbolo se dibuja una vez por página; ver trazos()
  linebreaks: { inline: true }, // una fórmula larga dentro de un párrafo puede cortarse en sus operadores
  displayOverflow: 'overflow', // una fórmula aparte que no cabe se desplaza; ver .formula en lectura.css
});
const documento = AssistiveMmlHandler(new HTMLHandler(adaptor)).create('', {
  InputJax: new TeX({
    // Lista cerrada: sin require, autoload ni html, que cargan código o agregan enlaces y estilos.
    packages: ['base', 'ams', 'boldsymbol', 'cancel', 'color', 'configmacros', 'textmacros'],
    mathStyle: ESTILO_DE_LETRAS,
    macros: MACROS,
    formatError: (_, e) => {
      throw e;
    },
  }),
  OutputJax: salida,
});
await salida.font.loadDynamicFiles();

/**
 * La coma decimal va pegada a sus cifras: `0,79` se compone como `0{,}79`. Dentro de paréntesis, corchetes o
 * llaves visibles, y en un subíndice, una coma separa, como en (3,4) o {2,3}; ahí un decimal se escribe `0{,}5`.
 */
export function comaDecimal(tex) {
  let dentro = 0;
  return tex.replace(/_\{[^{}]*\}|\\[{}]|\\[a-zA-Z]+|\\.|[()[\]]|(?<=\d),(?=\d|\\overline\{\d)/gs, (s) => {
    if (s === ',') return dentro ? s : '{,}';
    if (s === '(' || s === '[' || s === '\\{') dentro++;
    else if (s === ')' || s === ']' || s === '\\}') dentro = Math.max(0, dentro - 1);
    return s;
  });
}

/**
 * Un juego de fórmulas para un mismo trozo de página. `prefijo` evita que dos trozos repitan los id de sus símbolos.
 * Las fórmulas se convierten de una vez, porque MathJax guarda los símbolos en una sola lista.
 */
export function componer(formulas, prefijo = '') {
  salida.fontCache.clearCache();
  salida.fontCache.clearLocalID();
  // Datos internos de MathJax que aquí no se usan y triplican el peso de la página.
  const limpiar = (s) =>
    s
      .replace(/ (data-(latex|mml-node|c|mjx-[\w-]+|variant|width|break-align|semantic-[\w-]+)|xmlns(:xlink)?|unselectable)="[^"]*"/g, '')
      .replaceAll('xlink:href=', 'href=')
      .replaceAll('> </mjx-break>', '></mjx-break>'); // el espacio lo pone lectura.css
  const conPrefijo = (s) => (prefijo ? s.replace(/(id="|href="#)MJX-/g, `$1${prefijo}-MJX-`) : s);
  const html = formulas.map(({ tex, bloque = false }) => {
    try {
      documento.reset();
      return conPrefijo(limpiar(adaptor.outerHTML(documento.convert(comaDecimal(tex), { display: bloque }))));
    } catch (e) {
      throw new Error(`La fórmula "${tex.trim()}" ${ERRORES[e.id] ?? 'no se pudo componer'}. MathJax dice: ${e.message}`);
    }
  });
  const trazos = conPrefijo(adaptor.outerHTML(salida.fontCache.getCache()));
  return { html, trazos: `<svg class="trazos" aria-hidden="true" width="0" height="0">${trazos}</svg>` };
}

/** Une con la fórmula anterior el signo de puntuación que la sigue (U+2060 impide cortar la línea ahí). */
export const pegarPuntuacion = (texto) => texto.replace(/^(?=[.,;:?!)\]])/, '\u2060');
