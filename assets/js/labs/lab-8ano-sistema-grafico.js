/* =========================================================================
   CMAT 8º Ano — Laboratório: Resolução Gráfica de Sistemas (Mód. 116–117)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Quando duas retas são <strong>concorrentes</strong> (cruzam-se em 1 ponto), o sistema é:', opcoes: ['SPD (solução única)', 'SI (sem solução)', 'SPI (infinitas soluções)', 'Nulo'], correta: 0, explicacao: 'O ponto de cruzamento é a única solução do sistema (SPD).' },
      { enunciado: 'Qual é o ponto de interseção das retas <strong>y = x + 1</strong> e <strong>y = −x + 5</strong>?', opcoes: ['(2, 3)', '(3, 2)', '(1, 4)', '(4, 1)'], correta: 0, explicacao: 'x + 1 = −x + 5 ⇒ x = 2 e y = 3.' },
      { enunciado: 'Quando duas retas são <strong>paralelas distintas</strong> no plano cartesiano, como se classifica o sistema?', opcoes: ['SI (sem solução)', 'SPD (solução única)', 'SPI (infinitas soluções)', 'Nulo'], correta: 0, explicacao: 'Retas paralelas distintas não têm ponto em comum, portanto o sistema é impossível (S = ∅).' },
      { enunciado: 'Onde a reta <strong>y = 2x − 4</strong> corta o <strong>eixo y</strong>?', opcoes: ['(0, −4)', '(−4, 0)', '(0, 2)', '(2, 0)'], correta: 0, explicacao: 'No eixo y, temos x = 0 ⇒ y = 2 · 0 − 4 = −4.' },
      { enunciado: 'Qual par ordenado pertence à reta <strong>y = x + 3</strong>?', opcoes: ['(2, 5)', '(5, 2)', '(2, 1)', '(0, 2)'], correta: 0, explicacao: 'Para x = 2, temos y = 2 + 3 = 5; logo (2, 5) está na reta.' }
    ],
    nivel2: [
      { enunciado: 'As retas <strong>y = x + 1</strong> e <strong>y = x + 4</strong> são paralelas distintas. O sistema é:', opcoes: ['SI (Impossível, S = ∅)', 'SPD', 'SPI', 'S = {(1, 4)}'], correta: 0, explicacao: 'Retas paralelas distintas nunca se cruzam ⇒ S = ∅.' },
      { enunciado: 'Se duas equações representam a <strong>mesma reta</strong> (coincidentes), o sistema é:', opcoes: ['SPI (infinitas soluções)', 'SI (impossível)', 'SPD (solução única)', 'Inexistente'], correta: 0, explicacao: 'Todos os pontos da reta satisfazem ambas as equações (SPI).' },
      { enunciado: 'O sistema <strong>{ y = 2x + 1 ; 2y − 4x = 2 }</strong> corresponde graficamente a retas:', opcoes: ['Coincidentes (SPI)', 'Paralelas distintas (SI)', 'Concorrentes (SPD)', 'Perpendiculares'], correta: 0, explicacao: 'Dividindo a 2ª equação por 2, obtemos y − 2x = 1 ⇒ y = 2x + 1, a mesma reta da 1ª equação.' },
      { enunciado: 'As retas <strong>y = 3x − 2</strong> e <strong>y = 3x + 5</strong> têm a mesma inclinação (3) e termos independentes diferentes. Logo, elas são:', opcoes: ['Paralelas distintas (SI)', 'Coincidentes (SPI)', 'Concorrentes em (3, 5)', 'Concorrentes na origem'], correta: 0, explicacao: 'Mesma inclinação e pontos diferentes no eixo y significam retas paralelas distintas ⇒ S = ∅.' },
      { enunciado: 'Qual é o ponto de interseção das retas <strong>y = 3x − 4</strong> e <strong>y = −x + 4</strong>?', opcoes: ['(2, 2)', '(2, 4)', '(4, 2)', '(1, 3)'], correta: 0, explicacao: '3x − 4 = −x + 4 ⇒ 4x = 8 ⇒ x = 2; logo y = −2 + 4 = 2.' }
    ],
    nivel3: [
      { enunciado: 'Qual é a interseção das retas <strong>y = 2x − 1</strong> e <strong>y = x + 2</strong>?', opcoes: ['(3, 5)', '(2, 3)', '(5, 3)', '(1, 3)'], correta: 0, explicacao: '2x − 1 = x + 2 ⇒ x = 3 e y = 5.' },
      { enunciado: 'As retas <strong>y = x + 2</strong> e <strong>y = −x + 6</strong> cruzam-se em P e cortam o eixo x em A e B. Qual é a área do triângulo <strong>PAB</strong>?', opcoes: ['16', '8', '12', '24'], correta: 0, explicacao: 'Interseção P: x + 2 = −x + 6 ⇒ x = 2, y = 4 ⇒ P(2, 4). Raízes no eixo x: A(−2, 0) e B(6, 0), base = 6 − (−2) = 8 e altura = 4. Área = (8 · 4) ÷ 2 = 16.' },
      { enunciado: 'Para que valor de <strong>k</strong> o sistema <strong>{ 2x − y = 4 ; 4x − 2y = k }</strong> representa duas retas <strong>coincidentes (SPI)</strong>?', opcoes: ['k = 4', 'k = 2', 'k = 8', 'k = −8'], correta: 2, explicacao: 'A 2ª equação tem os coeficientes de x e y iguais ao dobro da 1ª (4 = 2·2 e −2 = 2·(−1)). Para ser a mesma reta, o termo independente também deve dobrar: k = 2 · 4 = 8.' },
      { enunciado: 'As retas <strong>y = 2x</strong> e <strong>y = −x + 6</strong> cruzam-se no ponto P e cortam o <strong>eixo y</strong> em A e B. Qual é a área do triângulo <strong>PAB</strong>?', opcoes: ['6', '9', '12', '4'], correta: 0, explicacao: 'Interseção P: 2x = −x + 6 ⇒ x = 2, y = 4 ⇒ P(2, 4). No eixo y (x = 0): A(0, 0) e B(0, 6), base = 6 e altura = xₚ = 2. Área = (6 · 2) ÷ 2 = 6.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-sg');
    if (!svg) return;
    iniciado = true;

    var rngM = document.getElementById('rng-sg-m'), rngQ = document.getElementById('rng-sg-q');
    var valM = document.getElementById('val-sg-m'), valQ = document.getElementById('val-sg-q');
    var elRes = document.getElementById('sg-res'), camada = document.getElementById('camada-sg-dinamica');
    function desenhar() {
      var m2 = parseInt(rngM.value, 10), q2 = parseInt(rngQ.value, 10);
      valM.textContent = m2; valQ.textContent = q2;
      var cx = 220, cy = 152, sc = 22;
      var h = '<rect x="44" y="14" width="352" height="238" fill="#ffffff" stroke="#cbd5e1"/>';
      for (var gx = -7; gx <= 7; gx++) {
        var px = cx + gx * sc;
        h += '<line x1="' + px + '" y1="14" x2="' + px + '" y2="252" stroke="#e2e8f0" stroke-width="1"/>';
        if (gx !== 0 && gx % 2 === 0) h += '<text x="' + px + '" y="' + (cy + 13) + '" text-anchor="middle" font-size="9.5" fill="#475569">' + gx + '</text>';
      }
      for (var gy = -4; gy <= 6; gy++) {
        var py = cy - gy * sc;
        h += '<line x1="44" y1="' + py + '" x2="396" y2="' + py + '" stroke="#e2e8f0" stroke-width="1"/>';
        if (gy !== 0 && gy % 2 === 0) h += '<text x="' + (cx - 6) + '" y="' + (py + 3) + '" text-anchor="end" font-size="9.5" fill="#475569">' + gy + '</text>';
      }
      h += '<line x1="44" y1="' + cy + '" x2="396" y2="' + cy + '" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<line x1="' + cx + '" y1="14" x2="' + cx + '" y2="252" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<text x="390" y="' + (cy - 5) + '" font-size="11" font-weight="800" fill="#0f172a">x</text>';
      h += '<text x="' + (cx + 6) + '" y="26" font-size="11" font-weight="800" fill="#0f172a">y</text>';

      function plotLine(m, q, cor, dash) {
        var pts = [];
        for (var t = -7.5; t <= 7.5; t += 0.25) {
          var yt = m * t + q, px2 = cx + t * sc, py2 = cy - yt * sc;
          if (py2 >= 16 && py2 <= 250) pts.push(px2.toFixed(1) + ',' + py2.toFixed(1));
        }
        if (pts.length > 1) h += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + cor + '" stroke-width="2.8"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
      }
      plotLine(1, 1, '#2563eb', '');
      plotLine(m2, q2, '#7c3aed', m2 === 1 && q2 === 1 ? '6 4' : '');

      if (m2 === 1 && q2 === 1) {
        elRes.innerHTML = '<span style="color:#d97706;">SPI — Retas Coincidentes</span> (infinitas soluções!)';
      } else if (m2 === 1) {
        elRes.innerHTML = '<span style="color:#dc2626;">SI — Retas Paralelas Distintas</span> (S = ∅)';
      } else {
        var xi = (q2 - 1) / (1 - m2), yi = xi + 1;
        var fmt = function (v) { return Number.isInteger(v) ? String(v) : v.toFixed(1).replace('.', ','); };
        elRes.innerHTML = '<span style="color:#16a34a;">SPD — Concorrentes em P(' + fmt(xi) + ', ' + fmt(yi) + ')</span>';
        var ipx = cx + xi * sc, ipy = cy - yi * sc;
        if (ipx >= 46 && ipx <= 394 && ipy >= 18 && ipy <= 248) {
          h += '<circle cx="' + ipx.toFixed(1) + '" cy="' + ipy.toFixed(1) + '" r="6.5" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
          h += '<text x="' + Math.min(336, ipx + 10).toFixed(1) + '" y="' + Math.max(32, ipy - 8).toFixed(1) + '" font-size="11.5" font-weight="800" fill="#15803d">P(' + fmt(xi) + ', ' + fmt(yi) + ')</text>';
        }
      }
      camada.innerHTML = h;
    }
    [rngM, rngQ].forEach(function (e) { e.addEventListener('input', desenhar); });

    var btnsModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pExp.style.display = (modo === 'explorar') ? 'block' : 'none';
        pDes.style.display = (modo === 'desafio') ? 'block' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'lab-desafio-box',
            top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l06-mod-116-117',
            titulo: 'Desafio: Resolução Gráfica',
            banco: BANCO
          });
        }
      });
    });

    desenhar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  document.addEventListener('cmat:tabchange', function (ev) {
    if (ev.detail && ev.detail.aba === 'lab') iniciar();
  });
})();
