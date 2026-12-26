/* =========================================================================
   CMAT 8º Ano — Laboratório: Ângulos dos Polígonos Regulares (Mód. 65–67)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Quanto mede cada ângulo externo de um <strong>hexágono regular</strong> (n = 6)?', opcoes: ['60°', '120°', '45°', '72°'], correta: 0, explicacao: 'aₑ = 360° ÷ 6 = 60°.' },
      { enunciado: 'Quanto mede cada ângulo interno de um <strong>hexágono regular</strong>?', opcoes: ['120°', '108°', '135°', '90°'], correta: 0, explicacao: 'aᵢ = 180° − 60° = 120°.' },
      { enunciado: 'Quais são os 3 únicos polígonos regulares que <strong>ladrilham o plano sozinhos</strong>?', opcoes: ['Triângulo, quadrado e hexágono', 'Triângulo, pentágono e hexágono', 'Quadrado, pentágono e octógono', 'Todos os polígonos regulares'], correta: 0, explicacao: '60°, 90° e 120° são os únicos que dividem 360° exatamente.' },
      { enunciado: 'Quanto mede cada ângulo externo de um <strong>quadrado</strong> (n = 4)?', opcoes: ['45°', '90°', '120°', '60°'], correta: 1, explicacao: 'aₑ = 360° ÷ 4 = 90°.' },
      { enunciado: 'Em qualquer polígono regular, um ângulo interno (aᵢ) e o ângulo externo adjacente (aₑ) somam sempre:', opcoes: ['90°', '360°', '180°', '270°'], correta: 2, explicacao: 'Um ângulo interno e seu externo adjacente são sempre suplementares: aᵢ + aₑ = 180°.' }
    ],
    nivel2: [
      { enunciado: 'Quanto mede cada ângulo interno de um <strong>pentágono regular</strong> (n = 5)?', opcoes: ['108°', '72°', '120°', '100°'], correta: 0, explicacao: 'aₑ = 360°/5 = 72° ⇒ aᵢ = 180° − 72° = 108°.' },
      { enunciado: 'Quanto mede cada ângulo interno de um <strong>octógono regular</strong> (n = 8)?', opcoes: ['135°', '120°', '144°', '150°'], correta: 0, explicacao: 'aₑ = 360°/8 = 45° ⇒ aᵢ = 180° − 45° = 135°.' },
      { enunciado: 'Um polígono regular tem ângulo externo igual a <strong>36°</strong>. Quantos lados ele possui?', opcoes: ['10 lados (Decágono)', '8 lados', '12 lados', '9 lados'], correta: 0, explicacao: 'n = 360° ÷ 36° = 10 lados.' },
      { enunciado: 'Quanto mede cada ângulo interno de um <strong>dodecágono regular</strong> (n = 12)?', opcoes: ['144°', '150°', '135°', '160°'], correta: 1, explicacao: 'aₑ = 360° ÷ 12 = 30° ⇒ aᵢ = 180° − 30° = 150°.' },
      { enunciado: 'Um polígono regular tem ângulo externo igual a <strong>40°</strong>. Qual polígono é esse?', opcoes: ['Octógono (8 lados)', 'Decágono (10 lados)', 'Dodecágono (12 lados)', 'Eneágono (9 lados)'], correta: 3, explicacao: 'n = 360° ÷ 40° = 9 lados (eneágono).' }
    ],
    nivel3: [
      { enunciado: 'Se o ângulo interno de um polígono regular mede <strong>150°</strong>, quantos lados ele tem?', opcoes: ['12 lados (Dodecágono)', '10 lados', '15 lados', '9 lados'], correta: 0, explicacao: 'aₑ = 180° − 150° = 30° ⇒ n = 360° ÷ 30° = 12.' },
      { enunciado: 'Um polígono regular tem aᵢ igual ao <strong>triplo</strong> de aₑ. Quantos lados ele possui?', opcoes: ['8 lados (Octógono)', '6 lados', '10 lados', '12 lados'], correta: 0, explicacao: '3aₑ + aₑ = 180° ⇒ aₑ = 45° ⇒ n = 360°/45° = 8.' },
      { enunciado: 'Quantos lados tem o polígono regular cujo ângulo interno mede <strong>144°</strong>?', opcoes: ['8 lados (Octógono)', '10 lados (Decágono)', '12 lados (Dodecágono)', '9 lados (Eneágono)'], correta: 1, explicacao: 'aₑ = 180° − 144° = 36° ⇒ n = 360° ÷ 36° = 10 lados (decágono).' },
      { enunciado: 'Em um ladrilhamento ao redor de um vértice, encaixam-se exatamente <strong>2 hexágonos regulares</strong> e alguns <strong>triângulos equiláteros</strong>. Quantos triângulos completam os 360°?', opcoes: ['1 triângulo', '3 triângulos', '2 triângulos', '4 triângulos'], correta: 2, explicacao: '2 · 120° = 240°. Faltam 360° − 240° = 120°. Como cada triângulo equilátero tem 60°, precisamos de 120° ÷ 60° = 2 triângulos.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pr');
    if (!svg) return;
    iniciado = true;

    var NOMES = { 3:'Triângulo', 4:'Quadrado', 5:'Pentágono', 6:'Hexágono', 7:'Heptágono', 8:'Octógono', 9:'Eneágono', 10:'Decágono', 11:'Undecágono', 12:'Dodecágono' };
    var rngN = document.getElementById('rng-pr-n');
    var valN = document.getElementById('val-pr-n');
    var elAng = document.getElementById('pr-ang');
    var elLad = document.getElementById('pr-ladrilho');
    var camada = document.getElementById('camada-pr-dinamica');

    function desenhar() {
      var n = parseInt(rngN.value, 10);
      var ae = 360 / n;
      var ai = 180 - ae;
      var fmt = function (v) { return Number.isInteger(v) ? v + '°' : v.toFixed(1).replace('.', ',') + '°'; };
      valN.textContent = n + ' (' + NOMES[n] + ')';
      elAng.innerHTML = 'a<sub>i</sub> = <strong>' + fmt(ai) + '</strong> &nbsp;•&nbsp; a<sub>e</sub> = <strong>' + fmt(ae) + '</strong> &nbsp;(soma = 180°)';
      var lad = (n === 3 || n === 4 || n === 6);
      elLad.innerHTML = lad
        ? '<strong style="color:#16a34a;">✓ Ladrilha o plano sozinho!</strong> (' + (360 / ai) + ' polígonos fecham 360° em cada vértice)'
        : '<strong style="color:#b45309;">✕ Não ladrilha sozinho</strong> (360° ÷ ' + fmt(ai) + ' não dá número inteiro).';

      var cx = 200, cy = 148, R = 90, pts = [];
      for (var i = 0; i < n; i++) {
        var ang = Math.PI / 2 - (2 * Math.PI * i) / n;
        pts.push([cx + R * Math.cos(ang), cy + R * Math.sin(ang)]);
      }
      var h = '<polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.6"/>';
      // Prolongar lado na base para mostrar ângulo externo claramente
      var p0 = pts[0], p1 = pts[1];
      var dx = p1[0] - p0[0], dy = p1[1] - p0[1];
      var len = Math.hypot(dx, dy) || 1;
      var ex = p1[0] + (dx / len) * 68, ey = p1[1] + (dy / len) * 68;
      h += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>';
      h += '<circle cx="' + p1[0].toFixed(1) + '" cy="' + p1[1].toFixed(1) + '" r="5" fill="#dc2626"/>';
      h += '<rect x="310" y="28" width="116" height="62" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>';
      h += '<text x="368" y="52" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">aᵢ = ' + fmt(ai) + '</text>';
      h += '<text x="368" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">aₑ = ' + fmt(ae) + '</text>';
      camada.innerHTML = h;
    }
    rngN.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l04-mod-65-67',
            titulo: 'Desafio: Polígonos Regulares',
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
