# Misión

## Qué construimos

Un editor de código web monolítico que replica la apariencia y experiencia básica de VS Code, sin backend, sin extensiones y sin terminal. Corre completamente en el navegador usando la File System Access API de Chromium para leer y escribir archivos locales. Se despliega como SPA estática en Vercel.

1. **Shell del editor** — Layout visual de VS Code (activity bar, sidebar, editor area, status bar, tabs).
2. **Monaco Editor** — Motor de edición con resaltado sintáctico, plegado, autocompletado y múltiples lenguajes.
3. **File System Access API** — Apertura y guardado de archivos y directorios locales con permisos del usuario.
4. **Explorador de archivos** — Árbol del directorio abierto en la sidebar con iconos de tipo de archivo.
5. **Sistema de configuración** — Archivo `config.json` que centraliza temas, atajos de teclado, fuente, tamaño y demás preferencias del usuario.

## Para quién

- Desarrolladores que necesitan editar código desde cualquier dispositivo con Chromium sin instalar nada.
- Usuarios que quieren una experiencia VS Code familiar en entornos donde no pueden instalar software (Chromebooks, dispositivos compartidos, kioskos).
- El autor del proyecto, que busca un editor personal liviano y siempre accesible.

## Principios

- **Máxima fidelidad visual con VS Code** — El layout, colores, iconos y comportamiento deben sentirse como VS Code, no como un editor genérico.
- **Liviano y sin backend** — Cero servidores, cero bases de datos, cero dependencias de runtime. Todo corre en el navegador.
- **Archivos locales primero** — El usuario es dueño de sus datos. El editor trabaja directamente sobre el sistema de archivos del dispositivo (con permisos explícitos).
- **Configuración declarativa** — Toda la configuración vive en un único `config.json` que el usuario puede entender y modificar.
- **Sin sobreingeniería** — No añadir features que VS Code ya tiene si requieren backend o complejidad innecesaria.

## Qué NO es

- Una copia funcional completa de VS Code. No tiene terminal integrada, depurador, extensiones, Git integrado, ni panel de problemas.
- Un IDE en la nube. No hay sincronización entre dispositivos, ni cuentas de usuario, ni backend.
- Un reemplazo de VS Code para desarrollo profesional pesado. Es un editor complementario para ediciones rápidas desde cualquier lugar.
