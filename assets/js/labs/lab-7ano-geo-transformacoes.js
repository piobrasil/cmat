/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Translação, Rotação e Reflexão no Plano
   Livro 2 • Diversidade em foco • Geometria • Cap. 2 (Mód. 6–9)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'O ponto <strong>A(2, 1)</strong> sofre uma <strong>translação</strong> de vetor <strong>(+3, −2)</strong>. Quais são as novas coordenadas?', opcoes: ['(5, −1)', '(−1, 3)', '(6, −2)', '(5, 3)'], correta: 0, explicacao: '(2 + 3, 1 − 2) = (5, −1).' },
      { enunciado: 'Qual isometria apenas <strong>desliza</strong> a figura sem girar nem espelhar?', opcoes: ['Translação', 'Rotação', 'Reflexão', 'Ampliação'], correta: 0, explicacao: 'A translação desloca todos os pontos pelo mesmo vetor, preservando orientação e tamanho.' },
      { enunciado: 'Ao girar o ponto <strong>(3, 1)</strong> em <strong>180°</strong> em torno da origem, onde ele chega?', opcoes: ['(−3, −1)', '(−1, 3)', '(3, −1)', '(1, −3)'], correta: 0, explicacao: 'Rotação de 180° na origem leva (x, y) em (−x, −y).' },
      { enunciado: 'Translação, rotação e reflexão preservam distâncias e ângulos. Por isso são chamadas de:', opcoes: ['Isometrias', 'Homotetias', 'Distorções', 'Projeções'], correta: 0, explicacao: 'Isometrias preservam exatamente forma e tamanho (figuras congruentes).' },
      { enunciado: 'O ponto <strong>B(−1, 4)</strong> sofre uma <strong>translação</strong> de vetor <strong>(+5, −3)</strong>. Qual é sua nova posição?', opcoes: ['(4, 1)', '(−6, 7)', '(4, 7)', '(−5, −12)'], correta: 0, explicacao: '(−1 + 5, 4 − 3) = (4, 1).' }
    ],
    nivel2: [
      { enunciado: 'O ponto <strong>(2, 4)</strong> gira <strong>90° no sentido anti-horário</strong> em torno da origem. Qual é a imagem?', opcoes: ['(−4, 2)', '(4, −2)', '(−2, −4)', '(2, −4)'], correta: 0, explicacao: 'Rotação de +90° (anti-horário): (x, y) → (−y, x) ⇒ (−4, 2).' },
      { enunciado: 'O ponto <strong>(2, 4)</strong> gira <strong>90° no sentido horário</strong> em torno da origem. Qual é a imagem?', opcoes: ['(4, −2)', '(−4, 2)', '(−2, 4)', '(−2, −4)'], correta: 0, explicacao: 'Rotação de −90° (horário): (x, y) → (y, −x) ⇒ (4, −2).' },
      { enunciado: 'Qual é a imagem de <strong>P(1, 3)</strong> após reflexão no eixo y seguida de translação (+2, 0)?', opcoes: ['(1, 3)', '(3, 3)', '(−3, 3)', '(1, −3)'], correta: 0, explicacao: '(1,3) → reflexão Oy: (−1,3) → translação (+2,0): (−1+2, 3) = (1, 3)!' },
      { enunciado: 'Um relógio analógico vai das 12h às 3h. O ponteiro das horas realizou uma rotação de:', opcoes: ['90° no sentido horário', '90° no sentido anti-horário', '180°', '60°'], correta: 0, explicacao: 'Um quarto de volta completa (360° ÷ 4) = 90° no sentido horário.' },
      { enunciado: 'Qual é a imagem de <strong>Q(3, −2)</strong> após uma rotação de <strong>90° no sentido anti-horário</strong> em torno da origem?', opcoes: ['(2, 3)', '(−2, −3)', '(−3, 2)', '(3, 2)'], correta: 0, explicacao: 'Rotação de +90° (anti-horário): (x, y) → (−y, x) ⇒ (−(−2), 3) = (2, 3).' }
    ],
    nivel3: [
      { enunciado: 'Duas translações sucessivas por <strong>(+4, −1)</strong> e <strong>(−2, +5)</strong> equivalem a uma única translação por:', opcoes: ['(+2, +4)', '(+6, +4)', '(+2, −6)', '(−8, −5)'], correta: 0, explicacao: 'Somamos os vetores: (4−2, −1+5) = (+2, +4).' },
      { enunciado: 'Qual transformação leva o ponto <strong>(x, y)</strong> no ponto <strong>(y, x)</strong>?', opcoes: ['Reflexão na bissetriz y = x', 'Rotação de 90°', 'Reflexão no eixo x', 'Translação'], correta: 0, explicacao: 'Espelhar na reta diagonal y = x troca as coordenadas x e y.' },
      { enunciado: 'O ponto <strong>A(4, 1)</strong> sofre reflexão no <strong>eixo x</strong>, seguida de rotação de <strong>180°</strong> na origem. Quais são as coordenadas finais?', opcoes: ['(−4, 1)', '(−4, −1)', '(4, 1)', '(1, −4)'], correta: 0, explicacao: '(4, 1) → reflexão no eixo x: (4, −1) → rotação de 180°: (−4, 1).' },
      { enunciado: 'Uma translação levou o vértice <strong>P(−2, 5)</strong> ao ponto <strong>P\'(3, 1)</strong>. Para onde ela levará o vértice <strong>Q(1, 2)</strong>?', opcoes: ['(6, −2)', '(−4, 6)', '(4, −2)', '(6, 6)'], correta: 0, explicacao: 'Vetor: (3 − (−2), 1 − 5) = (+5, −4). Aplicando em Q: (1 + 5, 2 − 4) = (6, −2).' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'trans';
    var rngDx = document.getElementById('rng-tr-dx');
    var rngDy = document.getElementById('rng-tr-dy');
    var rngAng = document.getElementById('rng-tr-ang');
    var valDx = document.getElementById('val-tr-dx');
    var valDy = document.getElementById('val-tr-dy');
    var valAng = document.getElementById('val-tr-ang');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    var base = [[1, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3]]; // Peça em "L" assimétrica

    function transf(p, dx, dy, ang) {
      var x = p[0], y = p[1];
      if (modo === 'trans') return [x + dx, y + dy];
      if (modo === 'rot') {
        if (ang === 90) return [-y, x];
        if (ang === 180) return [-x, -y];
        if (ang === 270) return [y, -x];
        return [x, y];
      }
      if (modo === 'refl') return [-x, y];
      // Combinação: reflexão em y + translação
      return [-x + dx, y + dy];
    }

    function desenhar() {
      var dx = parseInt(rngDx.value, 10), dy = parseInt(rngDy.value, 10), ang = parseInt(rngAng.value, 10);
      valDx.textContent = (dx > 0 ? '+' : '') + dx;
      valDy.textContent = (dy > 0 ? '+' : '') + dy;
      valAng.textContent = ang + '°';

      var cx = 220, cy = 155, sc = 22;
      var h = '';
      for (var i = -8; i <= 8; i++) {
        var gx = cx + i * sc;
        h += '<line x1="' + gx + '" y1="18" x2="' + gx + '" y2="292" stroke="' + (i === 0 ? '#0f172a' : '#e2e8f0') + '" stroke-width="' + (i === 0 ? 2 : 0.9) + '"/>';
        if (i !== 0 && i % 2 === 0) {
          h += '<text x="' + gx + '" y="' + (cy + 15) + '" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">' + (i < 0 ? '−' + Math.abs(i) : i) + '</text>';
        }
      }
      for (var j = -6; j <= 6; j++) {
        var gy = cy - j * sc;
        h += '<line x1="28" y1="' + gy + '" x2="412" y2="' + gy + '" stroke="' + (j === 0 ? '#0f172a' : '#e2e8f0') + '" stroke-width="' + (j === 0 ? 2 : 0.9) + '"/>';
        if (j !== 0 && j % 2 === 0) {
          h += '<text x="' + (cx - 8) + '" y="' + (gy + 3.5) + '" text-anchor="end" font-size="9.5" font-weight="600" fill="#475569">' + (j < 0 ? '−' + Math.abs(j) : j) + '</text>';
        }
      }

      var img = base.map(function (p) { return transf(p, dx, dy, ang); });
      function poly(pts) { return pts.map(function (p) { return (cx + p[0] * sc) + ',' + (cy - p[1] * sc); }).join(' '); }

      h += '<polygon points="' + poly(base) + '" fill="rgba(37,99,235,0.22)" stroke="#2563eb" stroke-width="2.2"/>';
      h += '<polygon points="' + poly(img) + '" fill="rgba(16,185,129,0.25)" stroke="#059669" stroke-width="2.4"/>';

      if (modo === 'trans') {
        h += '<line x1="' + (cx + base[0][0] * sc) + '" y1="' + (cy - base[0][1] * sc) + '" x2="' + (cx + img[0][0] * sc) + '" y2="' + (cy - img[0][1] * sc) + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3"/>';
      }
      if (modo === 'refl') {
        h += '<line x1="' + cx + '" y1="18" x2="' + cx + '" y2="292" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6 3"/>';
      }

      var desc = modo === 'trans'
        ? ('Translação por vetor (' + (dx >= 0 ? '+' : '') + dx + ', ' + (dy >= 0 ? '+' : '') + dy + ')')
        : (modo === 'rot' ? ('Rotação anti-horária de ' + ang + '° na origem') : (modo === 'refl' ? 'Reflexão em relação ao eixo y' : ('Reflexão em y + Translação (' + dx + ', ' + dy + ')')));

      elTel1.innerHTML = '<strong>Isometria ativa:</strong> ' + desc;
      elTel2.innerHTML = '<strong>Ponto A(1, 1) →</strong> A\'(' + img[0][0] + ', ' + img[0][1] + ')';
      elTel3.innerHTML = '<strong>Propriedade:</strong> A forma e a área são 100% preservadas (figuras congruentes).';

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-cena-tr').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-cena-tr').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        desenhar();
      });
    });

    [rngDx, rngDy, rngAng].forEach(function (el) { el.addEventListener('input', desenhar); });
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-geo-transformacoes', titulo: 'Desafio: Translação, Rotação e Reflexão', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
