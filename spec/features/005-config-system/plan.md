# 005 · Sistema de configuración — Plan

## Enfoque

Crear un módulo de configuración en `src/config/` con schema, defaults y manager. El `config.json` se lee como archivo normal (usando la File System API). Se valida contra un schema usando una validación manual simple (sin librerías externas como Zod para mantener liviano el proyecto). Los valores se almacenan en un store Zustand y se aplican a los componentes via hooks.

## Implementación

1. **`src/config/schema.ts`** — Definir tipo `UserConfig` con todas las propiedades y sus defaults. Schema de validación con tipos y rangos.
2. **`src/config/defaults.ts`** — Valores por defecto de fábrica.
3. **`src/config/manager.ts`** — Clase/funciones: `loadConfig(directoryHandle): Promise<UserConfig>`, `saveConfig(directoryHandle, config): Promise<void>`, `validateConfig(raw): { config: UserConfig, errors: string[] }`.
4. **`src/store/configStore.ts`** — Store Zustand: `config: UserConfig`, `loadConfig()`, `updateConfig()`, `errors: string[]`.
5. **Crear `config.json` en proyecto** — Archivo inicial con valores por defecto.
6. **Actualizar `App.tsx`** — Cargar config al iniciar (si hay directorio abierto).
7. **Actualizar `Editor.tsx`** — Leer `fontFamily`, `fontSize`, `tabSize`, `wordWrap`, `lineNumbers`, `minimap` del store y pasarlos a Monaco.
8. **Actualizar `Sidebar.tsx`** — Leer `sidebarWidth` del store.
9. **Actualizar `variables.css`** — Aplicar `theme` desde config (clase en body: `theme-dark` / `theme-light`).

## Decisiones

- **Validación manual** — Sin Zod/Yup. El schema es un objeto con tipos y funciones validadoras simples. Esto mantiene el bundle pequeño y evita complejidad innecesaria.
- **Zustand persist middleware** — No se usa. La fuente de verdad es el archivo `config.json` en disco. El store es un caché en memoria.
- **`config.json` en la raíz del proyecto** — El archivo se crea en el directorio abierto. El usuario puede editarlo manualmente y los cambios se reflejan.

## Riesgos

- **Archivo malformado** — JSON inválido rompe la carga. Mitigación: try/catch en `JSON.parse`, si falla se usan defaults y se muestra error en status bar.
- **Propiedades desconocidas futuras** — Si se añaden nuevas props, el schema anterior no las valida. Mitigación: `validateConfig` solo advierte de props desconocidas pero no las borra.
