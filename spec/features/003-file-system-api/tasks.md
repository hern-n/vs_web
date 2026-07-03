# 003 · File System Access API — Tareas

- [ ] Crear `src/lib/fileSystem.types.ts` con tipos `FileInfo`, `DirectoryHandle`, `Result<T>`.
- [ ] Crear `src/lib/fileSystem.ts` con `openFile()`, `openDirectory()`, `saveFile()`, `checkPermission()`, `isFileSystemAccessSupported()`.
- [ ] Crear `src/store/editorStore.ts` con Zustand.
- [ ] Conectar `Editor.tsx` al store (cargar contenido, detectar cambios).
- [ ] Actualizar `StatusBar.tsx` con botones Abrir/Guardar y detección de API.
- [ ] Crear `src/components/UnsupportedBanner.tsx` + CSS Module.
- [ ] Actualizar `App.tsx` para mostrar banner si no soportado.
- [ ] Probar flujo completo: abrir archivo → editar → guardar → verificar cambios en disco.
- [ ] Probar apertura de carpeta (handle de directorio).
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `roadmap.md`.
