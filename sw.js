/* =========================================================
   SILVESTRE · Service Worker (v2)
   - Guarda en caché los archivos principales (app shell).
   - Permite un funcionamiento básico sin conexión.
   - Con conexión carga SIEMPRE la última versión de los archivos
     (así no se queda servido código antiguo de la caché).
   ========================================================= */

// Al cambiar la versión se renueva la caché y se borra la antigua.
const VERSION = 'silvestre-v2';
const CACHE_SHELL = `${VERSION}-shell`;
const CACHE_RUNTIME = `${VERSION}-runtime`;

// Archivos imprescindibles para que la app abra sin conexión.
const APP_SHELL = [
  './',
  'index.html',
  'css/styles.css',
  'js/app.js',
  'manifest.json',
  'icons/placeholder.svg',
  'icons/favicon-64.png',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

/* ---- Instalación: guardamos el app shell ---- */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_SHELL)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()) // activa la nueva versión enseguida
  );
});

/* ---- Activación: borramos cachés de versiones anteriores ---- */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(
        claves
          .filter((c) => !c.startsWith(VERSION))
          .map((c) => caches.delete(c))
      ))
      .then(() => self.clients.claim())
  );
});

/* ---- Peticiones: elegimos estrategia según el tipo ---- */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return; // sólo cacheamos lecturas

  const url = new URL(req.url);

  // 1) Navegación (abrir la app): red primero; si falla, index.html guardado.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(() => caches.match('index.html'))
    );
    return;
  }

  // 2) Datos de la API de iNaturalist: red primero, con copia en caché.
  if (url.hostname === 'api.inaturalist.org') {
    event.respondWith(redPrimeroConCache(req));
    return;
  }

  // 3) Fotos de especies y fuentes de Google: caché primero (no cambian).
  if (
    url.hostname.includes('inaturalist') ||
    url.hostname.includes('gstatic') ||
    url.hostname.includes('googleapis')
  ) {
    event.respondWith(cachePrimero(req));
    return;
  }

  // 4) Archivos propios (mismo origen): RED primero, con caché de respaldo.
  //    Así, con conexión siempre se sirve la última versión del código.
  if (url.origin === self.location.origin) {
    event.respondWith(redPrimeroConCache(req));
    return;
  }
});

// Estrategia: intenta la red y guarda copia; si no hay red, usa la caché.
async function redPrimeroConCache(req) {
  const cache = await caches.open(CACHE_RUNTIME);
  try {
    const res = await fetch(req);
    cache.put(req, res.clone());
    return res;
  } catch (err) {
    const guardada = (await cache.match(req)) || (await caches.match(req));
    if (guardada) return guardada;
    throw err;
  }
}

// Estrategia: usa la caché; si no está, la pide a la red y la guarda.
async function cachePrimero(req) {
  const guardada = await caches.match(req);
  if (guardada) return guardada;
  try {
    const res = await fetch(req);
    const cache = await caches.open(CACHE_RUNTIME);
    cache.put(req, res.clone());
    return res;
  } catch (err) {
    // Si es una imagen que falla, devolvemos la imagen local de respaldo.
    if (req.destination === 'image') return caches.match('icons/placeholder.svg');
    throw err;
  }
}
