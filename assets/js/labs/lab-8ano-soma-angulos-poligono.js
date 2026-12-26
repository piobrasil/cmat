/* =========================================================================
   CMAT 8º Ano — Laboratório: Soma dos Ângulos de um Polígono (Mód. 63–64)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Em quantos triângulos um <strong>hexágono</strong> (n = 6) é dividido por diagonais de um vértice?', opcoes: ['4 triângulos', '6 triângulos', '3 triângulos', '5 triângulos'], correta: 0, explicacao: 'n − 2 = 6 − 2 = 4 triângulos.' },
      { enunciado: 'Qual é a soma dos ângulos internos de um <strong>pentágono</strong> convexo?', opcoes: ['540°', '360°', '720°', '180°'], correta: 0, explicacao: '(5 − 2) · 180° = 3 · 180° = 540°.' },
      { enunciado: 'Qual é a soma dos ângulos <strong>externos</strong> de um polígono convexo de 20 lados?', opcoes: ['360°', '3240°', '180°', '720°'], correta: 0, explicacao: 'Para qualquer polígono convexo, Sₑ = 360° sempre!' },
      { enunciado: 'Qual é a soma dos ângulos internos de um <strong>quadrilátero</strong> convexo qualquer?', opcoes: ['180°', '360°', '540°', '720°'], correta: 1, explicacao: '(4 − 2) · 180° = 2 · 180° = 360°.' },
      { enunciado: 'Um <strong>hexágono</strong> convexo (n = 6) tem soma dos ângulos internos igual a:', opcoes: ['540°', '600°', '720°', '900°'], correta: 2, explicacao: '(6 − 2) · 180° = 4 · 180° = 720°.' }
    ],
    nivel2: [
      { enunciado: 'Qual é a soma dos ângulos internos de um <strong>octógono</strong> (n = 8)?', opcoes: ['1080°', '900°', '1260°', '720°'], correta: 0, explicacao: '(8 − 2) · 180° = 6 · 180° = 1080°.' },
      { enunciado: 'Qual polígono convexo tem soma dos ângulos internos igual a <strong>900°</strong>?', opcoes: ['Heptágono (7 lados)', 'Hexágono (6 lados)', 'Octógono (8 lados)', 'Eneágono (9 lados)'], correta: 0, explicacao: '900° ÷ 180° = 5 ⇒ n − 2 = 5 ⇒ n = 7.' },
      { enunciado: 'Qual polígono convexo tem soma dos ângulos internos igual a <strong>1440°</strong>?', opcoes: ['Decágono (10 lados)', 'Octógono (8 lados)', 'Dodecágono (12 lados)', 'Eneágono (9 lados)'], correta: 0, explicacao: '1440° ÷ 180° = 8 ⇒ n = 8 + 2 = 10.' },
      { enunciado: 'Qual é a medida de cada ângulo interno de um <strong>hexágono regular</strong>?', opcoes: ['108°', '120°', '135°', '144°'], correta: 1, explicacao: 'Sᵢ = (6 − 2) · 180° = 720°. Dividindo pelos 6 ângulos iguais: 720° ÷ 6 = 120°.' },
      { enunciado: 'Cada ângulo externo de um polígono regular mede <strong>45°</strong>. Quantos lados tem esse polígono?', opcoes: ['6 lados', '7 lados', '8 lados', '9 lados'], correta: 2, explicacao: 'Como Sₑ = 360°, temos n = 360° ÷ 45° = 8 lados (octógono regular).' }
    ],
    nivel3: [
      { enunciado: 'Em qual polígono a soma dos internos é igual ao <strong>dobro</strong> da soma dos externos?', opcoes: ['Hexágono (n = 6)', 'Quadrilátero (n = 4)', 'Octógono (n = 8)', 'Pentágono (n = 5)'], correta: 0, explicacao: 'Sᵢ = 2 · 360° = 720° ⇒ n − 2 = 4 ⇒ n = 6.' },
      { enunciado: 'Um pentágono tem 4 ângulos medindo 100°, 110°, 95° e 115°. Quanto mede o 5º ângulo?', opcoes: ['120°', '110°', '130°', '100°'], correta: 0, explicacao: '540° − (100+110+95+115) = 540° − 420° = 120°.' },
      { enunciado: 'Em um polígono regular, cada ângulo interno mede <strong>144°</strong>. Quantos lados ele possui?', opcoes: ['8 lados', '9 lados', '10 lados', '12 lados'], correta: 2, explicacao: 'O ângulo externo mede 180° − 144° = 36°. Logo n = 360° ÷ 36° = 10 lados (decágono regular).' },
      { enunciado: 'Em qual polígono convexo a soma dos ângulos internos excede a soma dos ângulos externos em <strong>1080°</strong>?', opcoes: ['Octógono (n = 8)', 'Eneágono (n = 9)', 'Decágono (n = 10)', 'Dodecágono (n = 12)'], correta: 2, explicacao: 'Sᵢ − Sₑ = 1080° ⇒ (n − 2) · 180° − 360° = 1080° ⇒ (n − 2) · 180° = 1440° ⇒ n − 2 = 8 ⇒ n = 10.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-sa');
    if (!svg) return;
    iniciado = true;

    var NOMES = { 3:'Triângulo', 4:'Quadrilátero', 5:'Pentágono', 6:'Hexágono', 7:'Heptágono', 8:'Octógono', 9:'Eneágono', 10:'Decágono', 11:'Undecágono', 12:'Dodecágono' };
    var CORES = ['#dbeafe','#dcfce7','#fef3c7','#ede9fe','#ffe4e6','#cffafe','#fae8ff','#e0e7ff','#ffedd5','#d1fae5'];
    var rngN = document.getElementById('rng-sa-n');
    var valN = document.getElementById('val-sa-n');
    var elTri = document.getElementById('sa-tri');
    var elSi = document.getElementById('sa-si');
    var camada = document.getElementById('camada-sa-dinamica');

    function desenhar() {
      var n = parseInt(rngN.value, 10);
      var tris = n - 2;
      var si = tris * 180;
      valN.textContent = n + ' (' + NOMES[n] + ')';
      elTri.innerHTML = 'Triângulos formados: <strong>' + tris + '</strong> (n − 2)';
      elSi.innerHTML = 'Soma dos internos: S<sub>i</sub> = ' + tris + ' · 180° = <strong>' + si + '°</strong>';

      var cx = 220, cy = 138, R = 104, pts = [];
      for (var i = 0; i < n; i++) {
        var ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
        pts.push([cx + R * Math.cos(ang), cy + R * Math.sin(ang)]);
      }
      var h = '';
      for (var t = 0; t < tris; t++) {
        var p0 = pts[0], p1 = pts[t + 1], p2 = pts[t + 2];
        h += '<polygon points="' + p0[0].toFixed(1) + ',' + p0[1].toFixed(1) + ' ' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1) + '" fill="' + CORES[t % CORES.length] + '" stroke="#3b82f6" stroke-width="1.8"/>';
        var mx = (p0[0] + p1[0] + p2[0]) / 3, my = (p0[1] + p1[1] + p2[1]) / 3;
        h += '<text x="' + mx.toFixed(1) + '" y="' + (my + 4).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">180°</text>';
      }
      h += '<polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="none" stroke="#0f172a" stroke-width="2.6"/>';
      h += '<circle cx="' + pts[0][0].toFixed(1) + '" cy="' + pts[0][1].toFixed(1) + '" r="5.5" fill="#7c3aed"/>';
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
            idAtividade: 'lab-8ef-l04-mod-63-64',
            titulo: 'Desafio: Soma dos Ângulos',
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
