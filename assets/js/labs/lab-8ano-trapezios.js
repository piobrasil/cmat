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
      { enunciado: 'No mesmo trapézio (bases 18 cm e 10 cm), quanto mede a <strong>mediana de Euler</strong>?', opcoes: ['4 cm', '14 cm', '8 cm', '9 cm'], correta: 0, explicacao: 'Mₑ = (18 − 10) ÷ 2 = 4 cm.' },
      { enunciado: 'Um trapézio tem bases <strong>12 cm</strong> e <strong>8 cm</strong>. Quanto mede sua base média?', opcoes: ['10 cm', '2 cm', '4 cm', '20 cm'], correta: 0, explicacao: 'M = (B + b) ÷ 2 = (12 + 8) ÷ 2 = 10 cm.' },
      { enunciado: 'Quantos pares de lados <strong>paralelos</strong> possui um trapézio?', opcoes: ['Apenas 1 par', '2 pares', 'Nenhum par', '4 lados paralelos'], correta: 0, explicacao: 'Por definição, o trapézio tem exatamente um par de lados paralelos (suas bases).' },
      { enunciado: 'Qual trapézio tem dois ângulos internos iguais a <strong>90°</strong>?', opcoes: ['Trapézio retângulo', 'Trapézio isósceles', 'Trapézio escaleno', 'Losango'], correta: 0, explicacao: 'No trapézio retângulo, um dos lados não paralelos é perpendicular às duas bases, formando dois ângulos de 90°.' }
    ],
    nivel2: [
      { enunciado: 'Em um trapézio isósceles, um ângulo da base maior mede <strong>70°</strong>. Quanto mede cada ângulo da base menor?', opcoes: ['110°', '70°', '140°', '90°'], correta: 0, explicacao: 'Ângulos colaterais entre bases paralelas somam 180°: 180° − 70° = 110°.' },
      { enunciado: 'A base média de um trapézio mede <strong>15 cm</strong> e a base menor mede <strong>11 cm</strong>. Quanto mede a base maior?', opcoes: ['19 cm', '26 cm', '13 cm', '20 cm'], correta: 0, explicacao: '(B + 11)/2 = 15 ⇒ B + 11 = 30 ⇒ B = 19 cm.' },
      { enunciado: 'A base média de um trapézio mede <strong>16 cm</strong> e a base maior mede <strong>22 cm</strong>. Quanto mede a base menor?', opcoes: ['10 cm', '19 cm', '6 cm', '12 cm'], correta: 0, explicacao: '(22 + b) ÷ 2 = 16 ⇒ 22 + b = 32 ⇒ b = 10 cm.' },
      { enunciado: 'Em um trapézio, os ângulos da base maior medem <strong>65°</strong> e <strong>50°</strong>. Quais são os dois ângulos da base menor?', opcoes: ['115° e 130°', '65° e 50°', '120° e 125°', '100° e 145°'], correta: 0, explicacao: 'Os ângulos colaterais junto ao mesmo lado não paralelo somam 180°: 180° − 65° = 115° e 180° − 50° = 130°.' },
      { enunciado: 'As bases de um trapézio medem <strong>24 cm</strong> e <strong>14 cm</strong>. Qual é a medida da <strong>mediana de Euler</strong>?', opcoes: ['5 cm', '19 cm', '10 cm', '7 cm'], correta: 0, explicacao: 'Mₑ = (B − b) ÷ 2 = (24 − 14) ÷ 2 = 5 cm.' }
    ],
    nivel3: [
      { enunciado: 'Se a base média de um trapézio é <strong>20 cm</strong> e a mediana de Euler é <strong>6 cm</strong>, qual é a base maior B?', opcoes: ['26 cm', '14 cm', '23 cm', '32 cm'], correta: 0, explicacao: 'M + Mₑ = (B+b)/2 + (B−b)/2 = B ⇒ 20 + 6 = 26 cm.' },
      { enunciado: 'As bases de um trapézio são <strong>B = 3x + 2</strong> e <strong>b = x + 6</strong>. Se a mediana de Euler mede <strong>5 cm</strong>, quanto mede a <strong>base média</strong>?', opcoes: ['18 cm', '13 cm', '23 cm', '16 cm'], correta: 0, explicacao: 'Mₑ = [(3x + 2) − (x + 6)] ÷ 2 = x − 2 = 5 ⇒ x = 7. Logo B = 23 e b = 13 ⇒ M = (23 + 13) ÷ 2 = 18 cm.' },
      { enunciado: 'Em um trapézio <strong>isósceles</strong> de bases <strong>22 cm</strong> e <strong>10 cm</strong> e altura <strong>8 cm</strong>, quanto mede cada lado não paralelo?', opcoes: ['8 cm', '10 cm', '12 cm', '14 cm'], correta: 1, explicacao: 'Cada projeção lateral mede (22 − 10) ÷ 2 = 6 cm. No triângulo retângulo de catetos 6 cm e 8 cm: lado = √(6² + 8²) = √100 = 10 cm.' },
      { enunciado: 'A base maior de um trapézio mede o <strong>triplo</strong> da base menor. Se a base média mede <strong>16 cm</strong>, qual é a medida da <strong>mediana de Euler</strong>?', opcoes: ['8 cm', '12 cm', '6 cm', '4 cm'], correta: 0, explicacao: 'Com B = 3b: M = (3b + b) ÷ 2 = 2b = 16 ⇒ b = 8 cm e B = 24 cm. Logo Mₑ = (24 − 8) ÷ 2 = 8 cm.' }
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
