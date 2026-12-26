/* =========================================================================
   CMAT 8º Ano — Laboratório: Simetria e Isometrias (Mód. 121–122)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'A reflexão do ponto <strong>A(3, 2)</strong> em relação ao eixo y resulta em:', opcoes: ['(−3, 2)', '(3, −2)', '(−3, −2)', '(2, 3)'], correta: 0, explicacao: 'Reflexão no eixo y inverte apenas o sinal de x.' },
      { enunciado: 'Uma translação de (+4, −1) aplicada em <strong>(2, 5)</strong> gera:', opcoes: ['(6, 4)', '(−2, 6)', '(6, 6)', '(4, −1)'], correta: 0, explicacao: '(2 + 4, 5 − 1) = (6, 4).' },
      { enunciado: 'A reflexão do ponto <strong>B(−5, 4)</strong> em relação ao <strong>eixo x</strong> resulta em:', opcoes: ['(−5, −4)', '(5, 4)', '(5, −4)', '(4, −5)'], correta: 0, explicacao: 'A reflexão em relação ao eixo x mantém x e inverte o sinal de y: (x, y) → (x, −y).' },
      { enunciado: 'Um segmento AB mede <strong>6 cm</strong>. Após sofrer uma translação, quanto medirá sua imagem A’B’?', opcoes: ['6 cm', '12 cm', '3 cm', 'Depende do vetor'], correta: 0, explicacao: 'Toda isometria (reflexão, translação ou rotação) preserva comprimentos, ângulos e áreas.' },
      { enunciado: 'Qual transformação geométrica corresponde a um <strong>giro</strong> em torno de um ponto fixo (centro)?', opcoes: ['Rotação', 'Reflexão', 'Translação', 'Ampliação'], correta: 0, explicacao: 'A rotação gira todos os pontos da figura pelo mesmo ângulo em torno de um centro fixo.' }
    ],
    nivel2: [
      { enunciado: 'Uma rotação de <strong>180°</strong> em torno da origem leva (4, −3) para:', opcoes: ['(−4, 3)', '(4, 3)', '(−4, −3)', '(−3, 4)'], correta: 0, explicacao: 'Rotação de 180° na origem troca os dois sinais: (−x, −y).' },
      { enunciado: 'Qual é o ponto obtido ao aplicar a reflexão no <strong>eixo x</strong> seguida da reflexão no <strong>eixo y</strong> ao ponto <strong>(2, 5)</strong>?', opcoes: ['(−2, −5)', '(2, −5)', '(−2, 5)', '(5, 2)'], correta: 0, explicacao: 'No eixo x: (2, 5) → (2, −5). No eixo y: (2, −5) → (−2, −5). Compor as duas reflexões equivale a uma rotação de 180° na origem.' },
      { enunciado: 'O ponto <strong>P(−2, 3)</strong> foi transladado e chegou a <strong>P’(4, −1)</strong>. Qual foi o vetor de translação aplicado?', opcoes: ['(+6, −4)', '(−6, +4)', '(+2, +2)', '(+6, +4)'], correta: 0, explicacao: 'Vetor = (4 − (−2), −1 − 3) = (+6, −4).' },
      { enunciado: 'Uma rotação de <strong>90° no sentido anti-horário</strong> em torno da origem aplica (x, y) → (−y, x). Qual é a imagem de <strong>(3, 1)</strong>?', opcoes: ['(−1, 3)', '(1, −3)', '(−3, −1)', '(3, −1)'], correta: 0, explicacao: 'Aplicando (x, y) → (−y, x) em (3, 1), obtemos (−1, 3).' },
      { enunciado: 'Quantos <strong>eixos de simetria</strong> possui um quadrado?', opcoes: ['4', '2', '8', '1'], correta: 0, explicacao: 'O quadrado tem 2 eixos pelas mediatrizes dos lados opostos e 2 pelas diagonais: total de 4 eixos.' }
    ],
    nivel3: [
      { enunciado: 'Qual isometria altera a orientação (sentido horário/anti-horário) da figura?', opcoes: ['Reflexão', 'Translação', 'Rotação', 'Nenhuma'], correta: 0, explicacao: 'Apenas a reflexão inverte a orientação como num espelho.' },
      { enunciado: 'Aplica-se ao ponto <strong>A(−3, 4)</strong> uma rotação de <strong>90° no sentido horário</strong> na origem ((x, y) → (y, −x)), seguida de uma translação de <strong>(−2, +1)</strong>. Qual é o ponto final?', opcoes: ['(2, 4)', '(−6, −2)', '(4, 3)', '(−2, 4)'], correta: 0, explicacao: '1º) Rotação 90° horário: (−3, 4) → (4, 3). 2º) Translação (−2, +1): (4 − 2, 3 + 1) = (2, 4).' },
      { enunciado: 'Aplica-se ao ponto <strong>M(2, −5)</strong> uma reflexão no <strong>eixo x</strong> seguida de uma rotação de <strong>180°</strong> na origem. Qual é a imagem final?', opcoes: ['(2, −5)', '(−2, −5)', '(−2, 5)', '(5, −2)'], correta: 1, explicacao: '1º) Reflexão no eixo x: (2, −5) → (2, 5). 2º) Rotação de 180° na origem: (2, 5) → (−2, −5). Note que isso equivale a uma reflexão no eixo y.' },
      { enunciado: 'Um triângulo de vértices <strong>A(1, 2)</strong>, <strong>B(4, 2)</strong> e <strong>C(1, 6)</strong> sofre uma rotação de <strong>90° no sentido anti-horário</strong> na origem e depois uma reflexão no <strong>eixo y</strong>. Quais são as coordenadas finais de <strong>B</strong>?', opcoes: ['(2, 4)', '(−2, 4)', '(4, −2)', '(−2, −4)'], correta: 0, explicacao: '1º) Rotação 90° anti-horário ((x, y) → (−y, x)): B(4, 2) → (−2, 4). 2º) Reflexão no eixo y ((x, y) → (−x, y)): (−2, 4) → (2, 4).' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-iso');
    if (!svg) return;
    iniciado = true;
    var modo = 'ref', elRes = document.getElementById('iso-res'), camada = document.getElementById('camada-iso-dinamica');
    function desenhar() {
      var cx = 220, cy = 140, sc = 24;
      var h = '<rect x="44" y="14" width="352" height="238" fill="#fff" stroke="#cbd5e1"/>';
      for (var gx = -6; gx <= 6; gx++) {
        var px = cx + gx * sc;
        h += '<line x1="' + px + '" y1="14" x2="' + px + '" y2="252" stroke="#e2e8f0" stroke-width="1"/>';
        if (gx !== 0 && gx % 2 === 0) h += '<text x="' + px + '" y="' + (cy + 13) + '" text-anchor="middle" font-size="9.5" fill="#475569">' + gx + '</text>';
      }
      for (var gy = -4; gy <= 4; gy++) {
        var py = cy - gy * sc;
        h += '<line x1="44" y1="' + py + '" x2="396" y2="' + py + '" stroke="#e2e8f0" stroke-width="1"/>';
        if (gy !== 0 && gy % 2 === 0) h += '<text x="' + (cx - 6) + '" y="' + (py + 3) + '" text-anchor="end" font-size="9.5" fill="#475569">' + gy + '</text>';
      }
      h += '<line x1="44" y1="' + cy + '" x2="396" y2="' + cy + '" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<line x1="' + cx + '" y1="14" x2="' + cx + '" y2="252" stroke="#0f172a" stroke-width="1.8"/>';
      var orig = [[1, 1], [4, 1], [2, 4]];
      var img = orig.map(function (p) {
        if (modo === 'ref') return [-p[0], p[1]];
        if (modo === 'trans') return [p[0] - 5, p[1] - 3];
        return [-p[0], -p[1]];
      });
      var toPts = function (arr) { return arr.map(function (p) { return (cx + p[0] * sc) + ',' + (cy - p[1] * sc); }).join(' '); };
      h += '<polygon points="' + toPts(orig) + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>';
      h += '<polygon points="' + toPts(img) + '" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.4"/>';
      if (modo === 'ref') elRes.textContent = 'Reflexão no eixo y: (x, y) → (−x, y) • Mesma forma e tamanho!';
      else if (modo === 'trans') elRes.textContent = 'Translação (−5, −3): (x, y) → (x − 5, y − 3) • Deslizamento rígido!';
      else elRes.textContent = 'Rotação 180° na origem: (x, y) → (−x, −y) • Giro de meia volta!';
      camada.innerHTML = h;
    }
    document.querySelectorAll('.btn-iso').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-iso');
        document.querySelectorAll('.btn-iso').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desenhar();
      });
    });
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
            containerId: 'lab-desafio-box', top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l07-mod-121-122', titulo: 'Desafio: Simetria e Isometrias', banco: BANCO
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
