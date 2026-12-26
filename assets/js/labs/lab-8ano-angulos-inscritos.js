/* =========================================================================
   CMAT 8º Ano — Laboratório: Ângulos Inscritos (Mód. 165–166)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Se o ângulo central mede <strong>100°</strong>, o ângulo inscrito no mesmo arco mede:', opcoes: ['50°', '100°', '200°', '80°'], correta: 0, explicacao: 'Inscrito = metade do central (100° ÷ 2 = 50°).' },
      { enunciado: 'Se um ângulo inscrito mede <strong>38°</strong>, quanto mede o arco correspondente?', opcoes: ['76°', '19°', '38°', '142°'], correta: 0, explicacao: 'Arco = dobro do inscrito (2 · 38° = 76°).' },
      { enunciado: 'Dois ângulos inscritos diferentes determinam o <strong>mesmo arco</strong> de 84°. Cada um deles mede:', opcoes: ['84°', '42°', '21°', '168°'], correta: 1, explicacao: 'Ângulos inscritos no mesmo arco são iguais e medem 84° ÷ 2 = 42°.' },
      { enunciado: 'Um ângulo inscrito mede <strong>62°</strong>. Quanto mede o ângulo central correspondente ao mesmo arco?', opcoes: ['31°', '62°', '124°', '118°'], correta: 2, explicacao: 'O ângulo central é o dobro do inscrito: 2 · 62° = 124°.' },
      { enunciado: 'Se um arco mede <strong>150°</strong>, qualquer ângulo inscrito nesse arco mede:', opcoes: ['150°', '300°', '30°', '75°'], correta: 3, explicacao: 'Inscrito = metade da medida do arco: 150° ÷ 2 = 75°.' }
    ],
    nivel2: [
      { enunciado: 'Um ângulo de segmento (corda + tangente) que enxerga um arco de 130° mede:', opcoes: ['65°', '130°', '260°', '50°'], correta: 0, explicacao: 'Mesma regra da metade: 130° ÷ 2 = 65°.' },
      { enunciado: 'Em um quadrilátero inscrito em uma circunferência, um ângulo interno mede <strong>78°</strong>. Quanto mede o ângulo oposto a ele?', opcoes: ['102°', '78°', '156°', '39°'], correta: 0, explicacao: 'Ângulos opostos de um quadrilátero inscrito são suplementares: 180° − 78° = 102°.' },
      { enunciado: 'Um ângulo de segmento (entre corda e tangente) mede <strong>54°</strong>. Quanto mede o arco subentendido pela corda?', opcoes: ['27°', '108°', '54°', '126°'], correta: 1, explicacao: 'Arco = dobro do ângulo de segmento: 2 · 54° = 108°.' },
      { enunciado: 'Um ângulo inscrito mede <strong>x + 15°</strong> e o ângulo central correspondente mede <strong>110°</strong>. Quanto vale <strong>x</strong>?', opcoes: ['95°', '55°', '40°', '35°'], correta: 2, explicacao: 'x + 15° = 110° ÷ 2 = 55° ⇒ x = 40°.' },
      { enunciado: 'Uma corda AB define um arco menor de <strong>100°</strong>. Quanto mede o ângulo inscrito com vértice no arco menor que enxerga o arco maior?', opcoes: ['50°', '100°', '260°', '130°'], correta: 3, explicacao: 'Arco maior = 360° − 100° = 260° ⇒ inscrito = 260° ÷ 2 = 130°.' }
    ],
    nivel3: [
      { enunciado: 'Se o ângulo central mede <strong>2x + 10°</strong> e o inscrito no mesmo arco mede <strong>45°</strong>, x vale:', opcoes: ['40°', '35°', '45°', '20°'], correta: 0, explicacao: '2x + 10° = 90° ⇒ x = 40°.' },
      { enunciado: 'Em um quadrilátero inscrito em uma circunferência, dois ângulos opostos medem <strong>2x + 10°</strong> e <strong>3x + 20°</strong>. Quanto mede o menor desses dois ângulos?', opcoes: ['70°', '30°', '110°', '60°'], correta: 0, explicacao: '(2x + 10°) + (3x + 20°) = 180° ⇒ 5x = 150° ⇒ x = 30°. Os ângulos são 70° e 110°; o menor mede 70°.' },
      { enunciado: 'Três pontos A, B e C dividem uma circunferência em arcos tais que <strong>AB = 110°</strong> e <strong>BC = 130°</strong>. Quanto mede o ângulo inscrito <strong>B̂</strong> (que enxerga o arco CA)?', opcoes: ['120°', '60°', '65°', '55°'], correta: 1, explicacao: 'O arco CA mede 360° − 110° − 130° = 120°. Logo, B̂ = 120° ÷ 2 = 60°.' },
      { enunciado: 'Um ângulo central e um ângulo inscrito correspondentes ao mesmo arco menor AB somam <strong>126°</strong>. Quanto mede o arco menor AB?', opcoes: ['42°', '63°', '84°', '96°'], correta: 2, explicacao: 'Se o inscrito mede α, o central mede 2α. Então α + 2α = 126° ⇒ α = 42° ⇒ arco AB = 2α = 84°.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ai');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-ai-a'), val = document.getElementById('val-ai-a');
    var elRes = document.getElementById('ai-res'), camada = document.getElementById('camada-ai-dinamica');
    function desenhar() {
      var a = parseInt(rng.value, 10), ins = a / 2;
      val.textContent = a + '°';
      elRes.innerHTML = 'Central = <strong>' + a + '°</strong> &nbsp;•&nbsp; Inscrito = <strong>' + ins + '°</strong> (sempre metade!)';
      var cx = 220, cy = 144, R = 90, half = (a / 2) * Math.PI / 180;
      var ax = cx - R * Math.sin(half), ay = cy + R * Math.cos(half);
      var bx = cx + R * Math.sin(half), by = cy + R * Math.cos(half);
      var vx = cx, vy = cy - R;
      var h = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eff6ff" stroke="#94a3b8" stroke-width="2"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="#2563eb" stroke-width="2.2"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#2563eb" stroke-width="2.2"/>';
      h += '<line x1="' + vx + '" y1="' + vy + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.4"/>';
      h += '<line x1="' + vx + '" y1="' + vy + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.4"/>';
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#2563eb"/><circle cx="' + vx + '" cy="' + vy + '" r="5" fill="#7c3aed"/>';
      h += '<text x="' + cx + '" y="' + (cy + 26) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e40af">' + a + '°</text>';
      h += '<text x="' + vx + '" y="' + (vy - 10) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">Inscrito = ' + ins + '°</text>';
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
            idAtividade: 'lab-8ef-l08-mod-165-166', titulo: 'Desafio: Ângulos Inscritos', banco: BANCO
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
