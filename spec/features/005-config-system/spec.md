# 005 · Sistema de configuración

**Estado:** propuesta

## Qué hace

Implementa un sistema de configuración de usuario basado en un archivo `config.json` que se carga desde el directorio del proyecto (junto al editor). El archivo contiene todas las preferencias del usuario: tema, fuente, tamaño de letra, atajos de teclado, etc. El sistema valida el archivo contra un esquema y aplica los cambios en vivo.

## Por qué

Tener toda la configuración en un archivo JSON legible y editable permite al usuario personalizar el editor sin interfaz de configuración, y hace que la configuración sea portable (se puede llevar el `config.json` a otro dispositivo).

## Criterios de aceptación

- [ ] Al abrir una carpeta, el editor busca `config.json` en la raíz y carga su contenido.
- [ ] Si no existe `config.json`, se crea uno con valores por defecto al guardar configuración.
- [ ] El esquema de configuración incluye: `theme` ('dark' | 'light'), `fontFamily`, `fontSize`, `tabSize`, `wordWrap` ('on' | 'off' | 'wordWrapColumn'), `lineNumbers` ('on' | 'off' | 'relative'), `minimap` (boolean), `keybindings` (array de {key, command}), `sidebarWidth` (number), `explorer.autoReveal` (boolean).
- [ ] Los cambios en `config.json` se aplican al editor inmediatamente.
- [ ] Si `config.json` tiene valores inválidos, se muestran en status bar y se usan los defaults para esos campos.
- [ ] Atajo `Ctrl+,` abre `config.json` en el editor (feature 002 requerida).

## Fuera de alcance

- Interfaz gráfica de configuración (Settings UI tipo VS Code).
- Perfiles de configuración múltiples.
- Configuración por workspace/proyecto.
- Sincronización de configuración entre dispositivos.
