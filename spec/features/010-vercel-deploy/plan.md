# 010 · Despliegue en Vercel — Plan

## Enfoque

Configurar Vite para producción con output en `dist/`. Crear `vercel.json` en la raíz. Probar localmente con `npm run preview` antes de desplegar. Usar `vercel --prod` para el despliegue inicial.

## Implementación

1. **`vite.config.ts`** — Ajustes de build:
   - `base: '/'` (para dominio raíz o custom).
   - `outDir: 'dist'`.
   - `chunkSizeWarningLimit: 500`.
   - `rollupOptions.output.manualChunks` — Separar `monaco-editor` en chunk propio (grande).
   - Plugin `api-logo` con `configureServer` que agrega middleware para `/api/logo` que lee `public/vsweblogo.svg` y lo sirve con `Content-Type: image/svg+xml`.
2. **`vercel.json`** — Configuración:
   ```json
   {
     "rewrites": [
       { "source": "/api/logo", "destination": "/vsweblogo.svg" },
       { "source": "/(.*)", "destination": "/index.html" }
     ],
     "headers": [
       {
         "source": "/assets/(.*)",
         "headers": [
           { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
         ]
       }
     ]
   }
   ```
3. **`public/vsweblogo.svg`** — Logo SVG con círculo blanco de fondo, usado como favicon y expuesto en `/api/logo`.
4. **`index.html`** — `<link rel="icon" type="image/svg+xml" href="/vsweblogo.svg" />`.
5. **`package.json`** — Añadir `"vercel-build": "npm run build"` script.
6. **Probar build** — `npm run build` + `npm run preview` para verificar funcionamiento local.
7. **Desplegar** — `npx vercel --prod`.
8. **Verificar** — Probar todas las features en producción.

## Decisiones

- **Sin Vercel Analytics ni Speed Insights** — Para mantener el bundle mínimo y sin dependencias de tracking.
- **Manual chunks** — `monaco-editor` es grande (~7MB). Separarlo en un chunk propio permite caching independiente y carga paralela.
- **Cache inmutable para assets** — Los archivos en `assets/` tienen hash en nombre, por lo que pueden cachearse por un año.

## Riesgos

- **Monaco workers no cargan en producción** — Los workers de Monaco deben ser copiados al build. Mitigación: configurar Vite para que los workers de Monaco se sirvan desde `node_modules/monaco-editor/esm/vs/editor/editor.worker.js`.
- **Ruta base incorrecta** — Si se despliega en subruta, los assets pueden no cargar. Mitigación: usar `base: '/'` y desplegar en dominio raíz o subdominio.
