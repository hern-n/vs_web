# 006 · Temas visuales

**Estado:** ✅ implementado

## Qué hace

El editor ofrece 26 temas de color (13 familias × 2 variantes: dark y light). Las variantes light se etiquetan con el sufijo " - light" (ej. "Monocolor - light", "Dracula - light"). El usuario escribe el nombre del tema directamente en Settings (input text) y puede previsualizar todos los temas en la ruta `/themes`, donde cada bloque muestra una miniatura del editor con syntax highlighting. El tema **Monocolor** es puramente blanco y negro.

El ActivityBar tiene un botón de paleta (icono SVG potrace, viewBox `1500 1500 9900 9900`, `fill="currentColor"`) entre los botones de Search y Settings que navega a `/themes`. El botón funciona como toggle: si ya estás en `/themes`, vuelve a la ruta anterior. Al aplicar un tema desde la galería, el usuario se queda en `/themes` con el scroll preservado. Todos los iconos son SVG inline (sin emojis), centralizados en `src/icons/index.tsx`.

El tema persiste entre recargas vía `localStorage('vsweb-theme')`. Al abrir una carpeta, `loadConfig()` recibe el tema guardado como `fallbackTheme`; si `config.json` no especifica `theme`, se conserva el de localStorage. Si `config.json` sí tiene un `theme` válido, se usa ese y se actualiza localStorage.

## Por qué

Personalización visual profunda. Los temas de programación clásicos (Dracula, Catppuccin, etc.) son esperados en herramientas para desarrolladores. El sistema de preview inline evita adivinar cómo se ve cada tema.

## Criterios de aceptación

- [x] `config.json` guarda `theme: "dracula"` (string plano) — cualquiera de los 26 IDs
- [x] Validación: si el tema en config.json no está en `THEME_NAMES`, se usa el default (`one-dark`) y se muestra error
- [x] Settings tiene un **input text** para escribir el nombre del tema + botón con icono SVG de paleta "Ver temas" que navega a `/themes`
- [x] Ruta `/themes` muestra galería scrollable con los 26 temas
- [x] Cada bloque incluye: nombre del tema, preview del editor (navbar ficticia + card ficticia), preview de syntax highlighting (código Python con colores del tema)
- [x] Índice lateral derecho con scroll suave al hacer clic en el nombre. Los nombres en el índice no se dividen en varias líneas (`white-space: nowrap`); el índice se extiende horizontalmente con `overflow-x: auto` y padding derecho suficiente para que no quede pegado al borde.
- [x] Al hacer clic en "Aplicar" en un bloque de tema, se persiste en config y **se queda en `/themes`** preservando el scroll
- [x] Tema inválido en el input de Settings: se muestra error y no se aplica
- [x] Tema **Monocolor** es 100% escala de grises (sin colores de acento); sus bordes usan el color opuesto (`#ffffff` dark / `#000000` light) para visibilidad
- [x] Cada tema tiene su propio archivo CSS en `src/styles/themes/`
- [x] `variables.css` no contiene variables de tema (solo reset, fonts, layout vars, scrollbar, keyframes)
- [x] Todos los temas incluyen `--hl-*` variables (keyword, string, comment, number, builtin, type, title) para syntax highlighting
- [x] ActivityBar tiene botón con icono SVG de paleta entre Search y Settings
- [x] El botón de paleta funciona como toggle: primera pulsación navega a `/themes`, segunda pulsación vuelve a la ruta anterior
- [x] Botón de volver en `/themes` es "← Volver" con borde
- [x] Preview de syntax highlighting usa snippet Python con tokenización completa (todas las palabras coloreadas, no solo la primera por línea); los patrones multi-palabra (`def name`, `class Name`) se procesan antes que keywords individuales
- [x] Monaco Editor usa `monacoTheme.ts` que lee las CSS variables del DOM (`--editor-bg`, `--editor-fg`, `--hl-*`, etc.) y define un tema personalizado `'vsweb-custom'` que refleja exactamente los colores del tema activo, incluyendo syntax highlighting
- [x] Tema persiste entre recargas vía `localStorage`; al abrir carpeta sin `config.json` se conserva el tema guardado

## Fuera de alcance

- Temas personalizados por el usuario (se difiere al backlog)
- Preview visual animada en el selector
- Temas con acentos dinámicos o auto-generados
- Tema de alto contraste
