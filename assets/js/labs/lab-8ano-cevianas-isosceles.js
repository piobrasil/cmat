/* =========================================================================
   CMAT 8º Ano — Laboratório: Cevianas e Triângulo Isósceles (Mód. 125–126)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual ceviana liga um vértice ao ponto médio do lado oposto?', opcoes: ['Mediana', 'Altura', 'Bissetriz', 'Diagonal'], correta: 0, explicacao: 'Mediana liga o vértice ao ponto médio.' },
      { enunciado: 'Em relação à base de um triângulo isósceles, mediana, bissetriz e altura:', opcoes: ['Coincidem num único segmento', 'São paralelas', 'Nunca se tocam', 'Formam 60°'], correta: 0, explicacao: 'Pela simetria do isósceles, as três cevianas relativas à base coincidem!' },
      { enunciado: 'Qual ceviana parte de um vértice e forma ângulo de <strong>90°</strong> com o lado oposto (ou seu prolongamento)?', opcoes: ['Mediana', 'Altura', 'Bissetriz', 'Mediatriz'], correta: 1, explicacao: 'A altura é sempre perpendicular à reta suporte do lado oposto.' },
      { enunciado: 'Qual ceviana divide um ângulo interno do triângulo em dois ângulos congruentes?', opcoes: ['Altura', 'Mediana', 'Bissetriz', 'Base'], correta: 2, explicacao: 'A bissetriz interna divide o ângulo em duas metades iguais.' },
      { enunciado: 'Em um triângulo <strong>equilátero</strong>, em quantos vértices a altura, a mediana e a bissetriz coincidem?', opcoes: ['Em nenhum', 'Em apenas 1', 'Em apenas 2', 'Nos 3 vértices'], correta: 3, explicacao: 'Como os 3 lados são iguais, as três cevianas coincidem em todos os 3 vértices.' }
    ],
    nivel2: [
      { enunciado: 'Num triângulo isósceles de base 16 cm e ângulo do vértice 40°, a altura divide a base em:', opcoes: ['8 cm e 8 cm', '10 cm e 6 cm', '12 cm e 4 cm', '16 cm e 0 cm'], correta: 0, explicacao: 'A altura também é mediana: divide 16 cm ao meio (8 e 8).' },
      { enunciado: 'Num triângulo isósceles, cada ângulo da base mede <strong>65°</strong>. Quanto mede o ângulo do vértice?', opcoes: ['50°', '65°', '115°', '25°'], correta: 0, explicacao: '180° − (65° + 65°) = 180° − 130° = 50°.' },
      { enunciado: 'Num triângulo isósceles com ângulo do vértice igual a <strong>70°</strong>, quanto mede cada ângulo da base?', opcoes: ['70°', '55°', '110°', '35°'], correta: 1, explicacao: '(180° − 70°) ÷ 2 = 110° ÷ 2 = 55°.' },
      { enunciado: 'Num triângulo isósceles de lados iguais <strong>10 cm</strong> e base <strong>12 cm</strong>, quanto mede a altura relativa à base?', opcoes: ['10 cm', '6 cm', '8 cm', '4 cm'], correta: 2, explicacao: 'A altura divide a base em 6 cm e 6 cm ⇒ h = √(10² − 6²) = √64 = 8 cm.' },
      { enunciado: 'Em um triângulo isósceles ABC (AB = AC), a altura AH divide a base BC em BM e MC. Se <strong>BM = 2x + 3</strong> e <strong>MC = x + 7</strong>, quanto mede a base inteira <strong>BC</strong>?', opcoes: ['4 cm', '11 cm', '14 cm', '22 cm'], correta: 3, explicacao: 'BM = MC ⇒ 2x + 3 = x + 7 ⇒ x = 4. Assim, BM = MC = 11 cm e BC = 22 cm.' }
    ],
    nivel3: [
      { enunciado: 'No mesmo triângulo (vértice 40°), cada metade do ângulo do vértice dividida pela altura mede:', opcoes: ['20°', '40°', '70°', '35°'], correta: 0, explicacao: 'A altura também é bissetriz: 40° ÷ 2 = 20°.' },
      { enunciado: 'Num triângulo isósceles ABC (AB = AC), a bissetriz do ângulo do vértice forma 90° com a base. Se cada metade do ângulo do vértice mede <strong>2x</strong> e cada ângulo da base mede <strong>3x</strong>, quanto mede o ângulo do vértice inteiro <strong>Â</strong>?', opcoes: ['72°', '36°', '54°', '60°'], correta: 0, explicacao: 'No triângulo retângulo formado: 2x + 3x = 90° ⇒ 5x = 90° ⇒ x = 18° ⇒ Â = 4x = 72°.' },
      { enunciado: 'Um triângulo isósceles tem perímetro <strong>36 cm</strong> e base <strong>16 cm</strong>. Quanto mede a altura relativa à base?', opcoes: ['8 cm', '6 cm', '10 cm', '12 cm'], correta: 1, explicacao: 'Cada lado igual mede (36 − 16) ÷ 2 = 10 cm. A altura divide a base em 8 cm e 8 cm ⇒ h = √(10² − 8²) = √36 = 6 cm.' },
      { enunciado: 'Em um triângulo isósceles ABC (AB = AC), os ângulos da base medem <strong>2x + 15°</strong> e <strong>3x − 5°</strong>. Quanto mede o ângulo do vértice <strong>Â</strong>?', opcoes: ['55°', '60°', '70°', '80°'], correta: 2, explicacao: '2x + 15° = 3x − 5° ⇒ x = 20°. Cada ângulo da base mede 55°. Logo, Â = 180° − 55° − 55° = 70°.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-cv');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-cv-x'), val = document.getElementById('val-cv-x');
    var elRes = document.getElementById('cv-res'), camada = document.getElementById('camada-cv-dinamica');
    function desenhar() {
      var dx = parseInt(rng.value, 10), ax = 220 + dx, ay = 52, bx = 80, by = 220, cx = 360, cy = 220;
      var iso = (dx === 0);
      val.textContent = iso ? '0 (Isósceles!)' : (dx > 0 ? '+' + dx : String(dx)) + ' (Escaleno)';
      elRes.innerHTML = iso
        ? '<span style="color:#16a34a;">✓ Triângulo Isósceles: Altura, Mediana e Bissetriz COINCIDEM!</span>'
        : 'Escaleno: <span style="color:#dc2626;">Altura (90°)</span>, <span style="color:#2563eb;">Mediana (meio)</span> e <span style="color:#7c3aed;">Bissetriz</span> se separam!';
      var mx = (bx + cx) / 2;
      var l1 = Math.hypot(ax - bx, ay - by), l2 = Math.hypot(ax - cx, ay - cy);
      var bxBis = (l2 * bx + l1 * cx) / (l1 + l2);
      var h = '<polygon points="' + ax + ',' + ay + ' ' + bx + ',' + by + ' ' + cx + ',' + cy + '" fill="#eff6ff" stroke="#0f172a" stroke-width="2.4"/>';
      h += '<line x1="' + ax + '" y1="' + ay + '" x2="' + ax + '" y2="' + by + '" stroke="#dc2626" stroke-width="2.4"/>';
      h += '<line x1="' + ax + '" y1="' + ay + '" x2="' + mx + '" y2="' + by + '" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/>';
      h += '<line x1="' + ax + '" y1="' + ay + '" x2="' + bxBis.toFixed(1) + '" y2="' + by + '" stroke="#7c3aed" stroke-width="2.2"/>';
      h += '<circle cx="' + ax + '" cy="' + ay + '" r="5" fill="#0f172a"/>';
      camada.innerHTML = h;
    }
    rng.addEventListener('input', desenhar);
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
            containerId: 'lab-desafio-box', top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l07-mod-125-126', titulo: 'Desafio: Cevianas e Isósceles', banco: BANCO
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
