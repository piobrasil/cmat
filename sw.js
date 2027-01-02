/* =========================================================================
   CMAT — Service Worker (PWA Offline-First)
   - HTML, CSS, JS e dados locais: network-first (sempre recebe atualizações
     online no primeiro recarregamento, com fallback imediato para cache offline)
   - Imagens locais (.png/.jpg/.jpeg/.webp/.svg/.ico): cache-first
   - Apps Script / domínios externos: sempre network-only
   ========================================================================= */
'use strict';

var CACHE_NOME = 'cmat-pwa-v100';
var PRECACHE = [
  './',
  './index.html',
  './404.html',
  './painel-professor.html',
  './avaliacoes-diagnosticas.html',
  './guia-professor.html',
  './rota-recomendada.html',
  './7ano/conquiste-pontos.html',
  './8ano/conquiste-pontos.html',
  './9ano/conquiste-pontos.html',
  './arena.html',
  './mesa-geometrica.html',
  './area-olimpica.html',
  './lab-grafico.html',
  './manifest.webmanifest',
  './favicon.svg',
  './favicon-6ano.svg',
  './favicon-7ano.svg',
  './favicon-8ano.svg',
  './favicon.png',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './assets/img/cmat-wordmark-1b.svg',
  './assets/css/cmat.css',
  './assets/css/cmat-jogos.css',
  './assets/css/cmat-mapa.css',
  './assets/css/cmat-arena.css',
  './assets/css/cmat-mesa.css',
  './assets/css/cmat-olimpica.css',
  './assets/css/cmat-lab-grafico.css',
  './assets/css/cmat-conquiste-pontos.css',
  './assets/vendor/fonts/PlusJakartaSans-latin.woff2',
  './assets/vendor/fonts/PlusJakartaSans-latin-ext.woff2',
  './assets/vendor/katex/katex.min.css',
  './assets/vendor/katex/katex.min.js',
  './assets/js/cmat-core.js',
  './assets/js/cmat-lab-parser.js',
  './assets/js/cmat-lab-cas.js',
  './assets/js/cmat-lab-geom.js',
  './assets/js/cmat-lab-viewport.js',
  './assets/js/cmat-lab-3d.js',
  './assets/js/cmat-lab-presets.js',
  './assets/js/cmat-lab-calc.js',
  './assets/js/cmat-lab-cas-ui.js',
  './assets/js/cmat-lab-polybuilder.js',
  './assets/js/cmat-lab-io.js',
  './assets/js/cmat-lab-touch.js',
  './assets/js/cmat-lab-app.js',
  './assets/js/cmat-mesa-geom.js',
  './assets/js/cmat-mesa-instrumentos.js',
  './assets/js/cmat-mesa-app.js',
  './assets/js/cmat-mesa-desafios.js',
  './dados/mesa-desafios.js',
  './dados/olimpica-conteudo.js',
  './dados/olimpica-fase2.js',
  './dados/olimpica-obmep2019.js',
  './dados/olimpica-provas.js',
  './assets/js/cmat-olimpica-figs.js',
  './assets/js/cmat-olimpica-figs-extra.js',
  './assets/js/cmat-olimpica-figs-v2.js',
  './assets/js/cmat-olimpica-figs-indiv.js',
  './assets/js/cmat-olimpica-figs-wave2.js',
  './assets/js/cmat-olimpica-figs-art.js',
  './assets/js/cmat-olimpica-figs-obmep2019.js',
  './assets/js/cmat-olimpica-sims-b.js',
  './assets/js/cmat-olimpica-sims-c.js',
  './assets/js/cmat-olimpica-sims-d.js',
  './assets/js/cmat-olimpica-sims.js',
  './assets/js/cmat-olimpica-simulado.js',
  './assets/js/cmat-olimpica-provas.js',
  './assets/js/cmat-olimpica.js',
  './assets/js/cmat-perfil.js',
  './assets/js/cmat-conquiste-pontos.js',
  './dados/catalogo-desafios.js',
  './assets/js/cmat-desafio-engine.js',
  './assets/js/cmat-mapa-engine.js',
  './assets/js/cmat-arena.js',
  './assets/js/cmat-arena-treino.js',
  './assets/js/cmat-qrcode.js',
  './assets/js/cmat-easter-eggs.js',
  './assets/js/cmat-celebracoes.js',
  './assets/js/cmat-colaboradores.js',
  './assets/js/cmat-jogo-saiba-mais.js',
  './assets/js/cmat-resultados.js',
  './dados/resultados-endpoints.js',
  './dados/habilidades-cmat.js',
  './dados/arena/k-indice.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NOME).then(function (cache) {
      return Promise.all(
        PRECACHE.map(function (url) {
          return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (chaves) {
      return Promise.all(
        chaves.filter(function (k) { return k !== CACHE_NOME; })
          .map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function ehImagem(pathname) {
  return /\.(png|jpe?g|webp|gif|svg|ico|woff2)$/i.test(pathname);
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }

  // Ignora Apps Script e origens externas (sempre rede direta)
  if (url.origin !== self.location.origin || url.hostname.indexOf('script.google.com') !== -1) {
    return;
  }

  var ehHtml = req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') !== -1;

  // Imagens locais: cache-first (pesam mais e raramente mudam)
  if (!ehHtml && ehImagem(url.pathname)) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(function (cached) {
        if (cached) return cached;
        return fetch(req).then(function (resp) {
          if (resp && resp.ok) {
            var clone = resp.clone();
            caches.open(CACHE_NOME).then(function (cache) { cache.put(req, clone); });
          }
          return resp;
        });
      })
    );
    return;
  }

  // HTML, CSS, JS e dados locais: network-first com fallback offline imediato
  event.respondWith(
    fetch(req).then(function (resp) {
      if (resp && resp.ok) {
        var clone = resp.clone();
        caches.open(CACHE_NOME).then(function (cache) { cache.put(req, clone); });
      }
      return resp;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (cached) {
        if (cached) return cached;
        if (ehHtml) return caches.match('./index.html');
        return undefined;
      });
    })
  );
});
