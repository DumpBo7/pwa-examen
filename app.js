/* =========================================================
   SILVESTRE · app.js
   Toda la información se guarda en arrays y objetos.
   Hay console.log() repartidos para poder testear cada parte.
   ========================================================= */

'use strict';

/* ---------------------------------------------------------
   1) ICONOS (paths reales de Tabler, dibujados como SVG)
   --------------------------------------------------------- */
const ICONOS = {
  search: '<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6 -6" />',
  sun: '<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />',
  moon: '<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />',
  leaf: '<path d="M5 21c.5 -4.5 2.5 -8 7 -10" /><path d="M9 18c6.218 0 10.5 -3.288 11 -12v-2h-4.014c-9 0 -11.986 4 -12 9c0 1 0 3 2 5h3l.014 0" />',
  x: '<path d="M18 6l-12 12" /><path d="M6 6l12 12" />',
  link: '<path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" /><path d="M11 13l9 -9" /><path d="M15 4h5v5" />',
  download: '<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /><path d="M7 11l5 5l5 -5" /><path d="M12 4l0 12" />',
  wifiOff: '<path d="M12 18l.01 0" /><path d="M9.172 15.172a4 4 0 0 1 5.656 0" /><path d="M6.343 12.343a7.963 7.963 0 0 1 3.864 -2.14m4.163 .155a7.965 7.965 0 0 1 3.287 2" /><path d="M3.515 9.515a12 12 0 0 1 3.544 -2.455m3.101 -.92a12 12 0 0 1 10.325 3.374" /><path d="M3 3l18 18" />',
  eye: '<path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />',
  feather: '<path d="M4 20l10 -10m0 -5v5h5m-9 -1v5h5m-9 -1v5h5m-5 -5l4 -4l4 -4" /><path d="M19 10c.638 -.636 1 -1.515 1 -2.486a3.515 3.515 0 0 0 -3.517 -3.514c-.97 0 -1.847 .367 -2.483 1m-3 13l4 -4l4 -4" />',
  paw: '<path d="M14.7 13.5c-1.1 -2 -1.441 -2.5 -2.7 -2.5c-1.259 0 -1.736 .755 -2.836 2.747c-.942 1.703 -2.846 1.845 -3.321 3.291c-.097 .265 -.145 .677 -.143 .962c0 1.176 .787 2 1.8 2c1.259 0 3 -1 4.5 -1s3.241 1 4.5 1c1.013 0 1.8 -.823 1.8 -2c0 -.285 -.049 -.697 -.146 -.962c-.475 -1.451 -2.512 -1.835 -3.454 -3.538" /><path d="M20.188 8.082a1.039 1.039 0 0 0 -.406 -.082h-.015c-.735 .012 -1.56 .75 -1.993 1.866c-.519 1.335 -.28 2.7 .538 3.052c.129 .055 .267 .082 .406 .082c.739 0 1.575 -.742 2.011 -1.866c.516 -1.335 .273 -2.7 -.54 -3.052l-.001 0" /><path d="M9.474 9c.055 0 .109 0 .163 -.011c.944 -.128 1.533 -1.346 1.32 -2.722c-.203 -1.297 -1.047 -2.267 -1.932 -2.267c-.055 0 -.109 0 -.163 .011c-.944 .128 -1.533 1.346 -1.32 2.722c.204 1.293 1.048 2.267 1.933 2.267" /><path d="M16.456 6.733c.214 -1.376 -.375 -2.594 -1.32 -2.722a1.164 1.164 0 0 0 -.162 -.011c-.885 0 -1.728 .97 -1.93 2.267c-.214 1.376 .375 2.594 1.32 2.722c.054 .007 .108 .011 .162 .011c.885 0 1.73 -.974 1.93 -2.267" /><path d="M5.69 12.918c.816 -.352 1.054 -1.719 .536 -3.052c-.436 -1.124 -1.271 -1.866 -2.009 -1.866c-.14 0 -.277 .027 -.407 .082c-.816 .352 -1.054 1.719 -.536 3.052c.436 1.124 1.271 1.866 2.009 1.866c.14 0 .277 -.027 .407 -.082" />',
  plant: '<path d="M2 9a10 10 0 1 0 20 0" /><path d="M12 19a10 10 0 0 1 10 -10" /><path d="M2 9a10 10 0 0 1 10 10" /><path d="M12 4a9.7 9.7 0 0 1 2.99 7.5" /><path d="M9.01 11.5a9.7 9.7 0 0 1 2.99 -7.5" />',
  butterfly: '<path d="M12 18.176a3 3 0 1 1 -4.953 -2.449l-.025 .023a4.502 4.502 0 0 1 1.483 -8.75c1.414 0 2.675 .652 3.5 1.671a4.5 4.5 0 1 1 4.983 7.079a3 3 0 1 1 -4.983 2.25l-.005 .176" /><path d="M12 19v-10" /><path d="M9 3l3 2l3 -2" />',
  mushroom: '<path d="M20 11.1c0 -4.474 -3.582 -8.1 -8 -8.1s-8 3.626 -8 8.1a.9 .9 0 0 0 .9 .9h14.2a.9 .9 0 0 0 .9 -.9" /><path d="M10 12v7a2 2 0 1 0 4 0v-7" />',
  fish: '<path d="M16.69 7.44a6.973 6.973 0 0 0 -1.69 4.56c0 1.747 .64 3.345 1.699 4.571" /><path d="M2 9.504c7.715 8.647 14.75 10.265 20 2.498c-5.25 -7.761 -12.285 -6.142 -20 2.504" /><path d="M18 11v.01" /><path d="M11.5 10.5c-.667 1 -.667 2 0 3" />',
  spider: '<path d="M5 4v2l5 5" /><path d="M2.5 9.5l1.5 1.5h6" /><path d="M4 19v-2l6 -6" /><path d="M19 4v2l-5 5" /><path d="M21.5 9.5l-1.5 1.5h-6" /><path d="M20 19v-2l-6 -6" /><path d="M8 15a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /><path d="M10 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />',
  trees: '<path d="M16 5l3 3l-2 1l4 4l-3 1l4 4h-9" /><path d="M15 21l0 -3" /><path d="M8 13l-2 -2" /><path d="M8 12l2 -2" /><path d="M8 21v-13" /><path d="M5.824 16a3 3 0 0 1 -2.743 -3.69a3 3 0 0 1 .304 -4.833a3 3 0 0 1 4.615 -3.707a3 3 0 0 1 4.614 3.707a3 3 0 0 1 .305 4.833a3 3 0 0 1 -2.919 3.695h-4l-.176 -.005" />'
};

// Devuelve el código SVG de un icono listo para insertar.
function svg(nombre) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round">${ICONOS[nombre] || ''}</svg>`;
}

/* ---------------------------------------------------------
   2) DATOS EN ARRAYS / OBJETOS
   --------------------------------------------------------- */

// Grupos de seres vivos. taxonId es el identificador en la API de iNaturalist.
const GRUPOS = [
  { nombre: 'Aves',       taxonId: 3,     icono: 'feather'   },
  { nombre: 'Mamíferos',  taxonId: 40151, icono: 'paw'       },
  { nombre: 'Plantas',    taxonId: 47126, icono: 'plant'     },
  { nombre: 'Insectos',   taxonId: 47158, icono: 'butterfly' },
  { nombre: 'Hongos',     taxonId: 47170, icono: 'mushroom'  },
  { nombre: 'Arácnidos',  taxonId: 47119, icono: 'spider'    },
  { nombre: 'Peces',      taxonId: 47178, icono: 'fish'      }
];

// Relaciona el nombre de grupo de la API con un icono propio.
const ICONO_POR_GRUPO = {
  Aves: 'feather', Mammalia: 'paw', Plantae: 'plant', Insecta: 'butterfly',
  Fungi: 'mushroom', Arachnida: 'spider', Actinopterygii: 'fish', Animalia: 'paw'
};

// Traduce el nombre científico del grupo a español para mostrarlo.
const NOMBRE_GRUPO = {
  Aves: 'Aves', Mammalia: 'Mamíferos', Plantae: 'Plantas', Insecta: 'Insectos',
  Fungi: 'Hongos', Arachnida: 'Arácnidos', Actinopterygii: 'Peces',
  Amphibia: 'Anfibios', Reptilia: 'Reptiles', Mollusca: 'Moluscos', Animalia: 'Animales'
};
const nombreGrupo = (g) => NOMBRE_GRUPO[g] || g;

// Especies destacadas: se muestran al arrancar y cuando NO hay conexión.
// Llevan foto local (placeholder) para que la app nunca quede vacía offline.
const DESTACADOS = [
  { id: 0, commonName: 'Zorro rojo',       sciName: 'Vulpes vulpes',      grupo: 'Mammalia',       obs: 0, foto: 'icons/placeholder.svg' },
  { id: 0, commonName: 'Encina',           sciName: 'Quercus ilex',       grupo: 'Plantae',        obs: 0, foto: 'icons/placeholder.svg' },
  { id: 0, commonName: 'Lechuza común',    sciName: 'Tyto alba',          grupo: 'Aves',           obs: 0, foto: 'icons/placeholder.svg' },
  { id: 0, commonName: 'Mariposa monarca', sciName: 'Danaus plexippus',   grupo: 'Insecta',        obs: 0, foto: 'icons/placeholder.svg' },
  { id: 0, commonName: 'Erizo europeo',    sciName: 'Erinaceus europaeus',grupo: 'Mammalia',       obs: 0, foto: 'icons/placeholder.svg' },
  { id: 0, commonName: 'Salamandra común', sciName: 'Salamandra salamandra', grupo: 'Animalia',    obs: 0, foto: 'icons/placeholder.svg' }
];

// Configuración de la API.
const API = 'https://api.inaturalist.org/v1/taxa';
const IMG_RESPALDO = 'icons/placeholder.svg';

/* ---------------------------------------------------------
   3) REFERENCIAS A ELEMENTOS DEL DOM
   --------------------------------------------------------- */
const $ = (sel) => document.querySelector(sel);

const elGrid       = $('#grid');
const elEstado     = $('#estado');
const elTitulo     = $('#tituloResultados');
const elResultados = $('.resultados');
const elListaGrupos= $('#listaGrupos');
const elForm       = $('#formBuscar');
const elInput      = $('#inputBuscar');
const elBtnTema    = $('#btnTema');
const elBanner     = $('#bannerOffline');
const elDialog     = $('#detalle');
const elDialogBody = $('#detalleCuerpo');
const elBtnCerrar  = $('#btnCerrar');

/* ---------------------------------------------------------
   4) UTILIDADES
   --------------------------------------------------------- */

// Pone mayúscula inicial.
function capitalizar(t) {
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : '';
}

// Formatea números grandes: 12500 -> "12.500".
function formatearNumero(n) {
  return (n || 0).toLocaleString('es-ES');
}

// Quita las etiquetas HTML de un texto (la API devuelve resúmenes con HTML).
function soloTexto(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html || '';
  return tmp.textContent.trim();
}

/* ---------------------------------------------------------
   5) PINTAR LA INTERFAZ
   --------------------------------------------------------- */

// Crea los botones (chips) de cada grupo a partir del array GRUPOS.
function pintarGrupos() {
  elListaGrupos.innerHTML = GRUPOS.map((g) => `
    <li>
      <button class="chip" type="button" data-taxon="${g.taxonId}" aria-pressed="false">
        <span class="chip__icon" aria-hidden="true">${svg(g.icono)}</span>
        ${g.nombre}
      </button>
    </li>`).join('');
  console.log('[Silvestre] Grupos pintados:', GRUPOS.length);
}

// Devuelve la tarjeta HTML de una especie.
function tarjeta(taxon) {
  const comun = capitalizar(taxon.preferred_common_name || taxon.commonName || taxon.name || taxon.sciName);
  const cientifico = taxon.name || taxon.sciName || '';
  const grupo = taxon.iconic_taxon_name || taxon.grupo || 'Animalia';
  const icono = ICONO_POR_GRUPO[grupo] || 'leaf';
  const obs = taxon.observations_count ?? taxon.obs ?? 0;
  // La foto puede venir en default_photo (API) o en .foto (destacados offline).
  const foto = (taxon.default_photo && taxon.default_photo.medium_url) || taxon.foto || IMG_RESPALDO;
  // El alt describe la especie: cumple el requisito de accesibilidad.
  const alt = `Fotografía de ${comun} (${cientifico})`;

  return `
    <li>
      <button class="card" type="button" data-id="${taxon.id || ''}">
        <span class="card__media">
          <img class="card__img" src="${foto}" alt="${alt}" loading="lazy"
               onerror="this.onerror=null;this.src='${IMG_RESPALDO}'">
          <span class="card__badge">${svg(icono)}${nombreGrupo(grupo)}</span>
        </span>
        <span class="card__body">
          <h3 class="card__title">${comun}</h3>
          <p class="card__sci">${cientifico}</p>
          ${obs ? `<span class="card__meta">${svg('eye')} ${formatearNumero(obs)} obs.</span>` : ''}
        </span>
      </button>
    </li>`;
}

// Pinta una lista de especies en la rejilla.
function pintarResultados(lista) {
  if (!lista.length) {
    elGrid.innerHTML = `<li class="estado-vacio">No se han encontrado especies. Prueba con otro nombre.</li>`;
    return;
  }
  elGrid.innerHTML = lista.map(tarjeta).join('');
  console.log('[Silvestre] Tarjetas pintadas:', lista.length);
}

// Muestra tarjetas "fantasma" mientras se cargan los datos.
function pintarEsqueleto(n = 8) {
  let html = '';
  for (let i = 0; i < n; i++) {
    html += `<li><div class="card skeleton">
      <span class="card__media"></span>
      <span class="card__body"><h3 class="card__title">·</h3><p class="card__sci">·</p></span>
    </div></li>`;
  }
  elGrid.innerHTML = html;
}

/* ---------------------------------------------------------
   6) PETICIONES A LA API
   --------------------------------------------------------- */

// Busca taxones por texto (q) o por grupo (taxonId).
async function buscarTaxones({ q = '', taxonId = '' } = {}) {
  const params = new URLSearchParams({ per_page: '24', locale: 'es', is_active: 'true' });
  if (q) params.set('q', q);
  if (taxonId) {
    params.set('taxon_id', String(taxonId));
    params.set('rank', 'species'); // sólo especies, no familias ni géneros
  }
  const url = `${API}?${params.toString()}`;
  console.log('[Silvestre] GET', url);

  const res = await fetch(url);
  if (!res.ok) throw new Error('Respuesta no válida: ' + res.status);
  const data = await res.json();
  return data.results || [];
}

// Orquesta una búsqueda: esqueleto -> petición -> pintar (o respaldo offline).
async function ejecutarBusqueda(opciones, tituloTexto) {
  elTitulo.textContent = tituloTexto;
  elResultados.setAttribute('aria-busy', 'true');
  elEstado.textContent = 'Cargando…';
  pintarEsqueleto();

  try {
    const lista = await buscarTaxones(opciones);
    pintarResultados(lista);
    elEstado.textContent = lista.length ? `${lista.length} especies` : '';
  } catch (error) {
    // Si falla la carga (sin red, file://, o un error puntual de la API),
    // mostramos los destacados guardados sin afirmar nada sobre la conexión.
    console.warn('[Silvestre] No se pudieron cargar los datos, uso respaldo:', error.message);
    pintarResultados(DESTACADOS);
    elEstado.textContent = navigator.onLine
      ? 'No se han podido cargar los datos ahora mismo. Mostrando especies guardadas.'
      : 'Sin conexión: mostrando especies guardadas.';
  } finally {
    elResultados.setAttribute('aria-busy', 'false');
  }
}

/* ---------------------------------------------------------
   7) DETALLE DE UNA ESPECIE
   --------------------------------------------------------- */

// Abre la ventana de detalle y carga datos ampliados de esa especie.
async function abrirDetalle(id) {
  if (!id) return;
  console.log('[Silvestre] Abrir detalle del taxón', id);

  elDialogBody.innerHTML = `<p class="estado-vacio">Cargando ficha…</p>`;
  elDialog.showModal();

  try {
    const res = await fetch(`${API}/${id}?locale=es`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const t = data.results[0];
    pintarDetalle(t);
  } catch (error) {
    console.warn('[Silvestre] No se pudo cargar el detalle:', error.message);
    elDialogBody.innerHTML = `<div class="detalle__info">
      <p class="detalle__texto">No se ha podido cargar la ficha. Revisa tu conexión.</p>
    </div>`;
  }
}

// Construye el contenido de la ventana de detalle.
function pintarDetalle(t) {
  const comun = capitalizar(t.preferred_common_name || t.name);
  const grupo = t.iconic_taxon_name || 'Animalia';
  const icono = ICONO_POR_GRUPO[grupo] || 'leaf';
  const foto = (t.default_photo && t.default_photo.medium_url) || IMG_RESPALDO;
  const resumen = soloTexto(t.wikipedia_summary) || 'No hay descripción disponible para esta especie.';

  // La clasificación viene en t.ancestors (cada uno con su rango y nombre).
  const taxones = (t.ancestors || [])
    .filter((a) => a.rank !== 'stateofmatter')
    .slice(-5)
    .map((a) => `<li>${capitalizar(a.preferred_common_name || a.name)}</li>`)
    .join('');

  elDialogBody.innerHTML = `
    <img class="detalle__img" src="${foto}" alt="Fotografía de ${comun} (${t.name})"
         onerror="this.onerror=null;this.src='${IMG_RESPALDO}'">
    <div class="detalle__info">
      <span class="detalle__badge">${svg(icono)} ${nombreGrupo(grupo)}</span>
      <h2 id="detalleTitulo" class="detalle__titulo">${comun}</h2>
      <p class="detalle__sci">${t.name}</p>

      <div class="detalle__stats">
        <span class="stat">
          <span class="stat__num">${formatearNumero(t.observations_count)}</span>
          <span class="stat__lbl">observaciones</span>
        </span>
        <span class="stat">
          <span class="stat__num">${capitalizar(t.rank || '—')}</span>
          <span class="stat__lbl">rango</span>
        </span>
      </div>

      <div class="detalle__seccion">
        <h3>Sobre la especie</h3>
        <p class="detalle__texto">${resumen}</p>
      </div>

      ${taxones ? `<div class="detalle__seccion">
        <h3>Clasificación</h3>
        <ul class="taxonomia">${taxones}</ul>
      </div>` : ''}

      ${t.wikipedia_url ? `<a class="detalle__enlace" href="${t.wikipedia_url}" target="_blank" rel="noopener">
        ${svg('link')} Leer en Wikipedia
      </a>` : ''}
    </div>`;
}

/* ---------------------------------------------------------
   8) TEMA CLARO / OSCURO
   --------------------------------------------------------- */

// Aplica el tema y actualiza el botón y el color de la barra del navegador.
function aplicarTema(tema) {
  document.documentElement.setAttribute('data-theme', tema);
  const esOscuro = tema === 'dark';

  elBtnTema.querySelector('.icon-btn__icon').innerHTML = svg(esOscuro ? 'sun' : 'moon');
  elBtnTema.setAttribute('aria-pressed', String(esOscuro));
  elBtnTema.setAttribute('aria-label', esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', esOscuro ? '#18211a' : '#2e7d52');

  console.log('[Silvestre] Tema aplicado:', tema);
}

// Calcula el tema actual: el guardado o el del sistema.
function temaActual() {
  const guardado = localStorage.getItem('tema');
  if (guardado) return guardado;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/* ---------------------------------------------------------
   9) CONEXIÓN: mostrar/ocultar el aviso de offline
   --------------------------------------------------------- */
function actualizarConexion() {
  const sinConexion = !navigator.onLine;
  elBanner.hidden = !sinConexion;
  console.log('[Silvestre] ¿Sin conexión?', sinConexion);
}

/* ---------------------------------------------------------
   10) INSTALACIÓN DE LA PWA
   --------------------------------------------------------- */
let eventoInstalar = null;

// El navegador avisa cuando la app se puede instalar.
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  eventoInstalar = e;
  mostrarBotonInstalar();
  console.log('[Silvestre] La app se puede instalar.');
});

// Crea (si hace falta) y muestra un botón "Instalar" en la barra superior.
function mostrarBotonInstalar() {
  if (document.getElementById('btnInstalar')) return;
  const btn = document.createElement('button');
  btn.id = 'btnInstalar';
  btn.className = 'icon-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Instalar la aplicación');
  btn.innerHTML = `<span class="icon-btn__icon" aria-hidden="true">${svg('download')}</span>`;
  btn.addEventListener('click', async () => {
    if (!eventoInstalar) return;
    eventoInstalar.prompt();
    const { outcome } = await eventoInstalar.userChoice;
    console.log('[Silvestre] Resultado de instalación:', outcome);
    eventoInstalar = null;
    btn.remove();
  });
  elBtnTema.parentNode.insertBefore(btn, elBtnTema);
}

/* ---------------------------------------------------------
   11) EVENTOS
   --------------------------------------------------------- */

// Buscar al enviar el formulario.
elForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const texto = elInput.value.trim();
  if (!texto) return;
  // Al buscar, ningún grupo queda marcado.
  document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
  ejecutarBusqueda({ q: texto }, `Resultados para “${texto}”`);
});

// Pulsar un grupo.
elListaGrupos.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
  chip.setAttribute('aria-pressed', 'true');
  ejecutarBusqueda({ taxonId: chip.dataset.taxon }, chip.textContent.trim());
});

// Abrir el detalle al pulsar una tarjeta.
elGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (!card || card.classList.contains('skeleton')) return;
  abrirDetalle(card.dataset.id);
});

// Cerrar el detalle.
elBtnCerrar.addEventListener('click', () => elDialog.close());
elDialog.addEventListener('click', (e) => {
  // Cierra si se pulsa fuera del contenido.
  if (e.target === elDialog) elDialog.close();
});

// Cambiar el tema.
elBtnTema.addEventListener('click', () => {
  const nuevo = temaActual() === 'dark' ? 'light' : 'dark';
  localStorage.setItem('tema', nuevo);
  aplicarTema(nuevo);
});

// Avisos de conexión.
window.addEventListener('online', actualizarConexion);
window.addEventListener('offline', actualizarConexion);

/* ---------------------------------------------------------
   12) ARRANQUE
   --------------------------------------------------------- */
function iniciar() {
  console.log('[Silvestre] Iniciando aplicación…');
  aplicarTema(temaActual());
  actualizarConexion();
  pintarGrupos();
  // Carga inicial: primer grupo (Aves) marcado y cargado.
  const primerChip = document.querySelector('.chip');
  if (primerChip) {
    primerChip.setAttribute('aria-pressed', 'true');
    ejecutarBusqueda({ taxonId: GRUPOS[0].taxonId }, GRUPOS[0].nombre);
  }
}

iniciar();

/* ---------------------------------------------------------
   13) REGISTRO DEL SERVICE WORKER (necesario para la PWA)
   --------------------------------------------------------- */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then((reg) => console.log('[Silvestre] Service Worker registrado:', reg.scope))
      .catch((err) => console.error('[Silvestre] Error registrando el SW:', err));
  });
}
