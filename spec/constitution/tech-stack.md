# Tech stack y convenciones

## Tecnologías

- **Lenguaje:** TypeScript 5.7+ (strict mode)
- **Framework UI:** React 19 + Vite 6
- **Editor:** `monaco-editor` ^0.52 (mismo engine que VS Code)
- **Estado global:** Zustand 5
- **Routing:** react-router-dom (rutas `/` y `/themes`)
- **Estilos:** CSS Modules + variables CSS nativas (sistema de tokens propio con 26 temas)
- **File System API:** File System Access API nativa de Chromium (`showDirectoryPicker`, `showOpenFilePicker`, `showSaveFilePicker`)
- **Tests:** Vitest + Testing Library (cuando aplique)
- **Despliegue:** Vercel (SPA static, sin funciones serverless)
- **Lint/Formato:** ESLint 9 (flat config) + Prettier 3

## Archivos clave

- `src/App.tsx` — Componente raíz, orquesta el layout completo con rutas (`/` y `/themes`).
- `src/components/editor/Editor.tsx` — Wrapper sobre Monaco Editor con configuración reactiva.
- `src/components/sidebar/Explorer.tsx` — Árbol de archivos del directorio abierto.
- `src/lib/fileSystem.ts` — Capa de abstracción sobre File System Access API.
- `src/config/schema.ts` — Schema de `config.json` con tipos y defaults.
- `src/config/manager.ts` — Carga, guarda y valida la configuración del usuario.
- `src/store/editorStore.ts` — Estado global del editor (archivos abiertos, activo, contenido).
- `src/store/configStore.ts` — Estado global de la configuración con persistencia.
- `src/styles/variables.css` — Tokens de diseño (reset, fuentes, layout).
- `src/styles/themes/` — 13 archivos CSS de temas + barrel + `tokens.ts`.

## Comandos

- `npm run dev` — Arranca el servidor de desarrollo Vite (hot reload).
- `npm run build` — Compila TypeScript + Vite para producción.
- `npm run preview` — Sirve el build localmente para previsualizar.
- `npm run lint` — ESLint sobre `src/`.
- `npm run format` — Prettier sobre `src/`.
- `npm run test` — Vitest (cuando haya tests).

## Convenciones

- **Nombres:** camelCase para variables y funciones, PascalCase para componentes React y tipos.
- **Archivos:** Un componente por archivo. CSS Module con mismo nombre: `Editor.tsx` + `Editor.module.css`.
- **Imports:** Primero react/externos, luego locales, luego estilos. Sin barriles (*) index.
- **Errores:** Funciones asíncronas de file system devuelven `Result<T, Error>` (objeto con `ok`/`err`). Componentes muestran error en StatusBar.
- **Idioma:** Código fuente (nombres, comentarios, strings de UI) en español. Solo tipos e interfaces en inglés por convención TypeScript.
- **Validación:** Toda entrada externa (config.json, file system) se valida con schema en tiempo de carga.

## Estilo visual

- **Sistema de color:** Conjunto de variables CSS (token) con 26 temas (13 familias × 2 variantes). Tema por defecto: `monocolor` (B&N).
- **Tipografía:** `'Cascadia Code', 'Fira Code', 'JetBrains Mono', monospace` para editor. Sistema: `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` para UI.
- **Layout:** Flexbox. Activity bar 48px, sidebar 260px (colapsable), status bar 22px.
- **Responsive:** Sin responsive. El editor requiere un mínimo de 800px de ancho. Se muestra advertencia si la ventana es muy pequeña.

## Límites duros

- **No backend:** Prohibido añadir server, base de datos, API routes, funciones serverless o cualquier código que ejecute en servidor.
- **No extensiones:** Prohibido implementar sistema de extensiones VS Code. Si se necesita una feature, va al core del proyecto.
- **No terminal:** Prohibido emular terminal (xterm.js, etc.).
- **No Git:** Prohibido integrar Git u otros VCS.
- **No registrarse:** Sin cuentas de usuario, sin autenticación, sin localStorage de preferencias del servidor.
- **Sin `node_modules` en producción:** Todo el código debe correr en el navegador sin dependencias de Node.js.
