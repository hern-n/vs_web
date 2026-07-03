# 010 · Despliegue en Vercel — Tareas

- [x] Ajustar `vite.config.ts` para producción (manualChunks para Monaco).
- [x] Crear `vercel.json` en la raíz con rewrites SPA y cabeceras.
- [x] Añadir `public/vsweblogo.svg` como logo/favicon.
- [x] Actualizar `index.html` para usar el nuevo favicon.
- [x] Implementar endpoint `/api/logo`:
  - [x] Plugin Vite `api-logo` con `configureServer` para desarrollo.
  - [x] Rewrite `/api/logo` → `/vsweblogo.svg` en `vercel.json` para producción.
- [x] Probar `npm run build` sin errores.
- [ ] Probar `npm run preview` y verificar que todo funciona.
- [ ] Desplegar con `npx vercel --prod`.
- [ ] Verificar en producción: editor, file system, explorador, config, temas, favicon, `/api/logo`.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `roadmap.md`.
