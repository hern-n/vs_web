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
4. **`src/lib/fileIcons.ts`** — Mapa de extensión → SVG icono. Para extensiones conocidas (js, ts, tsx, jsx, html, css, json, md, py, rs, go, etc.) y default.
5. **`src/components/ContextMenu.tsx`** + `ContextMenu.module.css` — Menú contextual posicionado en cursor.
6. **Actualizar `store/editorStore.ts`** — Añadir `directoryHandle`, `openFile()` actualizado para usar handles.
7. **Actualizar `Sidebar.tsx`** — Renderizar `<Explorer />` cuando haya directorio abierto.

## Decisiones

- **Lazy loading** — Solo se lee el directorio raíz al abrir. Las subcarpetas se leen cuando el usuario las expande. Esto evita leer árboles enormes.
- **Iconos SVG inline** — Mapa de extensión → SVG. Sin dependencias. Prioridad a las extensiones web y lenguajes populares.
- **Menú contextual con portal** — Se renderiza en un portal al final del body para evitar problemas de z-index y overflow.

## Riesgos

- **Árbol muy profundo** — Una carpeta con 10,000 archivos puede congelar el render. Mitigación: virtualización simple (solo renderizar nodos visibles) o límite de 1000 items por carpeta.
- **Permiso de escritura denegado** — Al crear/renombrar/eliminar, el permiso puede no estar concedido. Mitigación: verificar y pedir permiso antes de cada operación.
