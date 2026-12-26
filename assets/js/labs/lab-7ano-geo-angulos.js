/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Ângulos, Bissetriz, Congruência e OPV
   Livro 3 • Mundos conectados • Geometria • Cap. 3 (Mód. 10–13)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Um ângulo de <strong>68°</strong> é classificado como:', opcoes: ['Agudo (0° < α < 90°)', 'Reto (90°)', 'Obtuso (90° < α < 180°)', 'Raso (180°)'], correta: 0, explicacao: 'Todo ângulo entre 0° e 90° é agudo.' },
      { enunciado: 'A <strong>bissetriz</strong> de um ângulo de <strong>124°</strong> o divide em dois ângulos congruentes de:', opcoes: ['62°', '64°', '248°', '56°'], correta: 0, explicacao: '124° ÷ 2 = 62°.' },
      { enunciado: 'Dois ângulos <strong>opostos pelo vértice (OPV)</strong> são sempre:', opcoes: ['Congruentes (têm a mesma medida)', 'Complementares', 'Retos', 'Nulos'], correta: 0, explicacao: 'Ângulos OPV possuem exatamente a mesma medida.' },
      { enunciado: 'Dois ângulos são <strong>adjacentes</strong> quando são consecutivos e:', opcoes: ['Não possuem pontos internos em comum', 'Somam sempre 90°', 'Têm vértices diferentes', 'São sempre obtusos'], correta: 0, explicacao: 'Adjacentes compartilham vértice e um lado comum, sem sobreposição interna.' },
      { enunciado: 'Um ângulo de <strong>135°</strong> é classificado como:', opcoes: ['Obtuso (90° < α < 180°)', 'Agudo (0° < α < 90°)', 'Reto (90°)', 'Raso (180°)'], correta: 0, explicacao: 'Ângulos maiores que 90° e menores que 180° são obtusos.' }
    ],
    nivel2: [
      { enunciado: 'Se duas retas se cruzam formando um ângulo de <strong>52°</strong>, qual é a medida do seu ângulo <strong>adjacente suplementar</strong>?', opcoes: ['128°', '38°', '52°', '138°'], correta: 0, explicacao: '180° − 52° = 128°.' },
      { enunciado: 'Se <strong>OP</strong> é bissetriz de AÔB e m(AÔP) = <strong>2x + 10°</strong> e m(PÔB) = <strong>3x − 15°</strong>, quanto vale <strong>x</strong>?', opcoes: ['25°', '15°', '5°', '30°'], correta: 0, explicacao: '2x + 10 = 3x − 15 ⇒ x = 25°.' },
      { enunciado: 'Dois ângulos OPV medem <strong>4x − 10°</strong> e <strong>2x + 30°</strong>. Qual é a medida de cada um desses ângulos?', opcoes: ['70°', '20°', '50°', '110°'], correta: 0, explicacao: '4x − 10 = 2x + 30 ⇒ 2x = 40 ⇒ x = 20°. Logo 2(20°) + 30° = 70°.' },
      { enunciado: 'Para transportar (construir) um ângulo congruente com compasso, precisamos traçar:', opcoes: ['Arcos de mesma abertura e transferir a medida da corda', 'Apenas uma reta perpendicular', 'Um transferidor digital', 'Três mediatrizes'], correta: 0, explicacao: 'A abertura do compasso preserva o raio e a corda determina exatamente a mesma abertura angular.' },
      { enunciado: 'Dois ângulos OPV medem <strong>3x + 20°</strong> e <strong>5x − 16°</strong>. Quanto vale <strong>x</strong>?', opcoes: ['18°', '12°', '20°', '36°'], correta: 0, explicacao: '3x + 20 = 5x − 16 ⇒ 2x = 36 ⇒ x = 18°.' }
    ],
    nivel3: [
      { enunciado: 'As bissetrizes de dois ângulos <strong>adjacentes suplementares</strong> (que somam 180°) formam sempre um ângulo de:', opcoes: ['90° (reto)', '45°', '180°', '60°'], correta: 0, explicacao: 'α/2 + β/2 = (α + β)/2 = 180°/2 = 90°.' },
      { enunciado: 'Dois ângulos adjacentes somam <strong>110°</strong>. Se um mede <strong>30° a mais</strong> que o outro, quais são suas medidas?', opcoes: ['70° e 40°', '80° e 30°', '65° e 45°', '60° e 50°'], correta: 0, explicacao: 'x + (x + 30°) = 110° ⇒ 2x = 80° ⇒ x = 40° e x + 30° = 70°.' },
      { enunciado: 'Em um ângulo raso (180°), traçam-se duas semirretas formando três ângulos adjacentes: <strong>x</strong>, <strong>2x + 10°</strong> e <strong>x + 30°</strong>. Qual é a medida do <strong>maior</strong> deles?', opcoes: ['80°', '35°', '65°', '70°'], correta: 0, explicacao: 'x + (2x + 10) + (x + 30) = 180 ⇒ 4x + 40 = 180 ⇒ 4x = 140 ⇒ x = 35°. Os ângulos são 35°, 80° e 65°; o maior mede 80°.' },
      { enunciado: 'Se <strong>OM</strong> é bissetriz de AÔB e <strong>ON</strong> é bissetriz de AÔM, com m(AÔB) = <strong>128°</strong>, quanto mede <strong>NÔB</strong>?', opcoes: ['96°', '64°', '32°', '112°'], correta: 0, explicacao: 'm(AÔM) = m(MÔB) = 64°; m(AÔN) = m(NÔM) = 32°; logo m(NÔB) = 32° + 64° = 96°.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'bissetriz';
    var rngAng = document.getElementById('rng-ang-a');
    var valAng = document.getElementById('val-ang-a');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');
    var tools = window.CMAT_DEMO && window.CMAT_DEMO.tools;
    var gTools = tools ? tools.camada(svg, 'cmat-tools-7ano-ang') : null;
    var toggleTools = tools ? tools.criarToggle(document.getElementById('painel-lab-explorar'), desenhar, {
      titulo: 'Compasso, régua e transferidor',
      dicaInativo: 'Dica: ative para ver as ferramentas acompanhando o ângulo em tempo real!'
    }) : null;

    function classificar(a) {
      if (a === 0) return 'Nulo';
      if (a < 90) return 'Agudo';
      if (a === 90) return 'Reto';
      if (a < 180) return 'Obtuso';
      return 'Raso';
    }

    function desenhar() {
      var ang = parseInt(rngAng.value, 10);
      valAng.textContent = ang + '°';

      var h = '';
      for (var gx = 20; gx <= 420; gx += 20) h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      for (var gy = 20; gy <= 275; gy += 25) h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';

      if (modo === 'compasso') {
        // Transporte de ângulo congruente com compasso (2 ângulos lado a lado com arco r e corda verde)
        var rC = 72, radC = ang * Math.PI / 180;
        var o1x = 44, o1y = 224, o2x = 248, o2y = 224, Lc = 135;
        h += '<text x="220" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">TRANSPORTE DE ÂNGULO CONGRUENTE COM COMPASSO (AÔB ≅ CÔ\'D)</text>';
        [[o1x, o1y, 'O', '#2563eb', 'Original'], [o2x, o2y, 'O\'', '#16a34a', 'Cópia (≅)']].forEach(function (cfg) {
          var ox2 = cfg[0], oy2 = cfg[1];
          var px = ox2 + rC, py = oy2;
          var qx = ox2 + rC * Math.cos(radC), qy = oy2 - rC * Math.sin(radC);
          h += '<line x1="' + ox2 + '" y1="' + oy2 + '" x2="' + (ox2 + Lc) + '" y2="' + oy2 + '" stroke="#0f172a" stroke-width="2.4"/>';
          h += '<line x1="' + ox2 + '" y1="' + oy2 + '" x2="' + (ox2 + Lc * Math.cos(radC)) + '" y2="' + (oy2 - Lc * Math.sin(radC)) + '" stroke="' + cfg[3] + '" stroke-width="2.6"/>';
          h += '<path d="M ' + px + ' ' + py + ' A ' + rC + ' ' + rC + ' 0 0 0 ' + qx + ' ' + qy + '" fill="none" stroke="' + cfg[3] + '" stroke-width="2"/>';
          h += '<line x1="' + px + '" y1="' + py + '" x2="' + qx + '" y2="' + qy + '" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>';
          h += '<circle cx="' + ox2 + '" cy="' + oy2 + '" r="4.5" fill="#0f172a"/>';
          h += '<text x="' + (ox2 + 44) + '" y="' + (oy2 + 24) + '" font-size="11.5" font-weight="800" fill="' + cfg[3] + '">' + cfg[4] + ': ' + ang + '°</text>';
        });
        elTel1.innerHTML = '<strong>Ângulo original e cópia:</strong> ambos medem <strong style="color:#16a34a;">' + ang + '°</strong> (congruentes!)';
        elTel2.innerHTML = '<strong>Passo do compasso:</strong> mesmo raio r + mesma corda vermelha garantem abertura idêntica.';
        elTel3.innerHTML = '<strong>Classificação:</strong> ' + classificar(ang) + '.';
      } else if (modo === 'opv') {
        var cx = 220, cy = 155, R = 140;
        var rad = ang * Math.PI / 180;
        var dx = R * Math.cos(rad), dy = R * Math.sin(rad);
        h += '<line x1="' + (cx - R) + '" y1="' + cy + '" x2="' + (cx + R) + '" y2="' + cy + '" stroke="#0f172a" stroke-width="2.6"/>';
        h += '<line x1="' + (cx - dx) + '" y1="' + (cy + dy) + '" x2="' + (cx + dx) + '" y2="' + (cy - dy) + '" stroke="#2563eb" stroke-width="2.6"/>';
        h += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#dc2626"/>';

        var sup = 180 - ang;
        h += '<text x="' + (cx + 58) + '" y="' + (cy - 22) + '" font-size="14" font-weight="800" fill="#16a34a">' + ang + '°</text>';
        h += '<text x="' + (cx - 78) + '" y="' + (cy + 32) + '" font-size="14" font-weight="800" fill="#16a34a">' + ang + '° (OPV)</text>';
        h += '<text x="' + (cx - 64) + '" y="' + (cy - 28) + '" font-size="13" font-weight="700" fill="#7c3aed">' + sup + '°</text>';
        h += '<text x="' + (cx + 42) + '" y="' + (cy + 34) + '" font-size="13" font-weight="700" fill="#7c3aed">' + sup + '°</text>';

        elTel1.innerHTML = '<strong>Ângulos OPV (verdes):</strong> ambos medem <strong style="color:#16a34a;">' + ang + '°</strong> (congruentes!)';
        elTel2.innerHTML = '<strong>Adjacentes suplementares (roxos):</strong> ambos medem <strong style="color:#7c3aed;">' + sup + '°</strong>';
        elTel3.innerHTML = '<strong>Conferência:</strong> ' + ang + '° + ' + sup + '° = 180° (meia volta).';
      } else {
        var ox = 110, oy = 235, L = 210;
        var radA = ang * Math.PI / 180;
        var radB = (ang / 2) * Math.PI / 180;
        var ax = ox + L, ay = oy;
        var bx = ox + L * Math.cos(radA), by = oy - L * Math.sin(radA);

        // Transferidor semicircular suave
        h += '<path d="M ' + (ox + 95) + ' ' + oy + ' A 95 95 0 0 0 ' + (ox - 95) + ' ' + oy + '" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3"/>';
        // Semirretas OA e OB
        h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ax + '" y2="' + ay + '" stroke="#0f172a" stroke-width="2.8"/>';
        h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + bx + '" y2="' + by + '" stroke="#2563eb" stroke-width="2.8"/>';
        // Arco do ângulo
        var rArc = 58;
        var ex = ox + rArc * Math.cos(radA), ey = oy - rArc * Math.sin(radA);
        h += '<path d="M ' + (ox + rArc) + ' ' + oy + ' A ' + rArc + ' ' + rArc + ' 0 0 0 ' + ex + ' ' + ey + '" fill="none" stroke="#2563eb" stroke-width="2.4"/>';

        if (modo === 'bissetriz') {
          var mx = ox + (L - 15) * Math.cos(radB), my = oy - (L - 15) * Math.sin(radB);
          h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + mx + '" y2="' + my + '" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="6 4"/>';
          h += '<text x="' + (ox + 128 * Math.cos(radB)) + '" y="' + (oy - 128 * Math.sin(radB) - 6) + '" font-size="12" font-weight="800" fill="#15803d">Bissetriz (' + (ang / 2).toFixed(1).replace('.0', '').replace('.', ',') + '° + ' + (ang / 2).toFixed(1).replace('.0', '').replace('.', ',') + '°)</text>';
        }
        h += '<circle cx="' + ox + '" cy="' + oy + '" r="5" fill="#dc2626"/>';
        h += '<text x="' + (ox - 14) + '" y="' + (oy + 18) + '" font-size="12" font-weight="800" fill="#0f172a">O</text>';
        h += '<text x="' + (ox + 72 * Math.cos(radA / 2)) + '" y="' + (oy - 72 * Math.sin(radA / 2)) + '" font-size="14" font-weight="800" fill="#1d4ed8">' + ang + '°</text>';

        elTel1.innerHTML = '<strong>Medida do ângulo:</strong> <strong style="color:#1d4ed8;">' + ang + '°</strong> (' + classificar(ang) + ')';
        elTel2.innerHTML = '<strong>Bissetriz divide em:</strong> dois ângulos congruentes de <strong style="color:#16a34a;">' + (ang / 2).toFixed(1).replace('.0', '').replace('.', ',') + '°</strong>';
        elTel3.innerHTML = '<strong>Suplemento adjacente:</strong> 180° − ' + ang + '° = ' + (180 - ang) + '°';
      }

      camada.innerHTML = h;

      if (gTools) {
        while (gTools.firstChild) gTools.removeChild(gTools.firstChild);
        if (toggleTools && toggleTools.isAtivo()) {
          if (modo === 'compasso') {
            var trC = 72, tRadC = ang * Math.PI / 180;
            var to2x = 248, to2y = 224;
            var tPx = to2x + trC, tPy = to2y;
            var tQx = to2x + trC * Math.cos(tRadC), tQy = to2y - trC * Math.sin(tRadC);
            tools.regua(gTools, to2x, to2y, to2x + 135, to2y, { side: 1, margin: 10, graduada: false, width: 16, opacity: 0.72 });
            tools.compasso(gTools, tPx, tPy, tQx, tQy, { cor: '#dc2626', legLen: 88, opacity: 0.94 });
          } else if (modo === 'opv') {
            tools.transferidor(gTools, 220, 155, 84, 0, { opacity: 0.66 });
          } else {
            var tox = 110, toy = 235, tL = 210, tRadB = (ang / 2) * Math.PI / 180;
            tools.transferidor(gTools, tox, toy, 92, 0, { opacity: 0.62 });
            if (modo === 'bissetriz') {
              var tmx = tox + (tL - 15) * Math.cos(tRadB), tmy = toy - (tL - 15) * Math.sin(tRadB);
              tools.regua(gTools, tox, toy, tmx, tmy, { side: 1, margin: 10, graduada: false, width: 17, opacity: 0.78 });
              tools.lapis(gTools, tmx, tmy, { cor: '#16a34a', angleDeg: -38, opacity: 0.92 });
            }
          }
        }
      }
    }

    document.querySelectorAll('.btn-cena-ang').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-cena-ang').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        desenhar();
      });
    });

    rngAng.addEventListener('input', desenhar);
    desenhar();

    var botoesModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    botoesModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        botoesModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        if (pExp) pExp.style.display = (m === 'explorar') ? '' : 'none';
        if (pDes) pDes.style.display = (m === 'desafio') ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-geo-angulos', titulo: 'Desafio: Ângulos, Bissetriz e OPV', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
