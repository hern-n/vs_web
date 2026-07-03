# 001 · Shell del editor — Plan

## Enfoque

Crear el layout con CSS Grid, replicando las proporciones de VS Code. Cada sección es un componente React independiente con su propio CSS Module. Los datos dummy son strings fijos en los componentes.

## Implementación

1. **`src/styles/variables.css`** — Definir variables de layout: `--activity-bar-width: 48px`, `--sidebar-width: 260px`, `--status-bar-height: 22px`, colores base de fondo y texto.
2. **`src/components/ActivityBar.tsx`** + `ActivityBar.module.css` — Barra vertical con 3 botones (Explorador, Buscar, Config). Estado activo controlado por prop/estado local.
3. **`src/components/Sidebar.tsx`** + `Sidebar.module.css` — Panel lateral que muestra título y contenido placeholder. Se oculta cuando ningún icono está activo.
4. **`src/components/EditorArea.tsx`** + `EditorArea.module.css` — Área central con mensaje placeholder centrado.
5. **`src/components/StatusBar.tsx`** + `StatusBar.module.css` — Barra inferior con texto fijo y listener de resize para mostrar dimensiones.
6. **`src/components/App.tsx`** — Orquestador: layout grid, estado de sidebar activo (`useState`), importa todos los componentes.
7. **`src/main.tsx`** — Punto de entrada React, renderiza `<App />`.
8. **`src/App.module.css`** — Grid layout: 3 columnas (activity bar, sidebar, editor) + fila para status bar.
9. **`index.html`** — Shell HTML mínimo con `<div id="root">`.

## Decisiones

- **CSS Grid para layout** — Más declarativo que Flexbox para este tipo de estructura de 4 áreas. VS Code usa Grid internamente.
- **Estado local en App** — El estado del sidebar activo es simple (string | null). No necesita Zustand todavía. Se migrará a store global cuando haya más features.
- **Iconos SVG inline** — Cada botón de activity bar tiene su SVG hardcodeado. Sin dependencias de iconos.

## Riesgos

- **Overflow del editor** — El área del editor debe ocupar el espacio restante sin crear scroll horizontal. Mitigación: `min-width: 0` y `overflow: hidden` en el contenedor grid.
- **Altura total** — El layout debe ocupar exactamente 100vh sin scroll. Mitigación: `height: 100vh; overflow: hidden` en body.
