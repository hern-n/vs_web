# 009 · Búsqueda en archivos — Plan

## Enfoque

Implementar la búsqueda en el explorador (feature 004). Almacenar en caché los resultados del árbol de archivos y buscar texto línea por línea con `String.includes` (sin worker por simplicidad inicial). Los resultados se renderizan en un panel similar al del explorador.

## Implementación

1. **`src/lib/search.ts`** — Funciones:
   - `searchInDirectory(handle, query, options): Promise<SearchResult[]>` — Recorre archivos del directorio (con exclusión de carpetas ignoradas), lee cada archivo y busca.
   - `SearchOptions { caseSensitive: boolean, wholeWord: boolean, excludePatterns: string[] }`.
   - `SearchResult { file: FileInfo, line: number, column: number, content: string }`.
2. **`src/components/SearchPanel.tsx`** + `SearchPanel.module.css` — Panel de búsqueda en sidebar. Input + toggles + lista de resultados.
3. **`src/components/SearchResult.tsx`** + `SearchResult.module.css` — Item de resultado individual. Muestra archivo, línea y contenido.
4. **Actualizar `store/editorStore.ts`** — Añadir `searchResults`, `isSearching`, `searchQuery`, `searchOptions`.
5. **Actualizar `Sidebar.tsx`** — Mostrar `<SearchPanel />` cuando el icono de búsqueda está activo en activity bar.
6. **Actualizar `App.tsx`** — Agregar búsqueda como opción en la activity bar (segundo icono).
7. **Conectar con `Editor.tsx`** — Al abrir resultado, posicionar cursor en línea con `editor.revealLineInCenter()` y `editor.setPosition()`.

## Decisiones

- **Búsqueda secuencial (sin Web Worker)** — Para proyectos pequeños/medianos, la búsqueda síncrona con `setTimeout` para no bloquear UI es suficiente. Si es necesario, se migrará a Worker más adelante.
- **Caché de archivos plana** — La lista plana de archivos se genera al buscar y se cachea en memoria. No se re-escanea el árbol si no ha cambiado.
- **Resultados en store** — Los resultados de búsqueda viven en el store para que el panel sea reactivo.

## Riesgos

- **Rendimiento en proyectos grandes** — Buscar en 1000+ archivos puede ser lento. Mitigación: mostrar loading state y ofrecer cancelar la búsqueda. Límite de 50 resultados iniciales.
- **Archivos binarios** — Intentar leer archivos binarios como texto produce ruido. Mitigación: excluir por extensión conocida (.png, .jpg, .ico, .woff, etc.).
