# 002 · Monaco Editor integrado — Plan

## Enfoque

Usar `monaco-editor` directamente (no wrapper npm como `@monaco-editor/react`) para tener control total sobre la instancia y evitar dependencias intermedias. Se crea un hook personalizado `useMonaco` que maneja el ciclo de vida.

## Implementación

1. **Instalar `monaco-editor`** — `npm install monaco-editor`.
2. **Configurar Vite para Monaco** — Los workers de Monaco necesitan config especial en `vite.config.ts` con el plugin `vite-plugin-monaco-editor` (o config manual de workers).
3. **`src/lib/useMonaco.ts`** — Hook que acepta un `containerRef` y opciones, devuelve la instancia del editor. Crea/destruye el editor con `useEffect`.
4. **`src/components/Editor.tsx`** + `Editor.module.css` — Wrapper que usa `useMonaco`. Recibe `language` como prop. Contenido dummy inicial.
5. **`src/styles/editor.css`** — Estilos globales para el contenedor de Monaco (forzar `height: 100%`).
6. **Actualizar `EditorArea.tsx`** — Reemplazar placeholder por `<Editor />`.

## Decisiones

- **Workers manualmente** — Los workers de Monaco (syntax highlighting, autocompletado) se configuran vía Vite para que se sirvan como archivos estáticos. Sin plugin externo para minimizar dependencias.
- **Hook vs componente** — El hook `useMonaco` separa la lógica del rendering. El componente `Editor` solo pasa el ref y props.
- **Tema oscuro por defecto** — Monaco viene con `vs-dark` incorporado. Se aplica al crear la instancia.

## Riesgos

- **Workers no cargan en producción** — Los workers de Monaco deben compilarse y servirse correctamente. Mitigación: configurar `monaco-editor/esm/vs/editor/editor.worker.js` como entrada en Vite y copiar workers al build.
- **Redimensionado** — Monaco no se redimensiona solo. Mitigación: llamar `editor.layout()` en un `ResizeObserver` en el contenedor.
