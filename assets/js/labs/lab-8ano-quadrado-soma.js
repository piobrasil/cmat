/* =========================================================================
   CMAT 8º Ano — Laboratório: Quadrado da Soma (Mód. 69)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Desenvolva <strong>(x + 4)²</strong>:', opcoes: ['x² + 8x + 16', 'x² + 16', 'x² + 4x + 16', '2x + 8'], correta: 0, explicacao: 'x² + 2·x·4 + 4² = x² + 8x + 16.' },
      { enunciado: 'Qual é o termo central (2ab) no desenvolvimento de <strong>(a + 7)²</strong>?', opcoes: ['14a', '7a', '49a', '14'], correta: 0, explicacao: '2 · a · 7 = 14a.' },
      { enunciado: 'Usando (20 + 1)², qual é o valor de <strong>21²</strong>?', opcoes: ['441', '401', '421', '440'], correta: 0, explicacao: '400 + 40 + 1 = 441.' }
    ],
    nivel2: [
      { enunciado: 'Desenvolva <strong>(2x + 5)²</strong>:', opcoes: ['4x² + 20x + 25', '4x² + 10x + 25', '2x² + 20x + 25', '4x² + 25'], correta: 0, explicacao: '(2x)² + 2(2x)(5) + 5² = 4x² + 20x + 25.' },
      { enunciado: 'Desenvolva <strong>(3a + 2b)²</strong>:', opcoes: ['9a² + 12ab + 4b²', '9a² + 6ab + 4b²', '9a² + 4b²', '6a² + 12ab + 4b²'], correta: 0, explicacao: '9a² + 2·3a·2b + 4b² = 9a² + 12ab + 4b².' },
      { enunciado: 'Simplifique <strong>(x + 3)² − x²</strong>:', opcoes: ['6x + 9', '9', '3x + 9', '2x² + 6x + 9'], correta: 0, explicacao: '(x² + 6x + 9) − x² = 6x + 9.' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>a + b = 9</strong> e <strong>ab = 14</strong>, qual é o valor de <strong>a² + b²</strong>?', opcoes: ['53', '81', '67', '109'], correta: 0, explicacao: 'a² + b² = (a+b)² − 2ab = 81 − 28 = 53.' },
      { enunciado: 'Desenvolva <strong>(x² + 4)²</strong>:', opcoes: ['x⁴ + 8x² + 16', 'x⁴ + 16', 'x² + 8x + 16', 'x⁴ + 4x² + 16'], correta: 0, explicacao: '(x²)² + 2·x²·4 + 16 = x⁴ + 8x² + 16.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-qs');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-qs-a');
    var rngB = document.getElementById('rng-qs-b');
    var valA = document.getElementById('val-qs-a');
    var valB = document.getElementById('val-qs-b');
    var elRes = document.getElementById('qs-res');
    var elDet = document.getElementById('qs-det');
    var camada = document.getElementById('camada-qs-dinamica');
    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10);
      valA.textContent = a; valB.textContent = b;
      var s = a + b, a2 = a * a, ab = a * b, b2 = b * b;
      elRes.innerHTML = '(' + a + ' + ' + b + ')² = ' + s + '² = <strong>' + (s * s) + '</strong>';
      elDet.innerHTML = 'a² (' + a2 + ') + 2ab (2·' + ab + ' = ' + (2 * ab) + ') + b² (' + b2 + ') = <strong>' + (a2 + 2 * ab + b2) + '</strong>';

      var total = 196, esc = total / s;
      var pa = a * esc, pb = b * esc, ox = 122, oy = 36;
      var h = '';
      h += '<rect x="' + ox + '" y="' + oy + '" width="' + pa.toFixed(1) + '" height="' + pa.toFixed(1) + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
      h += '<rect x="' + (ox + pa).toFixed(1) + '" y="' + oy + '" width="' + pb.toFixed(1) + '" height="' + pa.toFixed(1) + '" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
      h += '<rect x="' + ox + '" y="' + (oy + pa).toFixed(1) + '" width="' + pa.toFixed(1) + '" height="' + pb.toFixed(1) + '" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
      h += '<rect x="' + (ox + pa).toFixed(1) + '" y="' + (oy + pa).toFixed(1) + '" width="' + pb.toFixed(1) + '" height="' + pb.toFixed(1) + '" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>';
      h += '<text x="' + (ox + pa / 2).toFixed(1) + '" y="' + (oy + pa / 2 + 5).toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#1e40af">a² = ' + a2 + '</text>';
      h += '<text x="' + (ox + pa + pb / 2).toFixed(1) + '" y="' + (oy + pa / 2 + 5).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">ab=' + ab + '</text>';
      h += '<text x="' + (ox + pa / 2).toFixed(1) + '" y="' + (oy + pa + pb / 2 + 5).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">ab = ' + ab + '</text>';
      h += '<text x="' + (ox + pa + pb / 2).toFixed(1) + '" y="' + (oy + pa + pb / 2 + 5).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">b²=' + b2 + '</text>';
      h += '<text x="' + (ox + pa / 2).toFixed(1) + '" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">a = ' + a + '</text>';
      h += '<text x="' + (ox + pa + pb / 2).toFixed(1) + '" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">b = ' + b + '</text>';
      camada.innerHTML = h;
    }
    [rngA, rngB].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l04-mod-69',
            titulo: 'Desafio: Quadrado da Soma',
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
