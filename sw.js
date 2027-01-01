const CACHE_NAME = 'ionom-v160';
const SCOPE = '/ionom/';
const ASSETS_TO_CACHE = [
  '/ionom/index.html',
  '/ionom/assets/claves.js',
  '/ionom/atomo.html',
  '/ionom/configuracion.html',
  '/ionom/enlace.html',
  '/ionom/teoria.html',
  '/ionom/funciones.html',
  '/ionom/juego.html',
  '/ionom/tabla.html',
  '/ionom/generador.html',
  '/ionom/nomenClash.html',
  '/ionom/batalla.html',
  '/ionom/reacciones.html',
  '/ionom/balanceo.html',
  '/ionom/moles.html',
  '/ionom/estequiometria.html',
  '/ionom/balanceo-avanzado.html',
  '/ionom/docente.html',
  '/ionom/ph.html',
  '/ionom/industria.html',
  '/ionom/modelos.html',
  '/ionom/gases.html',
  '/ionom/soluciones.html',
  '/ionom/materia.html',
  '/ionom/termoquimica.html',
  '/ionom/velocidad.html',
  '/ionom/electroquimica.html',
  '/ionom/seguridad.html',
  '/ionom/assets/sed10.css',
  '/ionom/assets/sed10.js',
  '/ionom/assets/sim10.js',
  '/ionom/assets/simx.js',
  '/ionom/assets/mol3d.js',
  '/ionom/laboratorio.html',
  '/ionom/assets/three.min.js',
  '/ionom/assets/lab3d.js',
  '/ionom/assets/lab3d-mas.js',
  '/ionom/assets/lab3d-practicas.js',
  '/ionom/assets/lab3d-practicas2.js',
  '/ionom/assets/lab3d-practicas3.js',
  '/ionom/assets/lab3d-sonido.js',
  '/ionom/assets/lab3d-particulas.js',
  '/ionom/assets/lab3d.glb',
  '/ionom/assets/lab/equilibrio.webp',
  '/ionom/assets/lab/calorimetria.webp',
  '/ionom/assets/lab/electrolisis.webp',
  '/ionom/assets/lab/indicadores.webp',
  '/ionom/assets/lab/charles.webp',
  '/ionom/assets/lab/alcalinos.webp',
  '/ionom/assets/lab/desplazamiento.webp',
  '/ionom/assets/lab/aniones.webp',
  '/ionom/assets/lab/anfoteros.webp',
  '/ionom/assets/lab/boyle.webp',
  '/ionom/assets/lab/calentamiento.webp',
  '/ionom/assets/lab/cascara.webp',
  '/ionom/assets/lab/conductividad.webp',
  '/ionom/assets/lab/descomposicion.webp',
  '/ionom/assets/lab/hidrato.webp',
  '/ionom/assets/lab/limitante.webp',
  '/ionom/assets/lab/llama.webp',
  '/ionom/assets/lab/metales.webp',
  '/ionom/assets/lab/oxidos.webp',
  '/ionom/assets/lab/pila.webp',
  '/ionom/assets/lab/precipitacion.webp',
  '/ionom/assets/lab/solucion.webp',
  '/ionom/assets/lab/titulacion.webp',
  '/ionom/assets/lab/velocidad.webp',
  '/ionom/assets/r3d.js',
  '/ionom/assets/r3d/barra-b.webp',
  '/ionom/assets/r3d/barra-s.webp',
  '/ionom/assets/r3d/bombillo_off.webp',
  '/ionom/assets/r3d/bombillo_on.webp',
  '/ionom/assets/r3d/bureta.webp',
  '/ionom/assets/r3d/capsula-b.webp',
  '/ionom/assets/r3d/capsula-s.webp',
  '/ionom/assets/r3d/cilindro.webp',
  '/ionom/assets/r3d/crisol-b.webp',
  '/ionom/assets/r3d/crisol-s.webp',
  '/ionom/assets/r3d/embolo.webp',
  '/ionom/assets/r3d/esfera-b.webp',
  '/ionom/assets/r3d/esfera-s.webp',
  '/ionom/assets/r3d/gota-b.webp',
  '/ionom/assets/r3d/gota-s.webp',
  '/ionom/assets/r3d/grumo-b.webp',
  '/ionom/assets/r3d/grumo-s.webp',
  '/ionom/assets/r3d/llama.webp',
  '/ionom/assets/r3d/llama_azul.webp',
  '/ionom/assets/r3d/m_alambre.webp',
  '/ionom/assets/r3d/m_azucar.webp',
  '/ionom/assets/r3d/m_cera.webp',
  '/ionom/assets/r3d/m_cuarzo.webp',
  '/ionom/assets/r3d/m_cubos.webp',
  '/ionom/assets/r3d/m_granulos.webp',
  '/ionom/assets/r3d/m_hielo.webp',
  '/ionom/assets/r3d/m_lamina.webp',
  '/ionom/assets/r3d/marco.webp',
  '/ionom/assets/r3d/martillo.webp',
  '/ionom/assets/r3d/matraz.webp',
  '/ionom/assets/r3d/mechero.webp',
  '/ionom/assets/r3d/placa-b.webp',
  '/ionom/assets/r3d/placa-s.webp',
  '/ionom/assets/r3d/puente.webp',
  '/ionom/assets/r3d/tripode.webp',
  '/ionom/assets/r3d/tubo_crt.webp',
  '/ionom/assets/r3d/vara-b.webp',
  '/ionom/assets/r3d/vara-s.webp',
  '/ionom/assets/r3d/vaso.webp',
  '/ionom/assets/r3d/vaso_alto.webp',
  '/ionom/assets/r3d/vaso_ancho.webp',
  '/ionom/assets/r3d/voltimetro.webp',
  '/ionom/assets/mol3d-vsepr.js',
  '/ionom/assets/pantalla.js',
  '/ionom/assets/videos.js',
  '/ionom/assets/videos-datos.js',
  '/ionom/assets/video/nomenclatura-hidruros.webp',
  '/ionom/assets/video/tipos-de-reaccion.webp',
  '/ionom/assets/video/concentracion-soluciones.webp',
  '/ionom/assets/video/ruta-estequiometrica.webp',
  '/ionom/assets/video/principio-le-chatelier.webp',
  '/ionom/assets/video/calor-de-reaccion.webp',
  '/ionom/assets/video/separar-mezclas.webp',
  '/ionom/assets/video/forma-del-agua-lewis.webp',
  '/ionom/assets/video/disolucion-sal.webp',
  '/ionom/assets/video/disolucion-azucar.webp',
  '/ionom/assets/video/reactivo-limitante.webp',
  '/ionom/assets/video/del-metal-a-la-sal.webp',
  '/ionom/assets/video/tamano-de-los-atomos.webp',
  '/ionom/assets/video/que-tan-grande-es-un-mol.webp',
  '/ionom/assets/video/electrones-que-cambian-de-lugar.webp',
  '/ionom/assets/video/por-que-se-unen-los-atomos.webp',
  '/ionom/assets/video/que-mide-el-ph.webp',
  '/ionom/assets/video/leyes-de-los-gases.webp',
  '/ionom/assets/video/como-cambio-el-modelo-del-atomo.webp',
  '/ionom/assets/video/donde-va-cada-electron.webp',
  '/ionom/assets/video/por-que-se-balancea.webp',
  '/ionom/assets/video/de-que-depende-la-velocidad.webp',
  '/ionom/assets/video/pila-y-electrolisis.webp',
  '/ionom/assets/video/como-se-nombra-un-oxido.webp',
  '/ionom/assets/video/como-se-nombra-un-hidroxido.webp',
  '/ionom/assets/video/como-se-nombra-un-acido.webp',
  '/ionom/assets/video/como-se-nombra-una-sal.webp',
  '/ionom/assets/fotos.js',
  '/ionom/assets/fotos-datos.js',
  '/ionom/banco.js',
  '/ionom/assets/bancos-extra.js',
  '/ionom/assets/ahorcado.js',
  '/ionom/assets/sopa.js',
  '/ionom/assets/extras.js',
  '/ionom/assets/docente-datos.js',
  '/ionom/assets/revision-ref.js',
  '/ionom/assets/contador.js',
  '/ionom/assets/banco-sel.js',
  '/ionom/assets/mdec-compuestos.js',
  '/ionom/assets/mdec-saber.js',
  '/ionom/assets/banco-sel-cfg.js',
  '/ionom/assets/referentes-men.js',
  '/ionom/assets/docente-app.js',
  '/ionom/assets/saber-juego.js',
  '/ionom/assets/saber-icfes.js',
  '/ionom/assets/icfes-datos.js',
  '/ionom/assets/laberinto.js',
  '/ionom/assets/crucigrama.js',
  '/ionom/assets/retos.js',
  '/ionom/assets/batalla-core.js',
  '/ionom/assets/batalla-papel.js',
  '/ionom/manifest.json',
  '/ionom/assets/iononpwa.png',
  '/ionom/assets/logo.png',
  '/ionom/assets/logo-ionom.png',
  '/ionom/assets/logo-ionom-hoja.png',
  '/ionom/assets/marca-ionom.png',
  '/ionom/assets/icon-192.png',
  '/ionom/assets/icon-512.png',
  '/ionom/assets/icon-192-maskable.png',
  '/ionom/assets/icon-512-maskable.png',
  '/ionom/assets/shared-tokens.css',
  '/ionom/assets/ionom.css',
  '/ionom/assets/ionom-ui.js',
  '/ionom/assets/ionom-fondo.svg',
  '/ionom/assets/toc.js',
  '/ionom/assets/tarjetas.js',
  '/ionom/assets/acceso-docente.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
    // Antes llamaba self.skipWaiting() aquí mismo, apenas terminaba de
    // cachear: la nueva versión tomaba control de TODAS las pestañas
    // abiertas al instante (sin esperar a que el usuario lo pidiera), lo
    // que disparaba un location.reload() forzado en index.html incluso con
    // un estudiante a mitad de una partida en juego.html -- justo lo que el
    // freno de salida (ver _gameActive en juego.html) existe para evitar.
    // Ahora el worker nuevo se queda "esperando" (registration.waiting)
    // hasta que el cliente mande el mensaje SKIP_WAITING de abajo, que solo
    // se envía cuando el usuario toca el botón "Actualizar" del banner.
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('ionom-') && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Only handle requests within IonNom's scope
  if (!url.pathname.startsWith(SCOPE)) return;

  // Los videos van directo a internet: pesan mucho para guardarlos y el
  // celular los pide por partes (respuestas 206), que la caché no maneja.
  if (url.pathname.endsWith('.mp4')) return;

  // Network-only for generador (needs live data)
  if (url.pathname.includes('generador.html')) {
    event.respondWith(
      fetch(event.request).catch(() =>
        new Response('Generador disponible solo en línea', { status: 503 })
      )
    );
    return;
  }

  // docente-app.js/docente-datos.js: network-first, igual que el HTML.
  // Son los dos archivos que cambian cada vez que se corrige un bug o se
  // agrega contenido a docente.html, y a diferencia de banco.js (que
  // también leen juego.html/generador.html y sí conviene
  // mantener cache-first para que los estudiantes jueguen sin conexión)
  // estos dos solo los usa la herramienta de la docente -- preferir
  // "siempre la versión más nueva cuando hay internet" es más importante
  // aquí que ahorrar una petición de red.
  if (url.pathname.endsWith('/assets/bancos-extra.js') || url.pathname.endsWith('/assets/ahorcado.js') || url.pathname.endsWith('/assets/sopa.js') || url.pathname.endsWith('/assets/batalla-papel.js') || url.pathname.endsWith('/assets/extras.js') || url.pathname.endsWith('/assets/docente-app.js') || url.pathname.endsWith('/assets/docente-datos.js') || url.pathname.endsWith('/assets/revision-ref.js') || url.pathname.endsWith('/assets/mdec-compuestos.js') || url.pathname.endsWith('/assets/mdec-saber.js') || url.pathname.endsWith('/assets/contador.js') || url.pathname.endsWith('/assets/banco-sel.js') || url.pathname.endsWith('/assets/banco-sel-cfg.js') || url.pathname.endsWith('/assets/referentes-men.js') || url.pathname.endsWith('/assets/laberinto.js') || url.pathname.endsWith('/assets/crucigrama.js') || url.pathname.endsWith('/assets/retos.js')) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // HTML navigation: network-first so updates load on next visit
  if (event.request.mode === 'navigate' || event.request.destination === 'document') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() =>
          caches.match(event.request).then((cached) => cached || caches.match('/ionom/index.html'))
        )
    );
    return;
  }

  // Cache-first for JS, CSS, images, fonts
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type !== 'error') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        if (event.request.destination === 'document') {
          return caches.match('/ionom/index.html');
        }
      });
    })
  );
});
