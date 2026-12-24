# Publicar en Cloudflare

Cloudflare compila y publica el sitio solo, cada vez que cambia la rama `main`. El plan gratuito alcanza: son páginas estáticas, sin código en el servidor.

Haz los pasos en este orden. El sitio actual sigue funcionando hasta el paso 4.

## 1. Pasar el sitio nuevo a `main`

Cloudflare publica desde `main`, así que el sitio nuevo tiene que estar ahí antes de conectar nada.

Antes, en GitHub, abre **Settings > Pages** y confirma que diga **Deploy from a branch** con la rama `gh-pages`. Revisa también en Cloudflare, en **Workers & Pages**, si hay un proyecto antiguo de Pages conectado a este repositorio: también compila cuando cambia `main`. Si el sitio actual sale de ahí, pausa primero sus publicaciones automáticas en **Settings > Build > Branch control**.

## 2. Conectar el repositorio

Entra a la cuenta de Cloudflare donde está `nicomelgarejo.com`: el proyecto y el dominio tienen que estar en la misma cuenta. Si esa cuenta es del trabajo, decide primero si quieres tener ahí tu sitio personal.

1. En [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages), elige **Create application** y luego **GitHub**.
2. Autoriza la app de Cloudflare en GitHub, elige **Only select repositories** y marca solo este repositorio. Después selecciónalo en la lista.
3. Completa:

   | Campo | Valor |
   |---|---|
   | Nombre del proyecto | `nicomelgarejo` (igual al `name` de `wrangler.jsonc`) |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |

4. Agrega el secreto `TERMINOS_PROHIBIDOS` en **Build variables and secrets** (puede estar en **Advanced settings**), con los nombres que nunca deben aparecer, sin comillas: `cliente x|proyecto y`. Es la misma lista del archivo `.env`. Si falta, la publicación se detiene.
5. Publica.
6. En **Settings > Build > Branch control**, confirma que la rama de producción sea `main` y desactiva **Enable Preview Builds**.

Si no encontraste dónde poner el secreto en el paso 4, agrégalo en **Settings > Build > Build variables and secrets**. Luego, en **Deployments > View build history**, elige **Retry build**.

## 3. Revisar la dirección de prueba

El sitio queda en `https://nicomelgarejo.<tu-cuenta>.workers.dev`. Los buscadores no la indexan y la medición de visitas no se activa ahí. Revisa la portada, una clase con figuras, un mini ensayo y el buscador, también en el teléfono.

## 4. Apuntar el dominio

El dominio ya usa los servidores de Cloudflare, así que solo cambia a dónde apunta la dirección principal. **No toques los registros `files` (las figuras de las clases), `cursos`, `MX` ni `TXT` (el correo).**

1. En el dominio, abre **DNS > Records** y guarda una copia con **Export**. Anota también qué registros tienen el proxy activado (nube naranja).
2. Deja abierta en otra pestaña la página del proyecto donde se agregan dominios: **Domains > Add Domain**, o **Settings > Domains & Routes > Add > Custom domain**.
3. Borra solo los registros `A`, `AAAA` o `CNAME` cuyo nombre sea `nicomelgarejo.com` o `@`. Si el dominio aparece en **Custom domains** de un proyecto antiguo de Pages, quítalo de ahí justo después.
4. De inmediato, agrega `nicomelgarejo.com` en la otra pestaña. Entre estos dos pasos el sitio puede fallar un momento.
5. Para `www`, deja su registro con el proxy activado y crea en **Rules** una regla con la plantilla **Redirect from WWW to root**. En **SSL/TLS > Edge Certificates**, confirma que **Always Use HTTPS** esté activado.
6. Agrega el dominio también a `wrangler.jsonc`, para que quede escrito en el repositorio:

   ```jsonc
   "routes": [{ "pattern": "nicomelgarejo.com", "custom_domain": true }],
   ```

Comprueba `https://nicomelgarejo.com`, una clase con figuras, `http://www.nicomelgarejo.com` y que el correo siga llegando.

**Para volver atrás**, mientras el repositorio siga público:

1. Si ya hiciste el punto 6, quita la línea `routes` y espera a que termine esa publicación. Si no, la siguiente volvería a tomar el dominio.
2. Quita el dominio del proyecto y desactiva la regla de `www`.
3. Repón los registros de tu copia, con el proxy como estaba. Si el dominio estaba en un proyecto de Pages, agrégalo ahí de nuevo.

## 5. Dejar el repositorio privado

Espera unos días con el sitio nuevo funcionando. Si había un proyecto antiguo de Pages, desconéctalo del repositorio o elimínalo. En el plan gratuito de GitHub, al volver privado un repositorio se apaga su sitio de GitHub Pages, y ya no podrías volver atrás.

En GitHub: **Settings > General > Danger Zone > Change repository visibility**. Lo que ya fue público pudo haberse copiado: hacerlo privado protege lo nuevo.

## Si algo sale mal después

- **Una publicación con error no reemplaza el sitio:** sigue la versión anterior. El motivo está en **Deployments > View build history**, y ahí mismo puedes repetirla con **Retry build**.
- **Volver a una versión anterior:** en **Deployments**, abre el menú de tres puntos de la versión buena y elige **Rollback**. Después corrige el error en `main`, porque el próximo cambio vuelve a publicar lo que haya ahí.
- **Probarlo en el computador como lo sirve Cloudflare:** `npm run build` y luego `npx wrangler dev`.
