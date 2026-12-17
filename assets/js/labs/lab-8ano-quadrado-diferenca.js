/* =========================================================================
   CMAT 8º Ano — Laboratório: Quadrado da Diferença (Mód. 70)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Desenvolva <strong>(x − 6)²</strong>:', opcoes: ['x² − 12x + 36', 'x² − 36', 'x² − 12x − 36', 'x² − 6x + 36'], correta: 0, explicacao: 'x² − 2·x·6 + 6² = x² − 12x + 36.' },
      { enunciado: 'Em <strong>(a − b)² = a² − 2ab + b²</strong>, o sinal do termo b² é:', opcoes: ['Sempre positivo (+b²)', 'Sempre negativo (−b²)', 'Depende de a', 'Zero'], correta: 0, explicacao: '(−b)·(−b) = +b².' },
      { enunciado: 'Calcule <strong>29²</strong> como (30 − 1)²:', opcoes: ['841', '899', '871', '901'], correta: 0, explicacao: '900 − 60 + 1 = 841.' }
    ],
    nivel2: [
      { enunciado: 'Desenvolva <strong>(3x − 4)²</strong>:', opcoes: ['9x² − 24x + 16', '9x² − 12x + 16', '9x² − 16', '6x² − 24x + 16'], correta: 0, explicacao: '9x² − 2·3x·4 + 16 = 9x² − 24x + 16.' },
      { enunciado: 'Desenvolva <strong>(5y − 2z)²</strong>:', opcoes: ['25y² − 20yz + 4z²', '25y² − 10yz + 4z²', '25y² − 4z²', '25y² − 20yz − 4z²'], correta: 0, explicacao: '(5y)² − 2(5y)(2z) + (2z)² = 25y² − 20yz + 4z².' },
      { enunciado: 'Simplifique <strong>(x + 2)² − (x − 2)²</strong>:', opcoes: ['8x', '8', '4x', '2x² + 8'], correta: 0, explicacao: '(x² + 4x + 4) − (x² − 4x + 4) = 8x.' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>a − b = 5</strong> e <strong>ab = 6</strong>, quanto vale <strong>a² + b²</strong>?', opcoes: ['37', '25', '13', '31'], correta: 0, explicacao: '(a−b)² = a² − 2ab + b² ⇒ 25 = a² + b² − 12 ⇒ a² + b² = 37.' },
      { enunciado: 'Calcule <strong>98²</strong> usando (100 − 2)²:', opcoes: ['9604', '9804', '9600', '9996'], correta: 0, explicacao: '10000 − 400 + 4 = 9604.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-qd');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-qd-a');
    var rngB = document.getElementById('rng-qd-b');
    var valA = document.getElementById('val-qd-a');
    var valB = document.getElementById('val-qd-b');
    var elRes = document.getElementById('qd-res');
    var elDet = document.getElementById('qd-det');
    var camada = document.getElementById('camada-qd-dinamica');
    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10);
      valA.textContent = a; valB.textContent = b;
      var d = a - b, a2 = a * a, ab = a * b, b2 = b * b;
      elRes.innerHTML = '(' + a + ' − ' + b + ')² = ' + d + '² = <strong>' + (d * d) + '</strong>';
      elDet.innerHTML = 'a² (' + a2 + ') − 2ab (' + (2 * ab) + ') + b² (' + b2 + ') = <strong>' + (a2 - 2 * ab + b2) + '</strong>';

      var total = 196, esc = total / a;
      var pd = d * esc, pb = b * esc, ox = 122, oy = 36;
      var h = '';
      h += '<rect x="' + ox + '" y="' + oy + '" width="' + pd.toFixed(1) + '" height="' + pd.toFixed(1) + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>';
      h += '<rect x="' + (ox + pd).toFixed(1) + '" y="' + oy + '" width="' + pb.toFixed(1) + '" height="' + pd.toFixed(1) + '" fill="#fee2e2" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3"/>';
      h += '<rect x="' + ox + '" y="' + (oy + pd).toFixed(1) + '" width="' + pd.toFixed(1) + '" height="' + pb.toFixed(1) + '" fill="#fee2e2" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3"/>';
      h += '<rect x="' + (ox + pd).toFixed(1) + '" y="' + (oy + pd).toFixed(1) + '" width="' + pb.toFixed(1) + '" height="' + pb.toFixed(1) + '" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
      h += '<text x="' + (ox + pd / 2).toFixed(1) + '" y="' + (oy + pd / 2 + 5).toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#1e40af">(a−b)² = ' + (d * d) + '</text>';
      h += '<text x="' + (ox + pd + pb / 2).toFixed(1) + '" y="' + (oy + pd + pb / 2 + 4).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">+b²</text>';
      h += '<text x="' + (ox + total / 2).toFixed(1) + '" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Quadrado original a = ' + a + ' (recorte b = ' + b + ')</text>';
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
            idAtividade: 'lab-8ef-l04-mod-70',
            titulo: 'Desafio: Quadrado da Diferença',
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
