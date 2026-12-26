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

  function abrirLabCompleto(url) {
    if (!labOverlay || !labIframe) {
      window.open(url, '_blank');
      return;
    }
    if (!labIframe.getAttribute('src') || labIframe.getAttribute('src') !== url) {
      labIframe.setAttribute('src', url);
    }
    labOverlay.classList.add('aberto');
  }

  function fecharLabCompleto() {
    if (labOverlay) labOverlay.classList.remove('aberto');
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

  /* ==================== API GLOBAL PARA INTERAÇÕES NOS SLIDES ==================== */
  window.CMAT_PITCH = {
    irPara: irPara,
    proximo: proximoSlide,
    anterior: anteriorSlide,
    confetes: dispararConfetes,
    abrirLab: abrirLabCompleto,
    fecharLab: fecharLabCompleto
  };

  if (slides.length > 0) {
    slides[0].classList.add('ativa');
    atualizarUI();
  }
})();
