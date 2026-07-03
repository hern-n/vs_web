# 004 · Explorador de archivos — Tareas

- [ ] Añadir `readDirectory()`, `createFile()`, `createDirectory()`, `deleteEntry()`, `renameEntry()` a `fileSystem.ts`.
- [ ] Crear `src/lib/fileIconMap.ts` con mapa extensión → `{ glyph, color }` usando Nerd Font.
- [ ] Actualizar `src/lib/fileIcons.ts` con `getFileIcon(filename): FileIconEntry` con lookup en 2 pasos (1er punto → último punto → default).
- [ ] Actualizar `src/icons/index.tsx`: añadir `FileTypeIcon`, refactorizar `FolderIcon`/`FolderOpenIcon` para usar constantes.
- [ ] Crear `src/components/Explorer.tsx` + `Explorer.module.css`.
- [ ] Crear `src/components/ExplorerItem.tsx` + `ExplorerItem.module.css`.
- [ ] Crear `src/components/ContextMenu.tsx` + `ContextMenu.module.css`.
- [ ] Actualizar `editorStore.ts` con `directoryHandle` y estado del explorador.
- [ ] Actualizar `Sidebar.tsx` para mostrar `<Explorer />`.
- [ ] Probar apertura de carpeta y navegación del árbol.
- [ ] Probar crear, renombrar y eliminar archivos/carpetas.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `roadmap.md`.
