# 005 · Sistema de configuración — Tareas

- [ ] Crear `src/config/schema.ts` con tipo `UserConfig` y defaults.
- [ ] Crear `src/config/defaults.ts` con valores por defecto.
- [ ] Crear `src/config/manager.ts` con `loadConfig()`, `saveConfig()`, `validateConfig()`.
- [ ] Crear `src/store/configStore.ts` con Zustand.
- [ ] Crear `config.json` base en la raíz del proyecto.
- [ ] Actualizar `Editor.tsx` para leer configuración del store.
- [ ] Actualizar `Sidebar.tsx` para `sidebarWidth`.
- [ ] Actualizar `App.tsx` para cargar config al abrir directorio.
- [ ] Actualizar `variables.css` para aplicar tema dinámico.
- [ ] Probar: editar `config.json` → cambios se reflejan en editor.
- [ ] Probar: JSON inválido → defaults + error en status bar.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `roadmap.md`.
