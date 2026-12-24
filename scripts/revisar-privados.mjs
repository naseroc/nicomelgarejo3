// Barrera de confidencialidad, parte de "npm run build".
// La lista de términos (clientes, proyectos, sistemas internos) NO se guarda en el repositorio, porque es público:
//   TERMINOS_PROHIBIDOS="cliente x|proyecto y"   en el archivo .env (ignorado por git) o como secreto del servicio que publica.
// --antes revisa las fuentes. Sin ese argumento revisa además dist/.
import fs from 'node:fs';
import path from 'node:path';

const R = path.resolve(import.meta.dirname, '..'), errores = [];
if (fs.existsSync(`${R}/.env`)) process.loadEnvFile(`${R}/.env`);
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])) : []);
// Sin las comillas que se cuelan al copiar el valor desde .env: con ellas, el primer y el último término no se detectarían.
const terminos = (process.env.TERMINOS_PROHIBIDOS ?? '').trim().replace(/^(["'])(.*)\1$/s, '$2').split('|').map((s) => s.trim()).filter(Boolean);
// WORKERS_CI lo define Workers Builds; CF_PAGES, Cloudflare Pages.
if ((process.env.WORKERS_CI || process.env.CF_PAGES) && !terminos.length) errores.push('falta el secreto TERMINOS_PROHIBIDOS en las variables de compilación de Cloudflare');

for (const f of walk(`${R}/proyectos`).filter((f) => /\.mdx?$/.test(f) && !path.basename(f).startsWith('_') && !f.includes('/_privado/'))) {
  const v = fs.readFileSync(f, 'utf8').match(/^visibilidad:\s*(\S+)/m)?.[1];
  if (!['publico', 'anonimizado'].includes(v)) errores.push(`${path.relative(R, f)}: visibilidad "${v ?? 'sin definir'}" no puede publicarse`);
  if (v === 'anonimizado' && !terminos.length) errores.push(`${path.relative(R, f)}: es un caso anonimizado y falta la lista TERMINOS_PROHIBIDOS`);
}
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
const re = terminos.length && new RegExp('(?<![\\p{L}\\p{N}])(' + terminos.map((t) => norm(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\\p{N}])', 'u');
const fuentes = ['docs', 'blog', 'proyectos', 'src'].flatMap((d) => walk(`${R}/${d}`)).filter((f) => !f.includes('/_privado/'));
const salida = process.argv.includes('--antes') ? [] : walk(`${R}/dist`).filter((f) => /\.(html|xml|js|json|txt)$/.test(f));
const archivos = [...fuentes, ...salida];
if (re) for (const f of archivos) if (re.test(norm(path.relative(R, f) + '\n' + fs.readFileSync(f, 'utf8')))) errores.push(`${path.relative(R, f)}: contiene un término de la lista`);
if (errores.length) {
  console.error('CONFIDENCIALIDAD, no se publica:\n - ' + errores.join('\n - '));
  process.exit(1);
}
console.log(`Confidencialidad: ${archivos.length} archivos revisados, ${terminos.length} términos en la lista.`);
