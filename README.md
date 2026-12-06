# Sushi & Friends: sitio web

Maquetas navegables del sitio de Sushi & Friends, hechas en HTML, CSS y JavaScript (sin frameworks ni build).

## Ver el sitio en tu compu

Abrí `index.html` en el navegador. No hace falta instalar nada.

Si preferís un servidor local (por ejemplo, para probar las URLs limpias como `/contacto`):

```bash
npx serve .
```

Queda en http://localhost:3000.

## Sitio privado

El sitio no se indexa en buscadores: hay un header `X-Robots-Tag` en `vercel.json` y un `<meta name="robots">` en cada página. Ver [CLAUDE.md](CLAUDE.md).

## Publicación

El repo está conectado a Vercel: cada push genera un deploy automático. Las ramas y Pull Requests generan un link de preview; `main` es el sitio publicado.

## Reglas del proyecto

Estructura, nomenclatura y convenciones: ver [CLAUDE.md](CLAUDE.md). Claude Code lo lee automáticamente al abrir el proyecto.
