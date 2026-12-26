/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Simetria e Movimento no Plano Cartesiano
   Livro 1 • O ser humano e o mundo • Geometria • Cap. 1 (Mód. 1–5)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'O ponto <strong>P(4, −3)</strong> pertence a qual quadrante do plano cartesiano?', opcoes: ['4º quadrante', '1º quadrante', '2º quadrante', '3º quadrante'], correta: 0, explicacao: 'x > 0 e y < 0 caracterizam o 4º quadrante.' },
      { enunciado: 'Qual é o simétrico do ponto <strong>A(3, 5)</strong> em relação ao <strong>eixo x</strong>?', opcoes: ['(3, −5)', '(−3, 5)', '(−3, −5)', '(5, 3)'], correta: 0, explicacao: 'Na simetria em relação ao eixo x, mantemos x e trocamos o sinal de y: (x, −y).' },
      { enunciado: 'Qual é o simétrico do ponto <strong>B(−2, 6)</strong> em relação ao <strong>eixo y</strong>?', opcoes: ['(2, 6)', '(−2, −6)', '(2, −6)', '(6, −2)'], correta: 0, explicacao: 'Na simetria em relação ao eixo y, trocamos o sinal de x e mantemos y: (−x, y).' },
      { enunciado: 'Qual é o simétrico do ponto <strong>C(4, −1)</strong> em relação à <strong>origem (0, 0)</strong>?', opcoes: ['(−4, 1)', '(4, 1)', '(−4, −1)', '(−1, 4)'], correta: 0, explicacao: 'Na simetria em relação à origem, trocamos ambos os sinais: (−x, −y).' },
      { enunciado: 'O ponto <strong>Q(−5, −2)</strong> pertence a qual quadrante do plano cartesiano?', opcoes: ['3º quadrante', '1º quadrante', '2º quadrante', '4º quadrante'], correta: 0, explicacao: 'Quando x < 0 e y < 0, o ponto está no 3º quadrante.' }
    ],
    nivel2: [
      { enunciado: 'Ao multiplicar as coordenadas de um triângulo por <strong>k = 2</strong>, o que acontece com seus lados?', opcoes: ['Dobram de comprimento (ampliação)', 'Ficam iguais', 'Reduzem à metade', 'Apenas giram 90°'], correta: 0, explicacao: 'Multiplicar (x, y) por k = 2 produz uma ampliação de razão 2.' },
      { enunciado: 'Quantos <strong>eixos de simetria</strong> possui um quadrado?', opcoes: ['4 eixos', '2 eixos', '1 eixo', 'Infinitos'], correta: 0, explicacao: 'Um quadrado tem 4 eixos de simetria: 2 medianas e 2 diagonais.' },
      { enunciado: 'Um polígono tem vértice em <strong>(2, 3)</strong>. Aplicando reflexão no eixo y e depois no eixo x, onde ele chega?', opcoes: ['(−2, −3)', '(2, −3)', '(−2, 3)', '(3, 2)'], correta: 0, explicacao: '(2, 3) → (−2, 3) → (−2, −3), equivalente à simetria na origem!' },
      { enunciado: 'Se multiplicarmos os vértices de um retângulo por <strong>k = −1</strong>, obtemos:', opcoes: ['Simetria em relação à origem', 'Apenas ampliação', 'Simetria no eixo x', 'Translação horizontal'], correta: 0, explicacao: 'k = −1 leva (x, y) em (−x, −y), que é a simetria central na origem.' },
      { enunciado: 'Qual é o simétrico do ponto <strong>M(−4, 7)</strong> em relação ao <strong>eixo x</strong>?', opcoes: ['(−4, −7)', '(4, 7)', '(4, −7)', '(7, −4)'], correta: 0, explicacao: 'A reflexão no eixo x preserva x e inverte o sinal de y: (−4, −7).' }
    ],
    nivel3: [
      { enunciado: 'Ao ampliar um quadrado de lado 3 multiplicando suas coordenadas por <strong>k = 3</strong>, sua área fica multiplicada por:', opcoes: ['9 (pois k² = 3²)', '3', '6', '12'], correta: 0, explicacao: 'O lado passa de 3 para 9, logo a área passa de 9 para 81 (9 vezes maior).' },
      { enunciado: 'Qual transformação leva o triângulo de vértices (1,2), (3,2), (2,4) nos vértices (2,4), (6,4), (4,8)?', opcoes: ['Ampliação por k = 2', 'Reflexão no eixo x', 'Simetria na origem', 'Redução por k = <span class="frac"><span class="num">1</span><span class="den">2</span></span>'], correta: 0, explicacao: 'Todas as coordenadas foram multiplicadas por 2.' },
      { enunciado: 'Um triângulo tem vértices <strong>A(0, 0), B(4, 0) e C(0, 3)</strong>. Se reduzirmos suas coordenadas por <strong>k = <span class="frac"><span class="num">1</span><span class="den">2</span></span></strong>, qual será a <strong>área</strong> do novo triângulo?', opcoes: ['1,5 u²', '3 u²', '6 u²', '0,75 u²'], correta: 0, explicacao: 'Área original = (4 · 3) ÷ 2 = 6 u². Com k = 1/2, a área fica multiplicada por k² = 1/4: 6 ÷ 4 = 1,5 u².' },
      { enunciado: 'Os pontos <strong>A(2, −3)</strong> e <strong>B(−2, 3)</strong> são simétricos em relação a:', opcoes: ['Origem (0, 0)', 'Eixo x', 'Eixo y', 'Reta y = x'], correta: 0, explicacao: 'Ambos os sinais foram invertidos: (x, y) → (−x, −y), caracterizando simetria central na origem.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'eixox';
    var rngK = document.getElementById('rng-sim-k');
    var valK = document.getElementById('val-sim-k');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    var basePts = [[1, 1], [3, 1], [2, 3]];

    function transformar(pt, k) {
      var x = pt[0], y = pt[1];
      if (modo === 'eixox') return [x, -y];
      if (modo === 'eixoy') return [-x, y];
      if (modo === 'origem') return [-x, -y];
      return [x * k, y * k];
    }

    function desenhar() {
      var k = parseFloat(rngK.value);
      valK.textContent = k.toString().replace('.', ',');
      var cx = 220, cy = 155, sc = 22;
      var h = '';

      // Malha quadriculada fina + linhas principais
      for (var i = -8; i <= 8; i++) {
        var gx = cx + i * sc;
        h += '<line x1="' + gx + '" y1="18" x2="' + gx + '" y2="292" stroke="' + (i === 0 ? '#0f172a' : '#e2e8f0') + '" stroke-width="' + (i === 0 ? 2 : 0.9) + '"/>';
        if (i !== 0 && i % 2 === 0) {
          h += '<line x1="' + gx + '" y1="' + (cy - 4) + '" x2="' + gx + '" y2="' + (cy + 4) + '" stroke="#334155" stroke-width="1.3"/>';
          h += '<text x="' + gx + '" y="' + (cy + 15) + '" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">' + (i < 0 ? '−' + Math.abs(i) : i) + '</text>';
        }
      }
      for (var j = -6; j <= 6; j++) {
        var gy = cy - j * sc;
        h += '<line x1="28" y1="' + gy + '" x2="412" y2="' + gy + '" stroke="' + (j === 0 ? '#0f172a' : '#e2e8f0') + '" stroke-width="' + (j === 0 ? 2 : 0.9) + '"/>';
        if (j !== 0 && j % 2 === 0) {
          h += '<line x1="' + (cx - 4) + '" y1="' + gy + '" x2="' + (cx + 4) + '" y2="' + gy + '" stroke="#334155" stroke-width="1.3"/>';
          h += '<text x="' + (cx - 8) + '" y="' + (gy + 3.5) + '" text-anchor="end" font-size="9.5" font-weight="600" fill="#475569">' + (j < 0 ? '−' + Math.abs(j) : j) + '</text>';
        }
      }
      h += '<text x="408" y="' + (cy - 7) + '" font-size="11" font-weight="800" fill="#0f172a">x</text>';
      h += '<text x="' + (cx + 8) + '" y="26" font-size="11" font-weight="800" fill="#0f172a">y</text>';

      // Destaque do eixo de simetria
      if (modo === 'eixox') h += '<line x1="28" y1="' + cy + '" x2="412" y2="' + cy + '" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6 3"/>';
      if (modo === 'eixoy') h += '<line x1="' + cx + '" y1="18" x2="' + cx + '" y2="292" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6 3"/>';
      if (modo === 'origem') h += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#dc2626"/>';

      var transPts = basePts.map(function (p) { return transformar(p, k); });

      function polyStr(pts) {
        return pts.map(function (p) { return (cx + p[0] * sc) + ',' + (cy - p[1] * sc); }).join(' ');
      }

      h += '<polygon points="' + polyStr(basePts) + '" fill="rgba(37,99,235,0.22)" stroke="#2563eb" stroke-width="2.2"/>';
      h += '<polygon points="' + polyStr(transPts) + '" fill="rgba(16,185,129,0.24)" stroke="#059669" stroke-width="2.4"/>';

      var nomes = ['A', 'B', 'C'];
      basePts.forEach(function (p, i) {
        var px = cx + p[0] * sc, py = cy - p[1] * sc;
        h += '<circle cx="' + px + '" cy="' + py + '" r="4" fill="#1d4ed8"/>';
        h += '<text x="' + (px + 6) + '" y="' + (py - 5) + '" font-size="10" font-weight="800" fill="#1d4ed8">' + nomes[i] + '</text>';
      });
      transPts.forEach(function (p, i) {
        var px = cx + p[0] * sc, py = cy - p[1] * sc;
        h += '<circle cx="' + px + '" cy="' + py + '" r="4" fill="#059669"/>';
        h += '<text x="' + (px + 6) + '" y="' + (py + 12) + '" font-size="10" font-weight="800" fill="#047857">' + nomes[i] + '\'</text>';
      });

      var regraTxt = modo === 'eixox' ? '(x, y) → (x, −y)' : (modo === 'eixoy' ? '(x, y) → (−x, y)' : (modo === 'origem' ? '(x, y) → (−x, −y)' : '(x, y) → (' + k + 'x, ' + k + 'y)'));
      elTel1.innerHTML = '<strong>Transformação ativa:</strong> ' + regraTxt;
      elTel2.innerHTML = '<strong>Original:</strong> A(1,1), B(3,1), C(2,3)';
      elTel3.innerHTML = '<strong>Imagem:</strong> ' + transPts.map(function (p, i) { return nomes[i] + '\'(' + p[0] + ', ' + p[1] + ')'; }).join(', ');

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-cena-sim').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-cena-sim').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        desenhar();
      });
    });

    rngK.addEventListener('input', desenhar);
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
          window.CMAT_DESAFIO.montar({
            containerId: 'lab-desafio-box',
            top5Id: 'lab-top5-box',
            jogoId: 'lab-7ano-geo-simetria1',
            titulo: 'Desafio: Simetria no Plano Cartesiano',
            banco: BANCO
          });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) {
    if (e && e.detail && e.detail.aba === 'lab') iniciar();
  });
})();
