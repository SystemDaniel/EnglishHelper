# EnglishHelper

Extensión de navegador para ayudar a aprender inglés al seleccionar texto en páginas web.

## Estructura

- `manifest.json`: configuración de la extensión.
- `background.js`: servicio en segundo plano.
- `content.js`: captura texto seleccionado.
- `popup.html`, `popup.js`, `popup.css`: interfaz del popup.
- `tooltip.js`, `tooltip.css`: tooltip de ayuda.
- `options.html`, `options.js`, `options.css`: configuración.
- `services/`: módulos para diccionario, traducción y almacenamiento.

## Próximos pasos

- Conectar una API de traducción/diccionario.
- Mostrar definiciones en el popup o tooltip.
- Agregar iconos y mejores estilos.
