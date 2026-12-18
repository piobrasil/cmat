/* =========================================================================
   CMAT 7º Ano — Sinal Fantasma: Enigmas Visuais de Geometria (Fases 1 a 6)
   Fase 1: Espelho Cartesiano • Fase 2: Prisma Rotacional • Fase 3: Alinhador Bissetor
   Fase 4: Paralelas & Transversal • Fase 5: Treliça Triangular • Fase 6: Cúpula Poligonal
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function montarEnigma1(container, onSucesso) {
    // Geometria Cap. 1: Refletir triângulo A(2,1), B(4,1), C(3,3) no eixo x -> A'(2,-1), B'(4,-1), C'(3,-3)
    var modo = 'eixoy';
    container.innerHTML =
      '<div class="vb-enigma-box">' +
        '<div class="vb-enigma-topo">' +
          '<span class="fase-tag ciano">Enigma Visual • Geometria Cap. 1 (Simetria no Plano)</span>' +
          '<h3>Espelho Cartesiano — Alinhe os Cristais da Fenda 1</h3>' +
          '<p>Os 3 cristais receptores estão no <strong>4º quadrante</strong> em <strong>(2, −1), (4, −1) e (3, −3)</strong>. Escolha a simetria correta para refletir o triângulo azul <strong>A(2,1), B(4,1), C(3,3)</strong> exatamente sobre o alvo verde!</p>' +
        '</div>' +
        '<div class="vb-enigma-svg-wrap">' +
          '<svg id="sf-svg-e1" width="440" height="270" viewBox="0 0 440 270" style="max-width:100%; height:auto;">' +
            '<g id="sf-camada-e1"></g>' +
            '<text x="430" y="262" text-anchor="end" font-size="10" font-weight="700" fill="#94a3b8">Prof. Pedro Ivo Brasil</text>' +
          '</svg>' +
        '</div>' +
        '<div class="vb-enigma-ctrl">' +
          '<div style="display:flex; flex-wrap:wrap; gap:0.5rem;">' +
            '<button type="button" class="btn-arena ciano sf-e1-opt" data-m="eixoy" style="flex:1;">Reflexão no Eixo y (−x, y)</button>' +
            '<button type="button" class="btn-arena ciano sf-e1-opt" data-m="origem" style="flex:1;">Simetria na Origem (−x, −y)</button>' +
            '<button type="button" class="btn-arena ciano sf-e1-opt" data-m="eixox" style="flex:1;">Reflexão no Eixo x (x, −y)</button>' +
          '</div>' +
          '<div id="sf-e1-msg" style="font-size:0.86rem; color:#cbd5e1; margin-top:0.3rem;">Selecione uma simetria e clique em <strong>Disparar Espelho</strong>.</div>' +
          '<button id="sf-e1-confirmar" type="button" class="btn-arena esmeralda">Disparar Espelho Cartesiano →</button>' +
        '</div>' +
      '</div>';

    var base = [[2, 1], [4, 1], [3, 3]];
    var alvo = [[2, -1], [4, -1], [3, -3]];

    function desenhar() {
      var cx = 220, cy = 135, sc = 26;
      var h = '';
      for (var i = -7; i <= 7; i++) {
        var gx = cx + i * sc;
        h += '<line x1="' + gx + '" y1="12" x2="' + gx + '" y2="255" stroke="' + (i === 0 ? '#64748b' : '#1e293b') + '" stroke-width="' + (i === 0 ? 2 : 1) + '"/>';
      }
      for (var j = -4; j <= 4; j++) {
        var gy = cy - j * sc;
        h += '<line x1="25" y1="' + gy + '" x2="415" y2="' + gy + '" stroke="' + (j === 0 ? '#64748b' : '#1e293b') + '" stroke-width="' + (j === 0 ? 2 : 1) + '"/>';
      }
      var cur = base.map(function (p) {
        if (modo === 'eixox') return [p[0], -p[1]];
        if (modo === 'eixoy') return [-p[0], p[1]];
        return [-p[0], -p[1]];
      });
      function poly(pts) { return pts.map(function (p) { return (cx + p[0] * sc) + ',' + (cy - p[1] * sc); }).join(' '); }
      h += '<polygon points="' + poly(alvo) + '" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="2.2" stroke-dasharray="5 3"/>';
      h += '<polygon points="' + poly(base) + '" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.2"/>';
      h += '<polygon points="' + poly(cur) + '" fill="rgba(244,114,182,0.28)" stroke="#f472b6" stroke-width="2.4"/>';
      h += '<text x="' + (cx + 3 * sc) + '" y="' + (cy - 3.3 * sc) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#38bdf8">Original</text>';
      h += '<text x="' + (cx + 3 * sc) + '" y="' + (cy + 3.8 * sc) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#34d399">Alvo (4º Q)</text>';
      document.getElementById('sf-camada-e1').innerHTML = h;
    }

    container.querySelectorAll('.sf-e1-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-m');
        desenhar();
      });
    });
    document.getElementById('sf-e1-confirmar').addEventListener('click', function () {
      var msg = document.getElementById('sf-e1-msg');
      if (modo === 'eixox') {
        msg.innerHTML = '<strong style="color:#34d399;">✓ Cristais alinhados! (x, y) → (x, −y) expôs o escudo do Barão!</strong>';
        setTimeout(onSucesso, 650);
      } else {
        msg.innerHTML = '<strong style="color:#fbbf24;">Ainda não! Repare que o alvo mantém x positivo e inverte apenas o sinal de y.</strong>';
      }
    });
    desenhar();
  }

  function montarEnigma2(container, onSucesso) {
    // Geometria Cap. 2: Rotação de 90° anti-horário + Translação para encaixar peça
    container.innerHTML =
      '<div class="vb-enigma-box">' +
        '<div class="vb-enigma-topo">' +
          '<span class="fase-tag ciano">Enigma Visual • Geometria Cap. 2 (Transformações)</span>' +
          '<h3>Prisma Rotacional — Trave os Espelhos da Galeria</h3>' +
          '<p>Gire a peça azul em torno da origem até coincidir com o encaixe verde no <strong>2º quadrante</strong> (onde o ponto (2, 1) vai para <strong>(−1, 2)</strong>)!</p>' +
        '</div>' +
        '<div class="vb-enigma-svg-wrap">' +
          '<svg id="sf-svg-e2" width="440" height="270" viewBox="0 0 440 270" style="max-width:100%; height:auto;">' +
            '<g id="sf-camada-e2"></g>' +
            '<text x="430" y="262" text-anchor="end" font-size="10" font-weight="700" fill="#94a3b8">Prof. Pedro Ivo Brasil</text>' +
          '</svg>' +
        '</div>' +
        '<div class="vb-enigma-ctrl">' +
          '<div class="ctrl-header" style="color:#e2e8f0;"><span>Ângulo de Rotação Anti-Horária</span><span id="sf-e2-val" style="color:#38bdf8;font-weight:800;">0°</span></div>' +
          '<input type="range" id="sf-e2-rng" min="0" max="270" step="90" value="0" />' +
          '<div id="sf-e2-msg" style="font-size:0.86rem; color:#cbd5e1;">Ajuste o giro (90°, 180° ou 270°) e clique em <strong>Travar Prisma</strong>.</div>' +
          '<button id="sf-e2-confirmar" type="button" class="btn-arena esmeralda">Travar Prisma Rotacional →</button>' +
        '</div>' +
      '</div>';

    var base = [[1, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3]];
    var alvo = base.map(function (p) { return [-p[1], p[0]]; }); // 90° anti-horário
    var rng = document.getElementById('sf-e2-rng');

    function rot(p, ang) {
      if (ang === 90) return [-p[1], p[0]];
      if (ang === 180) return [-p[0], -p[1]];
      if (ang === 270) return [p[1], -p[0]];
      return p;
    }

    function desenhar() {
      var ang = parseInt(rng.value, 10);
      document.getElementById('sf-e2-val').textContent = ang + '°';
      var cx = 220, cy = 135, sc = 26;
      var h = '';
      for (var i = -7; i <= 7; i++) h += '<line x1="' + (cx + i * sc) + '" y1="12" x2="' + (cx + i * sc) + '" y2="255" stroke="' + (i === 0 ? '#64748b' : '#1e293b') + '" stroke-width="' + (i === 0 ? 2 : 1) + '"/>';
      for (var j = -4; j <= 4; j++) h += '<line x1="25" y1="' + (cy - j * sc) + '" x2="415" y2="' + (cy - j * sc) + '" stroke="' + (j === 0 ? '#64748b' : '#1e293b') + '" stroke-width="' + (j === 0 ? 2 : 1) + '"/>';
      function poly(pts) { return pts.map(function (p) { return (cx + p[0] * sc) + ',' + (cy - p[1] * sc); }).join(' '); }
      var cur = base.map(function (p) { return rot(p, ang); });
      h += '<polygon points="' + poly(alvo) + '" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="2.2" stroke-dasharray="5 3"/>';
      h += '<polygon points="' + poly(cur) + '" fill="rgba(56,189,248,0.3)" stroke="#38bdf8" stroke-width="2.4"/>';
      document.getElementById('sf-camada-e2').innerHTML = h;
    }

    rng.addEventListener('input', desenhar);
    document.getElementById('sf-e2-confirmar').addEventListener('click', function () {
      var msg = document.getElementById('sf-e2-msg');
      if (parseInt(rng.value, 10) === 90) {
        msg.innerHTML = '<strong style="color:#34d399;">✓ Prisma travado! Rotação de 90° anti-horário: (x, y) → (−y, x)!</strong>';
        setTimeout(onSucesso, 650);
      } else {
        msg.innerHTML = '<strong style="color:#fbbf24;">Ainda fora de encaixe! Tente girar 90° no sentido anti-horário.</strong>';
      }
    });
    desenhar();
  }

  function montarEnigma3(container, onSucesso) {
    // Geometria Cap. 3: Bissetriz de um ângulo de 128° -> ajustar feixe em 64°
    container.innerHTML =
      '<div class="vb-enigma-box">' +
        '<div class="vb-enigma-topo">' +
          '<span class="fase-tag ciano">Enigma Visual • Geometria Cap. 3 (Bissetriz &amp; Ângulos)</span>' +
          '<h3>Alinhador Bissetor — Mire o Núcleo da Torre</h3>' +
          '<p>Os dois holofotes externos da torre formam um ângulo total de <strong>128°</strong>. Ajuste o feixe central exatamente na <strong>bissetriz</strong> para atingir o núcleo da Fenda 3!</p>' +
        '</div>' +
        '<div class="vb-enigma-svg-wrap">' +
          '<svg id="sf-svg-e3" width="440" height="270" viewBox="0 0 440 270" style="max-width:100%; height:auto;">' +
            '<g id="sf-camada-e3"></g>' +
            '<text x="430" y="262" text-anchor="end" font-size="10" font-weight="700" fill="#94a3b8">Prof. Pedro Ivo Brasil</text>' +
          '</svg>' +
        '</div>' +
        '<div class="vb-enigma-ctrl">' +
          '<div class="ctrl-header" style="color:#e2e8f0;"><span>Ângulo do Feixe Central</span><span id="sf-e3-val" style="color:#38bdf8;font-weight:800;">40°</span></div>' +
          '<input type="range" id="sf-e3-rng" min="20" max="110" step="2" value="40" />' +
          '<div id="sf-e3-msg" style="font-size:0.86rem; color:#cbd5e1;">Calcule a metade exata de 128° e clique em <strong>Disparar Feixe</strong>.</div>' +
          '<button id="sf-e3-confirmar" type="button" class="btn-arena esmeralda">Disparar Feixe Bissetor →</button>' +
        '</div>' +
      '</div>';

    var rng = document.getElementById('sf-e3-rng');
    function desenhar() {
      var a = parseInt(rng.value, 10);
      document.getElementById('sf-e3-val').textContent = a + '°';
      var ox = 220, oy = 232, L = 185;
      var rad128 = 128 * Math.PI / 180;
      var rad64 = 64 * Math.PI / 180;
      var radCur = a * Math.PI / 180;
      var h = '';
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + L) + '" y2="' + oy + '" stroke="#94a3b8" stroke-width="2.5"/>';
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + L * Math.cos(rad128)) + '" y2="' + (oy - L * Math.sin(rad128)) + '" stroke="#94a3b8" stroke-width="2.5"/>';
      // Alvo núcleo em 64°
      var tx = ox + 155 * Math.cos(rad64), ty = oy - 155 * Math.sin(rad64);
      h += '<circle cx="' + tx + '" cy="' + ty + '" r="14" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="2.4"/>';
      // Feixe atual
      var fx = ox + L * Math.cos(radCur), fy = oy - L * Math.sin(radCur);
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + fx + '" y2="' + fy + '" stroke="' + (a === 64 ? '#34d399' : '#38bdf8') + '" stroke-width="3.2" stroke-dasharray="7 4"/>';
      h += '<circle cx="' + ox + '" cy="' + oy + '" r="6" fill="#f59e0b"/>';
      h += '<text x="' + (ox + 10) + '" y="42" font-size="12" font-weight="800" fill="#cbd5e1">Abertura total = 128° • Feixe = ' + a + '°</text>';
      document.getElementById('sf-camada-e3').innerHTML = h;
    }

    rng.addEventListener('input', desenhar);
    document.getElementById('sf-e3-confirmar').addEventListener('click', function () {
      var msg = document.getElementById('sf-e3-msg');
      if (parseInt(rng.value, 10) === 64) {
        msg.innerHTML = '<strong style="color:#34d399;">✓ Na mosca! 128° ÷ 2 = 64° — a bissetriz atingiu o núcleo da Fenda 3!</strong>';
        setTimeout(onSucesso, 650);
      } else {
        msg.innerHTML = '<strong style="color:#fbbf24;">Desalinhado! Lembre-se: a bissetriz divide 128° exatamente ao meio.</strong>';
      }
    });
    desenhar();
  }

  function montarEnigma4(container, onSucesso) {
    // Geometria Cap. 4: Retas paralelas cortadas por transversal (colaterais internos somam 180°)
    container.innerHTML =
      '<div class="vb-enigma-box">' +
        '<div class="vb-enigma-topo">' +
          '<span class="fase-tag ciano">Enigma Visual • Geometria Cap. 4 (Paralelas &amp; Transversal)</span>' +
          '<h3>Balança Quântica — Calibre o Cabo Transversal</h3>' +
          '<p>Os dois trilhos horizontais da oficina são <strong>paralelos (r ∥ s)</strong>. O ângulo superior mede <strong>56°</strong>. Ajuste o ângulo <strong>colateral interno β</strong> para destravar a ponte!</p>' +
        '</div>' +
        '<div class="vb-enigma-svg-wrap">' +
          '<svg id="sf-svg-e4" width="440" height="260" viewBox="0 0 440 260" style="max-width:100%; height:auto;">' +
            '<g id="sf-camada-e4"></g>' +
            '<text x="430" y="252" text-anchor="end" font-size="10" font-weight="700" fill="#94a3b8">Prof. Pedro Ivo Brasil</text>' +
          '</svg>' +
        '</div>' +
        '<div class="vb-enigma-ctrl">' +
          '<div class="ctrl-header" style="color:#e2e8f0;"><span>Ângulo Colateral Interno β</span><span id="sf-e4-val" style="color:#38bdf8;font-weight:800;">90°</span></div>' +
          '<input type="range" id="sf-e4-rng" min="40" max="160" step="2" value="90" />' +
          '<div id="sf-e4-msg" style="font-size:0.86rem; color:#cbd5e1;">Lembre-se: colaterais internos entre paralelas são <strong>suplementares</strong> (somam 180°).</div>' +
          '<button id="sf-e4-confirmar" type="button" class="btn-arena esmeralda">Travar Cabo Transversal →</button>' +
        '</div>' +
      '</div>';

    var rng = document.getElementById('sf-e4-rng');
    function desenhar() {
      var b = parseInt(rng.value, 10);
      document.getElementById('sf-e4-val').textContent = b + '°';
      var ok = (b === 124);
      var h = '';
      h += '<line x1="35" y1="75" x2="405" y2="75" stroke="#38bdf8" stroke-width="3"/>';
      h += '<line x1="35" y1="185" x2="405" y2="185" stroke="#38bdf8" stroke-width="3"/>';
      h += '<text x="45" y="66" font-size="12" font-weight="800" fill="#38bdf8">r</text>';
      h += '<text x="45" y="176" font-size="12" font-weight="800" fill="#38bdf8">s (r ∥ s)</text>';
      h += '<line x1="145" y1="22" x2="295" y2="238" stroke="' + (ok ? '#34d399' : '#f59e0b') + '" stroke-width="3.2"/>';
      h += '<circle cx="182" cy="75" r="5" fill="#fbbf24"/>';
      h += '<circle cx="258" cy="185" r="5" fill="#fbbf24"/>';
      h += '<text x="202" y="102" font-size="13" font-weight="800" fill="#fbbf24">α = 56°</text>';
      h += '<text x="195" y="172" font-size="13" font-weight="800" fill="' + (ok ? '#34d399' : '#f472b6') + '">β = ' + b + '°</text>';
      h += '<text x="220" y="232" text-anchor="middle" font-size="12" font-weight="800" fill="#cbd5e1">Soma atual: 56° + ' + b + '° = ' + (56 + b) + '°</text>';
      document.getElementById('sf-camada-e4').innerHTML = h;
    }

    rng.addEventListener('input', desenhar);
    document.getElementById('sf-e4-confirmar').addEventListener('click', function () {
      var msg = document.getElementById('sf-e4-msg');
      if (parseInt(rng.value, 10) === 124) {
        msg.innerHTML = '<strong style="color:#34d399;">✓ Perfeito! 56° + 124° = 180° — a Balança Quântica foi destravada!</strong>';
        setTimeout(onSucesso, 650);
      } else {
        msg.innerHTML = '<strong style="color:#fbbf24;">Ainda desalinhado! Calcule 180° − 56° para encontrar β.</strong>';
      }
    });
    desenhar();
  }

  function montarEnigma5(container, onSucesso) {
    // Geometria Cap. 6: Condição de existência de triângulos (lados 5 m, 7 m e viga c)
    var escolhido = 13;
    container.innerHTML =
      '<div class="vb-enigma-box">' +
        '<div class="vb-enigma-topo">' +
          '<span class="fase-tag ciano">Enigma Visual • Geometria Cap. 6 (Condição de Existência de Triângulos)</span>' +
          '<h3>Escala Exata — Reconstrua a Treliça da Feira</h3>' +
          '<p>A passarela da feira tem duas vigas fixas de <strong>5 m</strong> e <strong>7 m</strong>. Escolha a ÚNICA terceira viga abaixo capaz de fechar um triângulo real pela desigualdade triangular (<strong>a &lt; b + c</strong>)!</p>' +
        '</div>' +
        '<div class="vb-enigma-svg-wrap">' +
          '<svg id="sf-svg-e5" width="440" height="250" viewBox="0 0 440 250" style="max-width:100%; height:auto;">' +
            '<g id="sf-camada-e5"></g>' +
            '<text x="430" y="242" text-anchor="end" font-size="10" font-weight="700" fill="#94a3b8">Prof. Pedro Ivo Brasil</text>' +
          '</svg>' +
        '</div>' +
        '<div class="vb-enigma-ctrl">' +
          '<div style="display:flex; flex-wrap:wrap; gap:0.5rem;">' +
            '<button type="button" class="btn-arena ciano sf-e5-opt" data-v="2" style="flex:1;">Viga de 2 m</button>' +
            '<button type="button" class="btn-arena ciano sf-e5-opt" data-v="9" style="flex:1;">Viga de 9 m</button>' +
            '<button type="button" class="btn-arena ciano sf-e5-opt" data-v="12" style="flex:1;">Viga de 12 m</button>' +
            '<button type="button" class="btn-arena ciano sf-e5-opt" data-v="15" style="flex:1;">Viga de 15 m</button>' +
          '</div>' +
          '<div id="sf-e5-msg" style="font-size:0.86rem; color:#cbd5e1; margin-top:0.3rem;">Teste as vigas: a soma de dois lados precisa ser sempre MAIOR que o terceiro!</div>' +
          '<button id="sf-e5-confirmar" type="button" class="btn-arena esmeralda">Encaixar Viga na Treliça →</button>' +
        '</div>' +
      '</div>';

    function desenhar() {
      var ok = (escolhido === 9);
      var h = '';
      if (ok) {
        h += '<polygon points="100,195 325,195 190,82" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="3"/>';
        h += '<text x="212" y="216" text-anchor="middle" font-size="13" font-weight="800" fill="#34d399">Base = 9 m (5 + 7 = 12 &gt; 9 ✓)</text>';
        h += '<text x="132" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">5 m</text>';
        h += '<text x="275" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#38bdf8">7 m</text>';
      } else {
        h += '<line x1="80" y1="195" x2="360" y2="195" stroke="#f87171" stroke-width="4"/>';
        h += '<line x1="80" y1="195" x2="170" y2="120" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>';
        h += '<line x1="360" y1="195" x2="255" y2="120" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>';
        h += '<text x="220" y="95" text-anchor="middle" font-size="13" font-weight="800" fill="#fbbf24">Viga = ' + escolhido + ' m — As pontas NÃO se encontram!</text>';
        h += '<text x="220" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#f87171">Com 5 m e 7 m, o 3º lado deve estar entre 2 m e 12 m.</text>';
      }
      document.getElementById('sf-camada-e5').innerHTML = h;
    }

    container.querySelectorAll('.sf-e5-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        escolhido = parseInt(b.getAttribute('data-v'), 10);
        desenhar();
      });
    });
    document.getElementById('sf-e5-confirmar').addEventListener('click', function () {
      var msg = document.getElementById('sf-e5-msg');
      if (escolhido === 9) {
        msg.innerHTML = '<strong style="color:#34d399;">✓ Treliça fechada! 5 + 7 &gt; 9, 5 + 9 &gt; 7 e 7 + 9 &gt; 5!</strong>';
        setTimeout(onSucesso, 650);
      } else {
        msg.innerHTML = '<strong style="color:#fbbf24;">Não fecha! Como |7 − 5| = 2 e 7 + 5 = 12, a viga precisa ser estritamente maior que 2 m e menor que 12 m.</strong>';
      }
    });
    desenhar();
  }

  function montarEnigma6(container, onSucesso) {
    // Geometria Cap. 7: Polígono regular com ângulo interno = 120° -> Hexágono regular (n = 6)
    container.innerHTML =
      '<div class="vb-enigma-box">' +
        '<div class="vb-enigma-topo">' +
          '<span class="fase-tag ciano">Enigma Final • Geometria Cap. 7 (Polígonos Regulares &amp; Circunferência)</span>' +
          '<h3>Guardião do Sinal — Trave a Cúpula do Observatório</h3>' +
          '<p>A trava do Observatório exige um <strong>polígono regular</strong> inscrito na cúpula cujo <strong>ângulo interno</strong> meça exatamente <strong>120°</strong>. Ajuste o número de lados <strong>n</strong>!</p>' +
        '</div>' +
        '<div class="vb-enigma-svg-wrap">' +
          '<svg id="sf-svg-e6" width="440" height="260" viewBox="0 0 440 260" style="max-width:100%; height:auto;">' +
            '<g id="sf-camada-e6"></g>' +
            '<text x="430" y="252" text-anchor="end" font-size="10" font-weight="700" fill="#94a3b8">Prof. Pedro Ivo Brasil</text>' +
          '</svg>' +
        '</div>' +
        '<div class="vb-enigma-ctrl">' +
          '<div class="ctrl-header" style="color:#e2e8f0;"><span>Número de Lados (n)</span><span id="sf-e6-val" style="color:#38bdf8;font-weight:800;">4 lados</span></div>' +
          '<input type="range" id="sf-e6-rng" min="3" max="10" step="1" value="4" />' +
          '<div id="sf-e6-msg" style="font-size:0.86rem; color:#cbd5e1;">Fórmula do ângulo interno: <strong>a<sub>i</sub> = (n − 2) · 180° / n</strong>.</div>' +
          '<button id="sf-e6-confirmar" type="button" class="btn-arena esmeralda">Ativar Trava da Cúpula →</button>' +
        '</div>' +
      '</div>';

    var rng = document.getElementById('sf-e6-rng');
    var nomes = { 3:'Triângulo', 4:'Quadrado', 5:'Pentágono', 6:'Hexágono', 7:'Heptágono', 8:'Octógono', 9:'Eneágono', 10:'Decágono' };
    function desenhar() {
      var n = parseInt(rng.value, 10);
      var ai = ((n - 2) * 180) / n;
      var ok = (n === 6);
      document.getElementById('sf-e6-val').textContent = n + ' lados (' + nomes[n] + ')';
      var cx = 220, cy = 128, r = 82;
      var pts = [];
      for (var i = 0; i < n; i++) {
        var ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
        pts.push((cx + r * Math.cos(ang)).toFixed(1) + ',' + (cy + r * Math.sin(ang)).toFixed(1));
      }
      var h = '';
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5 4"/>';
      h += '<polygon points="' + pts.join(' ') + '" fill="' + (ok ? 'rgba(52,211,153,0.24)' : 'rgba(56,189,248,0.22)') + '" stroke="' + (ok ? '#34d399' : '#38bdf8') + '" stroke-width="3"/>';
      h += '<text x="' + cx + '" y="236" text-anchor="middle" font-size="13" font-weight="800" fill="' + (ok ? '#34d399' : '#fbbf24') + '">' + nomes[n] + ' Regular • Ângulo interno = ' + ai.toFixed(1).replace('.0', '') + '°</text>';
      document.getElementById('sf-camada-e6').innerHTML = h;
    }

    rng.addEventListener('input', desenhar);
    document.getElementById('sf-e6-confirmar').addEventListener('click', function () {
      var msg = document.getElementById('sf-e6-msg');
      if (parseInt(rng.value, 10) === 6) {
        msg.innerHTML = '<strong style="color:#34d399;">✓ Hexágono Regular travado! (6 − 2) · 180° / 6 = 120° — núcleo do Observatório exposto!</strong>';
        setTimeout(onSucesso, 650);
      } else {
        msg.innerHTML = '<strong style="color:#fbbf24;">Ainda não! Procure o polígono regular cujo ângulo interno é exatamente 120°.</strong>';
      }
    });
    desenhar();
  }

  window.CMAT_SF_ENIGMAS = {
    montar: function (fase, container, onSucesso) {
      if (fase === 1) montarEnigma1(container, onSucesso);
      else if (fase === 2) montarEnigma2(container, onSucesso);
      else if (fase === 3) montarEnigma3(container, onSucesso);
      else if (fase === 4) montarEnigma4(container, onSucesso);
      else if (fase === 5) montarEnigma5(container, onSucesso);
      else montarEnigma6(container, onSucesso);
    }
  };
})();
