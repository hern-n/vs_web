# 006 · Temas visuales — Tareas

## Sesión 1 (infraestructura de temas)

- [x] Instalar `react-router-dom`
- [x] Migrar variables de `variables.css` a `themes/monocolor.css` (dark + light actuales como Monocolor B&N)
- [x] Limpiar `variables.css` (solo reset, fonts, layout vars, scrollbar, keyframes)
- [x] Crear barrel `themes/index.css` con @import de todos
- [x] Crear `themes/monocolor.css` con bloques `[data-theme='monocolor']` y `[data-theme='monocolor-light']`
- [x] Crear 12 archivos CSS de temas restantes (dracula → rose-pine)
- [x] Crear `themes/tokens.ts` con objetos ThemeDef (todos los colores para preview)
- [x] Definir `THEME_NAMES` y actualizar tipo `UserConfig.theme` a `string` en `schema.ts`
- [x] Actualizar `defaults.ts`: `theme: 'one-dark'`
- [x] Actualizar `manager.ts`: validar tema contra `THEME_NAMES`
- [x] Importar `themes/index.css` en `main.tsx`
- [x] Envolver `<App />` con `<BrowserRouter>` en `main.tsx`
- [x] Añadir rutas en `App.tsx`: `/` (layout actual), `/themes` (`ThemePicker`)
- [x] Eliminar className `theme-${config.theme}` del div raíz
- [x] Actualizar `configStore.ts`: `applyTheme()` usa `data-theme` attribute
- [x] Añadir `PaletteIcon` en `icons/index.tsx`

## Sesión 1b (post-implementación)

- [x] Añadir `--hl-*` variables (keyword, string, comment, number, builtin, type, title) a todos los CSS y tokens.ts
- [x] Actualizar ThemePicker.module.css: usar `var(--hl-*)` en lugar de `var(--code-*)`
- [x] Arreglar tokenizador: patrones multi-palabra (`def name`, `class Name`) antes de keywords individuales
- [x] Arreglar viewBox del PaletteIcon (de `1280` a `1500 1500 9900 9900`)
- [x] Monocolor borders: `--color-border` y `--sidebar-border` usan color opuesto (`#ffffff` / `#000000`)
- [x] Persistencia de tema en localStorage (no se pierde al recargar ni al abrir carpeta sin config.json)
- [x] `loadConfig()` acepta `fallbackTheme` para preservar tema guardado

## Sesión 2 (componentes)

- [x] ActivityBar: añadir botón paleta entre Search y Settings → navega a `/themes`
- [x] ActivityBar: toggle button (si ya estás en `/themes`, `navigate(-1)`)
- [x] SettingsPanel: cambiar `<select>` por `<input>` text + botón con icono SVG "Ver temas"
- [x] SettingsPanel: validar tema contra `THEME_NAMES`, mostrar error si inválido
- [x] Crear `ThemePicker.tsx`:
  - [x] Galería scrollable con 26 bloques de tema
  - [x] MiniNavbar, MiniCard, MiniCodeBlock (componentes internos)
  - [x] Índice lateral derecho con scroll suave, nombres con `white-space: nowrap`, `overflow-x: auto`
  - [x] Botón "Aplicar este tema" → persiste, se queda en `/themes`, preserva scroll
  - [x] Botón volver "← Volver" con estilo de borde
  - [x] Título con icono SVG de paleta
  - [x] Preview de sintaxis Python con tokenización completa
- [x] Crear `ThemePicker.module.css`
- [x] Actualizar `MonacoEditor.tsx`: tema Monaco según `config.theme.includes('-light')`

## Sesión 3 (verificación)
 
 - [x] Verificar `npm run lint` (tsc --noEmit)
 - [x] Verificar `npm run build`
 - [x] Probar cambio de tema desde Settings (input text)
 - [x] Probar galería `/themes` con todos los temas
 - [x] Probar toggle del botón paleta en ActivityBar
 - [x] Probar que Monaco cambia de tema correctamente
 - [x] Probar tema inválido → mensaje de error
 - [x] Mover a "Hecho" en `spec/constitution/roadmap.md`

## Sesión 4 (Monaco theme engine custom)

- [x] Crear `src/lib/monacoTheme.ts` con `applyMonacoTheme()` que lee CSS vars del DOM y define tema Monaco `'vsweb-custom'`
  - [x] Mapeo de `--editor-bg`/`--editor-fg` → `editor.background`/`editor.foreground`
  - [x] Mapeo de `--hl-*` → token rules (keyword, string, comment, number, type, builtin, title, function, etc.)
  - [x] Mapeo de `--color-border`, `--color-hover`, `--color-accent`, `--color-bg-*` → editor colors (scrollbar, widgets, line highlight, selection, brackets, etc.)
  - [x] Detección automática dark/light base desde el valor de `--editor-bg`
  - [x] Llamar `monaco.editor.setTheme('vsweb-custom')` tras definir
- [x] Integrar en `MonacoEditor.tsx`:
  - [x] Importar `applyMonacoTheme` y llamarlo en `useEffect` cuando `config.theme` cambia
  - [x] Usar `theme: 'vsweb-custom'` en lugar de `'vs-dark'`/`'vs'`
- [x] Build pasa con 0 errores
