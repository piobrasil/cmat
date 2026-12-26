/* =========================================================================
   CMAT 8º Ano — Laboratório: Equações e Plano Cartesiano (Mód. 114–115)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Onde a reta <strong>y = 2x + 4</strong> corta o eixo y (x = 0)?', opcoes: ['(0, 4)', '(4, 0)', '(0, 2)', '(−2, 0)'], correta: 0, explicacao: 'Fazendo x = 0: y = 4 ⇒ ponto (0, 4).' },
      { enunciado: 'Onde a reta <strong>x + y = 5</strong> corta o eixo x (y = 0)?', opcoes: ['(5, 0)', '(0, 5)', '(−5, 0)', '(1, 4)'], correta: 0, explicacao: 'Fazendo y = 0: x = 5 ⇒ ponto (5, 0).' },
      { enunciado: 'Onde a reta <strong>y = −3x + 6</strong> corta o eixo y (x = 0)?', opcoes: ['(6, 0)', '(0, 6)', '(0, −3)', '(2, 0)'], correta: 1, explicacao: 'Fazendo x = 0: y = −3 · 0 + 6 = 6 ⇒ ponto (0, 6).' },
      { enunciado: 'Qual ponto corresponde à <strong>origem</strong> do plano cartesiano?', opcoes: ['(1, 1)', '(0, 1)', '(0, 0)', '(1, 0)'], correta: 2, explicacao: 'A origem é o encontro dos eixos x e y, onde x = 0 e y = 0.' },
      { enunciado: 'Onde a reta <strong>y = x − 4</strong> corta o eixo x (y = 0)?', opcoes: ['(0, −4)', '(−4, 0)', '(0, 4)', '(4, 0)'], correta: 3, explicacao: 'Fazendo y = 0: 0 = x − 4 ⇒ x = 4 ⇒ ponto (4, 0).' }
    ],
    nivel2: [
      { enunciado: 'Qual ponto pertence à reta <strong>y = 3x − 1</strong>?', opcoes: ['(2, 5)', '(5, 2)', '(2, 7)', '(1, 3)'], correta: 0, explicacao: '3(2) − 1 = 5 ✓ ⇒ (2, 5).' },
      { enunciado: 'Em <strong>y = 2x − 6</strong>, o ponto onde a reta corta o eixo x é:', opcoes: ['(3, 0)', '(0, −6)', '(−3, 0)', '(6, 0)'], correta: 0, explicacao: '2x − 6 = 0 ⇒ x = 3 ⇒ (3, 0).' },
      { enunciado: 'Qual ponto pertence à reta <strong>y = −2x + 5</strong>?', opcoes: ['(3, 1)', '(3, −1)', '(−1, 3)', '(2, 5)'], correta: 1, explicacao: 'Para x = 3: y = −2 · 3 + 5 = −6 + 5 = −1 ⇒ ponto (3, −1).' },
      { enunciado: 'Em qual ponto a reta <strong>2x + y = 8</strong> intercepta o eixo x?', opcoes: ['(0, 8)', '(8, 0)', '(4, 0)', '(0, 4)'], correta: 2, explicacao: 'Fazendo y = 0: 2x = 8 ⇒ x = 4 ⇒ ponto (4, 0).' },
      { enunciado: 'A reta <strong>y = 3x</strong> passa sempre por qual ponto especial além de (1, 3)?', opcoes: ['(0, 3)', '(3, 0)', '(1, 0)', '(0, 0)'], correta: 3, explicacao: 'Quando q = 0, para x = 0 temos y = 3 · 0 = 0; logo a reta passa pela origem (0, 0).' }
    ],
    nivel3: [
      { enunciado: 'Quando <strong>m = 0</strong> na equação y = mx + q, o gráfico é uma reta:', opcoes: ['Horizontal paralela ao eixo x', 'Vertical paralela ao eixo y', 'Inclinada a 45°', 'Passando pela origem sempre'], correta: 0, explicacao: 'y = q constante gera uma reta horizontal!' },
      { enunciado: 'Em que ponto as retas <strong>y = x + 1</strong> e <strong>y = 5 − x</strong> se cruzam no plano cartesiano?', opcoes: ['(3, 2)', '(2, 3)', '(2, 2)', '(1, 4)'], correta: 1, explicacao: 'Igualando y: x + 1 = 5 − x ⇒ 2x = 4 ⇒ x = 2. Substituindo: y = 2 + 1 = 3 ⇒ (2, 3).' },
      { enunciado: 'Determine o valor de <strong>k</strong> para que o ponto <strong>P(k, 7)</strong> pertença à reta <strong>y = 3x − 2</strong>:', opcoes: ['k = 2', 'k = 5', 'k = 3', 'k = 4'], correta: 2, explicacao: 'Substituindo (k, 7): 7 = 3k − 2 ⇒ 3k = 9 ⇒ k = 3.' },
      { enunciado: 'Qual é a equação da reta que passa pelos pontos <strong>(0, 2)</strong> e <strong>(2, 6)</strong>?', opcoes: ['y = 2x + 2', 'y = x + 2', 'y = 3x + 2', 'y = 2x − 2'], correta: 0, explicacao: 'De (0, 2), temos q = 2. Inclinação: m = (6 − 2) ÷ (2 − 0) = 2 ⇒ y = 2x + 2.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ep');
    if (!svg) return;
    iniciado = true;

    var rngM = document.getElementById('rng-ep-m'), rngQ = document.getElementById('rng-ep-q');
    var valM = document.getElementById('val-ep-m'), valQ = document.getElementById('val-ep-q');
    var elRes = document.getElementById('ep-res'), camada = document.getElementById('camada-ep-dinamica');
    function desenhar() {
      var m = parseInt(rngM.value, 10), q = parseInt(rngQ.value, 10);
      valM.textContent = m; valQ.textContent = q;
      var eq = 'y = ' + (m === 0 ? String(q) : (m === 1 ? 'x' : (m === -1 ? '−x' : m + 'x')) + (q === 0 ? '' : (q > 0 ? ' + ' + q : ' − ' + Math.abs(q))));
      var rx = m !== 0 ? (-q / m) : null;
      var rxTxt = rx !== null ? '(' + (Number.isInteger(rx) ? rx : rx.toFixed(1).replace('.', ',')) + ', 0)' : 'não corta';
      elRes.innerHTML = '<strong>' + eq + '</strong> • Eixo y: (0, ' + q + ') • Eixo x: ' + rxTxt;

      var cx = 220, cy = 140, sc = 22;
      var h = '<rect x="44" y="14" width="352" height="238" fill="#ffffff" stroke="#cbd5e1"/>';
      for (var gx = -7; gx <= 7; gx++) {
        var px = cx + gx * sc;
        h += '<line x1="' + px + '" y1="14" x2="' + px + '" y2="252" stroke="#e2e8f0" stroke-width="1"/>';
        if (gx !== 0 && gx % 2 === 0) h += '<text x="' + px + '" y="' + (cy + 13) + '" text-anchor="middle" font-size="9.5" fill="#475569">' + gx + '</text>';
      }
      for (var gy = -5; gy <= 5; gy++) {
        var py = cy - gy * sc;
        h += '<line x1="44" y1="' + py + '" x2="396" y2="' + py + '" stroke="#e2e8f0" stroke-width="1"/>';
        if (gy !== 0 && gy % 2 === 0) h += '<text x="' + (cx - 6) + '" y="' + (py + 3) + '" text-anchor="end" font-size="9.5" fill="#475569">' + gy + '</text>';
      }
      h += '<line x1="44" y1="' + cy + '" x2="396" y2="' + cy + '" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<line x1="' + cx + '" y1="14" x2="' + cx + '" y2="252" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<text x="390" y="' + (cy - 5) + '" font-size="11" font-weight="800" fill="#0f172a">x</text>';
      h += '<text x="' + (cx + 6) + '" y="26" font-size="11" font-weight="800" fill="#0f172a">y</text>';

      var pts = [];
      for (var t = -7.5; t <= 7.5; t += 0.25) {
        var yt = m * t + q, px2 = cx + t * sc, py2 = cy - yt * sc;
        if (py2 >= 16 && py2 <= 250) pts.push(px2.toFixed(1) + ',' + py2.toFixed(1));
      }
      if (pts.length > 1) h += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2.8"/>';
      h += '<circle cx="' + cx + '" cy="' + (cy - q * sc) + '" r="5.5" fill="#7c3aed" stroke="#fff" stroke-width="1.8"/>';
      if (rx !== null && Math.abs(rx) <= 7.5) {
        h += '<circle cx="' + (cx + rx * sc).toFixed(1) + '" cy="' + cy + '" r="5.5" fill="#16a34a" stroke="#fff" stroke-width="1.8"/>';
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
            idAtividade: 'lab-8ef-l06-mod-114-115',
            titulo: 'Desafio: Equações e Plano Cartesiano',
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
