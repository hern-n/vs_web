# Roadmap

## Siguiente 🔜

1. **001 · Shell del editor** — Layout base con activity bar, sidebar, editor area y status bar.
2. **002 · Monaco integrado** — El editor funcional con resaltado y múltiples lenguajes.
3. **003 · File System API** — Abrir/guardar archivos y directorios locales.
4. **004 · Explorador de archivos** — Árbol de archivos en la sidebar.
5. **005 · Sistema de configuración** — `config.json` con schema, defaults y persistencia.
6. **006 · Temas** ✅ — 26 temas (13 familias × 2 variantes), selector textual en Settings, galería `/themes` con previews, botón paleta en ActivityBar.
7. **007 · Atajos de teclado** — Keybindings configurables vía `config.json`.
8. **008 · Pestañas** — Múltiples archivos abiertos con tabs.
9. **009 · Búsqueda en archivos** — Buscar texto en el explorador.
10. **010 · Despliegue Vercel** — Build y deploy optimizado para Vercel.

## Backlog / ideas 💡

- **MiniMapa** — Mapa de código en el scrollbar del editor (Monaco lo soporta nativamente, solo activar).
- **Barra de comandos** — Ctrl+Shift+P al estilo VS Code con comandos básicos.
- **Problemas/errores sintácticos** — Mostrar diagnósticos de Monaco en panel inferior.
- **Soporte multi-ventana** — Usar BroadCastChannel API para sincronizar cambios entre pestañas.
- **Ajuste de layout** — Permitir redimensionar sidebar y mover paneles.
