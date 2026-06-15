# Silvestre · Explorador de especies (PWA)

WebApp PWA que busca y muestra especies de fauna y flora con datos abiertos de
**iNaturalist**. Funciona sin conexión y se puede instalar.

## Cómo ejecutarla

Un Service Worker **no funciona** abriendo el `index.html` con doble clic
(`file://`). Hay que servir la carpeta por HTTP. Desde la carpeta del proyecto:

```bash
# Opción 1: Python (suele estar instalado)
python3 -m http.server 8000

# Opción 2: Node
npx serve .
```

Luego abre `http://localhost:8000` en el navegador.
Para **instalar**: aparece el icono de instalar en la barra del navegador (o el
botón de descarga dentro de la app). En móvil: menú → "Añadir a pantalla de inicio".

Para probar el **modo offline**: abre la app una vez (con conexión), luego en las
DevTools → pestaña _Network_ marca _Offline_ y recarga. La app sigue abriendo y
muestra contenido guardado.

## Estructura

```
index.html        Estructura semántica + jerarquía de encabezados
css/styles.css    Variables CSS (modo claro/oscuro), diseño responsive
js/app.js         Datos en arrays/objetos, API, render, tema, offline, SW
manifest.json     Nombre, iconos y datos de instalación de la PWA
sw.js             Service Worker: caché del app shell y estrategias offline
icons/            Iconos de la PWA y la imagen local de respaldo
```

## API usada

`https://api.inaturalist.org/v1/taxa` — pública, sin clave, con CORS abierto.

- Buscar por texto: `?q=zorro&locale=es`
- Buscar por grupo: `?taxon_id=3&rank=species&locale=es`
- Ficha de una especie: `/v1/taxa/{id}?locale=es`
