# 009 · Búsqueda en archivos

**Estado:** propuesta

## Qué hace

Implementa un panel de búsqueda en la sidebar (similar a Ctrl+Shift+F de VS Code) que permite buscar texto en todos los archivos del directorio abierto. Muestra resultados agrupados por archivo con la línea y el contexto. Al hacer clic en un resultado, abre el archivo en la línea correspondiente.

## Por qué

La búsqueda en archivos es esencial para navegar proyectos medianos/grandes. Es la segunda feature más usada después del explorador.

## Criterios de aceptación

- [ ] El icono de búsqueda en la activity bar abre el panel de búsqueda en la sidebar.
- [ ] El panel tiene un campo de texto para el término de búsqueda.
- [ ] Soporta mayúsculas/minúsculas (case-sensitive toggle) y palabras completas (whole word toggle).
- [ ] La búsqueda es case-insensitive por defecto.
- [ ] Los resultados se muestran agrupados por archivo, con línea y contenido coincidente resaltado.
- [ ] Al hacer clic en un resultado, se abre el archivo en la línea correspondiente (Monaco `revealLine`).
- [ ] La búsqueda excluye `node_modules`, `.git` y `dist/` por defecto.
- [ ] Se muestra el número total de resultados y archivos con coincidencias.
- [ ] La búsqueda se ejecuta al presionar Enter o después de 300ms de inactividad (debounce).

## Fuera de alcance

- Buscar y reemplazar en múltiples archivos.
- Expresiones regulares.
- Búsqueda en archivos abiertos (no guardados).
- Búsqueda incremental mientras se escribe (solo con debounce).
- Filtros por tipo de archivo.
