/* =========================================================================
   CMAT 8º Ano — Laboratório: Trapézios e Base Média (Mód. 100–102)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Um trapézio tem bases <strong>18 cm</strong> e <strong>10 cm</strong>. Quanto mede sua base média?', opcoes: ['14 cm', '8 cm', '4 cm', '28 cm'], correta: 0, explicacao: 'M = (18 + 10) ÷ 2 = 14 cm.' },
      { enunciado: 'No mesmo trapézio (bases 18 cm e 10 cm), quanto mede a <strong>mediana de Euler</strong>?', opcoes: ['4 cm', '14 cm', '8 cm', '9 cm'], correta: 0, explicacao: 'Mₑ = (18 − 10) ÷ 2 = 4 cm.' }
    ],
    nivel2: [
      { enunciado: 'Em um trapézio isósceles, um ângulo da base maior mede <strong>70°</strong>. Quanto mede cada ângulo da base menor?', opcoes: ['110°', '70°', '140°', '90°'], correta: 0, explicacao: 'Ângulos colaterais entre bases paralelas somam 180°: 180° − 70° = 110°.' },
      { enunciado: 'A base média de um trapézio mede <strong>15 cm</strong> e a base menor mede <strong>11 cm</strong>. Quanto mede a base maior?', opcoes: ['19 cm', '26 cm', '13 cm', '20 cm'], correta: 0, explicacao: '(B + 11)/2 = 15 ⇒ B + 11 = 30 ⇒ B = 19 cm.' }
    ],
    nivel3: [
      { enunciado: 'Se a base média de um trapézio é <strong>20 cm</strong> e a mediana de Euler é <strong>6 cm</strong>, qual é a base maior B?', opcoes: ['26 cm', '14 cm', '23 cm', '32 cm'], correta: 0, explicacao: 'M + Mₑ = (B+b)/2 + (B−b)/2 = B ⇒ 20 + 6 = 26 cm.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-tz');
    if (!svg) return;
    iniciado = true;

    var rngB = document.getElementById('rng-tz-B'), rngb = document.getElementById('rng-tz-b');
    var valB = document.getElementById('val-tz-B'), valb = document.getElementById('val-tz-b');
    var elRes = document.getElementById('tz-res'), camada = document.getElementById('camada-tz-dinamica');
    function desenhar() {
      var B = parseInt(rngB.value, 10), b = parseInt(rngb.value, 10);
      if (b >= B) b = B - 2;
      valB.textContent = B + ' cm'; valb.textContent = b + ' cm';
      var M = (B + b) / 2, ME = (B - b) / 2;
      var fmt = function (v) { return Number.isInteger(v) ? v : v.toFixed(1).replace('.', ','); };
      elRes.innerHTML = 'Base média M = <strong>' + fmt(M) + ' cm</strong> &nbsp;•&nbsp; Mediana de Euler M<sub>E</sub> = <strong>' + fmt(ME) + ' cm</strong>';
      var esc = 15, wB = B * esc, wb = b * esc, cx = 220, yTop = 64, yBot = 204, yMid = (yTop + yBot) / 2;
      var x1 = cx - wB / 2, x2 = cx + wB / 2, x3 = cx + wb / 2, x4 = cx - wb / 2;
      var xm1 = (x1 + x4) / 2, xm2 = (x2 + x3) / 2;
      var h = '<polygon points="' + x1 + ',' + yBot + ' ' + x2 + ',' + yBot + ' ' + x3 + ',' + yTop + ' ' + x4 + ',' + yTop + '" fill="#eff6ff" stroke="#2563eb" stroke-width="2.6"/>';
      h += '<line x1="' + x1 + '" y1="' + yBot + '" x2="' + x3 + '" y2="' + yTop + '" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="4 3"/>';
      h += '<line x1="' + x2 + '" y1="' + yBot + '" x2="' + x4 + '" y2="' + yTop + '" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="4 3"/>';
      h += '<line x1="' + xm1 + '" y1="' + yMid + '" x2="' + xm2 + '" y2="' + yMid + '" stroke="#16a34a" stroke-width="3.2"/>';
      var xe1 = cx - (ME * esc) / 2, xe2 = cx + (ME * esc) / 2;
      h += '<line x1="' + xe1 + '" y1="' + yMid + '" x2="' + xe2 + '" y2="' + yMid + '" stroke="#dc2626" stroke-width="5"/>';
      h += '<text x="220" y="' + (yTop - 10) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6d28d9">b = ' + b + ' cm</text>';
      h += '<text x="220" y="' + (yBot + 20) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">B = ' + B + ' cm</text>';
      h += '<text x="220" y="' + (yMid - 10) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">M = ' + fmt(M) + ' cm (Euler = ' + fmt(ME) + ' cm)</text>';
      camada.innerHTML = h;
    }
    [rngB, rngb].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l05-mod-100-102',
            titulo: 'Desafio: Trapézios',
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
