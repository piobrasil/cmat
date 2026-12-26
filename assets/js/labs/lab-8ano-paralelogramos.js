/* =========================================================================
   CMAT 8º Ano — Laboratório: Paralelogramos (Mód. 94–96)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Em um paralelogramo, um ângulo mede <strong>65°</strong>. Quanto mede o ângulo <strong>oposto</strong>?', opcoes: ['65°', '115°', '130°', '25°'], correta: 0, explicacao: 'Ângulos opostos de um paralelogramo são congruentes.' },
      { enunciado: 'No mesmo paralelogramo (um ângulo de 65°), quanto mede cada ângulo <strong>consecutivo</strong>?', opcoes: ['115°', '65°', '125°', '90°'], correta: 0, explicacao: '180° − 65° = 115°.' },
      { enunciado: 'Em um paralelogramo ABCD, o lado AB mede <strong>12 cm</strong>. Quanto mede o lado oposto CD?', opcoes: ['6 cm', '12 cm', '24 cm', '18 cm'], correta: 1, explicacao: 'Os lados opostos de um paralelogramo são congruentes ⇒ CD = 12 cm.' },
      { enunciado: 'Quantos pares de lados paralelos possui todo paralelogramo?', opcoes: ['1 par', '3 pares', '2 pares', '4 pares'], correta: 2, explicacao: 'Por definição, todo paralelogramo tem 2 pares de lados opostos paralelos.' },
      { enunciado: 'Em um paralelogramo, a soma dos quatro ângulos internos é sempre igual a:', opcoes: ['180°', '270°', '540°', '360°'], correta: 3, explicacao: 'Todo quadrilátero convexo tem soma dos ângulos internos igual a 360°.' }
    ],
    nivel2: [
      { enunciado: 'Em um paralelogramo, lados opostos medem <strong>2x + 4</strong> e <strong>18</strong>. Quanto vale x?', opcoes: ['7', '11', '14', '9'], correta: 0, explicacao: '2x + 4 = 18 ⇒ 2x = 14 ⇒ x = 7.' },
      { enunciado: 'As diagonais de um paralelogramo se cruzam em M. Se <strong>AM = 9 cm</strong>, quanto mede AC?', opcoes: ['18 cm', '9 cm', '4,5 cm', '27 cm'], correta: 0, explicacao: 'M é ponto médio de AC ⇒ AC = 2 · 9 = 18 cm.' },
      { enunciado: 'Dois lados adjacentes de um paralelogramo medem <strong>8 cm</strong> e <strong>13 cm</strong>. Qual é o seu perímetro?', opcoes: ['21 cm', '42 cm', '34 cm', '104 cm'], correta: 1, explicacao: 'P = 2 · (8 + 13) = 2 · 21 = 42 cm.' },
      { enunciado: 'Em um paralelogramo, dois ângulos opostos medem <strong>3x − 10°</strong> e <strong>x + 40°</strong>. Quanto vale x?', opcoes: ['15°', '30°', '25°', '50°'], correta: 2, explicacao: 'Ângulos opostos são iguais: 3x − 10° = x + 40° ⇒ 2x = 50° ⇒ x = 25°.' },
      { enunciado: 'As diagonais AC e BD de um paralelogramo cruzam-se em M. Se <strong>BD = 24 cm</strong>, quanto mede BM?', opcoes: ['6 cm', '24 cm', '18 cm', '12 cm'], correta: 3, explicacao: 'M é ponto médio de BD ⇒ BM = 24 ÷ 2 = 12 cm.' }
    ],
    nivel3: [
      { enunciado: 'Dois ângulos consecutivos de um paralelogramo medem <strong>x + 15°</strong> e <strong>2x − 15°</strong>. Quanto vale x?', opcoes: ['60°', '45°', '50°', '70°'], correta: 0, explicacao: '3x = 180° ⇒ x = 60°.' },
      { enunciado: 'O perímetro de um paralelogramo é <strong>54 cm</strong> e o lado maior supera o menor em <strong>5 cm</strong>. Quanto mede o lado maior?', opcoes: ['11 cm', '16 cm', '14 cm', '18 cm'], correta: 1, explicacao: '2 · (x + x + 5) = 54 ⇒ 2x + 5 = 27 ⇒ x = 11 cm. Lado maior = 11 + 5 = 16 cm.' },
      { enunciado: 'Em um paralelogramo ABCD, a diagonal AC divide-o em dois triângulos. Sabendo que o perímetro de ABCD é <strong>40 cm</strong> e o perímetro do triângulo ABC é <strong>29 cm</strong>, quanto mede a diagonal AC?', opcoes: ['9 cm', '11 cm', '14 cm', '18 cm'], correta: 0, explicacao: '2 · (AB + BC) = 40 ⇒ AB + BC = 20 cm. No triângulo ABC, AB + BC + AC = 29 ⇒ AC = 29 − 20 = 9 cm.' },
      { enunciado: 'Em um paralelogramo, a medida do ângulo obtuso supera o triplo da medida do ângulo agudo em <strong>20°</strong>. Quanto mede o ângulo obtuso?', opcoes: ['40°', '120°', '140°', '160°'], correta: 2, explicacao: 'x + (3x + 20°) = 180° ⇒ 4x = 160° ⇒ x = 40°. Ângulo obtuso = 3 · 40° + 20° = 140°.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pg');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-pg-ang'), rngB = document.getElementById('rng-pg-b');
    var valA = document.getElementById('val-pg-ang'), valB = document.getElementById('val-pg-b');
    var elRes = document.getElementById('pg-res'), camada = document.getElementById('camada-pg-dinamica');
    function desenhar() {
      var ang = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10), sup = 180 - ang;
      valA.textContent = ang + '°'; valB.textContent = b + ' cm';
      elRes.innerHTML = 'Ângulos: <strong>' + ang + '°, ' + sup + '°, ' + ang + '°, ' + sup + '°</strong> • Diagonais se cruzam no ponto médio M!';
      var rad = ang * Math.PI / 180, basePx = b * 18, lado = 110;
      var dx = lado * Math.cos(rad), dy = lado * Math.sin(rad);
      var xA = 220 - (basePx + dx) / 2, yA = 205;
      var xB = xA + basePx, yB = yA;
      var xD = xA + dx, yD = yA - dy;
      var xC = xB + dx, yC = yB - dy;
      var mx = (xA + xC) / 2, my = (yA + yC) / 2;
      var h = '<polygon points="' + xA.toFixed(1) + ',' + yA + ' ' + xB.toFixed(1) + ',' + yB + ' ' + xC.toFixed(1) + ',' + yC.toFixed(1) + ' ' + xD.toFixed(1) + ',' + yD.toFixed(1) + '" fill="#eff6ff" stroke="#2563eb" stroke-width="2.6"/>';
      h += '<line x1="' + xA.toFixed(1) + '" y1="' + yA + '" x2="' + xC.toFixed(1) + '" y2="' + yC.toFixed(1) + '" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>';
      h += '<line x1="' + xB.toFixed(1) + '" y1="' + yB + '" x2="' + xD.toFixed(1) + '" y2="' + yD.toFixed(1) + '" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>';
      h += '<circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="5" fill="#dc2626"/>';
      h += '<text x="' + (mx + 10).toFixed(1) + '" y="' + (my - 6).toFixed(1) + '" font-size="11.5" font-weight="800" fill="#dc2626">M</text>';
      h += '<text x="' + (xA + 16).toFixed(1) + '" y="' + (yA - 10) + '" font-size="12" font-weight="800" fill="#1e40af">' + ang + '°</text>';
      h += '<text x="' + (xB - 34).toFixed(1) + '" y="' + (yB - 10) + '" font-size="12" font-weight="800" fill="#6d28d9">' + sup + '°</text>';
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
            idAtividade: 'lab-8ef-l05-mod-94-96',
            titulo: 'Desafio: Paralelogramos',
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
