# 001 · Shell del editor

**Estado:** propuesta

## Qué hace

Muestra el layout visual completo de VS Code: una activity bar a la izquierda con iconos, una sidebar (que puede estar abierta/cerrada), el área del editor central y una status bar abajo. En esta feature todo es maqueta visual con datos dummy — no hay editor funcional ni archivos reales.

## Por qué

El shell es la base sobre la que se montan todas las demás features. Tener el layout desde el principio permite trabajar en paralelo y da una sensación temprana de progreso.

## Criterios de aceptación

- [ ] La activity bar muestra 3 iconos: Explorador, Buscar, Configuración. El icono activo tiene un indicador visual (barra izquierda de color).
- [ ] La sidebar se abre/cierra al hacer clic en un icono de la activity bar. Por defecto está abierta mostrando el explorador.
- [ ] El área del editor ocupa el espacio restante. Muestra un texto placeholder "Abre un archivo para empezar a editar".
- [ ] La status bar muestra mensaje "VS Web · Chromium requerido" y el tamaño de ventana en tiempo real.
- [ ] El layout se redimensiona correctamente al cambiar el tamaño de la ventana.
- [ ] No hay errores en consola del navegador.

## Fuera de alcance

- Funcionalidad real del explorador (feature 004).
- Funcionalidad real del editor (feature 002).
- Iconos reales de archivos (solo iconos placeholder SVG).
- Animaciones o transiciones complejas.
