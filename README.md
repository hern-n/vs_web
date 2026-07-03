# VS Web

**Editor de código web ligero tipo VS Code, sin backend, basado en Monaco Editor y la File System Access API de Chromium.**

VS Web es un editor de código que corre completamente en el navegador. Abre y guarda archivos directamente desde tu sistema de archivos local sin necesidad de servidor, base de datos ni instalación. Ideal para ediciones rápidas desde cualquier dispositivo con Chromium.

**[Demo en vivo](https://vs-web.vercel.app)**

---

## Captura

```
┌─────────┬─────────────────────────────────────────────┐
│ ActBar  │  Tabs                              ┌──────┐ │
│  📁     │ ┌─────┬──────┬──────┐              │Search│ │
│  🔍     │ │ app │ utils│ index│              └──────┘ │
│  ⚙️     │ ├─────┴──────┴──────┤                       │
│  🎨     │ │                   │                       │
│         │ │   Monaco Editor   │                       │
│         │ │   (código)        │                       │
│         │ │                   │                       │
│         │ │                   │                       │
│         │ ├───────────────────┤                       │
│         │ │ StatusBar: Chromium │ 0,0 │ 💾            │
└─────────┴─────────────────────────────────────────────┘
```

---

## Características

### Shell del editor
- Layout visual de VS Code: Activity Bar, Sidebar, Editor Area, Tabs, Status Bar
- Sidebar colapsable y redimensionable (arrastrando el borde, 100–600px)
- Diseño 1:1 con VS Code en proporciones y colores

### Monaco Editor
- Motor de edición completo (resaltado sintáctico, plegado, autocompletado, bracket matching)
- 80+ lenguajes soportados (TypeScript, JavaScript, Python, Rust, Go, HTML, CSS, JSON, etc.)
- Web Workers para compilación TypeScript/JavaScript, JSON, CSS
- Colorización de pares de brackets, ligaduras tipográficas
- Configurable: fuente, tamaño, tab size, word wrap, line numbers, minimapa

### File System Access API
- Abrir archivos individuales con el selector nativo del sistema operativo
- Abrir directorios completos con permisos de lectura/escritura
- Guardar archivos (incluyendo detección de archivos modificados)
- Crear, renombrar y eliminar archivos y directorios
- Lectura recursiva de directorios con límite de profundidad

### Explorador de archivos
- Árbol del directorio abierto en la sidebar
- Iconos de tipo de archivo vía Nerd Font (106 extensiones mapeadas)
- Directorios expandibles/colapsables
- Menú contextual: renombrar, eliminar (archivos y directorios)
- Renombrado inline con Enter/Escape
- Crear nuevo archivo/carpeta desde la cabecera del explorador

### 26 temas de color
- 13 familias de temas × 2 variantes (dark + light): Monocolor, Dracula, Catppuccin, One Dark, Nord, Solarized, Monokai, Tokyo Night, Gruvbox, Night Owl, Ayu, SynthWave '84, Rosé Pine
- Tema aplicado mediante atributo `data-theme` en `<html>`
- Persistencia del tema en `localStorage`
- Galería completa en `/themes` con previsualización de cada tema
- El tema de Monaco se sincroniza automáticamente con las variables CSS del tema activo

### Sistema de configuración
- Archivo `config.json` en la raíz del proyecto abierto
- Validación de schema al cargar
- Valores por defecto para toda la configuración
- Panel de ajustes en la sidebar (tema, fuente, tamaño, tab size, word wrap, line numbers, minimapa, ancho de sidebar)
- Atajo `Ctrl+,` para abrir `config.json` directamente

### Pestañas
- Múltiples archivos abiertos simultáneamente
- Indicadores: archivo modificado (punto), activo (borde inferior), botón de cierre
- Navegación por click o teclado
- Cierre automático con guardado de sesión

### Búsqueda en archivos
- Buscar texto en todos los archivos del directorio abierto
- Toggle de case-sensitive y palabra completa
- Resultados agrupados con número de línea y vista previa del contenido
- Click en resultado abre el archivo y revela la línea en el editor
- Debounce de 300ms en la entrada
- Excluye automáticamente node_modules, .git, dist

### Atajos de teclado
- Sistema completo de keybindings vía command registry
- Atajos por defecto para todas las operaciones principales
- Extensible para añadir nuevos comandos

### Persistencia de sesión
- Lista de archivos abiertos guardada en `sessionStorage`
- Handle del directorio guardado en IndexedDB (sobrevive recargas de página)
- Restauración automática de la sesión al recargar
- Diálogo de confirmación al cerrar carpeta con archivos sin guardar
- Manejo graceful de archivos eliminados y permisos revocados

---

## Stack tecnológico

| Capa          | Tecnología                                      |
|---------------|-------------------------------------------------|
| Lenguaje      | TypeScript 5.7+ (strict mode)                   |
| Framework UI  | React 19                                        |
| Build tool    | Vite 6                                          |
| Editor        | Monaco Editor 0.52 (mismo engine que VS Code)   |
| Estado global | Zustand 5                                       |
| Routing       | React Router DOM 7                              |
| Estilos       | CSS Modules + CSS Custom Properties (26 temas)  |
| FS API        | File System Access API (Chromium nativo)        |
| Lint/Formato  | ESLint 9 + Prettier 3                           |
| Despliegue    | Vercel (SPA estática, sin serverless)           |
| Fuente        | JetBrains Mono Nerd Font                        |

---

## Arquitectura

### Capas

```
┌─────────────────────────────────────────────┐
│             Monaco Editor                    │
├─────────────────────────────────────────────┤
│         Componentes React                    │
│  ActivityBar / Sidebar / Explorer            │
│  EditorArea / Tabs / StatusBar / Search      │
│  SettingsPanel / ThemePicker / WelcomePanel  │
├─────────────────────────────────────────────┤
│           Estado (Zustand)                   │
│  editorStore (archivos, tabs, búsqueda)      │
│  configStore (config, tema)                  │
├─────────────────────────────────────────────┤
│              Librerías                       │
│  fileSystem.ts / commands.ts / keybindings   │
│  monacoTheme.ts / sessionStore / useMonaco   │
├─────────────────────────────────────────────┤
│           Configuración                      │
│  schema.ts / defaults.ts / manager.ts        │
├─────────────────────────────────────────────┤
│           Estilos                           │
│  CSS Modules + variables CSS + 26 temas     │
└─────────────────────────────────────────────┘
```

### Árbol de componentes

```
<BrowserRouter>
  <App>
    <Routes>
      <Route path="/">
        <MainLayout>
          <UnsupportedBanner />
          <div.layout>
            <ActivityBar />       ← explorador / búsqueda / ajustes / paleta
            <Sidebar>
              <Explorer />        ← cuando activeView='explorer'
              <SearchPanel />     ← cuando activeView='search'
              <SettingsPanel />   ← cuando activeView='settings'
            </Sidebar>
            <div.resizeHandle />  ← arrastrable para redimensionar
            <EditorArea>
              <Tabs>
                <Tab /> (×N)
              </Tabs>
              <Editor>
                <WelcomePanel />  ← cuando no hay archivo abierto
                <MonacoEditor />  ← cuando hay archivo abierto
              </Editor>
            </EditorArea>
          </div>
          <StatusBar />
        </MainLayout>
      </Route>
      <Route path="/themes">
        <ThemePicker />           ← galería completa de temas
      </Route>
    </Routes>
  </App>
</BrowserRouter>
```

---

## Primeros pasos

### Requisitos

- **Navegador:** Chromium (Chrome, Edge, Brave, Opera) — la File System Access API solo funciona en navegadores basados en Chromium.
- **Node.js:** 18+ (solo para desarrollo)
- **npm:** 9+

### Instalación

```bash
git clone https://github.com/tu-usuario/vs-web.git
cd vs-web
npm install
```

### Desarrollo

```bash
npm run dev
```

Abre `http://localhost:5173` en Chromium.

### Producción

```bash
npm run build
npm run preview
```

El build se genera en `dist/`.

### Comandos disponibles

| Comando             | Descripción                                       |
|---------------------|---------------------------------------------------|
| `npm run dev`       | Servidor de desarrollo Vite con HMR               |
| `npm run build`     | Compilar TypeScript + Vite para producción        |
| `npm run preview`   | Servir build localmente para previsualizar        |
| `npm run lint`      | ESLint sobre `src/`                               |
| `npm run format`    | Prettier sobre `src/`                             |

---

## Uso

### Abrir un archivo
- `Ctrl+O` o botón "Abrir archivo" en la pantalla de bienvenida
- Selecciona cualquier archivo de texto con el selector nativo

### Abrir una carpeta
- Botón "Abrir carpeta" en la pantalla de bienvenida o en la cabecera del explorador
- Concede permisos de lectura/escritura cuando el navegador lo solicite
- El explorador mostrará el árbol de archivos del directorio

### Guardar
- `Ctrl+S` o botón 💾 en la Status Bar
- Los archivos modificados muestran un punto indicador (·) en la pestaña

### Navegación entre archivos
- Click en las pestañas para cambiar de archivo
- `Ctrl+Tab` / `Ctrl+Shift+Tab` para siguiente/anterior
- `Ctrl+W` para cerrar la pestaña activa

### Configuración
- `Ctrl+,` para abrir `config.json`
- O usa el panel de ajustes en la sidebar (icono ⚙️ en Activity Bar)

### Búsqueda
- `Ctrl+F` o icono 🔍 en Activity Bar
- Escribe el texto a buscar; los resultados aparecen agrupados por archivo
- Toggle case-sensitive (🔤) y palabra completa (📄)

### Temas
- Abre la paleta de temas con el icono 🎨 en Activity Bar
- O visita `/themes` para ver la galería completa con previsualizaciones
- El tema se persiste automáticamente

---

## Temas

26 variantes de color distribuidas en 13 familias:

| Familia        | Dark              | Light                 |
|----------------|-------------------|-----------------------|
| Monocolor      | `monocolor`       | `monocolor-light`     |
| Dracula        | `dracula`         | `dracula-light`       |
| Catppuccin     | `catppuccin`      | `catppuccin-light`    |
| One Dark       | `one-dark`        | `one-dark-light`      |
| Nord           | `nord`            | `nord-light`          |
| Solarized      | `solarized`       | `solarized-light`     |
| Monokai        | `monokai`         | `monokai-light`       |
| Tokyo Night    | `tokyo-night`     | `tokyo-night-light`   |
| Gruvbox        | `gruvbox`         | `gruvbox-light`       |
| Night Owl      | `night-owl`       | `night-owl-light`     |
| Ayu            | `ayu`             | `ayu-light`           |
| SynthWave '84  | `synthwave-84`    | `synthwave-84-light`  |
| Rosé Pine      | `rose-pine`       | `rose-pine-light`     |

Cada tema define ~28 variables CSS que cubren fondo, foreground, bordes, colores de syntax highlighting, etc. El tema de Monaco Editor se genera dinámicamente leyendo estas variables del DOM, asegurando que el editor siempre coincida con el tema visual.

---

## Sistema de configuración

La configuración se almacena en `config.json` en la raíz del directorio abierto.

### Valores por defecto

```json
{
  "theme": "monocolor",
  "fontFamily": "'Cascadia Code', 'Fira Code', 'JetBrains Mono', 'Consolas', monospace",
  "fontSize": 14,
  "tabSize": 2,
  "wordWrap": "off",
  "lineNumbers": "on",
  "minimap": true,
  "sidebarWidth": 260,
  "explorer": {
    "autoReveal": true
  }
}
```

### Campos

| Campo          | Tipo    | Valores                                        | Default                            |
|----------------|---------|------------------------------------------------|------------------------------------|
| `theme`        | string  | Ver lista de temas                             | `"monocolor"`                      |
| `fontFamily`   | string  | Cualquier fuente monoespaciada                 | `"'Cascadia Code', ..."`           |
| `fontSize`     | number  | 8–72                                           | `14`                               |
| `tabSize`      | number  | 1–8                                            | `2`                                |
| `wordWrap`     | string  | `"on"`, `"off"`, `"wordWrapColumn"`            | `"off"`                            |
| `lineNumbers`  | string  | `"on"`, `"off"`, `"relative"`                  | `"on"`                             |
| `minimap`      | boolean | `true`, `false`                                | `true`                             |
| `sidebarWidth` | number  | 100–600                                        | `260`                              |
| `explorer.autoReveal` | boolean | `true`, `false`                       | `true`                             |

La configuración se valida al cargarse. Los valores inválidos se reemplazan por el default y se registra un error en consola.

---

## Atajos de teclado

| Atajo                | Acción                        |
|----------------------|-------------------------------|
| `Ctrl+S`             | Guardar archivo               |
| `Ctrl+O`             | Abrir archivo                 |
| `Ctrl+W`             | Cerrar pestaña activa         |
| `Ctrl+Tab`           | Siguiente pestaña             |
| `Ctrl+Shift+Tab`     | Pestaña anterior              |
| `Ctrl+ArrowRight`    | Siguiente pestaña             |
| `Ctrl+ArrowLeft`     | Pestaña anterior              |
| `Ctrl+,`             | Abrir `config.json`           |
| `Ctrl+F`             | Abrir búsqueda                |

---

## Estructura del proyecto

```
vs-web/
├── index.html                  # HTML shell con <div id="root">
├── package.json                # Dependencias y scripts
├── tsconfig.json               # Configuración de TypeScript
├── vite.config.ts              # Configuración de Vite
├── vercel.json                 # Configuración de despliegue Vercel
├── config.json                 # Configuración del usuario (creada al abrir carpeta)
├── LICENSE                     # Licencia MIT
│
├── public/
│   └── fonts/
│       ├── JetBrainsMonoNerdFont-Regular.ttf
│       ├── JetBrainsMonoNerdFont-Italic.ttf
│       └── JetBrainsMonoNerdFont-Bold.ttf
│
├── src/
│   ├── main.tsx                # Entry point: renderiza React, configura Monaco Workers
│   ├── App.tsx                 # Componente raíz: rutas y layout principal
│   ├── App.module.css          # Estilos del layout principal
│   ├── file-system.d.ts        # Tipos TS para File System Access API
│   ├── vite-env.d.ts           # Tipos de Vite
│   │
│   ├── components/
│   │   ├── ActivityBar.tsx     # Barra de actividades (explorador, búsqueda, ajustes, paleta)
│   │   ├── Sidebar.tsx         # Contenedor de sidebar (explorer/search/settings)
│   │   ├── Explorer.tsx        # Árbol de archivos del directorio abierto
│   │   ├── ExplorerItem.tsx    # Elemento recursivo del árbol (archivo/directorio)
│   │   ├── EditorArea.tsx      # Área principal: tabs + editor
│   │   ├── Editor.tsx          # Wrapper: WelcomePanel o MonacoEditor
│   │   ├── MonacoEditor.tsx    # Integración directa con Monaco Editor
│   │   ├── Tabs.tsx            # Barra de pestañas
│   │   ├── Tab.tsx             # Pestaña individual
│   │   ├── SearchPanel.tsx     # Panel de búsqueda en archivos
│   │   ├── SettingsPanel.tsx   # Panel de ajustes de configuración
│   │   ├── StatusBar.tsx       # Barra de estado inferior
│   │   ├── WelcomePanel.tsx    # Pantalla de bienvenida
│   │   ├── ContextMenu.tsx     # Menú contextual reutilizable
│   │   ├── UnsupportedBanner.tsx  # Advertencia de navegador no compatible
│   │   └── ThemePicker.tsx     # Galería de temas en /themes
│   │
│   ├── config/
│   │   ├── schema.ts           # Tipos de UserConfig y validación
│   │   ├── defaults.ts         # Valores por defecto de configuración
│   │   └── manager.ts          # I/O de config.json desde el FS
│   │
│   ├── hooks/
│   │   └── useKeyboardShortcuts.ts  # Hook global de atajos de teclado
│   │
│   ├── icons/
│   │   └── index.tsx           # Componentes SVG de iconos
│   │
│   ├── lib/
│   │   ├── fileSystem.ts       # Abstracción sobre File System Access API
│   │   ├── commands.ts         # Registro de comandos (patrón command)
│   │   ├── keybindings.ts      # Parser de teclas y mapa de atajos
│   │   ├── monacoTheme.ts      # Traducción de variables CSS a tema Monaco
│   │   ├── fileIconMap.ts      # Mapa de extensiones → glifos Nerd Font
│   │   ├── fileIcons.ts        # Resolución de nombre de archivo → icono
│   │   ├── sessionStore.ts     # Persistencia de sesión (sessionStorage + IndexedDB)
│   │   └── useMonaco.ts        # Hook de ciclo de vida de Monaco Editor
│   │
│   ├── store/
│   │   ├── editorStore.ts      # Estado global del editor (Zustand)
│   │   └── configStore.ts      # Estado global de configuración (Zustand)
│   │
│   └── styles/
│       ├── variables.css       # Reset, fuentes, tokens de layout
│       └── themes/
│           ├── index.css       # Barrel import de temas
│           ├── tokens.ts       # Definiciones de temas como objetos JS (26 temas)
│           ├── ayu.css
│           ├── catppuccin.css
│           ├── dracula.css
│           ├── gruvbox.css
│           ├── monocolor.css
│           ├── monokai.css
│           ├── night-owl.css
│           ├── nord.css
│           ├── one-dark.css
│           ├── rose-pine.css
│           ├── solarized.css
│           ├── synthwave-84.css
│           └── tokyo-night.css
│
├── spec/                       # Spec-Driven Development (SDD)
│   ├── constitution/
│   │   ├── mission.md          # Misión, principios, alcance
│   │   ├── roadmap.md          # Plan de características y backlog
│   │   └── tech-stack.md       # Decisiones tecnológicas y convenciones
│   └── features/
│       ├── 001-shell-editor/   # Layout base del editor
│       ├── 002-monaco-editor/  # Integración de Monaco
│       ├── 003-file-system-api/# File System Access API
│       ├── 004-explorer/       # Explorador de archivos
│       ├── 005-config-system/  # Sistema de configuración
│       ├── 006-themes/         # Sistema de temas
│       ├── 007-keyboard-shortcuts/ # Atajos de teclado
│       ├── 008-tabs/           # Pestañas
│       ├── 009-search/         # Búsqueda en archivos
│       ├── 010-vercel-deploy/  # Despliegue en Vercel
│       └── 011-session-persistence/ # Persistencia de sesión
│
└── spec_template/              # Plantilla genérica para nuevas features SDD
    ├── constitution/
    └── features/
        └── NNN-nombre-feature/
            ├── plan.md
            ├── spec.md
            └── tasks.md
```

---

## Convenciones del código

- **Nombres:** `camelCase` para variables y funciones, `PascalCase` para componentes React y tipos.
- **Archivos:** Un componente por archivo. CSS Module con el mismo nombre: `Editor.tsx` + `Editor.module.css`.
- **Imports:** Primero react/dependencias externas, luego módulos locales, luego estilos.
- **Errores:** Las funciones asíncronas de file system devuelven `Result<T, Error>` (objeto con `ok`/`error`). Los componentes muestran errores en la StatusBar.
- **Idioma:** Código fuente (variables, comentarios, strings de UI) en español. Tipos e interfaces en inglés por convención TypeScript.
- **Validación:** Toda entrada externa (`config.json`, file system) se valida con schema en tiempo de carga.
- **Patrón Result:** Las operaciones de file system usan `Result<T>` en lugar de excepciones: `{ ok: true, value: T }` o `{ ok: false, error: string }`.

---

## Compatibilidad con navegadores

VS Web requiere la **File System Access API**, que solo está disponible en navegadores basados en Chromium:

| Navegador        | Soporte |
|------------------|---------|
| Google Chrome    | ✅      |
| Microsoft Edge   | ✅      |
| Brave            | ✅      |
| Opera            | ✅      |
| Firefox          | ❌      |
| Safari           | ❌      |

Si abres VS Web en un navegador no compatible, se mostrará un banner de advertencia y las funciones de archivo no estarán disponibles.

---

## Spec-Driven Development

Este proyecto sigue una metodología de **Spec-Driven Development (SDD)**. Cada característica tiene su propia carpeta en `spec/features/` con tres documentos:

- **`spec.md`** — Especificación detallada de la feature
- **`plan.md`** — Plan de implementación con enfoque y decisiones
- **`tasks.md`** — Lista de tareas concretas (checklist)

La `spec/constitution/` contiene la documentación fundacional del proyecto. La plantilla en `spec_template/` sirve para proponer nuevas features.

---

## Roadmap

### Implementado ✅

1. **001 · Shell del editor** — Layout base con activity bar, sidebar, editor area y status bar
2. **002 · Monaco Editor integrado** — Editor funcional con resaltado y múltiples lenguajes
3. **003 · File System API** — Abrir/guardar archivos y directorios locales
4. **004 · Explorador de archivos** — Árbol de archivos en la sidebar
5. **005 · Sistema de configuración** — `config.json` con schema, defaults y persistencia
6. **006 · Temas** — 26 temas (13 familias × 2 variantes), selector en Settings, galería `/themes`
7. **007 · Atajos de teclado** — Keybindings vía command registry
8. **008 · Pestañas** — Múltiples archivos abiertos con tabs
9. **009 · Búsqueda en archivos** — Buscar texto en el explorador
10. **010 · Despliegue Vercel** — Build y deploy optimizado para Vercel
11. **011 · Persistencia de sesión** — Restauración de archivos abiertos al recargar

### Próximos pasos 🔜

- **MiniMapa** — Mapa de código en el scrollbar del editor (Monaco lo soporta nativamente)
- **Barra de comandos** — `Ctrl+Shift+P` al estilo VS Code con comandos básicos
- **Problemas/errores sintácticos** — Mostrar diagnósticos de Monaco en panel inferior
- **Soporte multi-ventana** — BroadCastChannel API para sincronizar cambios entre pestañas
- **Ajuste de layout** — Permitir reorganizar paneles

---

## Límites del proyecto

- **Sin backend:** Prohibido añadir servidor, base de datos, API routes o funciones serverless
- **Sin extensiones:** No hay sistema de extensiones VS Code; toda feature va al core
- **Sin terminal:** No se emula terminal (xterm.js, etc.)
- **Sin Git:** No hay integración con Git u otros VCS
- **Sin cuentas:** No hay autenticación, registro ni persistencia en servidor
- **Sin dependencias Node.js en producción:** Todo corre en el navegador

---

## Licencia

MIT © 2026 Hernán. Ver [LICENSE](./LICENSE).
