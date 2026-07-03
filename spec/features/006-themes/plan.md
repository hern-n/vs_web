# 006 · Temas visuales — Plan

## Enfoque

Definir todas las variables de color en `variables.css` con dos conjuntos de valores bajo selectores `.theme-dark` y `.theme-light`. Los componentes del shell ya usan `var(--color-fg)` y `var(--color-bg)`, por lo que solo es necesario cambiar la clase en `<body>`.

## Implementación

1. **`src/styles/variables.css`** — Reorganizar en secciones:
   - Sección de colores base: `--color-bg`, `--color-fg`, `--color-bg-secondary`, etc.
   - Sección de componentes: `--activity-bar-bg`, `--sidebar-bg`, `--status-bar-bg`, etc.
   - Sección de editor: `--editor-bg`, `--editor-line-highlight`, etc.
   - Cada variable definida dentro de `.theme-dark {}` y `.theme-light {}`.
2. **`src/styles/themes/dark.css`** — Valores específicos del tema oscuro (VS Code Dark+ palette).
3. **`src/styles/themes/light.css`** — Valores específicos del tema claro (VS Code Light+ palette).
4. **Actualizar `App.tsx`** — Leer `config.theme` del store y aplicar clase `theme-dark` o `theme-light` al body.
5. **Actualizar `Editor.tsx`** — Al cambiar `config.theme`, llamar `monaco.editor.setTheme('vs-dark' | 'vs')`.
6. **Actualizar todos los CSS Modules** — Reemplazar colores fijos por `var(--variable)`.
7. **Verificar que no hay fugas** — Ningún color hardcodeado fuera de las variables.

## Decisiones

- **Variables CSS en lugar de CSS-in-JS** — Más rápido, sin runtime, funciona con CSS Modules perfectamente.
- **Paleta basada en VS Code** — Los valores hex se obtienen inspeccionando el tema Dark+ y Light+ de VS Code original.
- **Transición instantánea** — Sin animación de transición en colores para evitar parpadeo y mantener la sensación de VS Code.

## Riesgos

- **Olvidar una variable** — Un componente puede tener un color hardcodeado. Mitigación: revisión manual de cada componente y su CSS Module.
- **Tema de Monaco desync** — Si el tema de Monaco se cambia antes de que las variables CSS estén actualizadas, hay un frame de diferencia. Mitigación: cambiar ambos en el mismo microtask.
