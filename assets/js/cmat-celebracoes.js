/* =========================================================================
   CMAT — Motor de Comemorações Animadas (100% Offline • Cartoon 2D + Canvas)
   Desafios, Jogos Arcade, Laboratórios Interativos e Easter Eggs
   Respeita automaticamente o Modo Projetor e prefers-reduced-motion.
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var SKINS_PNG = {
    astro: 'astro_festa.png',
    robo: 'robo_festa.png',
    coruja: 'coruja_festa.png',
    raposa: 'raposa_festa.png',
    gato: 'gato_festa.png',
    lince: 'lince_festa.png',
    dragao: 'dragao_festa.png',
    coroa: 'coroa_festa.png',
    fenix: 'fenix_festa.png',
    nave: 'nave_festa.png',
    lobo: 'lobo_festa.png'
  };

  var loboDisponivel = null;
  var loboCallbacks = [];

  function verificarLoboDisponivel(cb) {
    if (loboDisponivel !== null) {
      if (typeof cb === 'function') cb(loboDisponivel);
      return;
    }
    if (typeof cb === 'function') loboCallbacks.push(cb);
    if (loboCallbacks.length > 1) return;
    try {
      var img = new Image();
      img.onload = function () {
        loboDisponivel = true;
        var lista = loboCallbacks.slice();
        loboCallbacks = [];
        lista.forEach(function (fn) { fn(true); });
      };
      img.onerror = function () {
        loboDisponivel = false;
        var lista = loboCallbacks.slice();
        loboCallbacks = [];
        lista.forEach(function (fn) { fn(false); });
      };
      img.src = getBasePath() + 'assets/img/celebracoes/lobo_festa.png';
    } catch (e) {
      loboDisponivel = false;
      var lista = loboCallbacks.slice();
      loboCallbacks = [];
      lista.forEach(function (fn) { fn(false); });
    }
  }

  var POSES_PEDRO = {
    confetes: 'pedro_confetes.png',
    corrida: 'pedro_corrida.png',
    moonwalk: 'pedro_moonwalk.png',
    aura: 'pedro_aura.png',
    pulo: 'pedro_pulo.png'
  };

  var SIMBOLOS_MAT = ['π', '√', 'Δ', 'φ', '★', 'x²'];
  var PALETA_CONFETES = ['#22d3ee', '#34d399', '#a78bfa', '#fbbf24', '#fb7185', '#38bdf8'];
  var INK = '#0f172a';

  var instanciasContainers = [];
  var overlayAtivo = null;
  var toastAtivo = null;

  function normalizarBase(b) {
    var s = String(b || './').trim();
    if (!s) return './';
    return s.charAt(s.length - 1) === '/' ? s : (s + '/');
  }

  function getBasePath() {
    var attr = document.body ? document.body.getAttribute('data-base') : '';
    return normalizarBase(attr || './');
  }

  function modoProjetorAtivo() {
    return !!(document.body && document.body.classList.contains('modo-projetor'));
  }

  function movimentoReduzido() {
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {
      return false;
    }
  }

  function sortearVelocidade(velExplicita) {
    var n = Number(velExplicita);
    if (isFinite(n) && n > 0) return n;
    // 3/4 das vezes em 0,5x (ritmo mais calmo para curtir o desenho) e 1/4 em 1x
    return Math.random() < 0.75 ? 0.5 : 1.0;
  }

  function sortearItem(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
  }

  function lerPerfilSeguro() {
    try {
      if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.carregarPerfil === 'function') {
        var p = window.CMAT_PERFIL.carregarPerfil();
        return {
          skin: (p && p.skin) || 'astro',
          cor: (p && p.cor) || '#22d3ee',
          nome: (typeof window.CMAT_PERFIL.getCodinome === 'function' ? window.CMAT_PERFIL.getCodinome(p) : 'Explorador')
        };
      }
    } catch (e) {}
    return { skin: 'astro', cor: '#22d3ee', nome: 'Explorador' };
  }

  function getSpriteUrl(personagem, anim) {
    var base = getBasePath();
    if (personagem === 'pedro') {
      var arqP = POSES_PEDRO[anim] || POSES_PEDRO.confetes;
      return base + 'assets/img/celebracoes/' + arqP;
    }
    if (SKINS_PNG[personagem]) {
      return base + 'assets/img/celebracoes/' + SKINS_PNG[personagem];
    }
    return null;
  }

  function injetarEstilos() {
    if (document.getElementById('cmat-celebracoes-style')) return;
    var st = document.createElement('style');
    st.id = 'cmat-celebracoes-style';
    st.textContent =
      '.cmat-cel-palco{position:relative;width:100%;height:100%;overflow:hidden;border-radius:12px;user-select:none;pointer-events:none;}' +
      '.cmat-cel-palco.tema-claro{background:radial-gradient(circle at 50% 62%,rgba(37,99,235,0.08),transparent 68%),#f8fafc;border:1px solid #e2e8f0;color:#0f172a;}' +
      '.cmat-cel-palco.tema-escuro{background:radial-gradient(circle at 50% 55%,rgba(34,211,238,0.16),transparent 65%),#0f172a;border:1px solid rgba(148,163,184,0.22);color:#f8fafc;}' +
      '.cmat-cel-canvas-tras,.cmat-cel-canvas-frente{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;}' +
      '.cmat-cel-canvas-tras{z-index:1;}.cmat-cel-atores{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden;}.cmat-cel-canvas-frente{z-index:3;}' +
      '.cmat-cel-ator{position:absolute;bottom:10px;left:50%;transform-origin:50% 100%;will-change:transform;}' +
      '.cmat-cel-sprite-wrap{position:relative;width:100%;height:100%;display:flex;align-items:flex-end;justify-content:center;}' +
      '.cmat-cel-shadow{position:absolute;bottom:-3px;left:50%;width:64px;height:11px;margin-left:-32px;border-radius:999px;background:rgba(15,23,42,0.24);filter:blur(1.5px);pointer-events:none;will-change:transform,opacity;}' +
      '.cmat-cel-sprite{position:relative;height:100%;width:auto;max-width:none;user-select:none;pointer-events:none;transform-origin:50% 100%;will-change:transform;}' +
      '.cmat-cel-aura-badge{position:absolute;top:8px;right:8px;z-index:4;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:900;letter-spacing:0.04em;background:#fbbf24;color:#0f172a;box-shadow:0 2px 8px rgba(0,0,0,0.25);}' +
      '.cmat-cel-overlay{position:fixed;inset:0;z-index:9500;pointer-events:none;overflow:hidden;}' +
      '.cmat-cel-overlay canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;}' +
      '.cmat-cel-overlay-banner{position:fixed;bottom:calc(148px + env(safe-area-inset-bottom, 0px));left:50%;transform:translate3d(-50%,0,0);z-index:9502;padding:7px 16px;border-radius:999px;background:rgba(15,23,42,0.92);color:#ffffff;font-size:13px;font-weight:800;border:1px solid rgba(34,211,238,0.5);box-shadow:0 8px 24px rgba(15,23,42,0.35);white-space:nowrap;max-width:calc(100vw - 24px);overflow:hidden;text-overflow:ellipsis;}' +
      '.cmat-cel-overlay-ator{position:fixed;bottom:calc(12px + env(safe-area-inset-bottom, 0px));left:0;width:124px;height:128px;z-index:9501;pointer-events:none;transform-origin:50% 100%;will-change:transform;}' +
      '.cmat-cel-toast{position:fixed;right:16px;bottom:16px;z-index:9600;max-width:340px;width:calc(100vw - 32px);background:#ffffff;color:#0f172a;border:1.5px solid #bbf7d0;border-radius:16px;box-shadow:0 14px 32px rgba(15,23,42,0.18);padding:10px 12px;display:flex;align-items:center;gap:10px;animation:cmatCelToastIn 0.25s ease-out;}' +
      '.cmat-cel-toast-ator{width:58px;height:62px;flex-shrink:0;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;overflow:hidden;display:flex;align-items:flex-end;justify-content:center;padding:3px;}' +
      '.cmat-cel-toast-fechar{background:transparent;border:none;color:#64748b;font-weight:800;font-size:14px;cursor:pointer;padding:4px 6px;line-height:1;}' +
      '@keyframes cmatCelToastIn{from{opacity:0;transform:translateY(14px) scale(0.96);}to{opacity:1;transform:translateY(0) scale(1);}}';
    document.head.appendChild(st);
  }

  /* ---------- Fallback Cel-Shaded Cartoon 2D SVG (Gato Cartesiano & Fênix Quântica) ---------- */
  function gerarSvgFallback(skinId, corHex) {
    var c = corHex || '#22d3ee';
    function braco(corM, corMao) {
      return '<path d="M-7 0 C-9 12,-9 22,-6 30 L6 30 C9 22,9 12,7 0 Z" fill="' + corM + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/><circle cx="0" cy="34" r="6.6" fill="' + corMao + '" stroke="' + INK + '" stroke-width="2.8"/>';
    }
    function perna(corC, corT, sola) {
      return '<path d="M-7 0 L-8 24 L8 24 L7 0 Z" fill="' + corC + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/><path d="M-9 22 L12 22 C16 22,18 27,17 31 L-9 31 Z" fill="' + corT + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/><path d="M-9 29 L17 29 L17 32 L-9 32 Z" fill="' + sola + '" stroke="' + INK + '" stroke-width="2"/>';
    }
    var extra = '', armL = '', armR = '', legL = '', legR = '', torso = '', head = '';
    if (skinId === 'fenix') {
      extra =
        '<path d="M-18 -64 Q-56 -84 -50 -46 Q-38 -36 -18 -46 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M-22 -60 Q-44 -68 -40 -46" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M18 -64 Q56 -84 50 -46 Q38 -36 18 -46 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<path d="M22 -60 Q44 -68 40 -46" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>';
      armL = braco('#1e293b', '#fbbf24');
      armR = braco('#1e293b', '#fbbf24');
      legL = perna('#334155', '#fbbf24', c);
      legR = perna('#1e293b', '#fbbf24', c);
      torso =
        '<path d="M-22 -38 L22 -38 L18 8 L-18 8 Z" fill="#1e293b" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<polygon points="0,-34 12,-14 0,2 -12,-14" fill="#fbbf24" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<polygon points="0,-25 6,-14 0,-6 -6,-14" fill="' + c + '"/>';
      head =
        '<polygon points="0,-64 10,-39 -10,-39" fill="#fbbf24" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<polygon points="-14,-52 -6,-38 -18,-36" fill="' + c + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<polygon points="14,-52 6,-38 18,-36" fill="' + c + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<circle cx="0" cy="-19" r="24" fill="#1e293b" stroke="' + c + '" stroke-width="3"/>' +
        '<g class="olhos-normais"><circle cx="-9" cy="-21" r="4.4" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/><circle cx="-8.5" cy="-21" r="2.2" fill="' + c + '"/><circle cx="9" cy="-21" r="4.4" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/><circle cx="8.5" cy="-21" r="2.2" fill="' + c + '"/></g>' +
        '<g class="olhos-aura" style="display:none;"><circle cx="-9" cy="-21" r="4.6" fill="#fbbf24"/><circle cx="9" cy="-21" r="4.6" fill="#fbbf24"/></g>' +
        '<polygon points="0,-16 -6,-8 0,-5 6,-8" fill="#fbbf24" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
    } else {
      // Gato Cartesiano
      extra =
        '<path d="M-16 -36 Q-48 -42 -42 -76" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="-42" cy="-76" r="4.5" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>';
      armL = braco('#1e293b', c);
      armR = braco('#1e293b', c);
      legL = perna('#1e293b', '#f8fafc', c);
      legR = perna('#0f172a', '#f8fafc', c);
      torso =
        '<path d="M-21 -38 C-23 -16,-20 2,-17 8 L17 8 C20 2,23 -16,21 -38 Z" fill="#1e293b" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="0" cy="-21" r="9.5" fill="#0f172a" stroke="' + c + '" stroke-width="2"/>' +
        '<path d="M-6 -21 L6 -21 M0 -27 L0 -15" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"/>';
      head =
        '<polygon points="-22,-27 -24,-55 -6,-38" fill="#1e293b" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<polygon points="-20,-33 -21,-48 -10,-38" fill="' + c + '" opacity="0.55"/>' +
        '<polygon points="22,-27 24,-55 6,-38" fill="#1e293b" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<polygon points="20,-33 21,-48 10,-38" fill="' + c + '" opacity="0.55"/>' +
        '<ellipse cx="0" cy="-18" rx="25" ry="23" fill="#1e293b" stroke="' + INK + '" stroke-width="3"/>' +
        '<g class="olhos-normais"><ellipse cx="-9.5" cy="-20" rx="4.6" ry="5.2" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="-9.5" cy="-20" rx="1.6" ry="3.4" fill="#0f172a"/><circle cx="-10.8" cy="-22" r="1.2" fill="#fff"/><ellipse cx="9.5" cy="-20" rx="4.6" ry="5.2" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="9.5" cy="-20" rx="1.6" ry="3.4" fill="#0f172a"/><circle cx="8.2" cy="-22" r="1.2" fill="#fff"/></g>' +
        '<g class="olhos-aura" style="display:none;"><circle cx="-9.5" cy="-20" r="4.8" fill="#fff"/><circle cx="9.5" cy="-20" r="4.8" fill="#fff"/></g>' +
        '<polygon points="0,-12 -3.5,-15 3.5,-15" fill="#fb7185"/>' +
        '<line x1="-27" y1="-15" x2="-15" y2="-14" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>' +
        '<line x1="15" y1="-14" x2="27" y2="-15" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>' +
        '<g class="boca-sorriso"><path d="M-5 -8 Q0 -3 5 -8" fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round"/></g>' +
        '<g class="boca-gargalhada" style="display:none;"><path d="M-6 -9 Q0 -1 6 -9 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/></g>' +
        '<g class="boca-estilo" style="display:none;"><path d="M-4 -7 Q2 -5 7 -9" fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round"/></g>';
    }
    return (
      '<svg viewBox="-90 -145 180 185" style="width:100%;height:100%;overflow:visible;" aria-hidden="true">' +
        '<ellipse class="rig-shadow" cx="0" cy="2" rx="30" ry="7.5" fill="rgba(15,23,42,0.24)"/>' +
        '<g class="rig-root">' +
          '<g class="rig-extra">' + extra + '</g>' +
          '<g class="rig-legL" transform="translate(-11,-32)">' + legL + '</g>' +
          '<g class="rig-legR" transform="translate(11,-32)">' + legR + '</g>' +
          '<g class="rig-armL" transform="translate(-24,-72)">' + armL + '</g>' +
          '<g class="rig-torso" transform="translate(0,-38)">' + torso + '</g>' +
          '<g class="rig-armR" transform="translate(24,-72)">' + armR + '</g>' +
          '<g class="rig-head" transform="translate(0,-82)">' + head + '</g>' +
        '</g>' +
      '</svg>'
    );
  }

  function gerarAtorHtml(personagem, anim, corHex) {
    var url = getSpriteUrl(personagem, anim);
    if (url) {
      var alt = personagem === 'pedro'
        ? 'Prof. Pedro Ivo Brasil'
        : (personagem === 'lobo' ? 'Mascote Lobo — CMAT' : 'Avatar do Aluno');
      return (
        '<div class="cmat-cel-sprite-wrap">' +
          '<div class="cmat-cel-shadow"></div>' +
          '<img class="cmat-cel-sprite" src="' + url + '" alt="' + alt + '" data-cor="' + (corHex || '#22d3ee') + '" />' +
        '</div>'
      );
    }
    return gerarSvgFallback(personagem, corHex);
  }

  /* ---------- Física de Pose a 60fps ---------- */
  function aplicarPose(containerEl, anim, t, faseOffset, alturaPalco) {
    if (!containerEl) return;
    var localT = t + (faseOffset || 0);
    var sprite = containerEl.querySelector('.cmat-cel-sprite');
    var spriteShadow = containerEl.querySelector('.cmat-cel-shadow');
    var maxPulo = alturaPalco ? Math.min(30, Math.max(12, alturaPalco * 0.16)) : 30;

    if (sprite) {
      var sx = 1, sy = 1, tx = 0, ty = 0, rot = 0, filtro = '';
      var corGlow = sprite.getAttribute('data-cor') || '#22d3ee';
      var reduzido = movimentoReduzido();

      if (anim === 'confetes') {
        var cycS = (localT * 1.45) % 1;
        var bncS = Math.abs(Math.sin(cycS * Math.PI * 2));
        ty = -bncS * 12;
        sx = 1 - bncS * 0.04;
        sy = 1 + bncS * 0.05;
        rot = Math.sin(cycS * Math.PI * 2) * 3.0;
      } else if (anim === 'corrida') {
        var runS = localT * 10.5;
        var liftS = Math.abs(Math.sin(runS));
        ty = -liftS * 10;
        rot = 2.5 + Math.cos(runS) * 2.0;
        sx = 1 + (1 - liftS) * 0.03;
        sy = 1 - (1 - liftS) * 0.025;
      } else if (anim === 'moonwalk') {
        var mS = (localT * 1.65) % 1;
        var popS = Math.sin(mS * Math.PI * 2);
        ty = -Math.abs(popS) * 4.5;
        rot = -2 + popS * 1.5;
        sx = 1 + Math.abs(popS) * 0.02;
      } else if (anim === 'aura') {
        var hovS = Math.sin(localT * 3.4);
        tx = reduzido ? 0 : (Math.sin(localT * 42) * 0.8);
        ty = -11 + hovS * 4.5;
        rot = Math.sin(localT * 2.2) * 1.1;
        var pulse = 9 + Math.sin(localT * 7) * 3.5;
        filtro = 'drop-shadow(0 0 ' + pulse.toFixed(1) + 'px ' + corGlow + ') drop-shadow(0 0 2px #ffffff)';
      } else if (anim === 'pulo') {
        var pS = (localT * 1.15) % 1;
        if (pS < 0.18) {
          var sqS = Math.sin((pS / 0.18) * Math.PI);
          sx = 1 + sqS * 0.11;
          sy = 1 - sqS * 0.10;
          ty = 2.5 * sqS;
        } else if (pS < 0.72) {
          var airS = (pS - 0.18) / 0.54;
          var arcS = Math.sin(airS * Math.PI);
          ty = -arcS * maxPulo;
          sx = 1 - arcS * 0.05;
          sy = 1 + arcS * 0.06;
          rot = Math.sin(airS * Math.PI * 2) * 2.0;
        } else {
          var ldS = Math.sin(((pS - 0.72) / 0.28) * Math.PI);
          sx = 1 + ldS * 0.09;
          sy = 1 - ldS * 0.08;
          ty = 2 * ldS;
        }
      }

      var tfStr =
        'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) ' +
        'rotate(' + rot.toFixed(2) + 'deg) ' +
        'scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
      sprite.style.webkitTransform = tfStr;
      sprite.style.transform = tfStr;
      sprite.style.filter = filtro;
      if (spriteShadow) {
        var altF = Math.max(0.45, 1 + ty / 85);
        var shTf = 'scale(' + altF.toFixed(2) + ',' + altF.toFixed(2) + ')';
        spriteShadow.style.webkitTransform = shTf;
        spriteShadow.style.transform = shTf;
        spriteShadow.style.opacity = Math.max(0.18, 0.85 * altF).toFixed(2);
      }
      return;
    }

    var svg = containerEl.querySelector('svg');
    if (!svg) return;
    var root = svg.querySelector('.rig-root');
    var shadow = svg.querySelector('.rig-shadow');
    var head = svg.querySelector('.rig-head');
    var armL = svg.querySelector('.rig-armL');
    var armR = svg.querySelector('.rig-armR');
    var legL = svg.querySelector('.rig-legL');
    var legR = svg.querySelector('.rig-legR');
    var olhosNorm = svg.querySelector('.olhos-normais');
    var olhosAura = svg.querySelector('.olhos-aura');
    var bocaSor = svg.querySelector('.boca-sorriso');
    var bocaGar = svg.querySelector('.boca-gargalhada');
    var bocaEst = svg.querySelector('.boca-estilo');

    var rx = 0, ry = 0, rsx = 1, rsy = 1, rrot = 0, hrot = 0;
    var al = 12, ar = -12, ll = 0, lr = 0;
    var showAura = (anim === 'aura'), showGar = (anim === 'confetes' || anim === 'corrida' || anim === 'pulo'), showEst = (anim === 'moonwalk' || anim === 'aura');

    if (!movimentoReduzido()) {
      if (anim === 'confetes') {
        var cyc = (localT * 1.45) % 1;
        var b = Math.abs(Math.sin(cyc * Math.PI * 2));
        ry = -b * 10;
        var tw = Math.sin(cyc * Math.PI * 2);
        al = 115 + tw * 34;
        ar = -115 - tw * 34;
        hrot = tw * 6;
      } else if (anim === 'corrida') {
        var s = localT * 9.5;
        var st = Math.sin(s);
        ry = -Math.abs(Math.cos(s)) * 9;
        rrot = 10;
        al = -st * 58;
        ar = st * 58;
        ll = st * 48;
        lr = -st * 48;
      } else if (anim === 'moonwalk') {
        var m = (localT * 1.65) % 1;
        var pop = Math.sin(m * Math.PI * 2);
        ry = -Math.abs(pop) * 4;
        rrot = -5;
        ll = pop * 18;
        lr = -pop * 18;
        al = 36 + pop * 16;
        ar = -55 - pop * 14;
      } else if (anim === 'aura') {
        ry = -12 + Math.sin(localT * 3.4) * 4;
        rx = Math.sin(localT * 42) * 0.8;
        al = 42;
        ar = -42;
      } else if (anim === 'pulo') {
        var p = (localT * 1.15) % 1;
        if (p < 0.18) {
          var sq = Math.sin((p / 0.18) * Math.PI);
          rsx = 1 + sq * 0.15;
          rsy = 1 - sq * 0.14;
          ry = 3 * sq;
        } else if (p < 0.72) {
          var arc = Math.sin(((p - 0.18) / 0.54) * Math.PI);
          ry = -arc * 38;
          al = 140 * arc;
          ar = -140 * arc;
          ll = 18 * arc;
          lr = -18 * arc;
        }
      }
    }

    if (root) root.setAttribute('transform', 'translate(' + rx.toFixed(2) + ',' + ry.toFixed(2) + ') rotate(' + rrot.toFixed(2) + ') scale(' + rsx.toFixed(3) + ',' + rsy.toFixed(3) + ')');
    if (shadow) shadow.setAttribute('opacity', Math.max(0.2, 0.85 + ry / 90).toFixed(2));
    if (head) head.setAttribute('transform', 'translate(0,-82) rotate(' + hrot.toFixed(2) + ')');
    if (armL) armL.setAttribute('transform', 'translate(-24,-72) rotate(' + al.toFixed(2) + ')');
    if (armR) armR.setAttribute('transform', 'translate(24,-72) rotate(' + ar.toFixed(2) + ')');
    if (legL) legL.setAttribute('transform', 'translate(-11,-32) rotate(' + ll.toFixed(2) + ')');
    if (legR) legR.setAttribute('transform', 'translate(11,-32) rotate(' + lr.toFixed(2) + ')');
    if (olhosNorm) olhosNorm.style.display = showAura ? 'none' : '';
    if (olhosAura) olhosAura.style.display = showAura ? '' : 'none';
    if (bocaSor) bocaSor.style.display = (!showGar && !showEst) ? '' : 'none';
    if (bocaGar) bocaGar.style.display = showGar ? '' : 'none';
    if (bocaEst) bocaEst.style.display = showEst ? '' : 'none';
  }

  /* ---------- Partículas Canvas 2D ---------- */
  function spawnConfetes(lista, x, y, qtd) {
    for (var i = 0; i < qtd; i++) {
      var ang = -Math.PI * 0.5 + (Math.random() - 0.5) * 2.1;
      var vel = 110 + Math.random() * 190;
      var ehSimb = Math.random() < 0.28;
      lista.push({
        tipo: ehSimb ? 'simbolo' : 'confete',
        txt: SIMBOLOS_MAT[Math.floor(Math.random() * SIMBOLOS_MAT.length)],
        x: x + (Math.random() - 0.5) * 36,
        y: y,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel - 30,
        grav: 260,
        cor: PALETA_CONFETES[Math.floor(Math.random() * PALETA_CONFETES.length)],
        tam: ehSimb ? (12 + Math.random() * 5) : (5 + Math.random() * 4),
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 8,
        vida: 0,
        maxVida: 1.45 + Math.random() * 0.6
      });
    }
  }

  function spawnPoeira(lista, x, y, dir, tema) {
    lista.push({
      tipo: 'poeira',
      tema: tema || 'claro',
      x: x,
      y: y,
      vx: dir * (30 + Math.random() * 40),
      vy: -12 - Math.random() * 18,
      tam: 6 + Math.random() * 7,
      vida: 0,
      maxVida: 0.42
    });
  }

  function spawnEstrela(lista, x, y, corHex) {
    lista.push({
      tipo: 'estrela',
      x: x + (Math.random() - 0.5) * 18,
      y: y - 4,
      vx: (Math.random() - 0.5) * 34,
      vy: -22 - Math.random() * 32,
      cor: Math.random() < 0.5 ? corHex : '#fbbf24',
      tam: 4.5 + Math.random() * 3.5,
      vida: 0,
      maxVida: 0.55
    });
  }

  function spawnFaiscasApice(lista, x, y, corHex) {
    for (var i = 0; i < 12; i++) {
      var ang = (i / 12) * Math.PI * 2;
      var vel = 60 + Math.random() * 75;
      lista.push({
        tipo: 'estrela',
        x: x,
        y: y,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel,
        cor: i % 2 === 0 ? corHex : '#fbbf24',
        tam: 4.5 + Math.random() * 3.5,
        vida: 0,
        maxVida: 0.5
      });
    }
  }

  function atualizarERenderParticulas(ctx, lista, dt) {
    for (var i = lista.length - 1; i >= 0; i--) {
      var p = lista[i];
      p.vida += dt;
      if (p.vida >= p.maxVida) {
        lista.splice(i, 1);
        continue;
      }
      var alpha = Math.max(0, 1 - (p.vida / p.maxVida));
      p.x += (p.vx || 0) * dt;
      p.y += (p.vy || 0) * dt;
      if (p.grav) p.vy += p.grav * dt;
      if (p.vRot) p.rot += p.vRot * dt;

      ctx.save();
      ctx.globalAlpha = alpha;
      if (p.tipo === 'confete') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.cos(p.vida * 11), 1);
        ctx.fillStyle = p.cor;
        ctx.fillRect(-p.tam * 0.6, -p.tam * 0.35, p.tam * 1.2, p.tam * 0.7);
      } else if (p.tipo === 'simbolo') {
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.sin(p.vida * 6) * 0.22);
        ctx.font = '900 ' + Math.round(p.tam) + 'px Georgia, serif';
        ctx.fillStyle = p.cor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.txt, 0, 0);
      } else if (p.tipo === 'poeira') {
        ctx.fillStyle = p.tema === 'escuro' ? 'rgba(226,232,240,0.52)' : 'rgba(148,163,184,0.52)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.tam * (0.7 + p.vida), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.tipo === 'estrela') {
        ctx.translate(p.x, p.y);
        ctx.fillStyle = p.cor;
        ctx.beginPath();
        for (var k = 0; k < 4; k++) {
          var a = (k * Math.PI) / 2;
          ctx.lineTo(Math.cos(a) * p.tam, Math.sin(a) * p.tam);
          ctx.lineTo(Math.cos(a + Math.PI / 4) * (p.tam * 0.35), Math.sin(a + Math.PI / 4) * (p.tam * 0.35));
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function desenharAuraCanvas(ctx, cx, baseY, t, corHex) {
    ctx.save();
    for (var r = 0; r < 3; r++) {
      var fase = ((t * 0.9 + r * 0.33) % 1);
      ctx.beginPath();
      ctx.ellipse(cx, baseY - 2, 18 + fase * 42, 4 + fase * 8, 0, 0, Math.PI * 2);
      ctx.strokeStyle = corHex;
      ctx.lineWidth = 2.2 * (1 - fase);
      ctx.globalAlpha = (1 - fase) * 0.7;
      ctx.stroke();
    }
    for (var j = 0; j < 6; j++) {
      var ang = (j / 6) * Math.PI * 2 + t * 2.1;
      var rx = Math.sin(ang) * 24;
      var h = 58 + Math.sin(t * 7 + j * 1.4) * 16;
      var grad = ctx.createRadialGradient(cx + rx, baseY - 36, 3, cx + rx, baseY - 46, h * 0.65);
      grad.addColorStop(0, corHex);
      grad.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx + rx, baseY - 46, 16, h * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function desenharLinhasVelocidade(ctx, w, h, t, corHex) {
    ctx.save();
    ctx.strokeStyle = corHex;
    ctx.globalAlpha = 0.24;
    ctx.lineWidth = 1.8;
    for (var i = 0; i < 5; i++) {
      var y = h * 0.25 + i * 22;
      var x = w - (((t * 440 + i * 110) % (w + 150)));
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 56 + (i % 3) * 20, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function ajustarCanvas(canvas) {
    if (!canvas || !canvas.parentElement) return { ctx: null, w: 300, h: 150 };
    var rect = canvas.parentElement.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(80, Math.round(rect.width));
    var h = Math.max(60, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  /* ---------- API 1: Palco Embutido em Container ---------- */
  function celebrarEmContainer(containerEl, opcoes) {
    if (modoProjetorAtivo()) return { parar: function () {} };
    var el = typeof containerEl === 'string' ? document.getElementById(containerEl) : containerEl;
    if (!el) return { parar: function () {} };

    injetarEstilos();
    var opts = opcoes || {};
    var perfil = lerPerfilSeguro();
    var quem = opts.quem || 'dupla'; // 'pedro' | 'aluno' | 'lobo' | 'dupla' | 'trio'
    if (quem === 'lobo' && loboDisponivel !== true) return { parar: function () {} };
    if (quem === 'trio' && loboDisponivel !== true) quem = 'dupla';
    var anim = opts.anim || 'confetes';
    var tema = opts.tema || 'claro';
    var corHex = opts.cor || perfil.cor || '#22d3ee';
    var skin = opts.skin || perfil.skin || 'astro';

    var palco = document.createElement('div');
    palco.className = 'cmat-cel-palco tema-' + (tema === 'escuro' ? 'escuro' : 'claro');
    palco.innerHTML =
      (anim === 'aura' ? '<div class="cmat-cel-aura-badge">⚡ AURA MÁXIMA</div>' : '') +
      '<canvas class="cmat-cel-canvas-tras"></canvas>' +
      '<div class="cmat-cel-atores">' +
        '<div class="cmat-cel-ator cmat-cel-ator-1"></div>' +
        '<div class="cmat-cel-ator cmat-cel-ator-2" style="display:none;"></div>' +
        '<div class="cmat-cel-ator cmat-cel-ator-3" style="display:none;"></div>' +
      '</div>' +
      '<canvas class="cmat-cel-canvas-frente"></canvas>';

    el.innerHTML = '';
    el.appendChild(palco);

    var cTras = palco.querySelector('.cmat-cel-canvas-tras');
    var cFrente = palco.querySelector('.cmat-cel-canvas-frente');
    var ator1 = palco.querySelector('.cmat-cel-ator-1');
    var ator2 = palco.querySelector('.cmat-cel-ator-2');
    var ator3 = palco.querySelector('.cmat-cel-ator-3');

    var rectInit = palco.getBoundingClientRect();
    var hStage = Math.max(100, rectInit.height || 148);
    var atorH = Math.round(hStage * (anim === 'pulo' ? 0.61 : 0.68));
    var atorW = Math.round(atorH * 0.96);

    ator1.style.width = atorW + 'px';
    ator1.style.height = atorH + 'px';
    ator1.style.marginLeft = (-Math.round(atorW / 2)) + 'px';

    if (quem === 'pedro') {
      ator1.innerHTML = gerarAtorHtml('pedro', anim, corHex);
    } else if (quem === 'aluno') {
      ator1.innerHTML = gerarAtorHtml(skin, anim, corHex);
    } else if (quem === 'lobo') {
      ator1.innerHTML = gerarAtorHtml('lobo', anim, '#0d9488');
    } else if (quem === 'trio') {
      ator1.innerHTML = gerarAtorHtml('pedro', anim, corHex);
      ator2.innerHTML = gerarAtorHtml(skin, anim, corHex);
      ator3.innerHTML = gerarAtorHtml('lobo', anim, '#0d9488');
      ator2.style.display = '';
      ator3.style.display = '';
      var ator2Ht = Math.round(atorH * 0.90);
      var ator2Wt = Math.round(ator2Ht * 0.96);
      ator2.style.width = ator2Wt + 'px';
      ator2.style.height = ator2Ht + 'px';
      ator2.style.marginLeft = (-Math.round(ator2Wt / 2)) + 'px';
      var ator3Ht = Math.round(atorH * 0.92);
      var ator3Wt = Math.round(ator3Ht * 0.96);
      ator3.style.width = ator3Wt + 'px';
      ator3.style.height = ator3Ht + 'px';
      ator3.style.marginLeft = (-Math.round(ator3Wt / 2)) + 'px';
    } else {
      ator1.innerHTML = gerarAtorHtml('pedro', anim, corHex);
      ator2.innerHTML = gerarAtorHtml(skin, anim, corHex);
      ator2.style.display = '';
      var ator2H = Math.round(atorH * 0.90);
      var ator2W = Math.round(ator2H * 0.96);
      ator2.style.width = ator2W + 'px';
      ator2.style.height = ator2H + 'px';
      ator2.style.marginLeft = (-Math.round(ator2W / 2)) + 'px';
    }

    var ativo = true;
    var rafId = 0;
    var lastTs = 0;
    var tempo = 0;
    var vel = sortearVelocidade(opts.velocidade);
    var lastBurst = -1;
    var lastApex = -1;
    var lastStep = -1;
    var partTras = [];
    var partFrente = [];

    function parar() {
      if (!ativo) return;
      ativo = false;
      if (rafId) cancelAnimationFrame(rafId);
      var idx = instanciasContainers.indexOf(ctrl);
      if (idx !== -1) instanciasContainers.splice(idx, 1);
    }

    function loop(ts) {
      if (!ativo || modoProjetorAtivo() || !document.body.contains(palco)) {
        parar();
        return;
      }
      if (!lastTs) lastTs = ts;
      var rawDt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      var dt = rawDt * vel;
      tempo += dt;

      var infoT = ajustarCanvas(cTras);
      var infoF = ajustarCanvas(cFrente);
      var W = infoT.w, H = infoT.h;
      var baseY = H - 10;

      if (infoT.ctx) infoT.ctx.clearRect(0, 0, W, H);
      if (infoF.ctx) infoF.ctx.clearRect(0, 0, W, H);

      var off1 = 0, off2 = 0, off3 = 0;
      if (quem === 'dupla') {
        var sep = Math.min(54, Math.max(34, Math.round(W * 0.16)));
        off1 = -sep;
        off2 = sep;
      } else if (quem === 'trio') {
        var sepT = Math.min(72, Math.max(46, Math.round(W * 0.22)));
        off1 = -sepT;
        off2 = 0;
        off3 = sepT;
      }

      if (anim === 'corrida') {
        var span = W + 140;
        var pos = ((tempo * 175) % span) - span * 0.5;
        off1 = quem === 'trio' ? pos - 56 : (quem === 'dupla' ? pos - 30 : pos);
        off2 = quem === 'trio' ? pos : pos + 34;
        off3 = pos + 56;
        if (infoT.ctx) desenharLinhasVelocidade(infoT.ctx, W, H, tempo, corHex);
        var stC = Math.floor(tempo * 9.5 / Math.PI);
        if (stC !== lastStep) {
          lastStep = stC;
          spawnPoeira(partTras, W / 2 + off1 - 18, baseY - 2, -1, tema);
        }
      } else if (anim === 'moonwalk') {
        var mSpan = W + 130;
        var mPos = (mSpan * 0.5) - ((tempo * 95) % mSpan);
        off1 = quem === 'trio' ? mPos - 58 : (quem === 'dupla' ? mPos - 34 : mPos);
        off2 = quem === 'trio' ? mPos : mPos + 36;
        off3 = mPos + 58;
        var mC = Math.floor(tempo * 6.5);
        if (mC !== lastStep) {
          lastStep = mC;
          spawnEstrela(partTras, W / 2 + off1, baseY, corHex);
        }
      } else if (anim === 'confetes') {
        var bC = Math.floor(tempo * 1.45);
        if (bC !== lastBurst) {
          lastBurst = bC;
          spawnConfetes(partFrente, W / 2 + off1, baseY - Math.round(atorH * 0.65), 14);
          if (quem === 'dupla' || quem === 'trio') spawnConfetes(partFrente, W / 2 + off2, baseY - Math.round(atorH * 0.6), 11);
          if (quem === 'trio') spawnConfetes(partFrente, W / 2 + off3, baseY - Math.round(atorH * 0.62), 11);
        }
      } else if (anim === 'aura') {
        if (infoT.ctx) {
          desenharAuraCanvas(infoT.ctx, W / 2 + off1, baseY, tempo, corHex);
          if (quem === 'dupla' || quem === 'trio') desenharAuraCanvas(infoT.ctx, W / 2 + off2, baseY, tempo + 0.4, corHex);
          if (quem === 'trio') desenharAuraCanvas(infoT.ctx, W / 2 + off3, baseY, tempo + 0.8, '#0d9488');
        }
        if (Math.random() < 0.22) {
          spawnEstrela(partFrente, W / 2 + off1 + (Math.random() - 0.5) * 34, baseY - Math.random() * 68, corHex);
        }
      } else if (anim === 'pulo') {
        var pLoop = (tempo * 1.15) % 1;
        var pC = Math.floor(tempo * 1.15);
        if (pLoop > 0.40 && pLoop < 0.52 && pC !== lastApex) {
          lastApex = pC;
          spawnFaiscasApice(partFrente, W / 2 + off1, baseY - Math.round(atorH * 0.85), corHex);
        }
      }

      ator1.style.webkitTransform = 'translate3d(' + off1.toFixed(1) + 'px,0,0)';
      ator1.style.transform = 'translate3d(' + off1.toFixed(1) + 'px,0,0)';
      aplicarPose(ator1, anim, tempo, 0, H);
      if (quem === 'dupla' || quem === 'trio') {
        ator2.style.webkitTransform = 'translate3d(' + off2.toFixed(1) + 'px,0,0)';
        ator2.style.transform = 'translate3d(' + off2.toFixed(1) + 'px,0,0)';
        aplicarPose(ator2, anim, tempo, 0.25, H);
      }
      if (quem === 'trio' && ator3) {
        ator3.style.webkitTransform = 'translate3d(' + off3.toFixed(1) + 'px,0,0)';
        ator3.style.transform = 'translate3d(' + off3.toFixed(1) + 'px,0,0)';
        aplicarPose(ator3, anim, tempo, 0.5, H);
      }

      if (infoT.ctx) atualizarERenderParticulas(infoT.ctx, partTras, dt);
      if (infoF.ctx) atualizarERenderParticulas(infoF.ctx, partFrente, dt);

      rafId = requestAnimationFrame(loop);
    }

    var ctrl = { parar: parar };
    instanciasContainers.push(ctrl);
    rafId = requestAnimationFrame(loop);
    return ctrl;
  }

  /* ---------- API 2: Faixa Não-Bloqueante Cruzando a Tela ---------- */
  function dispararFaixaTela(opcoes) {
    var opts = opcoes || {};
    var permitirNoProjetor = !!opts.permitirNoProjetor;
    if (!permitirNoProjetor && modoProjetorAtivo()) return { parar: function () {} };
    var quem = opts.quem || 'aluno';
    if (quem === 'lobo' && loboDisponivel !== true) return { parar: function () {} };
    if (quem === 'trio' && loboDisponivel !== true) quem = 'dupla';

    injetarEstilos();
    if (overlayAtivo) overlayAtivo.parar();

    var perfil = lerPerfilSeguro();
    var anim = opts.anim || 'corrida';
    var corHex = opts.cor || perfil.cor || '#22d3ee';
    var skin = opts.skin || perfil.skin || 'astro';
    var vel = sortearVelocidade(opts.velocidade);
    var duracaoBase = Number(opts.duracao || 3.2);
    var duracao = vel <= 0.6 ? (duracaoBase * 1.4) : duracaoBase;

    var wrap = document.createElement('div');
    wrap.className = 'cmat-cel-overlay';
    wrap.innerHTML =
      '<canvas></canvas>' +
      (opts.banner ? '<div class="cmat-cel-overlay-banner" style="border-color:' + corHex + ';">' + opts.banner + '</div>' : '') +
      '<div class="cmat-cel-overlay-ator"></div>' +
      ((quem === 'dupla' || quem === 'trio') ? '<div class="cmat-cel-overlay-ator cmat-cel-overlay-ator2" style="width:112px;height:116px;"></div>' : '') +
      (quem === 'trio' ? '<div class="cmat-cel-overlay-ator cmat-cel-overlay-ator3" style="width:116px;height:120px;"></div>' : '');
    document.body.appendChild(wrap);

    var canvas = wrap.querySelector('canvas');
    var ator1 = wrap.querySelector('.cmat-cel-overlay-ator');
    var ator2 = wrap.querySelector('.cmat-cel-overlay-ator2');
    var ator3 = wrap.querySelector('.cmat-cel-overlay-ator3');
    var p1 = quem === 'aluno' ? skin : (quem === 'lobo' ? 'lobo' : 'pedro');
    ator1.innerHTML = gerarAtorHtml(p1, anim, quem === 'lobo' ? '#0d9488' : corHex);
    if (ator2) ator2.innerHTML = gerarAtorHtml(skin, anim, corHex);
    if (ator3) ator3.innerHTML = gerarAtorHtml('lobo', anim, '#0d9488');

    var ativo = true;
    var rafId = 0;
    var lastTs = 0;
    var tReal = 0;
    var tAnim = 0;
    var lastBurst = -1;
    var particulas = [];

    function parar() {
      if (!ativo) return;
      ativo = false;
      if (rafId) cancelAnimationFrame(rafId);
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      if (overlayAtivo && overlayAtivo.wrap === wrap) overlayAtivo = null;
    }

    function loop(ts) {
      if (!ativo || (!permitirNoProjetor && modoProjetorAtivo())) {
        parar();
        return;
      }
      if (!lastTs) lastTs = ts;
      var rawDt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      tReal += rawDt;
      var dt = rawDt * vel;
      tAnim += dt;
      var prog = tReal / duracao;
      if (prog >= 1) {
        parar();
        return;
      }

      var info = ajustarCanvas(canvas);
      if (info.ctx) info.ctx.clearRect(0, 0, info.w, info.h);

      var xTela;
      if (anim === 'moonwalk') {
        xTela = (info.w + 90) - prog * (info.w + 230);
      } else if (anim === 'aura' || anim === 'confetes' || anim === 'pulo') {
        xTela = info.w * 0.5 - 62;
      } else {
        xTela = -130 + prog * (info.w + 260);
      }

      if (quem === 'trio' && ator2 && ator3) {
        var sepTrio = Math.min(86, Math.max(54, Math.round(info.w * 0.22)));
        ator1.style.webkitTransform = 'translate3d(' + (xTela - sepTrio).toFixed(1) + 'px,0,0)';
        ator1.style.transform = 'translate3d(' + (xTela - sepTrio).toFixed(1) + 'px,0,0)';
        ator2.style.webkitTransform = 'translate3d(' + xTela.toFixed(1) + 'px,0,0)';
        ator2.style.transform = 'translate3d(' + xTela.toFixed(1) + 'px,0,0)';
        ator3.style.webkitTransform = 'translate3d(' + (xTela + sepTrio).toFixed(1) + 'px,0,0)';
        ator3.style.transform = 'translate3d(' + (xTela + sepTrio).toFixed(1) + 'px,0,0)';
        aplicarPose(ator1, anim, tAnim, 0);
        aplicarPose(ator2, anim, tAnim, 0.25);
        aplicarPose(ator3, anim, tAnim, 0.5);
      } else if (quem === 'dupla' && ator2) {
        var sepDup = Math.min(50, Math.max(34, Math.round(info.w * 0.14)));
        ator1.style.webkitTransform = 'translate3d(' + (xTela - sepDup).toFixed(1) + 'px,0,0)';
        ator1.style.transform = 'translate3d(' + (xTela - sepDup).toFixed(1) + 'px,0,0)';
        ator2.style.webkitTransform = 'translate3d(' + (xTela + sepDup).toFixed(1) + 'px,0,0)';
        ator2.style.transform = 'translate3d(' + (xTela + sepDup).toFixed(1) + 'px,0,0)';
        aplicarPose(ator1, anim, tAnim, 0);
        aplicarPose(ator2, anim, tAnim, 0.25);
      } else {
        ator1.style.webkitTransform = 'translate3d(' + xTela.toFixed(1) + 'px,0,0)';
        ator1.style.transform = 'translate3d(' + xTela.toFixed(1) + 'px,0,0)';
        aplicarPose(ator1, anim, tAnim, 0);
      }

      if (anim === 'confetes' || anim === 'pulo') {
        var bC = Math.floor(tAnim * 2.1);
        if (bC !== lastBurst) {
          lastBurst = bC;
          spawnConfetes(particulas, xTela + 62, info.h - 110, 18);
        }
      } else if (anim === 'aura') {
        if (info.ctx) desenharAuraCanvas(info.ctx, xTela + 62, info.h - 12, tAnim, corHex);
        if (Math.random() < 0.35) spawnEstrela(particulas, xTela + 62 + (Math.random() - 0.5) * 44, info.h - 30 - Math.random() * 80, corHex);
      } else if (anim === 'moonwalk') {
        if (Math.random() < 0.45) spawnEstrela(particulas, xTela + 62, info.h - 14, corHex);
      } else {
        if (Math.random() < 0.45) spawnPoeira(particulas, xTela + 36, info.h - 16, -1, 'escuro');
      }

      if (info.ctx) atualizarERenderParticulas(info.ctx, particulas, dt);
      rafId = requestAnimationFrame(loop);
    }

    overlayAtivo = { wrap: wrap, parar: parar };
    rafId = requestAnimationFrame(loop);
    return { parar: parar };
  }

  /* ---------- API 3: Toast Discreto de Laboratório ---------- */
  function dispararToastLab(opcoes) {
    if (modoProjetorAtivo()) return { fechar: function () {} };
    injetarEstilos();
    if (toastAtivo) toastAtivo.fechar();

    var opts = opcoes || {};
    var perfil = lerPerfilSeguro();
    var quem = opts.quem || 'pedro';
    if (quem === 'lobo' && loboDisponivel !== true) return { fechar: function () {} };
    var anim = opts.anim || 'pulo';
    var corHex = opts.cor || perfil.cor || '#22d3ee';
    var skin = opts.skin || perfil.skin || 'astro';
    var titulo = opts.titulo || 'Marco do Laboratório!';
    var texto = opts.texto || 'Exploração matemática concluída com precisão.';

    var toast = document.createElement('div');
    toast.className = 'cmat-cel-toast';
    toast.setAttribute('role', 'status');
    toast.innerHTML =
      '<div class="cmat-cel-toast-ator"></div>' +
      '<div style="flex:1;min-width:0;">' +
        '<div style="font-size:12px;font-weight:800;color:#15803d;">' + titulo + '</div>' +
        '<div style="font-size:12px;color:#334155;line-height:1.35;margin-top:2px;">' + texto + '</div>' +
      '</div>' +
      '<button type="button" class="cmat-cel-toast-fechar" aria-label="Fechar aviso">✕</button>';

    document.body.appendChild(toast);
    var atorBox = toast.querySelector('.cmat-cel-toast-ator');
    var atorToast = quem === 'aluno' ? skin : (quem === 'lobo' ? 'lobo' : 'pedro');
    atorBox.innerHTML = gerarAtorHtml(atorToast, anim, quem === 'lobo' ? '#0d9488' : corHex);

    var ativo = true;
    var rafId = 0;
    var lastTs = 0;
    var t = 0;
    var velToast = sortearVelocidade(opts.velocidade);
    var timer = setTimeout(fechar, Number(opts.duracaoMs || 4800));

    function fechar() {
      if (!ativo) return;
      ativo = false;
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
      if (toast.parentNode) toast.parentNode.removeChild(toast);
      if (toastAtivo && toastAtivo.el === toast) toastAtivo = null;
    }

    toast.querySelector('.cmat-cel-toast-fechar').addEventListener('click', fechar);

    function loop(ts) {
      if (!ativo || modoProjetorAtivo()) {
        fechar();
        return;
      }
      if (!lastTs) lastTs = ts;
      var rawDt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      t += rawDt * velToast;
      aplicarPose(atorBox, anim, t, 0, 56);
      rafId = requestAnimationFrame(loop);
    }

    toastAtivo = { el: toast, fechar: fechar };
    rafId = requestAnimationFrame(loop);
    return { fechar: fechar };
  }

  function pararTudo() {
    if (overlayAtivo) overlayAtivo.parar();
    if (toastAtivo) toastAtivo.fechar();
    instanciasContainers.slice().forEach(function (c) {
      if (c && typeof c.parar === 'function') c.parar();
    });
    instanciasContainers = [];
  }

  document.addEventListener('cmat:projetor', function (ev) {
    if (ev && ev.detail && ev.detail.ativo) {
      pararTudo();
    }
  });

  document.addEventListener('cmat:lab-conquista', function (ev) {
    if (ev && ev.detail) {
      dispararToastLab(ev.detail);
    }
  });

  /* ---------- Auto-gatilhos de Boas-Vindas e Mascote Lobo ---------- */
  function iniciarContextosLobo() {
    var pagina = (document.body && document.body.getAttribute('data-pagina')) || '';

    verificarLoboDisponivel(function (ok) {
      // Contexto 1: Boas-vindas na página inicial (1x por sessão — 60% Prof. Pedro, 40% Mascote Lobo)
      if (pagina === 'index.html' || pagina === '8ano/index.html' || pagina === '7ano/index.html' || pagina === '6ano/index.html') {
        try {
          if (!sessionStorage.getItem('cmat_lobo_boas_vindas')) {
            sessionStorage.setItem('cmat_lobo_boas_vindas', '1');
            setTimeout(function () {
              var p = lerPerfilSeguro();
              var usarPedro = !ok || (Math.random() < 0.60);
              if (usarPedro) {
                var frasesPedro = [
                  '👋 Bem-vindo(a) à CMAT, ' + p.nome + '! Vamos nessa!',
                  '📐 Que bom te ver por aqui, ' + p.nome + '! Bora mandar bem!',
                  '✨ Hora de explorar a Matemática, ' + p.nome + '!',
                  '🚀 Preparado(a) para novos desafios, ' + p.nome + '?',
                  '🎯 Foco total nos estudos, ' + p.nome + '! Você consegue!'
                ];
                dispararFaixaTela({
                  quem: 'pedro',
                  anim: sortearItem(['pulo', 'confetes', 'moonwalk']),
                  cor: p.cor || '#22d3ee',
                  duracao: 3.3,
                  banner: sortearItem(frasesPedro)
                });
              } else {
                var frasesLobo = [
                  '🐺 Bora estudar, ' + p.nome + '!',
                  '🐺 A matilha da Matemática te dá as boas-vindas, ' + p.nome + '!',
                  '🐺 Pronto(a) para conquistar novas estrelas, ' + p.nome + '?',
                  '🐺 Vamos desvendar novos segredos hoje, ' + p.nome + '!',
                  '🐺 Energia lá em cima para os desafios de hoje, ' + p.nome + '!'
                ];
                dispararFaixaTela({
                  quem: 'lobo',
                  anim: sortearItem(['pulo', 'confetes']),
                  cor: '#0d9488',
                  duracao: 3.3,
                  banner: sortearItem(frasesLobo)
                });
              }
            }, 900);
          }
        } catch (e) {}
      }

      if (!ok) return;

      // Contexto 3b: Chegada na Arena de Revisão & Desafios (1x por capítulo na sessão)
      if (pagina.indexOf('revisao-cap-') !== -1) {
        try {
          var kRev = 'cmat_lobo_rev_' + pagina;
          if (!sessionStorage.getItem(kRev)) {
            sessionStorage.setItem(kRev, '1');
            setTimeout(function () {
              dispararFaixaTela({
                quem: 'lobo',
                anim: 'pulo',
                cor: '#0d9488',
                duracao: 3.1,
                banner: '🐺 Hora da Revisão & Desafios! Mande bem!'
              });
            }, 950);
          }
        } catch (e) {}
      }

      // Contexto 5a: Primeira exploração de Laboratório Interativo na página
      var labCelebrado = false;
      document.addEventListener('input', function (ev) {
        if (labCelebrado || modoProjetorAtivo()) return;
        var alvo = ev.target;
        if (!alvo || !alvo.closest) return;
        var emLab = alvo.closest('[id*="lab"], .lab-card, .sim-card, .lab-grid, [data-panel="lab"], [data-panel="laboratorio"]');
        if (!emLab) return;
        labCelebrado = true;
        dispararToastLab({
          quem: 'lobo',
          anim: 'pulo',
          cor: '#0d9488',
          titulo: '🐺 Boa exploração no Laboratório!',
          texto: 'Testar valores na prática ajuda a dominar o conceito.'
        });
      }, true);
    });

    // Contexto 3a: Desbloqueio de Novo Livro no cadeado
    var qtdLiberadosAnterior = null;
    document.addEventListener('cmat:livros-acesso', function (ev) {
      var lista = ev && ev.detail && Array.isArray(ev.detail.liberados) ? ev.detail.liberados : null;
      if (!lista) return;
      if (qtdLiberadosAnterior !== null && lista.length > qtdLiberadosAnterior) {
        var novoLivro = lista[lista.length - 1];
        verificarLoboDisponivel(function (ok) {
          if (!ok) return;
          dispararFaixaTela({
            quem: 'lobo',
            anim: 'corrida',
            cor: '#0d9488',
            duracao: 3.3,
            banner: '🐺 Livro ' + novoLivro + ' liberado! Vamos avançar!'
          });
        });
      }
      qtdLiberadosAnterior = lista.length;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarContextosLobo);
  } else {
    iniciarContextosLobo();
  }

  window.CMAT_CELEBRACOES = {
    celebrarEmContainer: celebrarEmContainer,
    dispararFaixaTela: dispararFaixaTela,
    dispararToastLab: dispararToastLab,
    pararTudo: pararTudo,
    getSpriteUrl: getSpriteUrl,
    verificarLoboDisponivel: verificarLoboDisponivel
  };
})();
