# 008 · Pestañas (tabs) — Plan

## Enfoque

El store `editorStore` se amplía para manejar una lista de archivos abiertos (no solo uno). Los tabs son un componente que renderiza la lista y controla el activo. El `Editor` muestra el contenido del archivo activo.

## Implementación

1. **Actualizar `store/editorStore.ts`**:
   - `openFiles: OpenFile[]` (lista ordenada por apertura).
   - `activeFileId: string | null`.
   - `openFile(fileInfo): void` — Añade a lista si no existe, marca como activo.
   - `closeFile(id): void` — Elimina de lista, activa el anterior.
   - `setActiveFile(id): void`.
   - `isDirty[id]: boolean`.
2. **`src/components/Tabs.tsx`** + `Tabs.module.css` — Barra horizontal de pestañas. Renderiza cada `OpenFile` como tab. Muestra icono, nombre, dirty indicator y botón cerrar.
3. **`src/components/Tab.tsx`** + `Tab.module.css` — Pestaña individual. Recibe `isActive`, `isDirty`, `name`, `icon`, `onClose`, `onSelect`.
4. **Actualizar `src/components/EditorArea.tsx`** — Layout con tabs arriba y editor abajo.
5. **Actualizar `lib/commands.ts`** — Conectar `closeTab`, `nextTab`, `prevTab`.
6. **Actualizar `Explorer.tsx`** — Al hacer clic en archivo, llamar `openFile` del store.

## Decisiones

- **Cerrar última pestaña no permitido** — VS Code permite cerrar todas las pestañas mostrando pantalla de inicio. Para simplificar, mantenemos siempre al menos una pestaña abierta (la actual o un placeholder).
- **Guardado automático al cerrar** — Sin confirmación. Si la pestaña tiene cambios, se guarda antes de cerrar. Esto simplifica el flujo y evita diálogos modales.
- **Orden de apertura** — Las pestañas se ordenan por orden de apertura (no alfabético). Ctrl+Tab navega en ese orden.

## Riesgos

- **Rendimiento con muchos archivos** — 50+ pestañas pueden saturar la barra. Mitigación: las pestañas se encogen (con `min-width` y `overflow: hidden` en el texto) como VS Code.
- **Estado inconsistente** — Si un archivo se modifica externamente, el dirty state puede quedar desincronizado. Mitigación: fuera de alcance por ahora.
