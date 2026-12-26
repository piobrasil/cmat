/* =========================================================================
   CMAT 8º Ano — Laboratório: Fator Comum em Evidência (Mód. 73–74)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Colocando o fator comum em evidência em <strong>8x + 12</strong>, obtemos:', opcoes: ['4(2x + 3)', '2(4x + 6)', '4(2x + 12)', '8(x + 4)'], correta: 0, explicacao: 'MDC(8, 12) = 4 ⇒ 4(2x + 3).' },
      { enunciado: 'Fatore <strong>x² + 5x</strong>:', opcoes: ['x(x + 5)', 'x²(1 + 5)', '5x(x + 1)', '(x + 5)²'], correta: 0, explicacao: 'Fator comum x: x(x + 5).' },
      { enunciado: 'Qual é o maior fator comum de <strong>10a² + 15a</strong>?', opcoes: ['5a', '5a²', '10a', 'a'], correta: 0, explicacao: 'MDC(10, 15) = 5 e menor potência de a é a¹.' },
      { enunciado: 'Fatore <strong>6x − 9</strong> colocando o fator comum em evidência:', opcoes: ['6(x − 3)', '3(2x − 3)', '3(2x − 9)', '2(3x − 9)'], correta: 1, explicacao: 'MDC(6, 9) = 3 ⇒ 6x − 9 = 3(2x − 3).' },
      { enunciado: 'Fatore <strong>y² − 7y</strong>:', opcoes: ['y²(1 − 7)', '7y(y − 1)', 'y(y − 7)', '(y − 7)²'], correta: 2, explicacao: 'O fator comum é y ⇒ y² − 7y = y(y − 7).' }
    ],
    nivel2: [
      { enunciado: 'Fatore completamente <strong>12a³b + 18a²b²</strong>:', opcoes: ['6a²b(2a + 3b)', '6ab(2a² + 3b)', '3a²b(4a + 6b)', '12a²b(a + 6b)'], correta: 0, explicacao: 'MDC(12,18)=6, menor potência a² e b ⇒ 6a²b(2a + 3b).' },
      { enunciado: 'Fatore <strong>9y³ − 6y² + 3y</strong>:', opcoes: ['3y(3y² − 2y + 1)', '3y(3y² − 2y)', '3(3y³ − 2y² + y)', '9y(y² − 2y + 1)'], correta: 0, explicacao: 'Não esqueça o "+1" quando 3y ÷ 3y = 1!' },
      { enunciado: 'Qual é o maior fator comum de <strong>16x³y² + 24x²y⁴</strong>?', opcoes: ['8x³y²', '8x²y²', '4x²y²', '16x²y²'], correta: 1, explicacao: 'MDC(16, 24) = 8; menores potências: x² e y² ⇒ 8x²y².' },
      { enunciado: 'Fatore completamente <strong>14a²b − 21ab²</strong>:', opcoes: ['7a²b(2 − 3b)', '7b(2a² − 3ab)', '7ab(2a − 3b)', '14ab(a − 7b)'], correta: 2, explicacao: 'MDC(14, 21) = 7; menores potências a¹ e b¹ ⇒ 7ab(2a − 3b).' },
      { enunciado: 'Fatore por agrupamento: <strong>ax + ay + bx + by</strong>:', opcoes: ['(a + x)(b + y)', '(a + y)(b + x)', 'ab(x + y)', '(a + b)(x + y)'], correta: 3, explicacao: 'a(x + y) + b(x + y) = (a + b)(x + y).' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>x + y = 8</strong>, quanto vale <strong>5x + 5y</strong>?', opcoes: ['40', '13', '80', '25'], correta: 0, explicacao: '5x + 5y = 5(x + y) = 5 · 8 = 40.' },
      { enunciado: 'Se <strong>a + b = 6</strong> e <strong>x − y = 4</strong>, quanto vale <strong>ax − ay + bx − by</strong>?', opcoes: ['10', '24', '12', '36'], correta: 1, explicacao: 'Fatorando por agrupamento: a(x − y) + b(x − y) = (a + b)(x − y) = 6 · 4 = 24.' },
      { enunciado: 'Fatore por agrupamento a expressão <strong>x³ + 3x² + 2x + 6</strong>:', opcoes: ['(x² + 3)(x + 2)', '(x² + 2)(x + 3)', 'x(x + 3)(x + 2)', '(x + 2)²(x + 3)'], correta: 1, explicacao: 'x²(x + 3) + 2(x + 3) = (x² + 2)(x + 3).' },
      { enunciado: 'Simplifique a fração <strong>(6x² + 9x) ÷ (2x + 3)</strong> (para x ≠ −3/2):', opcoes: ['3', '2x', '3x', '6x'], correta: 2, explicacao: 'Colocando 3x em evidência: 3x(2x + 3) ÷ (2x + 3) = 3x.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-fc');
    if (!svg) return;
    iniciado = true;

    var rngK = document.getElementById('rng-fc-k'), rngM = document.getElementById('rng-fc-m'), rngN = document.getElementById('rng-fc-n');
    var valK = document.getElementById('val-fc-k'), valM = document.getElementById('val-fc-m'), valN = document.getElementById('val-fc-n');
    var elRes = document.getElementById('fc-res'), camada = document.getElementById('camada-fc-dinamica');
    function desenhar() {
      var k = parseInt(rngK.value, 10), m = parseInt(rngM.value, 10), n = parseInt(rngN.value, 10);
      valK.textContent = k; valM.textContent = m; valN.textContent = n;
      elRes.innerHTML = (k * m) + 'x + ' + (k * n) + 'y = <strong>' + k + '(' + m + 'x + ' + n + 'y)</strong>';
      var tot = m + n, w = 320, w1 = (m / tot) * w, w2 = (n / tot) * w, hBox = 120, ox = 64, oy = 74;
      var h = '<rect x="' + ox + '" y="' + oy + '" width="' + w1.toFixed(1) + '" height="' + hBox + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>';
      h += '<rect x="' + (ox + w1).toFixed(1) + '" y="' + oy + '" width="' + w2.toFixed(1) + '" height="' + hBox + '" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.4"/>';
      h += '<text x="' + (ox - 16) + '" y="' + (oy + hBox / 2 + 5) + '" text-anchor="end" font-size="16" font-weight="800" fill="#0f172a">' + k + '</text>';
      h += '<text x="' + (ox + w1 / 2).toFixed(1) + '" y="' + (oy - 10) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">' + m + 'x</text>';
      h += '<text x="' + (ox + w1 + w2 / 2).toFixed(1) + '" y="' + (oy - 10) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#6d28d9">' + n + 'y</text>';
      h += '<text x="' + (ox + w1 / 2).toFixed(1) + '" y="' + (oy + hBox / 2 + 6) + '" text-anchor="middle" font-size="17" font-weight="800" fill="#1e3a8a">' + (k * m) + 'x</text>';
      h += '<text x="' + (ox + w1 + w2 / 2).toFixed(1) + '" y="' + (oy + hBox / 2 + 6) + '" text-anchor="middle" font-size="17" font-weight="800" fill="#5b21b6">' + (k * n) + 'y</text>';
      h += '<text x="224" y="226" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Altura comum ' + k + ' × Base total (' + m + 'x + ' + n + 'y)</text>';
      camada.innerHTML = h;
    }
    [rngK, rngM, rngN].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l05-mod-73-74',
            titulo: 'Desafio: Fator Comum',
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
