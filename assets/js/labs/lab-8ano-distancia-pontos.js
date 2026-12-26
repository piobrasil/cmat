/* =========================================================================
   CMAT 8º Ano — Laboratório: Distância entre Dois Pontos (Mód. 157)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é a distância entre <strong>A(0, 0)</strong> e <strong>B(3, 4)</strong>?', opcoes: ['5', '7', '12', '25'], correta: 0, explicacao: '√(3² + 4²) = √25 = 5.' },
      { enunciado: 'Se d(P, O) < r, o ponto P está:', opcoes: ['No interior da circunferência', 'Sobre a circunferência', 'No exterior', 'No centro apenas'], correta: 0, explicacao: 'Menor que o raio ⇒ ponto interno!' },
      { enunciado: 'Qual é a distância entre <strong>A(0, 0)</strong> e <strong>B(6, 8)</strong>?', opcoes: ['14', '10', '48', '100'], correta: 1, explicacao: '√(6² + 8²) = √(36 + 64) = √100 = 10.' },
      { enunciado: 'Se <strong>d(P, O) = r</strong>, o ponto P está localizado:', opcoes: ['No interior da circunferência', 'No exterior da circunferência', 'Sobre a circunferência', 'No centro O'], correta: 2, explicacao: 'Distância igual ao raio significa que o ponto pertence à circunferência.' },
      { enunciado: 'Se <strong>d(P, O) > r</strong>, o ponto P está localizado:', opcoes: ['No interior da circunferência', 'Sobre a circunferência', 'No ponto médio do raio', 'No exterior da circunferência'], correta: 3, explicacao: 'Distância maior que o raio indica ponto externo à circunferência.' }
    ],
    nivel2: [
      { enunciado: 'Calcule a distância entre <strong>A(1, 2)</strong> e <strong>B(7, 10)</strong>:', opcoes: ['10', '14', '8', '6'], correta: 0, explicacao: 'Δx = 6, Δy = 8 ⇒ √(36 + 64) = 10.' },
      { enunciado: 'Qual é a distância entre <strong>A(2, 3)</strong> e <strong>B(5, 7)</strong>?', opcoes: ['5', '7', '12', '4'], correta: 0, explicacao: 'Δx = 5 − 2 = 3, Δy = 7 − 3 = 4 ⇒ √(3² + 4²) = √25 = 5.' },
      { enunciado: 'Uma circunferência tem centro <strong>O(0, 0)</strong> e raio <strong>r = 5</strong>. O ponto <strong>P(4, 3)</strong> está:', opcoes: ['No interior da circunferência', 'Sobre a circunferência', 'No exterior da circunferência', 'No centro'], correta: 1, explicacao: 'd(P, O) = √(4² + 3²) = √25 = 5 = r ⇒ P pertence à circunferência.' },
      { enunciado: 'Qual é a distância entre <strong>A(−1, 2)</strong> e <strong>B(−1, 9)</strong>?', opcoes: ['11', '8', '7', '6'], correta: 2, explicacao: 'Δx = 0, Δy = 9 − 2 = 7 ⇒ d = √(0² + 7²) = 7.' },
      { enunciado: 'Uma circunferência tem centro <strong>O(1, 1)</strong> e raio <strong>r = 5</strong>. O ponto <strong>Q(5, 5)</strong> está:', opcoes: ['Sobre a circunferência', 'No interior da circunferência', 'No centro O', 'No exterior da circunferência'], correta: 3, explicacao: 'Δx = 4, Δy = 4 ⇒ d = √(16 + 16) = √32 > 5 (pois √25 = 5) ⇒ exterior.' }
    ],
    nivel3: [
      { enunciado: 'A distância entre <strong>(−2, 1)</strong> e <strong>(1, 5)</strong> é:', opcoes: ['5', '4', '7', '6'], correta: 0, explicacao: 'Δx = 3, Δy = 4 ⇒ d = 5.' },
      { enunciado: 'O ponto <strong>A(x, 0)</strong> no eixo horizontal está à distância <strong>5</strong> do ponto <strong>B(2, 3)</strong>. Qual dos valores abaixo é uma possível coordenada <strong>x</strong> para A?', opcoes: ['6', '5', '4', '3'], correta: 0, explicacao: '(x − 2)² + (0 − 3)² = 5² ⇒ (x − 2)² + 9 = 25 ⇒ (x − 2)² = 16 ⇒ x − 2 = ±4 ⇒ x = 6 ou x = −2.' },
      { enunciado: 'Qual é a medida da diagonal de um retângulo cujos vértices opostos são <strong>A(−3, −2)</strong> e <strong>C(5, 4)</strong>?', opcoes: ['14', '8', '10', '12'], correta: 2, explicacao: 'Δx = 5 − (−3) = 8 e Δy = 4 − (−2) = 6 ⇒ d = √(8² + 6²) = √(64 + 36) = √100 = 10.' },
      { enunciado: 'Qual é o valor positivo de <strong>k</strong> para que o ponto <strong>P(k, 8)</strong> pertença à circunferência de centro <strong>O(0, 0)</strong> e raio <strong>r = 10</strong>?', opcoes: ['2', '4', '8', '6'], correta: 3, explicacao: 'd(P, O) = 10 ⇒ k² + 8² = 10² ⇒ k² + 64 = 100 ⇒ k² = 36 ⇒ k = 6 (valor positivo).' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-d2');
    if (!svg) return;
    iniciado = true;
    var rX = document.getElementById('rng-d2-x'), rY = document.getElementById('rng-d2-y');
    var vX = document.getElementById('val-d2-x'), vY = document.getElementById('val-d2-y');
    var elRes = document.getElementById('d2-res'), camada = document.getElementById('camada-d2-dinamica');
    function desenhar() {
      var x = parseInt(rX.value, 10), y = parseInt(rY.value, 10), d = Math.hypot(x, y);
      vX.textContent = x; vY.textContent = y;
      var fmt = Number.isInteger(d) ? String(d) : d.toFixed(2).replace('.', ',');
      elRes.innerHTML = 'd = √(' + x + '² + ' + y + '²) = √' + (x * x + y * y) + ' = <strong>' + fmt + '</strong>';
      var ox = 72, oy = 224, sc = 36;
      var h = '<rect x="52" y="20" width="332" height="224" fill="#fff" stroke="#cbd5e1"/>';
      for (var gx = 0; gx <= 7; gx++) {
        var px = ox + gx * sc;
        h += '<line x1="' + px + '" y1="20" x2="' + px + '" y2="' + oy + '" stroke="#e2e8f0"/>';
        h += '<text x="' + px + '" y="' + (oy + 14) + '" text-anchor="middle" font-size="9.5" fill="#475569">' + gx + '</text>';
      }
      for (var gy = 0; gy <= 5; gy++) {
        var py = oy - gy * sc;
        h += '<line x1="' + ox + '" y1="' + py + '" x2="' + (ox + 7 * sc) + '" y2="' + py + '" stroke="#e2e8f0"/>';
        h += '<text x="' + (ox - 8) + '" y="' + (py + 3) + '" text-anchor="end" font-size="9.5" fill="#475569">' + gy + '</text>';
      }
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + 7 * sc) + '" y2="' + oy + '" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<line x1="' + ox + '" y1="20" x2="' + ox + '" y2="' + oy + '" stroke="#0f172a" stroke-width="1.8"/>';
      var bx = ox + x * sc, by = oy - y * sc;
      h += '<polygon points="' + ox + ',' + oy + ' ' + bx + ',' + oy + ' ' + bx + ',' + by + '" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2"/>';
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + bx + '" y2="' + by + '" stroke="#dc2626" stroke-width="3"/>';
      h += '<circle cx="' + ox + '" cy="' + oy + '" r="5" fill="#0f172a"/><circle cx="' + bx + '" cy="' + by + '" r="6" fill="#7c3aed"/>';
      h += '<text x="' + (bx + 10) + '" y="' + (by - 6) + '" font-size="11.5" font-weight="800" fill="#6d28d9">B(' + x + ', ' + y + ')</text>';
      camada.innerHTML = h;
    }
    [rX, rY].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-157', titulo: 'Desafio: Distância entre Pontos', banco: BANCO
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
