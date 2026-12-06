# Sushi & Friends: reglas del proyecto

Sitio web de Sushi & Friends (cadena de sushi de Zona Oeste, GBA). Hoy son **maquetas navegables** para revisar el diseño y el recorrido del usuario.
Trabajan dos personas (Joel y Euge) sobre el mismo repo de GitHub. Vercel publica automáticamente cada push.

Todo el contenido, los nombres de archivo, los comentarios y los mensajes de commit van **en español**.

## Stack: solo HTML, CSS y JavaScript

- HTML, CSS y JavaScript "vanilla". **Nada más.**
- Sin frameworks (React, Vue, Tailwind, Bootstrap, jQuery...), sin `package.json`, sin npm, sin paso de build, sin preprocesadores (Sass, etc.).
- La única dependencia externa es la tipografía **Inter Tight** de Google Fonts.
- Si una tarea parece necesitar algo de lo anterior, **preguntar antes** de agregarlo.

## Estructura

```
index.html              Home                       → /
quienes-somos.html      Quiénes somos              → /quienes-somos
eventos.html            Eventos                    → /eventos
contacto.html           Formulario de contacto     → /contacto
solicitar/
  foodtruck.html        Formulario foodtruck       → /solicitar/foodtruck
  barcos.html           Formulario barcos de sushi → /solicitar/barcos
  sushiman.html         Formulario sushiman        → /solicitar/sushiman
css/
  global.css            Variables, componentes, nav, footer y secciones de la home. Va en TODAS las páginas.
  internas.css          Todas las páginas menos la home (header oscuro, secciones de servicios).
  quienes-somos.css     Solo quienes-somos.html
  formularios.css       contacto.html y solicitar/*.html
js/
  sucursales.js         Modal "Hacer pedido / Ver menú" y sucursal elegida en la nav. Va en TODAS las páginas.
  header-flotante.js    Nav fija arriba al bajar. Va en TODAS las páginas.
  titulos.js            Ajuste óptico: alinea la primera letra de cada título (.h) con el margen. Va en TODAS las páginas.
  hero.js               Home: ancho exacto de la frase del hero + nigiri que se va al bajar
  carrusel.js           Carruseles ([data-car]) de home, eventos y quienes-somos. Infinitos, o con data-fin terminan en el último
  galeria.js            quienes-somos.html: abre en grande las fotos de "10 años en fotos" (foto con zoom = cliqueable)
  marquesina.js         Marquesinas (.marq): aceleran al pasar el mouse. Home y quienes-somos.html
  opciones-barco.js     Elección de piezas y texto del botón en eventos.html
  opciones.js           TEMPORAL: selector "Versión A/B/C" para comparar diseños ([data-variantes])
img/                    Imágenes
_archivo/               Páginas fuera de uso. No se publican en Vercel ni se linkean.
```

Vercel tiene `cleanUrls` activado (`vercel.json`): `contacto.html` se publica como `/contacto`.

## Sitio privado: no indexar

El sitio es de uso interno y **no debe aparecer en buscadores**. Hay dos protecciones, y las dos se mantienen:

- `vercel.json` manda el header `X-Robots-Tag: noindex, nofollow, noarchive` en todas las respuestas.
- Cada página lleva `<meta name="robots" content="noindex, nofollow">` en el `<head>`, justo después del `viewport`. **Toda página nueva tiene que incluirla.**

No agregar `robots.txt` con `Disallow`: impediría que los buscadores lean el `noindex` y la URL igual podría aparecer en resultados. Sacar estas protecciones solo cuando se decida lanzar el sitio.

## Ver el sitio en local

```bash
npx serve .
```

Abre el sitio en http://localhost:3000 con URLs limpias (`/contacto`, `/solicitar/foodtruck`), igual que en Vercel. Requiere Node.js. Después de editar un archivo, recargar el navegador. También funciona abrir `index.html` directo, sin servidor.

## Nomenclatura de archivos

- Minúsculas, palabras separadas con guiones (`kebab-case`), en español, **sin tildes ni ñ**: `quienes-somos.html`, `resenas.html`.
- **Sin versiones en el nombre** (`home-v25.html`, `eventos-final2.html`): el historial lo lleva git. Para probar una variante, se trabaja en una rama.
- Formularios para pedir un servicio: van en `solicitar/` con el nombre del servicio (`solicitar/foodtruck.html`). El de contacto es la excepción: va en la raíz (`contacto.html`).
- Una página nueva va en la raíz salvo que pertenezca a un grupo (como `solicitar/`).
- CSS y JS nuevos: un archivo por página o por comportamiento, con nombre descriptivo (`css/menu.css`, `js/filtros-menu.js`).
- Imágenes nuevas: nombre descriptivo (`img/foodtruck-noche.jpg`, `img/sucursal-ituzaingo.jpg`). Las actuales (`h8.jpg`, `p19.jpg`...) tienen nombres heredados; se pueden renombrar, pero actualizando **todas** las referencias.

## Links y rutas

- Siempre **rutas relativas con `.html`**: `href="eventos.html"`, `href="solicitar/foodtruck.html"`. Así el sitio funciona igual abriendo el archivo directo en el navegador, en un servidor local y en Vercel.
- Desde `solicitar/` se antepone `../`: `href="../contacto.html"`, `src="../img/logo.png"`, `href="../css/global.css"`.
- **Nunca rutas absolutas** que empiecen con `/` (`href="/contacto"`): se rompen al abrir el archivo directo.
- No activar `trailingSlash` en `vercel.json`: rompería las rutas relativas.
- Para la home se usa `index.html` (no `./` ni `/`).
- En la **home**, la nav lleva a sus secciones (`#quienes-somos`, `#menu`, `#sucursales`, `#eventos`). En las **páginas internas**, "Quiénes somos" y "Eventos" llevan a sus páginas (`quienes-somos.html`, `eventos.html`); "Nuestro menú" y "Sucursales" siguen yendo a la home. "Contacto" siempre va a `contacto.html`.
- El footer lleva a las secciones de la home.
- Anclas disponibles: `index.html#quienes-somos`, `index.html#menu`, `index.html#eventos`, `index.html#sucursales`, `index.html#resenas`, `eventos.html#foodtruck`, `eventos.html#catering`, `eventos.html#barcos`, `eventos.html#sushiman`. Si se borra o renombra un `id`, buscar y corregir los links que apuntan a él.
- Links externos: `target="_blank" rel="noopener"`.

## CSS

- Orden de carga (respetarlo, la cascada depende de él):
  - Home: `global.css`
  - Internas: `global.css` → `internas.css` → `quienes-somos.css` o `formularios.css` según la página
- Estilos nuevos en el archivo que corresponda según el alcance. Nada de bloques `<style>` nuevos dentro del HTML.
- Componentes comunes (en `global.css`), usarlos siempre en lugar de crear variantes:
  - Etiqueta: `<span class="lbl">Texto<svg aria-hidden="true"><use href="#astb"/></svg></span>`. Un solo tamaño; el espacio hasta el título es `--lbl-gap`.
  - Encabezado de sección `.shead`: etiqueta, título (`.h`) y `.aside` con el texto. El texto arranca a la altura de las mayúsculas del título y el botón termina en su línea de base. Variante centrada: `.shead.c`.
  - Botones `.btn` (`.y` `.k` `.r` `.b` `.g` `.o`) con el mismo hover en todo el sitio; lista con asteriscos `.ast-list`; carrusel `[data-car]`; marquesina `.marq`.
- Usar las variables de `:root` (`--night`, `--cream`, `--ink`, `--yellow`, `--red`, `--blue`, `--green`, `--muted`, `--line`, `--m`, `--gap`...) en lugar de colores o medidas sueltas.
- El único `style="..."` permitido en el HTML es el `object-position` de las fotos (para encuadrarlas) y la variable `--c` de los formularios.
- El diseño es **desktop de ancho fijo 1440 px** (`html,body{width:1440px}`). Todavía no hay versión mobile: no agregar responsive salvo que se pida.

## JavaScript

- Vanilla, en archivos dentro de `js/`, cargados al final del `<body>` con `<script src="...">`. Nada de `<script>` con código dentro del HTML.
- Mantener el estilo del código existente (funciones envueltas en `(function(){ ... })();`, sin dependencias).
- Cualquier elemento con `data-modal="pedir"` o `data-modal="menu"` abre el modal de sucursales. `data-producto="..."` lleva a ese producto en Fudo.

## Bloques repetidos en todas las páginas

No hay plantillas ni includes: estos bloques están **copiados en cada página**. Si se cambia uno, hay que cambiarlo en **todas** (hoy son 7 páginas):

- Banner de promo (`.banner`)
- Navegación (`<nav class="nav">`): igual en todas, salvo los links de "Quiénes somos" y "Eventos" (ver *Links y rutas*)
- Footer (`<footer>`)
- Modal de sucursales (`<dialog id="sucModal">`)

Después de cambiarlos, verificar con una búsqueda que todas las páginas quedaron iguales (ojo con el `../` de las páginas de `solicitar/`).

## Pendientes conocidos

- Links de Fudo (pedidos y menú por sucursal): están en `#` dentro de `js/sucursales.js` (`TIENDA` y `PRODUCTOS`).
- Hay secciones con varias versiones de diseño para elegir (selector "Versión A/B/C", `js/opciones.js`). Cuando se elija, dejar fija la clase elegida y borrar las demás versiones y el script.
- "Ver todas en Google" (reseñas), WhatsApp y teléfono: sin destino real todavía.
- Los formularios no envían nada (`onsubmit="return false"`).

## Trabajo en equipo (git + Vercel)

- Antes de empezar: `git pull` para traer lo último.
- Commits chicos y con mensaje descriptivo en español ("Agrega página de menú", "Corrige link de sucursales en footer").
- Recomendado: cada cambio en su propia rama y Pull Request a `main`. Vercel genera un link de preview por cada rama/PR; lo que entra a `main` es lo que queda publicado.
- No subir archivos de sistema ni secretos (ver `.gitignore`).
- Antes de hacer commit: abrir las páginas tocadas en el navegador y probar los links que se cambiaron.
