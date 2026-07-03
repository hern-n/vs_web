# 006 · Temas visuales

**Estado:** propuesta

## Qué hace

Implementa dos temas completos: oscuro (VS Code Dark+, default) y claro (VS Code Light+). Los colores se definen como variables CSS y se aplican globalmente cambiando una clase en `<body>`. Monaco Editor también cambia su tema interno. Todos los componentes del shell usan las variables CSS para sus colores.

## Por qué

El tema es parte esencial de la experiencia VS Code y de la configuración del usuario. Tener tema oscuro y claro cubre el 99% de las preferencias.

## Criterios de aceptación

- [ ] Tema oscuro activado por defecto. Se ve idéntico a VS Code Dark+ en colores generales.
- [ ] Al cambiar `theme: 'light'` en `config.json`, toda la interfaz cambia a tema claro.
- [ ] Monaco Editor cambia al tema correspondiente (`vs-dark` ↔ `vs`).
- [ ] Todos los componentes (activity bar, sidebar, editor, status bar, tabs, explorador) usan variables CSS y responden al cambio de tema.
- [ ] La transición entre temas es instantánea, sin parpadeo.
- [ ] No hay colores hardcodeados en los componentes (todos vía variables).

## Fuera de alcance

- Tema personalizado (el usuario no puede definir su propia paleta).
- Múltiples temas preinstalados (solo dark y light).
- Tema de alto contraste.
- Editor de temas visual.
