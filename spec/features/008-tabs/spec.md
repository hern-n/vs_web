# 008 · Pestañas (tabs)

**Estado:** propuesta

## Qué hace

Permite tener múltiples archivos abiertos simultáneamente, cada uno en una pestaña en la parte superior del editor. Las pestañas muestran el nombre del archivo, icono de tipo, indicador de archivo modificado (punto) y botón de cerrar. Se puede cambiar entre pestañas haciendo clic o con Ctrl+Tab.

## Por qué

Trabajar con un solo archivo abierto es muy limitante. Las pestañas son una de las características más usadas de VS Code.

## Criterios de aceptación

- [ ] Cada archivo abierto añade una pestaña en la fila de tabs sobre el editor.
- [ ] La pestaña activa tiene un indicador visual (borde inferior o fondo diferente).
- [ ] La pestaña muestra: icono de tipo de archivo, nombre de archivo, indicador de cambios no guardados (punto/círculo), botón × para cerrar.
- [ ] Al hacer clic en otra pestaña, se muestra ese archivo en el editor.
- [ ] Ctrl+W cierra la pestaña activa. Ctrl+Tab navega a la siguiente pestaña (orden de apertura).
- [ ] Si solo hay una pestaña, el botón × no la cierra (muestra placeholder o mínimo 1 pestaña).
- [ ] Las pestañas se pueden reordenar por orden de apertura (no drag & drop).
- [ ] Al cerrar una pestaña con cambios sin guardar, se guarda automáticamente.

## Fuera de alcance

- Drag & drop para reordenar pestañas.
- Grupos de pestañas (split view).
- Pestañas con scroll horizontal (se achican).
- Vista previa de pestaña al hover.
