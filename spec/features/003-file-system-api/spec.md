# 003 · File System Access API

**Estado:** propuesta

## Qué hace

Permite abrir archivos y directorios del sistema local usando la File System Access API de Chromium (`showOpenFilePicker`, `showDirectoryPicker`, `showSaveFilePicker`). El contenido del archivo abierto se carga en el editor. Al guardar, los cambios se escriben de vuelta al archivo original.

## Por qué

Es la característica que distingue este proyecto de un editor online cualquiera: el usuario trabaja sobre sus archivos reales, no sobre copias subidas a un servidor.

## Criterios de aceptación

- [ ] Un botón "Abrir archivo" en la status bar abre el diálogo nativo `showOpenFilePicker` y carga el contenido en el editor.
- [ ] Un botón "Abrir carpeta" abre `showDirectoryPicker` y concede permiso recursivo al directorio (opción `mode: 'readwrite'`).
- [ ] Al guardar (Ctrl+S / botón), los cambios se escriben al archivo original con `showSaveFilePicker` (o reutilizando el `FileSystemFileHandle` existente).
- [ ] Si la API no está disponible, se muestra un banner: "VS Web requiere Chromium (Chrome, Edge o Brave) para acceder a archivos locales."
- [ ] Se muestra el nombre del archivo actual en el área del editor (header o tabs).
- [ ] El contenido de archivos de texto se carga correctamente (UTF-8).
- [ ] El estado de permisos se verifica antes de cada operación de escritura.

## Fuera de alcance

- Árbol de directorios en sidebar (feature 004).
- Guardado automático.
- Archivos binarios (imágenes, PDFs, etc.) — solo texto.
- Historial de archivos recientes.
