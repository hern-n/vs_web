# 007 · Atajos de teclado

**Estado:** propuesta

## Qué hace

Implementa un sistema de atajos de teclado configurables desde `config.json`. Los atajos se definen como pares `{ key: string, command: string }`. El sistema escucha eventos de teclado globales y ejecuta el comando asociado. Incluye atajos por defecto tipo VS Code.

## Por qué

Los atajos de teclado son esenciales para la productividad. VS Code tiene cientos de atajos; este proyecto implementa los más importantes y permite personalizarlos.

## Criterios de aceptación

- [ ] Atajos por defecto funcionan: Ctrl+S (guardar), Ctrl+O (abrir archivo), Ctrl+W (cerrar pestaña), Ctrl+Tab (siguiente pestaña), Ctrl+Shift+P (paleta de comandos — placeholder), Ctrl+, (abrir config), Ctrl+F (buscar en archivo), Ctrl+H (buscar y reemplazar).
- [ ] Los atajos se pueden personalizar en `config.json` bajo `keybindings: [{ key: 'Ctrl+S', command: 'save' }]`.
- [ ] Si un atajo personalizado entra en conflicto con uno por defecto, el personalizado gana.
- [ ] Los atajos no se ejecutan si el usuario está escribiendo en un campo de texto fuera del editor (input, textarea).
- [ ] Los comandos se ejecutan incluso si el editor no tiene foco (atajos globales).

## Fuera de alcance

- Atajos por extensión.
- Detección de conflictos UI (como VS Code).
- Atajos con secuencias de teclas (Ctrl+K Ctrl+S).
- Atajos por contexto (solo editor, solo explorador, etc.).
