/* =========================================================================
   CMAT 8º Ano — Laboratório: Produto da Soma pela Diferença (Mód. 71)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Desenvolva <strong>(x + 8)(x − 8)</strong>:', opcoes: ['x² − 64', 'x² + 64', 'x² − 16x − 64', 'x² − 16'], correta: 0, explicacao: 'x² − 8² = x² − 64.' },
      { enunciado: 'Desenvolva <strong>(3a + 5)(3a − 5)</strong>:', opcoes: ['9a² − 25', '3a² − 25', '9a² + 25', '9a² − 30a − 25'], correta: 0, explicacao: '(3a)² − 5² = 9a² − 25.' },
      { enunciado: 'Calcule <strong>42 · 38</strong> usando (40 + 2)(40 − 2):', opcoes: ['1596', '1604', '1584', '1598'], correta: 0, explicacao: '1600 − 4 = 1596.' },
      { enunciado: 'Desenvolva <strong>(x + 9)(x − 9)</strong>:', opcoes: ['x² − 81', 'x² + 81', 'x² − 18x − 81', 'x² − 18'], correta: 0, explicacao: 'x² − 9² = x² − 81.' },
      { enunciado: 'Desenvolva <strong>(2y + 3)(2y − 3)</strong>:', opcoes: ['2y² − 9', '4y² − 9', '4y² + 9', '4y² − 6y − 9'], correta: 1, explicacao: '(2y)² − 3² = 4y² − 9.' }
    ],
    nivel2: [
      { enunciado: 'Desenvolva <strong>(4x + 7y)(4x − 7y)</strong>:', opcoes: ['16x² − 49y²', '16x² + 49y²', '4x² − 7y²', '8x² − 14y²'], correta: 0, explicacao: '(4x)² − (7y)² = 16x² − 49y².' },
      { enunciado: 'Calcule <strong>51² − 49²</strong> sem elevar ao quadrado:', opcoes: ['200', '100', '4', '400'], correta: 0, explicacao: '(51 + 49)(51 − 49) = 100 · 2 = 200.' },
      { enunciado: 'Simplifique <strong>(x + 6)(x − 6) + 36</strong>:', opcoes: ['x²', 'x² + 72', '2x²', '36'], correta: 0, explicacao: 'x² − 36 + 36 = x².' },
      { enunciado: 'Desenvolva <strong>(5a + 2b)(5a − 2b)</strong>:', opcoes: ['5a² − 2b²', '25a² + 4b²', '25a² − 4b²', '10a² − 4b²'], correta: 2, explicacao: '(5a)² − (2b)² = 25a² − 4b².' },
      { enunciado: 'Calcule mentalmente <strong>31 · 29</strong> usando o produto da soma pela diferença:', opcoes: ['899', '901', '891', '889'], correta: 0, explicacao: '(30 + 1)(30 − 1) = 30² − 1² = 900 − 1 = 899.' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>x² − y² = 45</strong> e <strong>x − y = 5</strong>, qual é o valor de <strong>x + y</strong>?', opcoes: ['9', '40', '50', '15'], correta: 0, explicacao: '(x+y)(x−y) = 45 ⇒ (x+y)·5 = 45 ⇒ x + y = 9.' },
      { enunciado: 'Desenvolva <strong>(x² + 1)(x² − 1)</strong>:', opcoes: ['x⁴ − 1', 'x⁴ + 1', 'x² − 1', 'x⁴ − 2x² − 1'], correta: 0, explicacao: '(x²)² − 1² = x⁴ − 1.' },
      { enunciado: 'Se <strong>a² − b² = 72</strong> e <strong>a + b = 12</strong>, qual é o valor de <strong>a − b</strong>?', opcoes: ['5', '6', '8', '9'], correta: 1, explicacao: '(a + b)(a − b) = 72 ⇒ 12 · (a − b) = 72 ⇒ a − b = 6.' },
      { enunciado: 'Simplifique a expressão <strong>(x + 4)(x − 4) − (x + 2)(x − 2)</strong>:', opcoes: ['−20', '12', '−12', '2x² − 20'], correta: 2, explicacao: '(x² − 16) − (x² − 4) = x² − 16 − x² + 4 = −12.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-sd');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-sd-a');
    var rngB = document.getElementById('rng-sd-b');
    var valA = document.getElementById('val-sd-a');
    var valB = document.getElementById('val-sd-b');
    var elRes = document.getElementById('sd-res');
    var camada = document.getElementById('camada-sd-dinamica');
    var modo = 'quad';

    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10);
      valA.textContent = a; valB.textContent = b;
      var s = a + b, d = a - b, res = a * a - b * b;
      elRes.innerHTML = '(' + a + ' + ' + b + ')(' + a + ' − ' + b + ') = ' + s + ' · ' + d + ' = <strong>' + res + '</strong> = ' + (a * a) + ' − ' + (b * b);

      var esc = 20, h = '';
      if (modo === 'quad') {
        var pa = a * esc, pb = b * esc, pd = d * esc, ox = 120, oy = 38;
        h += '<rect x="' + ox + '" y="' + oy + '" width="' + pa + '" height="' + pd + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>';
        h += '<rect x="' + ox + '" y="' + (oy + pd) + '" width="' + pd + '" height="' + pb + '" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>';
        h += '<rect x="' + (ox + pd) + '" y="' + (oy + pd) + '" width="' + pb + '" height="' + pb + '" fill="#fee2e2" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3"/>';
        h += '<text x="' + (ox + pa / 2) + '" y="' + (oy + pd / 2 + 5) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">a · (a − b)</text>';
        h += '<text x="' + (ox + pd + pb / 2) + '" y="' + (oy + pd + pb / 2 + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">−b²</text>';
      } else {
        var pa2 = a * esc, pb2 = b * esc, pd2 = d * esc, ox2 = 44, oy2 = 76;
        h += '<rect x="' + ox2 + '" y="' + oy2 + '" width="' + pa2 + '" height="' + pd2 + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>';
        h += '<rect x="' + (ox2 + pa2) + '" y="' + oy2 + '" width="' + pb2 + '" height="' + pd2 + '" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>';
        h += '<text x="' + (ox2 + (pa2 + pb2) / 2) + '" y="' + (oy2 - 12) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Base = a + b = ' + s + '</text>';
        h += '<text x="' + (ox2 + (pa2 + pb2) / 2) + '" y="' + (oy2 + pd2 / 2 + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#1e40af">Área = ' + s + ' · ' + d + ' = ' + res + '</text>';
      }
      camada.innerHTML = h;
    }
    [rngA, rngB].forEach(function (e) { e.addEventListener('input', desenhar); });
    document.querySelectorAll('.btn-sd-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-m');
        document.querySelectorAll('.btn-sd-modo').forEach(function (x) { x.classList.toggle('ativo', x === btn); });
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
            containerId: 'lab-desafio-box',
            top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l04-mod-71',
            titulo: 'Desafio: Soma pela Diferença',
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
