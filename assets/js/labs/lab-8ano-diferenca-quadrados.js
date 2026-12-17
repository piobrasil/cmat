/* =========================================================================
   CMAT 8º Ano — Laboratório: Diferença de Quadrados (Mód. 76)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Fatore <strong>x² − 64</strong>:', opcoes: ['(x + 8)(x − 8)', '(x − 8)²', '(x + 64)(x − 1)', 'x(x − 64)'], correta: 0, explicacao: '√(x²)=x e √64=8 ⇒ (x+8)(x−8).' },
      { enunciado: 'Fatore <strong>9a² − 16</strong>:', opcoes: ['(3a + 4)(3a − 4)', '(3a − 4)²', '(9a + 4)(a − 4)', '(3a + 16)(3a − 1)'], correta: 0, explicacao: '√(9a²)=3a e √16=4 ⇒ (3a+4)(3a−4).' }
    ],
    nivel2: [
      { enunciado: 'Fatore <strong>25m² − 49n²</strong>:', opcoes: ['(5m + 7n)(5m − 7n)', '(5m − 7n)²', '(25m + 7n)(m − 7n)', '(5m + 49n)(5m − n)'], correta: 0, explicacao: '(5m)² − (7n)² = (5m + 7n)(5m − 7n).' },
      { enunciado: 'Calcule <strong>65² − 35²</strong> usando fatoração:', opcoes: ['3000', '900', '100', '3500'], correta: 0, explicacao: '(65 + 35)(65 − 35) = 100 · 30 = 3000.' }
    ],
    nivel3: [
      { enunciado: 'Qual expressão <strong>NÃO</strong> pode ser fatorada como diferença de quadrados nos reais?', opcoes: ['x² + 25', 'x² − 1', '100 − y²', '4x² − 9'], correta: 0, explicacao: 'x² + 25 é SOMA de quadrados, não diferença!' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-dq');
    if (!svg) return;
    iniciado = true;

    var rngP = document.getElementById('rng-dq-p'), rngQ = document.getElementById('rng-dq-q');
    var valP = document.getElementById('val-dq-p'), valQ = document.getElementById('val-dq-q');
    var elRes = document.getElementById('dq-res'), camada = document.getElementById('camada-dq-dinamica');
    function desenhar() {
      var p = parseInt(rngP.value, 10), q = parseInt(rngQ.value, 10);
      valP.textContent = p; valQ.textContent = q;
      var p2 = p * p, q2 = q * q, px = (p === 1 ? 'x' : p + 'x');
      elRes.innerHTML = (p2 === 1 ? '' : p2) + 'x<sup>2</sup> − ' + q2 + ' = <strong>(' + px + ' + ' + q + ')(' + px + ' − ' + q + ')</strong>';
      var h = '<rect x="24" y="28" width="392" height="58" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="2"/>';
      h += '<text x="220" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#991b1b">' + (p2 === 1 ? '' : p2) + 'x² − ' + q2 + '</text>';
      h += '<text x="125" y="120" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">√ = ' + px + '</text>';
      h += '<text x="315" y="120" text-anchor="middle" font-size="13" font-weight="800" fill="#7c3aed">√ = ' + q + '</text>';
      h += '<rect x="36" y="148" width="176" height="68" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>';
      h += '<rect x="228" y="148" width="176" height="68" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.2"/>';
      h += '<text x="124" y="189" text-anchor="middle" font-size="19" font-weight="800" fill="#1e3a8a">(' + px + ' + ' + q + ')</text>';
      h += '<text x="316" y="189" text-anchor="middle" font-size="19" font-weight="800" fill="#5b21b6">(' + px + ' − ' + q + ')</text>';
      camada.innerHTML = h;
    }
    [rngP, rngQ].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l05-mod-76',
            titulo: 'Desafio: Diferença de Quadrados',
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
