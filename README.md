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
DevTools → pestaña *Network* marca *Offline* y recarga. La app sigue abriendo y
muestra contenido guardado.

## Si ves contenido antiguo o algo no se actualiza

Una PWA guarda archivos en caché mediante el Service Worker. Si cambias el código
y no ves los cambios, o si arrastras una versión vieja, borra el Service Worker:

1. Abre las **DevTools** → pestaña **Application** (o *Aplicación*).
2. En **Service Workers**, pulsa **Unregister**.
3. En **Storage** / *Almacenamiento*, pulsa **Clear site data**.
4. Recarga con **Ctrl/Cmd + Shift + R**.

Atajo durante el desarrollo: en *Application → Service Workers* marca
**"Update on reload"** para que siempre cargue la última versión.

> Importante: si abres `index.html` con doble clic (`file://`), el navegador
> **bloquea** las llamadas a la API y el Service Worker no se registra. Sírvela
> siempre por HTTP (`http://localhost:8000`).


## Estructura

```
index.html        Estructura semántica + jerarquía de encabezados
css/styles.css    Variables CSS (modo claro/oscuro), diseño responsive
js/app.js         Datos en arrays/objetos, API, render, tema, offline, SW
manifest.json     Nombre, iconos y datos de instalación de la PWA
sw.js             Service Worker: caché del app shell y estrategias offline
icons/            Iconos de la PWA y la imagen local de respaldo
```

## Requisitos cubiertos

| Requisito | Dónde |
|---|---|
| Etiquetas semánticas | `header`, `nav`, `main`, `section`, `article`, `footer`, `dialog` |
| Responsive (móvil/tablet/escritorio) | `@media` en `styles.css` |
| Variables CSS claro/oscuro | `:root`, `prefers-color-scheme`, `[data-theme]` |
| Google Fonts (Poppins) | `<link>` en `index.html` |
| Datos en arrays/objetos | `GRUPOS`, `DESTACADOS`, `ICONOS` en `app.js` |
| `console.log()` para testear | repartidos por `app.js` |
| Comentarios explicativos en JS | en todo `app.js` |
| `manifest.json` | incluido |
| Nombre e iconos | `manifest.json` + `icons/` |
| Registro del Service Worker | final de `app.js` |
| Caché de archivos principales | `APP_SHELL` en `sw.js` |
| Funcionamiento offline básico | estrategias del `sw.js` + `DESTACADOS` |
| Instalable | `manifest.json` + `beforeinstallprompt` |
| Todas las imágenes con `alt` | `tarjeta()` y `pintarDetalle()` |
| Jerarquía de encabezados | `h1` → `h2` → `h3` |

## API usada

`https://api.inaturalist.org/v1/taxa` — pública, sin clave, con CORS abierto.
- Buscar por texto: `?q=zorro&locale=es`
- Buscar por grupo: `?taxon_id=3&rank=species&locale=es`
- Ficha de una especie: `/v1/taxa/{id}?locale=es`
