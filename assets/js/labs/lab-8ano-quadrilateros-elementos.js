/* =========================================================================
   CMAT 8º Ano — Laboratório: Quadriláteros e Seus Elementos (Mód. 91–93)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'A soma dos ângulos internos de qualquer quadrilátero convexo é:', opcoes: ['360°', '180°', '540°', '270°'], correta: 0, explicacao: 'Sᵢ = (4 − 2) · 180° = 360°.' },
      { enunciado: 'Três ângulos de um quadrilátero medem 80°, 90° e 110°. Quanto mede o 4º ângulo?', opcoes: ['80°', '90°', '70°', '100°'], correta: 0, explicacao: '360° − (80 + 90 + 110) = 360° − 280° = 80°.' }
    ],
    nivel2: [
      { enunciado: 'Os ângulos de um quadrilátero medem x, x + 20°, 100° e 80°. Quanto vale x?', opcoes: ['80°', '90°', '70°', '100°'], correta: 0, explicacao: '2x + 200° = 360° ⇒ x = 80°.' },
      { enunciado: 'Um quadrilátero com exatamente <strong>um par</strong> de lados paralelos é um:', opcoes: ['Trapézio', 'Paralelogramo', 'Losango', 'Retângulo'], correta: 0, explicacao: 'Trapézio possui apenas um par de lados paralelos (as bases).' }
    ],
    nivel3: [
      { enunciado: 'Os ângulos internos de um quadrilátero são x, 2x, 3x e 4x. Quanto mede o maior ângulo?', opcoes: ['144°', '36°', '108°', '120°'], correta: 0, explicacao: '10x = 360° ⇒ x = 36° ⇒ maior = 4 · 36° = 144°.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-qe');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-qe-a'), rngB = document.getElementById('rng-qe-b'), rngC = document.getElementById('rng-qe-c');
    var valA = document.getElementById('val-qe-a'), valB = document.getElementById('val-qe-b'), valC = document.getElementById('val-qe-c');
    var elRes = document.getElementById('qe-res'), camada = document.getElementById('camada-qe-dinamica');
    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10), c = parseInt(rngC.value, 10);
      var d = 360 - (a + b + c);
      valA.textContent = a + '°'; valB.textContent = b + '°'; valC.textContent = c + '°';
      var valido = d > 15 && d < 170;
      elRes.innerHTML = valido
        ? 'Â=' + a + '° • B̂=' + b + '° • Ĉ=' + c + '° • <strong>D̂=' + d + '°</strong> (Soma = 360°)'
        : '<span style="color:#dc2626;">D̂ = ' + d + '° (reduza os outros ângulos para manter o quadrilátero convexo!)</span>';
      var offA = (a - 90) * 0.7, offB = (b - 90) * 0.7, offC = (c - 90) * 0.5;
      var pA = [100 + offA, 210], pB = [330 - offB, 210], pC = [315 + offC, 62], pD = [120 - offC, 72];
      var h = '<polygon points="' + [pA, pB, pC, pD].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="' + (valido ? '#eff6ff' : '#fef2f2') + '" stroke="' + (valido ? '#2563eb' : '#ef4444') + '" stroke-width="2.6"/>';
      h += '<line x1="' + pA[0].toFixed(1) + '" y1="' + pA[1].toFixed(1) + '" x2="' + pC[0].toFixed(1) + '" y2="' + pC[1].toFixed(1) + '" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>';
      [[pA,'A: '+a+'°',-18,18],[pB,'B: '+b+'°',18,18],[pC,'C: '+c+'°',18,-10],[pD,'D: '+d+'°',-18,-10]].forEach(function (v) {
        h += '<circle cx="' + v[0][0].toFixed(1) + '" cy="' + v[0][1].toFixed(1) + '" r="4.5" fill="#1e40af"/>';
        h += '<text x="' + (v[0][0] + v[2]).toFixed(1) + '" y="' + (v[0][1] + v[3]).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">' + v[1] + '</text>';
      });
      camada.innerHTML = h;
    }
    [rngA, rngB, rngC].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l05-mod-91-93',
            titulo: 'Desafio: Quadriláteros',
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
