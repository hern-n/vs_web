# 006 · Temas visuales — Plan

## Enfoque

Cada tema vive en su propio archivo CSS dentro de `src/styles/themes/`, con dos bloques `[data-theme='...']` (variante oscura y clara). Un barrel `index.css` los importa todos. Un archivo JS `src/styles/themes/tokens.ts` centraliza los colores como objetos para la preview en la ruta `/themes`.

Se añade `react-router-dom` para la ruta `/themes`. El sistema de clases `.theme-dark`/`.theme-light` se reemplaza por el atributo `data-theme` en `<html>`. Las variables CSS de tema se sacan de `variables.css` y se distribuyen en los archivos de cada tema.

## Temas definitivos (13 familias × 2 variantes = 26)

| Familia | ID dark | ID light |
|---------|---------|----------|
| **Monocolor** (B&N) | `monocolor` | `monocolor-light` |
| **Dracula** | `dracula` | `dracula-light` |
| **Catppuccin** | `catppuccin` | `catppuccin-light` |
| **One Dark** | `one-dark` | `one-dark-light` |
| **Nord** | `nord` | `nord-light` |
| **Solarized** | `solarized` | `solarized-light` |
| **Monokai** | `monokai` | `monokai-light` |
| **Tokyo Night** | `tokyo-night` | `tokyo-night-light` |
| **Gruvbox** | `gruvbox` | `gruvbox-light` |
| **Night Owl** | `night-owl` | `night-owl-light` |
| **Ayu** | `ayu` | `ayu-light` |
| **SynthWave '84** | `synthwave-84` | `synthwave-84-light` |
| **Rosé Pine** | `rose-pine` | `rose-pine-light` |

## Estructura de archivos

```
src/styles/
├── variables.css              ← solo reset, fonts, layout vars, scrollbar, keyframes
└── themes/
    ├── index.css              ← barrel con @import de todos
    ├── monocolor.css
    ├── dracula.css
    ├── catppuccin.css
    ├── one-dark.css
    ├── nord.css
    ├── solarized.css
    ├── monokai.css
    ├── tokyo-night.css
    ├── gruvbox.css
    ├── night-owl.css
    ├── ayu.css
    ├── synthwave-84.css
    ├── rose-pine.css
    └── tokens.ts              ← objetos ThemeDef

src/components/
├── ThemePicker.tsx            ← galería de previews en /themes
└── ThemePicker.module.css

src/icons/
└── index.tsx                  ← añadir PaletteIcon

src/config/
├── schema.ts                  ← theme: string
├── defaults.ts                ← theme: 'one-dark'
└── manager.ts                 ← validar contra THEME_NAMES

src/store/
└── configStore.ts             ← data-theme attribute, lógica Monaco
```

## Mapeo de variables CSS (colores del reference → proyecto)

Cada archivo CSS de tema define las mismas ~22 variables, mapeadas desde el sistema de naming del reference:

| Variable del reference | Variable del proyecto | Uso |
|------------------------|-----------------------|-----|
| `--bg` | `--color-bg` | Fondo principal del editor y app |
| `--bg-secondary` | `--color-bg-secondary` | Fondo de sidebar, activity bar |
| `--bg-card` | `--color-bg-tertiary` | Fondo de tabs inactivos, cards |
| `--bg-card-hover` | `--color-hover` | Hover en elementos |
| `--fg` | `--color-fg` | Texto principal, sidebar, editor |
| `--fg-secondary` | `--activity-bar-fg` | Iconos de activity bar |
| `--fg-muted` | `--tab-fg` | Texto de tabs inactivos |
| `--accent` | `--color-accent` | Acento principal |
| — | `--color-accent-fg` | Texto sobre acento (`#ffffff` o similar) |
| `--border` | `--color-border` | Bordes generales |
| `--hl-keyword` | `--hl-keyword` | Color de palabras clave (if, def, class, etc.) |
| `--hl-string` | `--hl-string` | Color de strings |
| `--hl-comment` | `--hl-comment` | Color de comentarios |
| `--hl-number` | `--hl-number` | Color de números |
| `--hl-builtin` | `--hl-builtin` | Color de built-ins (React, print, etc.) |
| `--hl-type` | `--hl-type` | Color de tipos (str, int, Props, etc.) |
| `--hl-title` | `--hl-title` | Color de nombres de función/clase |
| — | `--color-active` | Fondo de item activo (ligeramente más claro que `--bg-card`) |
| — | `--activity-bar-bg` | Mismo que `--bg-secondary` |
| — | `--activity-bar-active-fg` | Mismo que `--fg` |
| — | `--activity-bar-indicator` | Mismo que `--accent` |
| — | `--sidebar-bg` | Mismo que `--bg-secondary` |
| — | `--sidebar-fg` | Mismo que `--fg` |
| — | `--sidebar-border` | Mismo que `--border` |
| — | `--editor-bg` | Mismo que `--bg` |
| — | `--editor-fg` | Mismo que `--fg` |
| — | `--tab-bg` | Mismo que `--bg-card` |
| — | `--tab-active-bg` | Mismo que `--bg` |
| — | `--tab-active-border` | Mismo que `--accent` |
| — | `--tab-active-fg` | Mismo que `--fg` |
| — | `--tab-hover-bg` | Mismo que `--bg-card-hover` |
| — | `--status-bar-bg` | Mismo que `--accent` |
| — | `--status-bar-fg` | Mismo que `--color-accent-fg` |

## Formato de cada CSS

Cada archivo contiene 2 bloques con las mismas ~29 variables (22 de diseño + 7 de syntax highlighting):

```css
/* dracula.css */
[data-theme='dracula'] {
  --color-bg: #282a36;
  --color-bg-secondary: #1e1f29;
  --color-bg-tertiary: #21222c;
  --color-fg: #f8f8f2;
  --color-border: #44475a;
  --color-hover: #2c2d3a;
  --color-active: #373748;
  --color-accent: #bd93f9;
  --color-accent-fg: #ffffff;
  --activity-bar-bg: #1e1f29;
  --activity-bar-fg: #bfbfbf;
  --activity-bar-active-fg: #f8f8f2;
  --activity-bar-indicator: #bd93f9;
  --sidebar-bg: #1e1f29;
  --sidebar-fg: #f8f8f2;
  --sidebar-border: #44475a;
  --editor-bg: #282a36;
  --editor-fg: #f8f8f2;
  --tab-bg: #21222c;
  --tab-active-bg: #282a36;
  --tab-active-border: #bd93f9;
  --tab-fg: #6272a4;
  --tab-active-fg: #f8f8f2;
  --tab-hover-bg: #2c2d3a;
  --status-bar-bg: #bd93f9;
  --status-bar-fg: #ffffff;
  --hl-keyword: #ff79c6;
  --hl-string: #f1fa8c;
  --hl-comment: #6272a4;
  --hl-number: #bd93f9;
  --hl-builtin: #8be9fd;
  --hl-type: #ffb86c;
  --hl-title: #50fa7b;
}

[data-theme='dracula-light'] {
  --color-bg: #fafafa;
  /* ... mismos vars, valores light ... */
}
```

## Paletas de color

Las paletas completas (13 familias × 2 variantes) se extraen de `010-temas-de-color/plan.md` (pendiente de eliminar), adaptando los nombres de variable según la tabla de mapeo de arriba.

### 1. Monocolor (blanco y negro)

| Variable | `monocolor` | `monocolor-light` |
|----------|:---------:|:---------------:|
| `--color-bg` | `#000000` | `#ffffff` |
| `--color-bg-secondary` | `#111111` | `#f5f5f5` |
| `--color-bg-tertiary` | `#1a1a1a` | `#fafafa` |
| `--color-fg` | `#ffffff` | `#000000` |
| `--color-border` | `#ffffff` | `#000000` |
| `--color-hover` | `#222222` | `#eeeeee` |
| `--color-active` | `#2a2a2a` | `#e8e8e8` |
| `--color-accent` | `#ffffff` | `#000000` |
| `--color-accent-fg` | `#000000` | `#ffffff` |
| `--activity-bar-bg` | `#111111` | `#f5f5f5` |
| `--activity-bar-fg` | `#cccccc` | `#333333` |
| `--activity-bar-active-fg` | `#ffffff` | `#000000` |
| `--activity-bar-indicator` | `#ffffff` | `#000000` |
| `--sidebar-bg` | `#111111` | `#f5f5f5` |
| `--sidebar-fg` | `#ffffff` | `#000000` |
| `--sidebar-border` | `#ffffff` | `#000000` |
| `--editor-bg` | `#000000` | `#ffffff` |
| `--editor-fg` | `#ffffff` | `#000000` |
| `--tab-bg` | `#1a1a1a` | `#fafafa` |
| `--tab-active-bg` | `#000000` | `#ffffff` |
| `--tab-active-border` | `#ffffff` | `#000000` |
| `--tab-fg` | `#888888` | `#888888` |
| `--tab-active-fg` | `#ffffff` | `#000000` |
| `--tab-hover-bg` | `#222222` | `#eeeeee` |
| `--status-bar-bg` | `#ffffff` | `#000000` |
| `--status-bar-fg` | `#000000` | `#ffffff` |

### 2. Dracula

| Variable | `dracula` | `dracula-light` |
|----------|:---------:|:---------------:|
| `--color-bg` | `#282a36` | `#fafafa` |
| `--color-bg-secondary` | `#1e1f29` | `#f0f0f5` |
| `--color-bg-tertiary` | `#21222c` | `#ffffff` |
| `--color-fg` | `#f8f8f2` | `#1a1a2e` |
| `--color-border` | `#44475a` | `#d8d8e0` |
| `--color-hover` | `#2c2d3a` | `#eaeaef` |
| `--color-active` | `#373748` | `#dfdfe8` |
| `--color-accent` | `#bd93f9` | `#9a6dd7` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#1e1f29` | `#f0f0f5` |
| `--activity-bar-fg` | `#bfbfbf` | `#44445a` |
| `--activity-bar-active-fg` | `#f8f8f2` | `#1a1a2e` |
| `--activity-bar-indicator` | `#bd93f9` | `#9a6dd7` |
| `--sidebar-bg` | `#1e1f29` | `#f0f0f5` |
| `--sidebar-fg` | `#f8f8f2` | `#1a1a2e` |
| `--sidebar-border` | `#44475a` | `#d8d8e0` |
| `--editor-bg` | `#282a36` | `#fafafa` |
| `--editor-fg` | `#f8f8f2` | `#1a1a2e` |
| `--tab-bg` | `#21222c` | `#ffffff` |
| `--tab-active-bg` | `#282a36` | `#fafafa` |
| `--tab-active-border` | `#bd93f9` | `#9a6dd7` |
| `--tab-fg` | `#6272a4` | `#8888a0` |
| `--tab-active-fg` | `#f8f8f2` | `#1a1a2e` |
| `--tab-hover-bg` | `#2c2d3a` | `#eaeaef` |
| `--status-bar-bg` | `#bd93f9` | `#9a6dd7` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

### 3. Catppuccin

| Variable | `catppuccin` (Mocha) | `catppuccin-light` (Latte) |
|----------|:--------------------:|:--------------------------:|
| `--color-bg` | `#1e1e2e` | `#eff1f5` |
| `--color-bg-secondary` | `#181825` | `#e6e9ef` |
| `--color-bg-tertiary` | `#313244` | `#ffffff` |
| `--color-fg` | `#cdd6f4` | `#4c4f69` |
| `--color-border` | `#45475a` | `#ccd0da` |
| `--color-hover` | `#45475a` | `#ccd0da` |
| `--color-active` | `#3b3d4e` | `#d5d8e2` |
| `--color-accent` | `#cba6f7` | `#8839ef` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#181825` | `#e6e9ef` |
| `--activity-bar-fg` | `#bac2de` | `#5c5f77` |
| `--activity-bar-active-fg` | `#cdd6f4` | `#4c4f69` |
| `--activity-bar-indicator` | `#cba6f7` | `#8839ef` |
| `--sidebar-bg` | `#181825` | `#e6e9ef` |
| `--sidebar-fg` | `#cdd6f4` | `#4c4f69` |
| `--sidebar-border` | `#45475a` | `#ccd0da` |
| `--editor-bg` | `#1e1e2e` | `#eff1f5` |
| `--editor-fg` | `#cdd6f4` | `#4c4f69` |
| `--tab-bg` | `#313244` | `#ffffff` |
| `--tab-active-bg` | `#1e1e2e` | `#eff1f5` |
| `--tab-active-border` | `#cba6f7` | `#8839ef` |
| `--tab-fg` | `#a6adc8` | `#6c6f85` |
| `--tab-active-fg` | `#cdd6f4` | `#4c4f69` |
| `--tab-hover-bg` | `#45475a` | `#ccd0da` |
| `--status-bar-bg` | `#cba6f7` | `#8839ef` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

### 4. One Dark

| Variable | `one-dark` | `one-dark-light` |
|----------|:----------:|:----------------:|
| `--color-bg` | `#282c34` | `#f9f9fb` |
| `--color-bg-secondary` | `#21252b` | `#f0f0f4` |
| `--color-bg-tertiary` | `#2c313c` | `#ffffff` |
| `--color-fg` | `#abb2bf` | `#22242a` |
| `--color-border` | `#3e4452` | `#d0d4dc` |
| `--color-hover` | `#353b45` | `#e8e9ed` |
| `--color-active` | `#3f4553` | `#e0e3e8` |
| `--color-accent` | `#61afef` | `#4078f2` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#21252b` | `#f0f0f4` |
| `--activity-bar-fg` | `#828997` | `#4a4d55` |
| `--activity-bar-active-fg` | `#abb2bf` | `#22242a` |
| `--activity-bar-indicator` | `#61afef` | `#4078f2` |
| `--sidebar-bg` | `#21252b` | `#f0f0f4` |
| `--sidebar-fg` | `#abb2bf` | `#22242a` |
| `--sidebar-border` | `#3e4452` | `#d0d4dc` |
| `--editor-bg` | `#282c34` | `#f9f9fb` |
| `--editor-fg` | `#abb2bf` | `#22242a` |
| `--tab-bg` | `#2c313c` | `#ffffff` |
| `--tab-active-bg` | `#282c34` | `#f9f9fb` |
| `--tab-active-border` | `#61afef` | `#4078f2` |
| `--tab-fg` | `#5c6370` | `#8a8d95` |
| `--tab-active-fg` | `#abb2bf` | `#22242a` |
| `--tab-hover-bg` | `#353b45` | `#e8e9ed` |
| `--status-bar-bg` | `#61afef` | `#4078f2` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

### 5. Nord

| Variable | `nord` | `nord-light` |
|----------|:------:|:------------:|
| `--color-bg` | `#2e3440` | `#f5f7fa` |
| `--color-bg-secondary` | `#242933` | `#eceff4` |
| `--color-bg-tertiary` | `#3b4252` | `#ffffff` |
| `--color-fg` | `#e5e9f0` | `#2e3440` |
| `--color-border` | `#4c566a` | `#d8dee9` |
| `--color-hover` | `#434c5e` | `#e5e9f0` |
| `--color-active` | `#4c566a` | `#dee2ea` |
| `--color-accent` | `#88c0d0` | `#5e81ac` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#242933` | `#eceff4` |
| `--activity-bar-fg` | `#d8dee9` | `#434c5e` |
| `--activity-bar-active-fg` | `#e5e9f0` | `#2e3440` |
| `--activity-bar-indicator` | `#88c0d0` | `#5e81ac` |
| `--sidebar-bg` | `#242933` | `#eceff4` |
| `--sidebar-fg` | `#e5e9f0` | `#2e3440` |
| `--sidebar-border` | `#4c566a` | `#d8dee9` |
| `--editor-bg` | `#2e3440` | `#f5f7fa` |
| `--editor-fg` | `#e5e9f0` | `#2e3440` |
| `--tab-bg` | `#3b4252` | `#ffffff` |
| `--tab-active-bg` | `#2e3440` | `#f5f7fa` |
| `--tab-active-border` | `#88c0d0` | `#5e81ac` |
| `--tab-fg` | `#81a1c1` | `#7b8ca6` |
| `--tab-active-fg` | `#e5e9f0` | `#2e3440` |
| `--tab-hover-bg` | `#434c5e` | `#e5e9f0` |
| `--status-bar-bg` | `#88c0d0` | `#5e81ac` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

### 6. Solarized

| Variable | `solarized` | `solarized-light` |
|----------|:-----------:|:-----------------:|
| `--color-bg` | `#002b36` | `#fdf6e3` |
| `--color-bg-secondary` | `#073642` | `#eee8d5` |
| `--color-bg-tertiary` | `#0b3b46` | `#fef9ec` |
| `--color-fg` | `#839496` | `#657b83` |
| `--color-border` | `#094050` | `#e1dac1` |
| `--color-hover` | `#0e4a58` | `#f5efd8` |
| `--color-active` | `#0c4452` | `#e9e3cc` |
| `--color-accent` | `#268bd2` | `#268bd2` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#073642` | `#eee8d5` |
| `--activity-bar-fg` | `#93a1a1` | `#586e75` |
| `--activity-bar-active-fg` | `#839496` | `#657b83` |
| `--activity-bar-indicator` | `#268bd2` | `#268bd2` |
| `--sidebar-bg` | `#073642` | `#eee8d5` |
| `--sidebar-fg` | `#839496` | `#657b83` |
| `--sidebar-border` | `#094050` | `#e1dac1` |
| `--editor-bg` | `#002b36` | `#fdf6e3` |
| `--editor-fg` | `#839496` | `#657b83` |
| `--tab-bg` | `#0b3b46` | `#fef9ec` |
| `--tab-active-bg` | `#002b36` | `#fdf6e3` |
| `--tab-active-border` | `#268bd2` | `#268bd2` |
| `--tab-fg` | `#657b83` | `#839496` |
| `--tab-active-fg` | `#839496` | `#657b83` |
| `--tab-hover-bg` | `#0e4a58` | `#f5efd8` |
| `--status-bar-bg` | `#268bd2` | `#268bd2` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

### 7. Monokai

| Variable | `monokai` | `monokai-light` |
|----------|:---------:|:---------------:|
| `--color-bg` | `#272822` | `#f8f8f2` |
| `--color-bg-secondary` | `#1e1f1c` | `#f0f0e8` |
| `--color-bg-tertiary` | `#2d2e2a` | `#ffffff` |
| `--color-fg` | `#f8f8f2` | `#272822` |
| `--color-border` | `#3e3d32` | `#d0d0c8` |
| `--color-hover` | `#383934` | `#e8e8e0` |
| `--color-active` | `#424337` | `#e2e2d8` |
| `--color-accent` | `#a6e22e` | `#7ab82e` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#1e1f1c` | `#f0f0e8` |
| `--activity-bar-fg` | `#cfcfc2` | `#4a4a40` |
| `--activity-bar-active-fg` | `#f8f8f2` | `#272822` |
| `--activity-bar-indicator` | `#a6e22e` | `#7ab82e` |
| `--sidebar-bg` | `#1e1f1c` | `#f0f0e8` |
| `--sidebar-fg` | `#f8f8f2` | `#272822` |
| `--sidebar-border` | `#3e3d32` | `#d0d0c8` |
| `--editor-bg` | `#272822` | `#f8f8f2` |
| `--editor-fg` | `#f8f8f2` | `#272822` |
| `--tab-bg` | `#2d2e2a` | `#ffffff` |
| `--tab-active-bg` | `#272822` | `#f8f8f2` |
| `--tab-active-border` | `#a6e22e` | `#7ab82e` |
| `--tab-fg` | `#75715e` | `#8a8678` |
| `--tab-active-fg` | `#f8f8f2` | `#272822` |
| `--tab-hover-bg` | `#383934` | `#e8e8e0` |
| `--status-bar-bg` | `#a6e22e` | `#7ab82e` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

### 8. Tokyo Night

| Variable | `tokyo-night` | `tokyo-night-light` |
|----------|:-------------:|:-------------------:|
| `--color-bg` | `#1a1b26` | `#f5f5fa` |
| `--color-bg-secondary` | `#16161e` | `#ebebf2` |
| `--color-bg-tertiary` | `#24283b` | `#ffffff` |
| `--color-fg` | `#c0caf5` | `#1a1b26` |
| `--color-border` | `#292e42` | `#d0d4e8` |
| `--color-hover` | `#2f3346` | `#e2e2ec` |
| `--color-active` | `#353a50` | `#dcdce8` |
| `--color-accent` | `#7aa2f7` | `#5a8cf0` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#16161e` | `#ebebf2` |
| `--activity-bar-fg` | `#a9b1d6` | `#444a6e` |
| `--activity-bar-active-fg` | `#c0caf5` | `#1a1b26` |
| `--activity-bar-indicator` | `#7aa2f7` | `#5a8cf0` |
| `--sidebar-bg` | `#16161e` | `#ebebf2` |
| `--sidebar-fg` | `#c0caf5` | `#1a1b26` |
| `--sidebar-border` | `#292e42` | `#d0d4e8` |
| `--editor-bg` | `#1a1b26` | `#f5f5fa` |
| `--editor-fg` | `#c0caf5` | `#1a1b26` |
| `--tab-bg` | `#24283b` | `#ffffff` |
| `--tab-active-bg` | `#1a1b26` | `#f5f5fa` |
| `--tab-active-border` | `#7aa2f7` | `#5a8cf0` |
| `--tab-fg` | `#565f89` | `#7a82a8` |
| `--tab-active-fg` | `#c0caf5` | `#1a1b26` |
| `--tab-hover-bg` | `#2f3346` | `#e2e2ec` |
| `--status-bar-bg` | `#7aa2f7` | `#5a8cf0` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

### 9. Gruvbox

| Variable | `gruvbox` | `gruvbox-light` |
|----------|:---------:|:---------------:|
| `--color-bg` | `#282828` | `#fbf1c7` |
| `--color-bg-secondary` | `#1d2021` | `#f2e5bc` |
| `--color-bg-tertiary` | `#32302f` | `#fef9e5` |
| `--color-fg` | `#ebdbb2` | `#3c3836` |
| `--color-border` | `#3c3836` | `#d5c4a1` |
| `--color-hover` | `#3c3836` | `#f0e5c9` |
| `--color-active` | `#45403d` | `#e8ddc0` |
| `--color-accent` | `#d79921` | `#b57d1a` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#1d2021` | `#f2e5bc` |
| `--activity-bar-fg` | `#d5c4a1` | `#504945` |
| `--activity-bar-active-fg` | `#ebdbb2` | `#3c3836` |
| `--activity-bar-indicator` | `#d79921` | `#b57d1a` |
| `--sidebar-bg` | `#1d2021` | `#f2e5bc` |
| `--sidebar-fg` | `#ebdbb2` | `#3c3836` |
| `--sidebar-border` | `#3c3836` | `#d5c4a1` |
| `--editor-bg` | `#282828` | `#fbf1c7` |
| `--editor-fg` | `#ebdbb2` | `#3c3836` |
| `--tab-bg` | `#32302f` | `#fef9e5` |
| `--tab-active-bg` | `#282828` | `#fbf1c7` |
| `--tab-active-border` | `#d79921` | `#b57d1a` |
| `--tab-fg` | `#928374` | `#7c6f64` |
| `--tab-active-fg` | `#ebdbb2` | `#3c3836` |
| `--tab-hover-bg` | `#3c3836` | `#f0e5c9` |
| `--status-bar-bg` | `#d79921` | `#b57d1a` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

### 10. Night Owl

| Variable | `night-owl` | `night-owl-light` |
|----------|:-----------:|:-----------------:|
| `--color-bg` | `#011627` | `#f8fafc` |
| `--color-bg-secondary` | `#0a1e2f` | `#f0f2f5` |
| `--color-bg-tertiary` | `#0d263b` | `#ffffff` |
| `--color-fg` | `#d6deeb` | `#0a1e2f` |
| `--color-border` | `#1d3b53` | `#d0d8e2` |
| `--color-hover` | `#122d42` | `#e8eaee` |
| `--color-active` | `#17334a` | `#e0e4ea` |
| `--color-accent` | `#82aaff` | `#5a8af0` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#0a1e2f` | `#f0f2f5` |
| `--activity-bar-fg` | `#9aa8bc` | `#3a4a5e` |
| `--activity-bar-active-fg` | `#d6deeb` | `#0a1e2f` |
| `--activity-bar-indicator` | `#82aaff` | `#5a8af0` |
| `--sidebar-bg` | `#0a1e2f` | `#f0f2f5` |
| `--sidebar-fg` | `#d6deeb` | `#0a1e2f` |
| `--sidebar-border` | `#1d3b53` | `#d0d8e2` |
| `--editor-bg` | `#011627` | `#f8fafc` |
| `--editor-fg` | `#d6deeb` | `#0a1e2f` |
| `--tab-bg` | `#0d263b` | `#ffffff` |
| `--tab-active-bg` | `#011627` | `#f8fafc` |
| `--tab-active-border` | `#82aaff` | `#5a8af0` |
| `--tab-fg` | `#5f7e97` | `#7a8fa5` |
| `--tab-active-fg` | `#d6deeb` | `#0a1e2f` |
| `--tab-hover-bg` | `#122d42` | `#e8eaee` |
| `--status-bar-bg` | `#82aaff` | `#5a8af0` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

### 11. Ayu

| Variable | `ayu` | `ayu-light` |
|----------|:-----:|:-----------:|
| `--color-bg` | `#0a0e14` | `#fafafa` |
| `--color-bg-secondary` | `#06090f` | `#f0f0f0` |
| `--color-bg-tertiary` | `#131721` | `#ffffff` |
| `--color-fg` | `#b3b1ad` | `#5c6166` |
| `--color-border` | `#1c2230` | `#e8e8e8` |
| `--color-hover` | `#1c2230` | `#f0f0f0` |
| `--color-active` | `#222a3a` | `#e8e8e8` |
| `--color-accent` | `#ffcc66` | `#ff9940` |
| `--color-accent-fg` | `#000000` | `#ffffff` |
| `--activity-bar-bg` | `#06090f` | `#f0f0f0` |
| `--activity-bar-fg` | `#8a8984` | `#858a8f` |
| `--activity-bar-active-fg` | `#b3b1ad` | `#5c6166` |
| `--activity-bar-indicator` | `#ffcc66` | `#ff9940` |
| `--sidebar-bg` | `#06090f` | `#f0f0f0` |
| `--sidebar-fg` | `#b3b1ad` | `#5c6166` |
| `--sidebar-border` | `#1c2230` | `#e8e8e8` |
| `--editor-bg` | `#0a0e14` | `#fafafa` |
| `--editor-fg` | `#b3b1ad` | `#5c6166` |
| `--tab-bg` | `#131721` | `#ffffff` |
| `--tab-active-bg` | `#0a0e14` | `#fafafa` |
| `--tab-active-border` | `#ffcc66` | `#ff9940` |
| `--tab-fg` | `#4d5566` | `#b0b4b8` |
| `--tab-active-fg` | `#b3b1ad` | `#5c6166` |
| `--tab-hover-bg` | `#1c2230` | `#f0f0f0` |
| `--status-bar-bg` | `#ffcc66` | `#ff9940` |
| `--status-bar-fg` | `#000000` | `#ffffff` |

### 12. SynthWave '84

| Variable | `synthwave-84` | `synthwave-84-light` |
|----------|:--------------:|:--------------------:|
| `--color-bg` | `#262335` | `#f5f2f8` |
| `--color-bg-secondary` | `#1e1c2e` | `#ece8f0` |
| `--color-bg-tertiary` | `#2d2a46` | `#ffffff` |
| `--color-fg` | `#e2e1ed` | `#2a2440` |
| `--color-border` | `#3a3756` | `#d4d0e0` |
| `--color-hover` | `#363258` | `#e4e0ec` |
| `--color-active` | `#3e3a60` | `#ded8e8` |
| `--color-accent` | `#ff7edb` | `#d05ab8` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#1e1c2e` | `#ece8f0` |
| `--activity-bar-fg` | `#b6b0d0` | `#4e4870` |
| `--activity-bar-active-fg` | `#e2e1ed` | `#2a2440` |
| `--activity-bar-indicator` | `#ff7edb` | `#d05ab8` |
| `--sidebar-bg` | `#1e1c2e` | `#ece8f0` |
| `--sidebar-fg` | `#e2e1ed` | `#2a2440` |
| `--sidebar-border` | `#3a3756` | `#d4d0e0` |
| `--editor-bg` | `#262335` | `#f5f2f8` |
| `--editor-fg` | `#e2e1ed` | `#2a2440` |
| `--tab-bg` | `#2d2a46` | `#ffffff` |
| `--tab-active-bg` | `#262335` | `#f5f2f8` |
| `--tab-active-border` | `#ff7edb` | `#d05ab8` |
| `--tab-fg` | `#7b6e9b` | `#8a7ea8` |
| `--tab-active-fg` | `#e2e1ed` | `#2a2440` |
| `--tab-hover-bg` | `#363258` | `#e4e0ec` |
| `--status-bar-bg` | `#ff7edb` | `#d05ab8` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

### 13. Rosé Pine

| Variable | `rose-pine` | `rose-pine-light` |
|----------|:-----------:|:-----------------:|
| `--color-bg` | `#191724` | `#faf4ed` |
| `--color-bg-secondary` | `#13111e` | `#f2e9de` |
| `--color-bg-tertiary` | `#26233a` | `#fffaf3` |
| `--color-fg` | `#e0def4` | `#575279` |
| `--color-border` | `#302d45` | `#dfdad9` |
| `--color-hover` | `#302d45` | `#f4ede4` |
| `--color-active` | `#383350` | `#ede4da` |
| `--color-accent` | `#eb6f92` | `#d7827e` |
| `--color-accent-fg` | `#ffffff` | `#ffffff` |
| `--activity-bar-bg` | `#13111e` | `#f2e9de` |
| `--activity-bar-fg` | `#c4a7e7` | `#797593` |
| `--activity-bar-active-fg` | `#e0def4` | `#575279` |
| `--activity-bar-indicator` | `#eb6f92` | `#d7827e` |
| `--sidebar-bg` | `#13111e` | `#f2e9de` |
| `--sidebar-fg` | `#e0def4` | `#575279` |
| `--sidebar-border` | `#302d45` | `#dfdad9` |
| `--editor-bg` | `#191724` | `#faf4ed` |
| `--editor-fg` | `#e0def4` | `#575279` |
| `--tab-bg` | `#26233a` | `#fffaf3` |
| `--tab-active-bg` | `#191724` | `#faf4ed` |
| `--tab-active-border` | `#eb6f92` | `#d7827e` |
| `--tab-fg` | `#6e6a86` | `#9893a5` |
| `--tab-active-fg` | `#e0def4` | `#575279` |
| `--tab-hover-bg` | `#302d45` | `#f4ede4` |
| `--status-bar-bg` | `#eb6f92` | `#d7827e` |
| `--status-bar-fg` | `#ffffff` | `#ffffff` |

## Implementación

### Paso 1 — Instalar dependencias

```bash
npm install react-router-dom
```

### Paso 2 — Limpiar variables.css

Mover los bloques `.theme-dark` y `.theme-light` de `variables.css` a `themes/monocolor.css`. `variables.css` se queda con:
- `@font-face` (JetBrainsMono Nerd Font)
- Reset universal (`*, *::before, *::after`)
- `html`, `body`, `#root` (con `var(--color-bg)`, `var(--color-fg)`, `var(--font-ui)`)
- Layout vars: `--activity-bar-width`, `--sidebar-width`, `--status-bar-height`, `--tab-height`
- `--font-ui`, `--font-mono`, `--font-size`, `--font-size-editor`

### Paso 3 — Crear barrel themes/index.css

```css
@import './monocolor.css';
@import './dracula.css';
/* ... resto de temas */
@import './rose-pine.css';
```

### Paso 4 — Crear 13 CSS de temas

Cada archivo con 2 bloques `[data-theme='...']` y `[data-theme='...-light']` con las 26 variables listadas arriba.

### Paso 5 — Crear themes/tokens.ts

Objetos JS con todos los colores. Misma estructura que las tablas. Se importa en ThemePicker para la preview inline.

```typescript
export type ThemeDef = {
  id: string;
  name: string;
  colors: Record<string, string>;
}

export const THEMES: ThemeDef[] = [
  {
    id: 'monocolor',
    name: 'Monocolor',
    colors: {
      '--color-bg': '#000000',
      '--color-fg': '#ffffff',
      // ...
    }
  },
  // ...
]
```

### Paso 6 — Tipos y validación

`src/config/schema.ts`:

```typescript
export const THEME_NAMES = [
  'monocolor', 'monocolor-light',
  'dracula', 'dracula-light',
  // ...
] as const

export type ThemeName = typeof THEME_NAMES[number]

export interface UserConfig {
  theme: string;  // validado contra THEME_NAMES
  // ...
}
```

`src/config/defaults.ts`: `theme: 'one-dark'`

`src/config/manager.ts`: validar contra `THEME_NAMES` en lugar de `'dark' | 'light'`

### Paso 7 — Config store

- `applyTheme()`: `document.documentElement.setAttribute('data-theme', theme)`, además guarda en `localStorage('vsweb-theme')`
- `loadSavedTheme()`: lee de localStorage, fallback a default
- Llamar `applyTheme(initialTheme)` al cargar el módulo para aplicar tema persistido antes del primer render
- `loadConfig(directoryHandle, fallbackTheme)`: recibe `fallbackTheme` para preservar el tema guardado cuando `config.json` no tiene `theme`
- Función auxiliar `isLightTheme(theme: string): boolean` → `theme.endsWith('-light')`
- Al cargar/actualizar config, aplicar tema

### Paso 8 — main.tsx

- Importar `./styles/themes/index.css`
- Envolver `<App />` con `<BrowserRouter>`

### Paso 9 — App.tsx

- Añadir `<Routes>`:
  - `path="/"` → layout actual
  - `path="/themes"` → `<ThemePicker />`
- Eliminar el className `theme-${config.theme}` del div raíz (ahora se maneja vía `data-theme` en `<html>`)

### Paso 10 — ActivityBar.tsx

- Añadir botón con `PaletteIcon` entre Search y Settings
- `navigate('/themes')`
- Toggle: si ya estás en `/themes`, `navigate(-1)`

### Paso 11 — icons/index.tsx

- Añadir `PaletteIcon` (SVG inline potrace, viewBox="1500 1500 9900 9900", fill="currentColor")

### Paso 12 — SettingsPanel.tsx

- Reemplazar `<select>` por `<input type="text">`
- Validar contra `THEME_NAMES`, mostrar error en rojo si inválido
- Botón "Ver temas" con `PaletteIcon` → `navigate('/themes')`

### Paso 13 — ThemePicker.tsx (nuevo)

- Galería scrollable con un bloque por tema (26 bloques)
- Cada bloque = nombre + MiniNavbar + MiniCard + MiniCodeBlock
- Scoped con `style={theme.vars}`
- Índice lateral derecho con scroll suave. Los nombres en el índice usan `white-space: nowrap`; el contenedor tiene `overflow-x: auto` y padding derecho.
- Botón "Aplicar este tema" → persiste y **se queda en `/themes`** (sin redirigir)
- Scroll preservado al aplicar (`window.scrollY` + `requestAnimationFrame`)
- Botón volver "← Volver" con estilo de borde
- Título con icono SVG de paleta (sin emojis)
- Preview de sintaxis: snippet Python, tokenizador que colorea **todas** las palabras de cada línea

### Paso 14 — monacoTheme.ts (nuevo) y MonacoEditor.tsx

Crear `src/lib/monacoTheme.ts` con una función que:

1. Lee las CSS variables del `document.documentElement` vía `getComputedStyle().getPropertyValue()`
2. Construye una definición de tema de Monaco con:
   - `colors`: mapeo de `--editor-bg`, `--editor-fg`, `--color-border`, `--color-hover`, `--color-accent`, `--color-bg-secondary`, `--color-bg-tertiary` a `editor.background`, `editor.foreground`, `editorCursor.foreground`, `editor.selectionBackground`, `editor.lineHighlightBackground`, `editorLineNumber.*`, `editorWidget.*`, `editorSuggestWidget.*`, `editorHoverWidget.*`, `input.*`, `focusBorder`, `list.*`, `scrollbar*`, `editorGutter.*`, `minimap.*`
   - `rules`: tokens mapeados de las variables `--hl-*` — `keyword`, `string`, `comment`, `number`, `type`, `type.identifier` (builtin), `function`/`entity.name.function` (title), más `identifier`, `delimiter`, `tag`, `attribute.*`, `variable`, `constant`, `operator`, `punctuation`
3. Detecta si el tema es light basándose en el valor de `--editor-bg` (`#f...` o colores claros conocidos) para elegir `base: 'vs-dark' | 'vs'`
4. Define el tema con `monaco.editor.defineTheme('vsweb-custom', { ... })`
5. Lo aplica con `monaco.editor.setTheme('vsweb-custom')`

En `MonacoEditor.tsx`:
- Se importa `applyMonacoTheme`
- Se llama en un `useEffect` dependiente de `config.theme`
- El tema pasado a `useMonaco` es `'vsweb-custom'` en lugar de `'vs-dark'`/`'vs'`

Esto reemplaza el enfoque anterior de usar los temas built-in de Monaco. Ahora Monaco refleja exactamente los colores CSS del tema activo, incluyendo syntax highlighting.

## Tokenizador (para preview de sintaxis en ThemePicker)

El tokenizador consume la línea caracter por caracter en un bucle `while`, probando todos los patrones en cada posición. Si un patrón coincide al inicio del remaining, lo extrae con su clase CSS; si ninguno coincide, avanza un carácter como texto plano. Patrones soportados:

- Comentarios: `//` y `#`
- Keywords: `import, from, export, default, function, const, let, var, class, def, if, else, return, for, while, try, except, not, in, is, None, True, False, and, or, with, as, yield, lambda, pass, break, continue`
- Types: `string, number, boolean, void, Props, str, int, float, bool, list, dict, tuple, set, Optional, Any, Callable, Union`
- Built-ins: `React, __all__`
- Strings: comillas simples, dobles y backticks
- Template expressions: `${...}`
- Números
- Function/class names tras `def`, `class`, `function`, `const`, `let`, `var` (procesado ANTES de keywords individuales, emite keyword + plain + title)
- Nombres de tipo en mayúscula (`[A-Z]\w*`) seguidos de `:` o `{`
- Attr: palabras seguidas de `:`

## Decisiones

- **Cada tema su propio .css** — desacoplado, fácil de añadir/eliminar, no infla variables.css
- **Objetos JS como fuente de verdad para preview** — evita parsear CSS en runtime
- **Preview inline con CSS vars** — un wrapper `<div style={...}>` aplica las vars y los hijos se renderizan con los colores del tema, sin iframes
- **Monocolor B&N puro** — todos los colores son escala de grises, sin acentos
- **Variantes light adaptan acentos** — se oscurecen/saturan para contraste sobre fondo blanco
- **Labels de variante light con " - light"** — en lugar de "(claro)", las etiquetas visibles usan el sufijo " - light"
- **Índice lateral sin wrap** — los nombres en el índice de `/themes` usan `white-space: nowrap`
- **No hay toggle en ActivityBar** — solo input text en Settings + galería en /themes + botón paleta en ActivityBar
- **Icono de paleta es potrace** — vectorizado desde bitmap, viewBox `1500 1500 9900 9900`, `fill="currentColor"`
- **localStorage para persistencia de tema** — el tema se guarda al aplicar y se recupera al recargar; `loadConfig()` acepta fallbackTheme para no perderlo al abrir carpeta sin config.json
- **Tokens `--hl-*` por tema** — cada CSS define 7 variables de syntax highlighting; el preview de ThemePicker las usa directamente en lugar de derivar de colores de diseño
- **Sin emojis** — todos los iconos de paleta son SVG inline
- **Tokenización completa** — el preview de sintaxis colorea todos los tokens, no solo el primero por línea
- **Aplicar sin redirigir** — el usuario se queda en la galería con el scroll intacto

## Riesgos

- **Mantenimiento de duplicación CSS/JS** — los colores existen en 2 lugares (.css y .ts). Se mitiga generando el CSS desde los objetos JS si el proyecto crece.
- **Tema inválido en input** — se valida contra `THEME_NAMES` antes de persistir
- **Rendimiento de 26 previews inline** — son componentes ligeros (MiniNavbar, MiniCard, MiniCode), sin llamadas API, no debería haber problema
- **localStorage vs config.json** — si el usuario cambia tema desde la UI, se guarda en localStorage; al abrir carpeta que sí tiene `theme` en `config.json`, el del archivo prevalece y actualiza localStorage. Sin `theme` en `config.json`, se conserva el de localStorage.
