# 002 · Monaco Editor integrado

**Estado:** propuesta

## Qué hace

Reemplaza el placeholder del editor central con una instancia funcional de Monaco Editor. Soporta resaltado sintáctico automático según la extensión del archivo, plegado de código, números de línea y autocompletado básico. En esta feature el contenido se carga desde un texto dummy (no desde archivos reales).

## Por qué

Monaco Editor es el mismo motor que VS Code. Integrarlo es el paso más importante para lograr fidelidad visual y funcional con VS Code.

## Criterios de aceptación

- [ ] Monaco Editor se renderiza en el área del editor ocupando todo el espacio disponible.
- [ ] El resaltado sintáctico cambia al seleccionar un lenguaje diferente (JavaScript, TypeScript, HTML, CSS, JSON, Markdown, Python).
- [ ] Se pueden escribir y editar textos libremente.
- [ ] Números de línea, plegado y scroll funcionan.
- [ ] El editor se redimensiona correctamente al cambiar el tamaño de ventana o colapsar la sidebar.
- [ ] Tema oscuro aplicado por defecto (tema VS Code Dark+).
- [ ] Sin errores de Monaco en la consola.

## Fuera de alcance

- Cargar contenido desde archivos reales (feature 003).
- Atajos de teclado personalizados (feature 007).
- Múltiples archivos/pestañas (feature 008).
- Búsqueda en archivos (feature 009).
