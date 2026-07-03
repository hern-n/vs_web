# 003 · File System Access API — Plan

## Enfoque

Crear un módulo `src/lib/fileSystem.ts` que encapsule toda la API de File System Access. Expone funciones async que devuelven `Result<T, Error>`. El store del editor se actualiza con el contenido y metadatos del archivo.

## Implementación

1. **`src/lib/fileSystem.ts`** — Funciones:
   - `openFile(): Promise<Result<FileInfo>>` — `showOpenFilePicker` → leer contenido con `file.text()`.
   - `openDirectory(): Promise<Result<DirectoryHandle>>` — `showDirectoryPicker`.
   - `saveFile(handle: FileSystemFileHandle, content: string): Promise<Result<void>>` — Escribir con `createWritable`.
   - `checkPermission(handle): Promise<PermissionState>` — Verificar/requerir permiso.
   - `isFileSystemAccessSupported(): boolean` — Detectar disponibilidad.
2. **`src/lib/fileSystem.types.ts`** — Tipos: `FileInfo { name, content, handle, path? }`, `DirectoryHandle`, `Result<T>`.
3. **`src/store/editorStore.ts`** — Store Zustand con: `currentFile: FileInfo | null`, `isDirty: boolean`, `openFile()`, `saveFile()`, `setContent()`.
4. **`src/components/Editor.tsx`** — Conectar al store: cargar contenido, detectar cambios para `isDirty`.
5. **`src/components/StatusBar.tsx`** — Botones "Abrir archivo", "Abrir carpeta", "Guardar". Check de disponibilidad API.
6. **`src/components/UnsupportedBanner.tsx`** — Banner mostrado cuando API no está disponible.
7. **Actualizar `App.tsx`** — Detectar soporte y mostrar banner si no.

## Decisiones

- **Result<T> pattern** — En lugar de try/catch por todas partes, usar tipo `{ ok: true, value: T } | { ok: false, error: string }` para manejo de errores predecible.
- **Reutilizar handle al guardar** — Si el archivo ya fue abierto y tenemos el `FileSystemFileHandle`, lo reutilizamos en lugar de pedir `showSaveFilePicker` de nuevo.
- **Permiso readwrite** — Se pide permiso de escritura condicionalmente (solo al guardar), para no asustar al usuario al abrir.

## Riesgos

- **Permiso revocado** — Chromium puede revocar permisos. Mitigación: verificar `handle.queryPermission()` antes de guardar y pedir de nuevo si es necesario.
- **Archivos grandes** — Archivos > 50MB pueden congelar el navegador. Mitigación: mostrar advertencia y leer streaming si es viable.
- **Solo Chromium** — Firefox y Safari no soportan la API. Mitigación: detección temprana y banner informativo.
