# 010 · Despliegue en Vercel

**Estado:** propuesta

## Qué hace

Configura el proyecto para ser desplegado en Vercel como SPA estática. Incluye `vercel.json` con rewrites para SPA (manejo de rutas), cabeceras de seguridad y optimizaciones de build. El build de Vite se optimiza para producción con separación de chunks y compresión.

## Por qué

El proyecto debe estar disponible online. Vercel es la plataforma de despliegue más simple para SPAs estáticas y ofrece dominio, HTTPS y CDN gratuitos.

## Criterios de aceptación

- [x] `npm run build` genera los archivos estáticos en `dist/`.
- [x] `vercel.json` configura rewrites para SPA (`/*` → `/index.html`).
- [x] `vercel.json` configura cabeceras de seguridad (CORS, X-Content-Type-Options, etc.).
- [x] Los workers de Monaco se sirven correctamente desde CDN.
- [x] El build se despliega en Vercel y la app funciona completamente.
- [x] La URL de producción carga el editor sin errores 404.
- [ ] Se configura un dominio personalizado si aplica.
- [x] Favicon propio (`/vsweblogo.svg`) en lugar del placeholder de Vite.
- [x] Endpoint `/api/logo` expone el favicon como SVG:
  - En desarrollo: middleware de Vite (`configureServer`) que sirve el SVG con `Content-Type: image/svg+xml`.
  - En producción: rewrite en `vercel.json` (`/api/logo` → `/vsweblogo.svg`).

## Fuera de alcance

- Serverless functions (no aplica, es SPA).
- CI/CD (se despliega manualmente desde Vercel CLI o GitHub).
- Edge functions.
- Analytics o monitoreo.
