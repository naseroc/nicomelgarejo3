# Publicar en Cloudflare

El sitio se publica con el proyecto de Cloudflare Pages `nicomelgarejo3`, que ya tiene conectados este repositorio y el dominio `nicomelgarejo.com`.

- Un cambio en `main` actualiza el sitio.
- Un cambio en cualquier otra rama genera una vista previa, con su propia dirección. No aparece en los buscadores, pero cualquiera con el enlace puede abrirla.

## Configuración del proyecto

En [Workers y Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages), abre `nicomelgarejo3` y entra a **Configuración**:

| Campo | Valor |
|---|---|
| Comando de compilación | `npm run build` |
| Directorio de salida | `dist` |
| Rama de producción | `main` |
| Secreto `TERMINOS_PROHIBIDOS` | En Producción y en Vista previa, por separado |

El secreto lleva los nombres que nunca deben aparecer, separados por `|` y sin comillas: `cliente x|proyecto y`. Es la misma lista del archivo `.env`. Si falta, no se publica nada.

## Revisar antes de publicar

1. Sube los cambios a una rama distinta de `main`.
2. En **Implementaciones**, abre la dirección de la vista previa.
3. Revisa la portada, una clase con figuras, un mini ensayo y el buscador, también en el teléfono.
4. Pasa los cambios a `main`. Si las implementaciones automáticas de producción están en pausa, actívalas antes en **Configuración > Control de ramas**.

## Si algo sale mal

- **Una publicación con error no reemplaza el sitio:** sigue la versión anterior. El motivo está en **Implementaciones**, en los detalles de esa publicación.
- **Volver a una versión anterior:** en **Implementaciones**, abre el menú de tres puntos de la versión buena y elige volver a ella (*Rollback to this deployment*). Después corrige el error en `main`, porque el próximo cambio vuelve a publicar lo que haya ahí.
- **No borres los registros DNS del dominio:** `files` guarda las figuras de las clases, y también están `cursos` y el correo.

## Dejar el repositorio privado

Cloudflare Pages también funciona con un repositorio privado, mientras su app de GitHub conserve el acceso. Hazlo cuando el sitio nuevo lleve unos días funcionando.

En GitHub: **Settings > General > Danger Zone > Change repository visibility**. Lo que ya fue público pudo haberse copiado: hacerlo privado protege lo nuevo.
