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
  sucursales.js         Modal "Hacer pedido / Ver menú" con las 3 sucursales. Va en TODAS las páginas.
  header-flotante.js    La nav es sticky (queda pegada arriba al bajar, sin saltos); pegada se ve de 65 px (se pega 22 px por encima del borde) y este script mantiene centrado su contenido. Va en TODAS las páginas.
  anclas.js             Links a una sección de la misma página (index.html#menu estando en la home): scroll suave, sin recargar. Va en TODAS las páginas.
  titulos.js            Ajuste óptico: alinea la primera letra de cada título (.h) con el margen. Va en TODAS las páginas.
  hero.js               Home: ancho exacto de la frase del hero + profundidad al bajar (el nigiri se aleja y pasa detrás del logo, que queda quieto)
  carrusel.js           Carruseles ([data-car]) de home y eventos. Agrega las flechas de navegación. Nunca avanzan solos. Infinitos, o con data-fin terminan en el último
  galeria.js            quienes-somos.html: abre en grande las fotos de "10 años en fotos" (foto con zoom = cliqueable)
  historia.js           quienes-somos.html, "Cómo llegamos hasta acá": foto fija que cambia con el hito activo (el que pasa por el 40% de la pantalla)
  fotos-marquesina.js   quienes-somos.html, "10 años en fotos": duplica las fotos para que la marquesina gire sin salto
  opciones-barco.js     Elección de piezas y texto del botón en eventos.html
  opciones.js           TEMPORAL: selector "Versión A/B/C" para comparar diseños ([data-variantes])
img/                    Imágenes y video (video-delivery.mp4: fondo de "Delivery y take away" en la home)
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
- **Sin versiones en el nombre** (`home-v25.html`, `eventos-final2.html`): el historial lo lleva git. Para comparar variantes de una sección se usa el selector "Versión A/B" (`js/opciones.js`).
- Formularios para pedir un servicio: van en `solicitar/` con el nombre del servicio (`solicitar/foodtruck.html`). El de contacto es la excepción: va en la raíz (`contacto.html`).
- Una página nueva va en la raíz salvo que pertenezca a un grupo (como `solicitar/`).
- CSS y JS nuevos: un archivo por página o por comportamiento, con nombre descriptivo (`css/menu.css`, `js/filtros-menu.js`).
- Imágenes nuevas: nombre descriptivo (`img/foodtruck-noche.jpg`, `img/sucursal-ituzaingo.jpg`). Las actuales (`h8.jpg`, `p19.jpg`...) tienen nombres heredados; se pueden renombrar, pero actualizando **todas** las referencias.

## Links y rutas

- Siempre **rutas relativas con `.html`**: `href="eventos.html"`, `href="solicitar/foodtruck.html"`. Así el sitio funciona igual abriendo el archivo directo en el navegador, en un servidor local y en Vercel.
- Desde `solicitar/` se antepone `../`: `href="../contacto.html"`, `src="../img/logo-horizontal.svg"`, `href="../css/global.css"`.
- **Nunca rutas absolutas** que empiecen con `/` (`href="/contacto"`): se rompen al abrir el archivo directo.
- No activar `trailingSlash` en `vercel.json`: rompería las rutas relativas.
- Para la home se usa `index.html` (no `./` ni `/`).
- En la **home**, la nav lleva a sus secciones (`#quienes-somos`, `#menu`, `#sucursales`, `#eventos`). En las **páginas internas**, "Quiénes somos" y "Eventos" llevan a sus páginas (`quienes-somos.html`, `eventos.html`); "Nuestro menú" y "Sucursales" siguen yendo a la home. "Contacto" siempre va a `contacto.html`.
- El footer lleva a las secciones de la home.
- Anclas disponibles: `index.html#quienes-somos`, `index.html#menu`, `index.html#eventos`, `index.html#sucursales`, `index.html#resenas`, `eventos.html#foodtruck`, `eventos.html#catering`, `eventos.html#barcos`, `eventos.html#sushiman`. Si se borra o renombra un `id`, buscar y corregir los links que apuntan a él.
- **Todo link externo** (Maps, Instagram, WhatsApp, Fudo...) se abre en otra pestaña: `target="_blank" rel="noopener"`. `mailto:` y `tel:` no llevan `target`.
- Datos de contacto: mail `sushiandfriendseventos@gmail.com` (se muestra como texto "Escribinos un mail", nunca la dirección), teléfono `011 2327-9937` → `tel:+5491123279937`, WhatsApp → `https://wa.me/5491123279937`.

## CSS

- Orden de carga (respetarlo, la cascada depende de él):
  - Home: `global.css`
  - Internas: `global.css` → `internas.css` → `quienes-somos.css` o `formularios.css` según la página
- Estilos nuevos en el archivo que corresponda según el alcance. Nada de bloques `<style>` nuevos dentro del HTML.
- Componentes comunes (en `global.css`), usarlos siempre en lugar de crear variantes:
  - Etiqueta: `<span class="lbl">Texto<svg aria-hidden="true"><use href="#astb"/></svg></span>`. Un solo tamaño; el espacio hasta el título es `--lbl-gap`.
  - Encabezado de sección `.shead`: etiqueta, título (`.h`) y `.aside` con el texto. El texto arranca a la altura de las mayúsculas del título y el botón termina en su línea de base. Variante centrada: `.shead.c`.
  - Botones `.btn` (`.y` `.k` `.r` `.b` `.g` `.o`) con el mismo hover en todo el sitio; lista con asteriscos `.ast-list`; carrusel `[data-car]`; marquesina `.marq` (gira sola a velocidad fija, sin reacción al mouse).
  - Navegación de carrusel: solo flechas, sin dots. En el HTML va `<div class="car-nav"></div>` vacío y `js/carrusel.js` agrega las flechas. Sobre fondo claro van solas; sobre fotos se usa `<div class="car-nav sobre-foto"></div>`, que las pone en una píldora oscura para que se lean.
- Los componentes se comportan **igual en todo el sitio**: un cambio de comportamiento o estilo en un componente (carrusel, marquesina, botones...) se aplica en todas las páginas, no en una sola.
- Usar las variables de `:root` (`--night`, `--cream`, `--ink`, `--yellow`, `--red`, `--blue`, `--green`, `--muted`, `--line`, `--m`, `--gap`...) en lugar de colores o medidas sueltas.
- No poner `overflow:hidden` en `html` ni en `body`: rompe la nav sticky. Para cortar lo que se sale a los costados se usa `overflow-x:clip` (ya está en `global.css`).
- El único `style="..."` permitido en el HTML es el `object-position` de las fotos (para encuadrarlas) y la variable `--c` de los formularios.
- **Desktop fluido.** El diseño se armó a 1440 px, pero la página sigue el ancho de la pantalla: tiene que verse bien en monitores de 1280 a 2560 px. Todavía no hay versión mobile: no agregar responsive para celulares salvo que se pida.
  - Nada de anchos fijos de página (`width:1440px`) ni posiciones calculadas para 1440. Usar grillas con `fr`, `%`, `minmax()` y `clamp()`.
  - El margen lateral es `--m`: 70 px, y en pantallas muy anchas crece para que el contenido no pase de ~1780 px. Los fondos siempre ocupan todo el ancho.
  - El logo y el nigiri del hero (`.hero-art`) usan las coordenadas del diseño de 1440 escaladas con `--u` (1 px del diseño, entre 0,85 y 1,25 según el ancho). Para moverlos, cambiar `--x`, `--y` y `--w`.
  - Dos columnas que pueden apretarse (título grande + texto): darle a la columna de texto un `minmax()` para que no se salga de la pantalla en 1280.
  - Antes de dar por terminado un cambio de layout, revisarlo al menos en 1280, 1440 y 1920 px de ancho.

## JavaScript

- Vanilla, en archivos dentro de `js/`, cargados al final del `<body>` con `<script src="...">`. Nada de `<script>` con código dentro del HTML.
- Mantener el estilo del código existente (funciones envueltas en `(function(){ ... })();`, sin dependencias).
- Cualquier elemento con `data-modal="pedir"` o `data-modal="menu"` abre el modal de sucursales. Cada sucursal tiene su link de Fudo fijo en el HTML del modal (no se guarda ninguna sucursal elegida); `data-modal` solo cambia el título y el texto de los botones ("Pedir acá" / "Ver menú").

## Bloques repetidos en todas las páginas

No hay plantillas ni includes: estos bloques están **copiados en cada página**. Si se cambia uno, hay que cambiarlo en **todas** (hoy son 7 páginas):

- Banner de promo (`.banner`)
- Navegación (`<header class="hdr"><div class="wrap"><nav class="nav">`, va después del banner; en la home lleva además la clase `sobre-hero`): igual en todas, salvo los links de "Quiénes somos" y "Eventos" (ver *Links y rutas*)
- Footer (`<footer>`)
- Modal de sucursales (`<dialog id="sucModal">`)

Después de cambiarlos, verificar con una búsqueda que todas las páginas quedaron iguales (ojo con el `../` de las páginas de `solicitar/`).

## Pendientes conocidos

- Hay secciones con varias versiones de diseño para elegir (selector "Versión A/B/C", `js/opciones.js`). Cuando se elija, dejar fija la clase elegida y borrar las demás versiones y el script.
- Los formularios no envían nada (`onsubmit="return false"`).
- En quienes-somos.html, "Cómo llegamos hasta acá" y "El equipo" usan placeholders (`.ph-empty`) hasta tener las fotos. En "Cómo llegamos", cada placeholder se reemplaza por un `<img>`: uno por hito, en el mismo orden.

## Trabajo en equipo (git + Vercel)

- Antes de empezar: `git pull` para traer lo último.
- Commits chicos y con mensaje descriptivo en español ("Agrega página de menú", "Corrige link de sucursales en footer").
- **Se trabaja siempre sobre `main`. No se usan ramas ni Pull Requests** en este proyecto: la idea es iterar rápido. Todo commit va directo a `main` y cada push genera automáticamente el deploy en Vercel.
- No subir archivos de sistema ni secretos (ver `.gitignore`).
- Antes de hacer commit: abrir las páginas tocadas en el navegador y probar los links que se cambiaron.
