/* =========================================================================
   CMAT 8º Ano — Laboratório: Cálculo Algébrico e Distributiva (Mód. 68)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Desenvolva <strong>3x(x + 2)</strong>:', opcoes: ['3x² + 6x', '3x² + 2', '3x + 6', '5x²'], correta: 0, explicacao: '3x · x + 3x · 2 = 3x² + 6x.' },
      { enunciado: 'Reduza os termos semelhantes de <strong>4x² + 5x − x² − 2x</strong>:', opcoes: ['3x² + 3x', '5x² + 7x', '3x² + 7x', '6x³'], correta: 0, explicacao: '(4 − 1)x² + (5 − 2)x = 3x² + 3x.' },
      { enunciado: 'Desenvolva <strong>(x + 2)(x + 3)</strong>:', opcoes: ['x² + 5x + 6', 'x² + 6x + 5', 'x² + 5', '2x + 5'], correta: 0, explicacao: 'x² + 3x + 2x + 6 = x² + 5x + 6.' },
      { enunciado: 'Desenvolva <strong>−2x(x − 4)</strong>:', opcoes: ['−2x² − 8x', '−2x² + 8x', '2x² − 8x', '−2x − 8'], correta: 1, explicacao: '(−2x) · x + (−2x) · (−4) = −2x² + 8x.' },
      { enunciado: 'Reduza os termos semelhantes de <strong>7a − 3b + 2a + 5b</strong>:', opcoes: ['5a + 2b', '9a − 8b', '9a + 2b', '11ab'], correta: 2, explicacao: '(7 + 2)a + (−3 + 5)b = 9a + 2b.' }
    ],
    nivel2: [
      { enunciado: 'Simplifique <strong>2x(x + 3) + (x − 1)(x + 4)</strong>:', opcoes: ['3x² + 9x − 4', '3x² + 3x − 4', '2x² + 9x − 4', '3x² + 10x − 4'], correta: 0, explicacao: '(2x² + 6x) + (x² + 3x − 4) = 3x² + 9x − 4.' },
      { enunciado: 'Desenvolva <strong>(2x − 1)(x + 5)</strong>:', opcoes: ['2x² + 9x − 5', '2x² + 11x − 5', '2x² − 9x − 5', '2x² + 4x − 5'], correta: 0, explicacao: '2x² + 10x − x − 5 = 2x² + 9x − 5.' },
      { enunciado: 'Simplifique <strong>5(x − 2) − 3(x − 4)</strong>:', opcoes: ['2x + 2', '2x − 22', '2x − 2', '8x + 2'], correta: 0, explicacao: '5x − 10 − 3x + 12 = 2x + 2.' },
      { enunciado: 'Desenvolva <strong>(x − 4)(x − 6)</strong>:', opcoes: ['x² − 10x − 24', 'x² − 10x + 24', 'x² + 10x + 24', 'x² − 2x + 24'], correta: 1, explicacao: 'x² − 6x − 4x + 24 = x² − 10x + 24.' },
      { enunciado: 'Simplifique <strong>3(2x + 1) − 2(x − 5)</strong>:', opcoes: ['4x − 7', '4x − 13', '8x + 13', '4x + 13'], correta: 3, explicacao: '6x + 3 − 2x + 10 = 4x + 13.' }
    ],
    nivel3: [
      { enunciado: 'Simplifique <strong>(x + 3)(x − 2) − x(x + 1)</strong>:', opcoes: ['−6', '2x − 6', '−2x − 6', '6'], correta: 0, explicacao: '(x² + x − 6) − (x² + x) = −6.' },
      { enunciado: 'Desenvolva <strong>(3a − 2)(2a − 5)</strong>:', opcoes: ['6a² − 19a + 10', '6a² − 11a + 10', '6a² − 19a − 10', '5a² − 19a + 10'], correta: 0, explicacao: '6a² − 15a − 4a + 10 = 6a² − 19a + 10.' },
      { enunciado: 'De um retângulo de lados <strong>2x + 3</strong> e <strong>x + 4</strong> retira-se um quadrado de lado <strong>x</strong>. Qual expressão representa a área restante?', opcoes: ['x² + 7x + 12', 'x² + 11x + 12', '2x² + 11x + 12', '3x² + 11x + 12'], correta: 1, explicacao: '(2x + 3)(x + 4) − x² = (2x² + 11x + 12) − x² = x² + 11x + 12.' },
      { enunciado: 'Simplifique <strong>(x + 2)(x − 5) − (x − 1)(x + 4)</strong>:', opcoes: ['−6x − 14', '6x − 6', '−6x − 6', '−6'], correta: 2, explicacao: '(x² − 3x − 10) − (x² + 3x − 4) = x² − 3x − 10 − x² − 3x + 4 = −6x − 6.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ca');
    if (!svg) return;
    iniciado = true;

    var rngB = document.getElementById('rng-ca-b');
    var rngD = document.getElementById('rng-ca-d');
    var valB = document.getElementById('val-ca-b');
    var valD = document.getElementById('val-ca-d');
    var elExpr = document.getElementById('ca-expr');
    var elPass = document.getElementById('ca-passos');
    var camada = document.getElementById('camada-ca-dinamica');
    function fmtS(v) { return v >= 0 ? '+ ' + v : '− ' + Math.abs(v); }
    function desenhar() {
      var b = parseInt(rngB.value, 10), d = parseInt(rngD.value, 10);
      valB.textContent = (b >= 0 ? '+' : '') + b;
      valD.textContent = (d >= 0 ? '+' : '') + d;
      var s = b + d, p = b * d;
      var mid = s === 0 ? '' : (s > 0 ? ' + ' + (s === 1 ? '' : s) + 'x' : ' − ' + (s === -1 ? '' : Math.abs(s)) + 'x');
      var end = p === 0 ? '' : (p > 0 ? ' + ' + p : ' − ' + Math.abs(p));
      elExpr.innerHTML = '(x ' + fmtS(b) + ')(x ' + fmtS(d) + ') = x<sup>2</sup>' + mid + end;
      elPass.innerHTML = 'Parciais: x² ' + fmtS(d) + 'x ' + fmtS(b) + 'x ' + fmtS(p);

      var h = '<rect x="18" y="18" width="404" height="232" rx="10" fill="#ffffff" stroke="#e2e8f0"/>';
      h += '<text x="155" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">x</text>';
      h += '<text x="315" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#7c3aed">' + (d >= 0 ? '+' + d : d) + '</text>';
      h += '<text x="58" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">x</text>';
      h += '<text x="58" y="196" text-anchor="middle" font-size="13" font-weight="800" fill="#0d9488">' + (b >= 0 ? '+' + b : b) + '</text>';
      var boxes = [
        [80, 58, 150, 86, '#dbeafe', '#2563eb', 'x²'],
        [240, 58, 150, 86, '#ede9fe', '#7c3aed', (d >= 0 ? '+' : '') + d + 'x'],
        [80, 152, 150, 86, '#ccfbf1', '#0d9488', (b >= 0 ? '+' : '') + b + 'x'],
        [240, 152, 150, 86, '#fef3c7', '#d97706', (p >= 0 ? '+' : '') + p]
      ];
      boxes.forEach(function (bx) {
        h += '<rect x="' + bx[0] + '" y="' + bx[1] + '" width="' + bx[2] + '" height="' + bx[3] + '" rx="8" fill="' + bx[4] + '" stroke="' + bx[5] + '" stroke-width="2"/>';
        h += '<text x="' + (bx[0] + bx[2] / 2) + '" y="' + (bx[1] + bx[3] / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">' + bx[6] + '</text>';
      });
      camada.innerHTML = h;
    }
    [rngB, rngD].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l04-mod-68',
            titulo: 'Desafio: Cálculo Algébrico',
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
