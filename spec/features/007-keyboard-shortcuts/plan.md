# 007 · Atajos de teclado — Plan

## Enfoque

Crear un hook global `useKeyboardShortcuts` que se monta una vez en `App.tsx`. Escucha `keydown` en `window` y compara contra un mapa de atajos registrados. El mapa se construye combinando atajos por defecto + personalizados de config.

## Implementación

1. **`src/lib/commands.ts`** — Definir comandos disponibles como funciones: `'save'`, `'openFile'`, `'closeTab'`, `'nextTab'`, `'prevTab'`, `'openCommandPalette'`, `'openConfig'`, `'find'`. Cada comando es una función que interactúa con los stores.
2. **`src/lib/keybindings.ts`** — Funciones:
   - `getDefaultKeybindings(): Keybinding[]` — Atajos por defecto.
   - `mergeKeybindings(defaults, custom): Keybinding[]` — Personalizados sobreescriben defaults.
   - `parseKey(event: KeyboardEvent): string` — Convierte evento a string tipo `'Ctrl+S'`.
   - `registerCommands(commandMap: Map<string, () => void>)` — Registra comandos globales.
3. **`src/hooks/useKeyboardShortcuts.ts`** — Hook que:
   - Lee `config.keybindings` del store.
   - Construye mapa de atajos → comandos.
   - Registra listener `keydown` en window.
   - Limpia listener al desmontar.
4. **Actualizar `App.tsx`** — Montar `useKeyboardShortcuts()`.
5. **Actualizar schema/config** — Añadir `keybindings` al tipo `UserConfig`.

## Decisiones

- **Formato de tecla**: Usar notación `Ctrl+{key}`, `Shift+{key}`, `Alt+{key}` (similar a VS Code). `Ctrl+Shift+{key}` posible.
- **`event.target` check**: No ejecutar atajos si el target es input/textarea (excepto atajos del editor que maneja Monaco internamente).
- **Comandos como funciones**: Cada comando es una función simple que llama al store correspondiente. Sin sistema de eventos complejo.

## Riesgos

- **Conflicto con atajos del navegador** — Ctrl+S, Ctrl+O, Ctrl+F son atajos del navegador. Mitigación: `event.preventDefault()` en todos los atajos registrados.
- **Monaco atajos internos** — Monaco ya maneja muchos atajos (Ctrl+C, Ctrl+V, Ctrl+Z, etc.). No debemos interceptarlos. Mitigación: no registrar atajos que Monaco ya maneja.
