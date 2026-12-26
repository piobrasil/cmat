/* =========================================================================
   CMAT 8º Ano — Laboratório: Problemas com Sistemas de Inequações (Mód. 154–156)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Um quadrado tem perímetro entre 24 cm e 40 cm (inclusive). O lado L satisfaz:', opcoes: ['6 ≤ L ≤ 10', '12 ≤ L ≤ 20', '4 ≤ L ≤ 10', '6 < L < 10'], correta: 0, explicacao: '24 ≤ 4L ≤ 40 ⇒ 6 ≤ L ≤ 10.' },
      { enunciado: 'Um retângulo de largura 5 cm tem perímetro 2x + 10 entre 26 e 34 cm. Logo:', opcoes: ['8 ≤ x ≤ 12', '16 ≤ x ≤ 24', '6 ≤ x ≤ 10', '10 ≤ x ≤ 14'], correta: 0, explicacao: '16 ≤ 2x ≤ 24 ⇒ 8 ≤ x ≤ 12.' },
      { enunciado: 'A expressão <strong>"x é maior que 3 e menor ou igual a 8"</strong> escreve-se como:', opcoes: ['3 ≤ x < 8', '3 < x ≤ 8', '3 < x < 8', '3 ≤ x ≤ 8'], correta: 1, explicacao: 'Maior que 3 é estrito (<) e menor ou igual a 8 inclui o extremo (≤): 3 < x ≤ 8.' },
      { enunciado: 'Qual valor pertence simultaneamente às condições <strong>x ≥ 5</strong> e <strong>x ≤ 10</strong>?', opcoes: ['4', '11', '7', '12'], correta: 2, explicacao: 'Apenas 7 está na faixa 5 ≤ x ≤ 10.' },
      { enunciado: 'Um triângulo equilátero de lado L tem perímetro entre <strong>15 cm</strong> e <strong>27 cm</strong> (inclusive). Logo:', opcoes: ['3 ≤ L ≤ 9', '5 < L < 9', '15 ≤ L ≤ 27', '5 ≤ L ≤ 9'], correta: 3, explicacao: '15 ≤ 3L ≤ 27 ⇒ dividindo por 3: 5 ≤ L ≤ 9.' }
    ],
    nivel2: [
      { enunciado: 'Quantos comprimentos inteiros x cabem em <strong>8 ≤ x ≤ 12</strong>?', opcoes: ['5 valores (8, 9, 10, 11, 12)', '4 valores', '3 valores', '6 valores'], correta: 0, explicacao: '12 − 8 + 1 = 5 valores inteiros.' },
      { enunciado: 'Resolva a inequação simultânea <strong>1 < x − 2 ≤ 5</strong>.', opcoes: ['3 < x ≤ 7', '−1 < x ≤ 3', '3 ≤ x < 7', '2 < x ≤ 6'], correta: 0, explicacao: 'Somando 2 em todas as partes: 1 + 2 < x ≤ 5 + 2 ⇒ 3 < x ≤ 7.' },
      { enunciado: 'Quantos números inteiros satisfazem simultaneamente <strong>x > 4</strong> e <strong>x ≤ 9</strong>?', opcoes: ['4 valores', '5 valores', '6 valores', '3 valores'], correta: 1, explicacao: 'Os inteiros são {5, 6, 7, 8, 9}, totalizando 5 valores.' },
      { enunciado: 'Sabendo que a expressão <strong>2T + 2</strong> varia entre <strong>6</strong> e <strong>14</strong> (inclusive), qual faixa representa T?', opcoes: ['3 ≤ T ≤ 7', '1 ≤ T ≤ 5', '2 ≤ T ≤ 6', '4 ≤ T ≤ 12'], correta: 2, explicacao: '6 ≤ 2T + 2 ≤ 14 ⇒ 4 ≤ 2T ≤ 12 ⇒ 2 ≤ T ≤ 6.' },
      { enunciado: 'Um quadrado de lado inteiro x (x > 0) tem área <strong>x² ≥ 16</strong> e perímetro <strong>4x ≤ 28</strong>. Os valores possíveis de x são:', opcoes: ['4, 5, 6 e 7', '4, 5 e 6', '5, 6 e 7', '3, 4, 5, 6 e 7'], correta: 0, explicacao: 'x² ≥ 16 (x > 0) ⇒ x ≥ 4; 4x ≤ 28 ⇒ x ≤ 7. Inteiros: 4, 5, 6 e 7.' }
    ],
    nivel3: [
      { enunciado: 'Se o mínimo exigido for maior que o máximo permitido, o sistema tem solução:', opcoes: ['Vazia (S = ∅)', 'Infinita', 'Única', 'Negativa'], correta: 0, explicacao: 'Não existe faixa possível quando Mín > Máx.' },
      { enunciado: 'Um número inteiro x satisfaz <strong>2x − 1 > 5</strong> e <strong>3x + 2 ≤ 20</strong>. A soma de todos os valores inteiros possíveis de x é:', opcoes: ['15', '18', '14', '12'], correta: 0, explicacao: '2x > 6 ⇒ x > 3; 3x ≤ 18 ⇒ x ≤ 6. Inteiros: 4, 5 e 6. Soma = 4 + 5 + 6 = 15.' },
      { enunciado: 'Um número inteiro <strong>n</strong> satisfaz simultaneamente <strong>3n − 4 ≥ 5</strong> e <strong>n + 6 < 12</strong>. Quais são todos os valores inteiros possíveis de n?', opcoes: ['3, 4 e 5', '3, 4, 5 e 6', '4 e 5', '2, 3, 4 e 5'], correta: 0, explicacao: '3n ≥ 9 ⇒ n ≥ 3; n + 6 < 12 ⇒ n < 6. Logo os inteiros possíveis são 3, 4 e 5.' },
      { enunciado: 'Uma embalagem retangular tem largura <strong>6 cm</strong> e comprimento <strong>x</strong> (em cm). Para que sua área seja <strong>pelo menos 48 cm²</strong> e seu perímetro seja <strong>menor que 36 cm</strong>, qual faixa x deve satisfazer?', opcoes: ['8 < x ≤ 12', '8 ≤ x < 12', '6 ≤ x < 12', '8 ≤ x ≤ 12'], correta: 1, explicacao: 'Área: 6x ≥ 48 ⇒ x ≥ 8. Perímetro: 2 · (x + 6) < 36 ⇒ x + 6 < 18 ⇒ x < 12. Logo 8 ≤ x < 12.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-psi');
    if (!svg) return;
    iniciado = true;
    var rMin = document.getElementById('rng-psi-min'), rMax = document.getElementById('rng-psi-max');
    var vMin = document.getElementById('val-psi-min'), vMax = document.getElementById('val-psi-max');
    var elRes = document.getElementById('psi-res'), camada = document.getElementById('camada-psi-dinamica');
    function desenhar() {
      var pmin = parseInt(rMin.value, 10), pmax = parseInt(rMax.value, 10);
      vMin.textContent = pmin + ' cm'; vMax.textContent = pmax + ' cm';
      var xmin = (pmin - 10) / 2, xmax = (pmax - 10) / 2, ok = xmin <= xmax;
      elRes.innerHTML = ok
        ? '<span style="color:#16a34a;">✓ ' + pmin + ' ≤ 2x + 10 ≤ ' + pmax + ' ⇒ <strong>' + xmin + ' cm ≤ x ≤ ' + xmax + ' cm</strong></span>'
        : '<span style="color:#dc2626;">✕ Faixa vazia (mínimo > máximo)!</span>';
      var h = '<rect x="24" y="28" width="392" height="218" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>';
      h += '<text x="220" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Retângulo: largura = 5 cm • comprimento = x</text>';
      h += '<rect x="120" y="84" width="200" height="84" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>';
      h += '<text x="220" y="132" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">' + (ok ? xmin + ' cm ≤ x ≤ ' + xmax + ' cm' : 'S = ∅') + '</text>';
      h += '<text x="108" y="130" text-anchor="end" font-size="13" font-weight="800" fill="#475569">5 cm</text>';
      h += '<text x="220" y="206" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">Perímetro P = 2x + 10 ∈ [' + pmin + ', ' + pmax + ']</text>';
      camada.innerHTML = h;
    }
    [rMin, rMax].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-154-156', titulo: 'Desafio: Faixas de Inequações', banco: BANCO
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
