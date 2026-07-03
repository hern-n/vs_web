# 010 · Despliegue en Vercel

**Estado:** propuesta

## Qué hace

Configura el proyecto para ser desplegado en Vercel como SPA estática. Incluye `vercel.json` con rewrites para SPA (manejo de rutas), cabeceras de seguridad y optimizaciones de build. El build de Vite se optimiza para producción con separación de chunks y compresión.

## Por qué

El proyecto debe estar disponible online. Vercel es la plataforma de despliegue más simple para SPAs estáticas y ofrece dominio, HTTPS y CDN gratuitos.

## Criterios de aceptación

- [ ] `npm run build` genera los archivos estáticos en `dist/`.
- [ ] `vercel.json` configura rewrites para SPA (`/*` → `/index.html`).
- [ ] `vercel.json` configura cabeceras de seguridad (CORS, X-Content-Type-Options, etc.).
- [ ] Los workers de Monaco se sirven correctamente desde CDN.
- [ ] El build se despliega en Vercel y la app funciona completamente.
- [ ] La URL de producción carga el editor sin errores 404.
- [ ] Se configura un dominio personalizado si aplica.

## Fuera de alcance

- Serverless functions (no aplica, es SPA).
- CI/CD (se despliega manualmente desde Vercel CLI o GitHub).
- Edge functions.
- Analytics o monitoreo.
