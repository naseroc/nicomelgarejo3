# nicomelgarejo.com

Sitio personal hecho con [Astro](https://astro.build). Se genera como páginas estáticas: no necesita servidor ni base de datos.

## Publicar algo nuevo

Todo el contenido son archivos de texto. También puedes crearlos y editarlos desde la web o la app de GitHub.

| Qué | Dónde | Cómo |
|---|---|---|
| Una nota | `blog/2026-12-24-mi-nota/index.mdx` | La carpeta parte con la fecha. Copia el encabezado de otra nota. Con `borrador: true` no se publica. |
| Un proyecto | `proyectos/mi-proyecto.mdx` | Copia `proyectos/_plantilla.mdx`. Si escribes texto bajo el encabezado, el proyecto tiene su propia página. |
| Una clase | `docs/PAES M1/...` | El menú se arma solo con las carpetas. El número inicial define el orden. |

Las fórmulas van entre `$...$` o `$$...$$`. MathJax 4 las convierte en dibujos al compilar, así que el navegador no carga nada extra. La configuración está en `src/lib/mathjax.mjs`:

- `0,79` se compone con coma decimal. Dentro de paréntesis, corchetes o llaves visibles la coma separa, como en `(3,4)`; ahí un decimal se escribe `0{,}5`.
- Funcionan `\sen`, `\tg`, `\cosec`, `\cotg`, `\mcm` y `\mcd`.
- Un comando desconocido detiene la publicación y muestra la fórmula con el error.

Los mini ensayos usan `<PAESQuiz ... />`, sin importar nada. En ellos, el signo peso de un precio se escribe `\\$36.000`, y una fórmula mal escrita o una clave que no existe detienen la publicación.

## Publicación

El sitio se publica en Cloudflare con la configuración de `wrangler.jsonc`. Los pasos están en [PUBLICAR.md](PUBLICAR.md).

## Material reservado

**Este repositorio es público, y su historial también.** Un borrador que subas queda visible aunque después lo borres, incluso en una rama o con `borrador: true`.

1. Escribe los borradores sobre trabajos reservados fuera del repositorio.
2. Súbelos solo cuando el texto final esté autorizado, con `visibilidad: anonimizado` y la fecha en `revisado`.
3. Crea un archivo `.env`, que git ignora, con los nombres que nunca deben aparecer:

   ```
   TERMINOS_PROHIBIDOS="cliente x|proyecto y|sistema z"
   ```

`npm run build` se detiene si encuentra uno de esos términos, o si hay un caso anonimizado y falta la lista. Revisa textos, no imágenes ni PDF, y no impide un `git push`.

## Trabajar en el computador

Requiere Node 22.23 o superior.

```bash
npm install
npm run dev      # vista previa en http://localhost:4321
npm run build    # genera dist/, el buscador y la revisión de confidencialidad
npm run preview  # muestra dist/ tal como se publicará
```

El buscador funciona solo después de `npm run build`.

## Dónde está cada cosa

- `src/lib/sitio.ts`: enlaces, redes y medición. `src/lib/temas.ts`: los siete temas.
- `src/scripts/caracol3d.js`: el caracol 2D-3D. `src/scripts/linea.js`: la línea de los temas.
- `src/assets/ilustraciones/`: ilustraciones de Seba Alfaro. Su letra está cedida solo para el logo, por eso los textos usan Albert Sans.
- `latex-sources/`: fuentes LaTeX de algunas guías.
