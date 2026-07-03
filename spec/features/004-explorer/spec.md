# 004 · Explorador de archivos

**Estado:** propuesta

## Qué hace

Muestra un árbol de archivos en la sidebar con la estructura del directorio abierto. Los archivos se muestran con iconos según su extensión. Al hacer clic en un archivo, se abre en el editor. Soporta crear, renombrar y eliminar archivos/carpetas.

## Por qué

El explorador es la principal forma de navegar y abrir archivos. Sin él, el usuario tendría que abrir cada archivo uno por uno desde el diálogo nativo.

## Criterios de aceptación

- [ ] Al abrir una carpeta (feature 003), el árbol de archivos se muestra en la sidebar.
- [ ] Cada archivo tiene un icono que coincide con su tipo (JS → JS icon, HTML → HTML icon, etc.).
- [ ] Las carpetas son expandibles/colapsables.
- [ ] Hover sobre archivos/carpetas muestra fondo resaltado.
- [ ] Al hacer clic en un archivo, se abre/carga en el editor.
- [ ] Click derecho muestra menú contextual con Opciones: Nuevo archivo, Nueva carpeta, Renombrar, Eliminar.
- [ ] Las operaciones de escritura (crear, renombrar, eliminar) funcionan sobre el sistema de archivos real.
- [ ] El árbol se actualiza automáticamente al crear/eliminar archivos.

## Fuera de alcance

- Drag & drop de archivos.
- Filtro/búsqueda en el explorador (feature 009).
- Arrastrar archivos entre carpetas.
- Soportar archivos ocultos (.*) — se muestran pero atenuados.
