/* =========================================================================
   CMAT — Service Worker (PWA Offline-First)
   - HTML: network-first (sempre recebe atualizações online, com fallback offline)
   - CSS/JS/IMG/Dados locais: cache-first
   - Apps Script / domínios externos: sempre network-only
   ========================================================================= */
'use strict';

var CACHE_NOME = 'cmat-pwa-v1';
var PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.png',
  './assets/css/cmat.css',
  './assets/css/cmat-jogos.css',
  './assets/js/cmat-core.js',
  './assets/js/cmat-perfil.js',
  './assets/js/cmat-desafio-engine.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NOME).then(function (cache) {
      return cache.addAll(PRECACHE).catch(function () {});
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
  if (ehHtml) {
    event.respondWith(
      fetch(req).then(function (resp) {
        if (resp && resp.ok) {
          var clone = resp.clone();
          caches.open(CACHE_NOME).then(function (cache) { cache.put(req, clone); });
        }
        return resp;
      }).catch(function () {
        return caches.match(req).then(function (cached) {
          return cached || caches.match('./index.html');
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (cached) {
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
});
