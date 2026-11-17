# odontologia-bahiense

Consultorio Odontológico Bahiense: demo de web (no se indexa)

**En vivo:** https://odontologiaprueba.costanzovalentino09.workers.dev

## Stack
HTML, CSS y JS estático, sin build. Los datos del negocio (textos, precios, WhatsApp, fotos) están en `config.js`.

## Cómo se publica
Cloudflare Workers (archivos estáticos), Worker `odontologiaprueba`. Se publica solo con cada push a `main` (Workers Builds). A mano: `npx wrangler deploy`.

`notas/` tiene prompts, capturas y referencias: no se publica (ver `.assetsignore`).

Web hecha por [Cono](https://instagram.com/cono.agency).
