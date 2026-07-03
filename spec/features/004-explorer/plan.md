# 004 · Explorador de archivos — Plan

## Enfoque

Construir un árbol recursivo a partir del `FileSystemDirectoryHandle`. Cada nodo es un componente React que se renderiza recursivamente. Los iconos de archivo se asignan por extensión mediante un mapa.

## Implementación

1. **`src/lib/fileSystem.ts`** — Añadir:
   - `readDirectory(handle): Promise<FileEntry[]>` — Lee el directorio recursivamente (solo 2 niveles por defecto, lazy loading para subcarpetas).
   - `createFile(parentHandle, name): Promise<FileSystemFileHandle>`
   - `createDirectory(parentHandle, name): Promise<FileSystemDirectoryHandle>`
   - `deleteEntry(parentHandle, name): Promise<void>`
   - `renameEntry(parentHandle, oldName, newName): Promise<void>`
2. **`src/components/Explorer.tsx`** + `Explorer.module.css` — Componente principal del árbol. Toma el `DirectoryHandle` del store y renderiza `ExplorerItem` recursivamente.
3. **`src/components/ExplorerItem.tsx`** + `ExplorerItem.module.css` — Un nodo del árbol (archivo o carpeta). Expandible si es carpeta. Muestra icono + nombre.
4. **`src/lib/fileIconMap.ts`** — Mapa de extensión → `{ glyph: string; color: string }` usando Nerd Font glyphs. Archivo separado que crecerá con el tiempo. Contiene:
   - `DEFAULT_FILE_GLYPH = '\uF016'`
   - `FOLDER_GLYPH_CLOSED = '\uF07B'`
   - `FOLDER_GLYPH_OPEN = '\uF07C'`
   - `FILE_ICONS: Record<string, FileIconEntry>` con ~100+ entradas.
5. **`src/lib/fileIcons.ts`** — Función `getFileIcon(filename): FileIconEntry` con lookup en 2 pasos:
   - Paso 1: extensión desde el primer `.` del nombre.
   - Paso 2 (fallback): extensión desde el último `.`.
   - Paso 3 (fallback final): `DEFAULT_FILE_GLYPH`.
6. **`src/icons/index.tsx`** — Añadir componente `FileTypeIcon` que renderiza un span con Nerd Font, glyph y color. Refactorizar `FolderIcon`/`FolderOpenIcon` para usar las constantes de `fileIconMap.ts`.
7. **`src/components/ContextMenu.tsx`** + `ContextMenu.module.css` — Menú contextual posicionado en cursor.
8. **Actualizar `store/editorStore.ts`** — Añadir `directoryHandle`, `openFile()` actualizado para usar handles.
9. **Actualizar `Sidebar.tsx`** — Renderizar `<Explorer />` cuando haya directorio abierto.

## Decisiones

- **Lazy loading** — Solo se lee el directorio raíz al abrir. Las subcarpetas se leen cuando el usuario las expande. Esto evita leer árboles enormes.
- **Iconos Nerd Font glyphs** — Mapa de extensión → `{ glyph, color }` usando la Nerd Font ya incluida en el proyecto. Sin dependencias externas. Prioridad a las extensiones web y lenguajes populares.
- **Menú contextual con portal** — Se renderiza en un portal al final del body para evitar problemas de z-index y overflow.

## Riesgos

- **Árbol muy profundo** — Una carpeta con 10,000 archivos puede congelar el render. Mitigación: virtualización simple (solo renderizar nodos visibles) o límite de 1000 items por carpeta.
- **Permiso de escritura denegado** — Al crear/renombrar/eliminar, el permiso puede no estar concedido. Mitigación: verificar y pedir permiso antes de cada operación.
