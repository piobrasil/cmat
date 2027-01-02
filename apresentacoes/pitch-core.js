/* =========================================================================
   CMAT — Motor Interativo de Apresentações (100% Offline)
   Navegação teclado/toque, Modo Tela Cheia, Roteiro (N), Cronômetro (T) e Confetes
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var indiceAtual = 0;
  var total = slides.length;

  var progressFill = document.getElementById('pitch-progress-fill');
  var contadorEl = document.getElementById('pitch-contador');
  var dotsEl = document.getElementById('pitch-dots');
  var btnAnt = document.getElementById('btn-slide-ant');
  var btnProx = document.getElementById('btn-slide-prox');
  var btnTelaCheia = document.getElementById('btn-tela-cheia');
  var btnRoteiro = document.getElementById('btn-roteiro');
  var roteiroDrawer = document.getElementById('roteiro-drawer');
  var roteiroConteudo = document.getElementById('roteiro-conteudo');
  var roteiroTempo = document.getElementById('roteiro-tempo');
  var btnTimer = document.getElementById('btn-timer');
  var timerTexto = document.getElementById('timer-texto');

  /* ==================== DOTS ==================== */
  if (dotsEl) {
    slides.forEach(function (_, idx) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'pitch-dot';
      dot.setAttribute('aria-label', 'Ir para o slide ' + (idx + 1));
      dot.addEventListener('click', function () { irPara(idx); });
      dotsEl.appendChild(dot);
    });
  }

  function atualizarUI() {
    var slideAtual = slides[indiceAtual];
    var ehEscuro = slideAtual && slideAtual.classList.contains('tema-escuro');
    document.body.classList.toggle('slide-dark', !!ehEscuro);

    if (progressFill) {
      progressFill.style.width = (((indiceAtual + 1) / total) * 100) + '%';
    }
    if (contadorEl) {
      contadorEl.textContent = (indiceAtual + 1) + ' / ' + total;
    }
    if (btnAnt) btnAnt.disabled = indiceAtual === 0;
    if (btnProx) btnProx.disabled = indiceAtual === total - 1;

    if (dotsEl) {
      var dots = dotsEl.querySelectorAll('.pitch-dot');
      dots.forEach(function (d, i) {
        d.classList.toggle('ativa', i === indiceAtual);
      });
    }

    if (roteiroConteudo && slideAtual) {
      var notas = slideAtual.querySelector('.slide-notas');
      var tempo = slideAtual.getAttribute('data-tempo') || '~1 min';
      if (roteiroTempo) roteiroTempo.textContent = 'Tempo sugerido: ' + tempo;
      roteiroConteudo.innerHTML = notas ? notas.innerHTML : '<p>Sem anotações para este slide.</p>';
    }

    if (slideAtual && slideAtual.getAttribute('data-confete') === 'auto') {
      setTimeout(function () { dispararConfetes(75); }, 320);
    }
  }

  function irPara(novoIndice) {
    if (novoIndice < 0 || novoIndice >= total || novoIndice === indiceAtual) return;
    var anterior = slides[indiceAtual];
    var proximo = slides[novoIndice];

    anterior.classList.remove('ativa');
    if (novoIndice > indiceAtual) {
      anterior.classList.add('saindo-esq');
      setTimeout(function () { anterior.classList.remove('saindo-esq'); }, 400);
    }

    indiceAtual = novoIndice;
    proximo.classList.add('ativa');
    proximo.scrollTop = 0;
    atualizarUI();
  }

  function proximoSlide() { irPara(indiceAtual + 1); }
  function anteriorSlide() { irPara(indiceAtual - 1); }

  if (btnAnt) btnAnt.addEventListener('click', anteriorSlide);
  if (btnProx) btnProx.addEventListener('click', proximoSlide);

  /* ==================== ROTEIRO DO APRESENTADOR (N) ==================== */
  function alternarRoteiro() {
    if (!roteiroDrawer) return;
    var aberto = roteiroDrawer.classList.toggle('aberto');
    if (btnRoteiro) btnRoteiro.classList.toggle('ativo', aberto);
  }
  if (btnRoteiro) btnRoteiro.addEventListener('click', alternarRoteiro);

  /* ==================== TELA CHEIA (F) ==================== */
  function atualizarEstadoTelaCheia() {
    var fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    document.body.classList.toggle('em-tela-cheia', fs);
  }

  function alternarTelaCheia() {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      } else if (document.documentElement.webkitRequestFullscreen) {
        document.documentElement.webkitRequestFullscreen();
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
  }
  if (btnTelaCheia) btnTelaCheia.addEventListener('click', alternarTelaCheia);
  document.addEventListener('fullscreenchange', atualizarEstadoTelaCheia);
  document.addEventListener('webkitfullscreenchange', atualizarEstadoTelaCheia);
  atualizarEstadoTelaCheia();

  /* ==================== CRONÔMETRO CONFIGURÁVEL (T) ==================== */
  var duracaoPadrao = parseInt(document.body.getAttribute('data-timer-segundos'), 10);
  if (!duracaoPadrao || isNaN(duracaoPadrao) || duracaoPadrao < 30) duracaoPadrao = 600;
  var segundosRestantes = duracaoPadrao;
  var timerRodando = false;
  var timerIntervalo = null;

  function formatarTempo(seg) {
    var s = Math.max(0, seg);
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function alternarTimer() {
    if (!btnTimer || !timerTexto) return;
    if (timerRodando) {
      clearInterval(timerIntervalo);
      timerRodando = false;
      btnTimer.classList.remove('ativo');
    } else {
      if (segundosRestantes <= 0) segundosRestantes = duracaoPadrao;
      timerRodando = true;
      btnTimer.classList.add('ativo');
      timerIntervalo = setInterval(function () {
        segundosRestantes--;
        timerTexto.textContent = formatarTempo(segundosRestantes);
        if (segundosRestantes <= 0) {
          clearInterval(timerIntervalo);
          timerRodando = false;
        }
      }, 1000);
    }
  }

  if (btnTimer) {
    btnTimer.addEventListener('click', alternarTimer);
    btnTimer.addEventListener('dblclick', function () {
      clearInterval(timerIntervalo);
      timerRodando = false;
      segundosRestantes = duracaoPadrao;
      if (timerTexto) timerTexto.textContent = formatarTempo(duracaoPadrao);
      btnTimer.classList.remove('ativo');
    });
  }

  /* ==================== TECLADO & TOQUE ==================== */
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      proximoSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      anteriorSlide();
    } else if (e.key === 'Home') {
      e.preventDefault();
      irPara(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      irPara(total - 1);
    } else if (e.key === 'n' || e.key === 'N') {
      alternarRoteiro();
    } else if (e.key === 'f' || e.key === 'F') {
      alternarTelaCheia();
    } else if (e.key === 't' || e.key === 'T') {
      alternarTimer();
    }
  });

  var toqueX = null;
  document.addEventListener('touchstart', function (e) {
    if (e.touches && e.touches.length === 1) toqueX = e.touches[0].clientX;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (toqueX === null || !e.changedTouches) return;
    var dx = e.changedTouches[0].clientX - toqueX;
    toqueX = null;
    if (Math.abs(dx) > 55) {
      if (dx < 0) proximoSlide();
      else anteriorSlide();
    }
  }, { passive: true });

  /* ==================== CONFETES 100% OFFLINE (CANVAS) ==================== */
  var canvas = document.getElementById('pitch-confetti-canvas');
  var ctx = canvas ? canvas.getContext('2d') : null;
  var particulas = [];
  var animId = null;
  var cores = ['#22d3ee', '#34d399', '#a78bfa', '#fbbf24', '#fb7185', '#2563eb'];

  function ajustarCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  ajustarCanvas();
  window.addEventListener('resize', ajustarCanvas);

  function dispararConfetes(qtd) {
    if (!canvas || !ctx) return;
    var n = qtd || 65;
    for (var i = 0; i < n; i++) {
      particulas.push({
        x: Math.random() * canvas.width,
        y: -15 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 5.2,
        vy: 2.6 + Math.random() * 4.5,
        tam: 6 + Math.random() * 6,
        cor: cores[Math.floor(Math.random() * cores.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        vida: 120 + Math.random() * 60
      });
    }
    if (!animId) animarConfetes();
  }

  function animarConfetes() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = particulas.length - 1; i >= 0; i--) {
      var p = particulas[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.rot += p.vrot;
      p.vida--;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.cor;
      ctx.globalAlpha = Math.max(0, Math.min(1, p.vida / 40));
      ctx.fillRect(-p.tam / 2, -p.tam / 3, p.tam, p.tam * 0.65);
      ctx.restore();
      if (p.vida <= 0 || p.y > canvas.height + 30) {
        particulas.splice(i, 1);
      }
    }
    if (particulas.length > 0) {
      animId = requestAnimationFrame(animarConfetes);
    } else {
      animId = null;
    }
  }

  /* ==================== OVERLAY DE LABORATÓRIO EM PÁGINA INTEIRA ==================== */
  var labOverlay = document.getElementById('lab-overlay');
  var labIframe = document.getElementById('lab-overlay-iframe');

  function garantirBotaoVoltarLab() {
    if (!labOverlay) return null;
    var btn = labOverlay.querySelector('.lab-overlay-voltar');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lab-overlay-voltar';
      btn.setAttribute('aria-label', 'Voltar à apresentação');
      btn.textContent = '← Voltar à apresentação';
      btn.addEventListener('click', fecharLabCompleto);
      labOverlay.appendChild(btn);
    }
    return btn;
  }

  function abrirLabCompleto(url) {
    if (!labOverlay || !labIframe) {
      window.open(url, '_blank');
      return;
    }
    var ehModuloReal = String(url || '').indexOf('lab-misturador.html') === -1;
    garantirBotaoVoltarLab();
    labOverlay.classList.toggle('modulo-real', ehModuloReal);
    if (!labIframe.getAttribute('src') || labIframe.getAttribute('src') !== url) {
      labIframe.setAttribute('src', url);
    }
    labOverlay.classList.add('aberto');
  }

  function fecharLabCompleto() {
    if (labOverlay) {
      labOverlay.classList.remove('aberto');
      labOverlay.classList.remove('modulo-real');
    }
  }

  window.addEventListener('message', function (e) {
    if (e && e.data === 'cmat:fechar-lab') {
      fecharLabCompleto();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && labOverlay && labOverlay.classList.contains('aberto')) {
      fecharLabCompleto();
    }
  });

  /* ==================== SLIDE DE INSTALAÇÃO PWA & CARROSSEL ==================== */
  var pwaSpot = null;
  var pwaSpotCard = null;
  var pwaSpotInd = null;
  var pwaCards = [];
  var pwaIdx = -1;

  function pwaSpotlightAberto() {
    return !!(pwaSpot && pwaSpot.classList.contains('aberto'));
  }

  function fecharPwaSpotlight() {
    if (!pwaSpot) return;
    pwaSpot.classList.remove('aberto');
    pwaIdx = -1;
  }

  function abrirPwaSpotlight(cards, idx) {
    if (!cards || !cards.length) return;
    if (!pwaSpot) {
      pwaSpot = document.createElement('div');
      pwaSpot.className = 'pitch-pwa-spotlight';
      pwaSpot.setAttribute('role', 'dialog');
      pwaSpot.setAttribute('aria-modal', 'true');
      pwaSpot.setAttribute('aria-label', 'Passo a passo de instalação da CMAT');
      pwaSpot.innerHTML =
        '<div class="pitch-pwa-dialog">' +
          '<div class="pitch-pwa-dialog-card" id="pitch-pwa-dialog-card"></div>' +
          '<div class="pitch-pwa-dialog-nav">' +
            '<button type="button" class="btn-nav" id="pitch-pwa-prev">‹ Anterior</button>' +
            '<span class="pitch-pwa-dialog-ind" id="pitch-pwa-ind">1 / 4</span>' +
            '<button type="button" class="btn-nav" id="pitch-pwa-next">Próximo ›</button>' +
            '<button type="button" class="btn-nav" id="pitch-pwa-close">✕ Fechar</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(pwaSpot);
      pwaSpotCard = document.getElementById('pitch-pwa-dialog-card');
      pwaSpotInd = document.getElementById('pitch-pwa-ind');

      pwaSpot.addEventListener('click', function (ev) {
        if (ev.target === pwaSpot) fecharPwaSpotlight();
      });
      document.getElementById('pitch-pwa-close').addEventListener('click', fecharPwaSpotlight);
      document.getElementById('pitch-pwa-prev').addEventListener('click', function () {
        if (pwaIdx > 0) abrirPwaSpotlight(pwaCards, pwaIdx - 1);
        else fecharPwaSpotlight();
      });
      document.getElementById('pitch-pwa-next').addEventListener('click', function () {
        if (pwaIdx < pwaCards.length - 1) abrirPwaSpotlight(pwaCards, pwaIdx + 1);
        else fecharPwaSpotlight();
      });
    }
    pwaCards = cards;
    pwaIdx = Math.max(0, Math.min(cards.length - 1, idx));
    pwaSpotCard.innerHTML = cards[pwaIdx].innerHTML;
    pwaSpotInd.textContent = (pwaIdx + 1) + ' / ' + cards.length;
    pwaSpot.classList.add('aberto');
  }

  function iniciarPWA() {
    var st = document.getElementById('pitch-pwa-status');
    if (st) {
      function atualizarNet() {
        var on = navigator.onLine !== false;
        st.textContent = on ? '● Online (pronto para salvar offline)' : '● Offline (rodando 100% do cache local!)';
        st.className = 'pitch-net-pill ' + (on ? 'online' : 'offline');
      }
      atualizarNet();
      window.addEventListener('online', atualizarNet);
      window.addEventListener('offline', atualizarNet);
    }

    var deferredPrompt = null;
    var btnInst = document.getElementById('pitch-btn-instalar-pwa');
    if (btnInst) {
      window.addEventListener('beforeinstallprompt', function (ev) {
        ev.preventDefault();
        deferredPrompt = ev;
        btnInst.style.display = 'inline-flex';
      });
      btnInst.addEventListener('click', function () {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        deferredPrompt.userChoice.finally(function () {
          deferredPrompt = null;
          btnInst.style.display = 'none';
        });
      });
    }

    var cards = Array.prototype.slice.call(document.querySelectorAll('.pitch-pwa-step'));
    cards.forEach(function (card, idx) {
      card.addEventListener('click', function () {
        abrirPwaSpotlight(cards, idx);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (!pwaSpotlightAberto()) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        fecharPwaSpotlight();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (pwaIdx < pwaCards.length - 1) abrirPwaSpotlight(pwaCards, pwaIdx + 1);
        else fecharPwaSpotlight();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (pwaIdx > 0) abrirPwaSpotlight(pwaCards, pwaIdx - 1);
        else fecharPwaSpotlight();
      }
    }, true);
  }

  /* ==================== API GLOBAL PARA INTERAÇÕES NOS SLIDES ==================== */
  window.CMAT_PITCH = {
    irPara: irPara,
    proximo: proximoSlide,
    anterior: anteriorSlide,
    confetes: dispararConfetes,
    abrirLab: abrirLabCompleto,
    fecharLab: fecharLabCompleto
  };

  /* ==================== ANIMAÇÃO AXIAL DO WORDMARK CMAT (OPÇÃO A) ==================== */
  function iniciarAnimacaoWordmarkPitch() {
    var svg = document.querySelector('.cmat-wordmark-pitch');
    if (!svg || svg.getAttribute('data-giro-init') === '1') return;
    svg.setAttribute('data-giro-init', '1');
    svg.style.overflow = 'visible';

    var ink = 'var(--wm-ink, #0f172a)';
    var acc = 'var(--wm-acc, #2563eb)';
    var paths = svg.querySelectorAll('path');
    var legPath = null, arcPath = null, circleEl = svg.querySelector('circle');
    for (var i = 0; i < paths.length; i++) {
      var d = paths[i].getAttribute('d') || '';
      if (d.indexOf('M127.2 20.9') === 0) legPath = paths[i];
      else if (d.indexOf('M121.2 33.4') === 0) arcPath = paths[i];
    }
    if (!legPath || !arcPath || !circleEl) return;
    ink = legPath.getAttribute('stroke') || ink;
    acc = arcPath.getAttribute('stroke') || acc;

    var ns = 'http://www.w3.org/2000/svg';
    var legL = document.createElementNS(ns, 'path');
    legL.setAttribute('d', 'M127.2 20.9 L114 44');
    legL.setAttribute('stroke', ink);
    legL.setAttribute('stroke-width', '5.3');
    legL.setAttribute('stroke-linecap', 'round');

    var legR = document.createElementNS(ns, 'path');
    legR.setAttribute('d', 'M136.8 20.9 L150 44');
    legR.setAttribute('stroke', ink);
    legR.setAttribute('stroke-width', '5.3');
    legR.setAttribute('stroke-linecap', 'round');

    svg.insertBefore(legL, legPath);
    svg.insertBefore(legR, legPath);
    svg.removeChild(legPath);
    // Garante o pivô circular sempre por cima das hastes
    svg.insertBefore(circleEl, arcPath.nextSibling);

    var CX = 132, CY = 13.2, CAM_D = 115, DUR_MS = 1000, GRAUS = 180;
    var L1 = { x: 127.2, y: 20.9 }, L2 = { x: 114, y: 44 };
    var R1 = { x: 136.8, y: 20.9 }, R2 = { x: 150, y: 44 };
    var AL = { x: 121.2, y: 33.4 }, AR = { x: 142.8, y: 33.4 }, AM = { x: 132, y: 37.13 };
    var animando = false;

    function projY(pt, rad) {
      var dx = pt.x - CX, dy = pt.y - CY;
      var rx = dx * Math.cos(rad), rz = dx * Math.sin(rad);
      var s = CAM_D / (CAM_D - rz);
      return { x: CX + rx * s, y: CY + dy * s, z: rz };
    }
    function render(deg) {
      var rad = deg * Math.PI / 180;
      var pL1 = projY(L1, rad), pL2 = projY(L2, rad);
      var pR1 = projY(R1, rad), pR2 = projY(R2, rad);
      var pAL = projY(AL, rad), pAR = projY(AR, rad), pAM = projY(AM, rad);
      legL.setAttribute('d', 'M' + pL1.x.toFixed(2) + ' ' + pL1.y.toFixed(2) + ' L' + pL2.x.toFixed(2) + ' ' + pL2.y.toFixed(2));
      legR.setAttribute('d', 'M' + pR1.x.toFixed(2) + ' ' + pR1.y.toFixed(2) + ' L' + pR2.x.toFixed(2) + ' ' + pR2.y.toFixed(2));
      var ctrlY = 2 * pAM.y - 0.5 * (pAL.y + pAR.y);
      arcPath.setAttribute('d', 'M' + pAL.x.toFixed(2) + ' ' + pAL.y.toFixed(2) + ' Q' + pAM.x.toFixed(2) + ' ' + ctrlY.toFixed(2) + ' ' + pAR.x.toFixed(2) + ' ' + pAR.y.toFixed(2));
      var sL = CAM_D / (CAM_D - pL2.z), sR = CAM_D / (CAM_D - pR2.z);
      legL.setAttribute('stroke-width', (5.3 * (0.88 + 0.12 * sL)).toFixed(2));
      legR.setAttribute('stroke-width', (5.3 * (0.88 + 0.12 * sR)).toFixed(2));
    }
    function restaurar() {
      legL.setAttribute('d', 'M127.2 20.9 L114 44');
      legR.setAttribute('d', 'M136.8 20.9 L150 44');
      arcPath.setAttribute('d', 'M121.2 33.4 A17.5 17.5 0 0 0 142.8 33.4');
      legL.setAttribute('stroke-width', '5.3');
      legR.setAttribute('stroke-width', '5.3');
    }
    function disparar() {
      if (animando) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!window.requestAnimationFrame) return;
      animando = true;
      var t0 = null;
      function step(now) {
        if (t0 === null) t0 = now;
        var t = Math.max(0, Math.min(1, (now - t0) / DUR_MS));
        render(GRAUS * (0.5 - 0.5 * Math.cos(Math.PI * t)));
        if (t < 1) requestAnimationFrame(step);
        else { restaurar(); animando = false; }
      }
      requestAnimationFrame(step);
    }

    var alvoHover = svg.closest('a, .pitch-brand-link, .pitch-brand') || svg;
    if (alvoHover.tagName !== 'A') alvoHover.style.cursor = 'pointer';
    if (window.PointerEvent) {
      alvoHover.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'mouse') disparar();
      });
    } else {
      alvoHover.addEventListener('mouseenter', disparar);
    }
    alvoHover.addEventListener('touchstart', function () {
      disparar();
    }, { passive: true });
    alvoHover.addEventListener('click', function () {
      if (alvoHover.tagName === 'A') {
        try { sessionStorage.setItem('cmat_logo_giro_proximo_v1', '1'); } catch (err) {}
      }
      disparar();
    });

    var disparado = false;
    function agendar() {
      if (disparado) return;
      disparado = true;
      setTimeout(function () {
        if (document.visibilityState === 'hidden') return;
        disparar();
      }, 350);
    }
    if (document.readyState === 'complete') agendar();
    else {
      window.addEventListener('load', agendar, { once: true });
      setTimeout(agendar, 1200);
    }
  }

  iniciarPWA();
  iniciarAnimacaoWordmarkPitch();

  if (slides.length > 0) {
    var inicioIdx = 0;
    try {
      var hashId = (window.location.hash || '').replace(/^#/, '');
      if (hashId) {
        var alvoHash = document.getElementById(hashId);
        var foundIdx = alvoHash ? slides.indexOf(alvoHash) : -1;
        if (foundIdx >= 0) inicioIdx = foundIdx;
      }
    } catch (e) {}
    indiceAtual = inicioIdx;
    slides[inicioIdx].classList.add('ativa');
    atualizarUI();
  }
})();
