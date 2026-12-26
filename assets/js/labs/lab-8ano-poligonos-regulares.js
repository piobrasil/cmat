/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Polígonos Inscritos & Gráfico de Setores
   Livro 3 • Grupo 3 • Capítulo 7 • Módulos 37 e 38
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var NOMES = { 3: 'Triângulo equilátero', 4: 'Quadrado', 6: 'Hexágono regular', 8: 'Octógono regular', 12: 'Dodecágono regular' };

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Qual é a medida do <strong>ângulo central</strong> de um <strong>hexágono regular</strong> inscrito em uma circunferência?',
        opcoes: ['60°', '90°', '45°', '30°'],
        correta: 0,
        explicacao: '360° ÷ 6 = 60°.'
      },
      {
        enunciado: 'Em um gráfico de setores (pizza), a volta completa corresponde a 100%, ou seja, a quantos graus?',
        opcoes: ['360°', '180°', '100°', '90°'],
        correta: 0,
        explicacao: 'Uma circunferência completa mede 360°.'
      },
      {
        enunciado: 'Qual é o ângulo central de um <strong>octógono regular</strong> (8 lados)?',
        opcoes: ['45°', '60°', '36°', '30°'],
        correta: 0,
        explicacao: '360° ÷ 8 = 45°.'
      },
      {
        enunciado: 'Em um gráfico de setores, um setor de <strong>25%</strong> corresponde a qual ângulo central?',
        opcoes: ['90°', '45°', '72°', '120°'],
        correta: 0,
        explicacao: '25% de 360° = 360° ÷ 4 = 90°.'
      },
      {
        enunciado: 'Qual é a medida do ângulo central de um <strong>quadrado</strong> inscrito em uma circunferência?',
        opcoes: ['45°', '60°', '90°', '120°'],
        correta: 2,
        explicacao: '360° ÷ 4 = 90°.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual é a medida do ângulo central de um <strong>dodecágono regular</strong> (12 lados)?',
        opcoes: ['30°', '36°', '45°', '15°'],
        correta: 0,
        explicacao: '360° ÷ 12 = 30°.'
      },
      {
        enunciado: 'Em um gráfico de setores, um setor representa <strong>20%</strong> dos votos. Qual é o seu ângulo central?',
        opcoes: ['72°', '60°', '90°', '36°'],
        correta: 0,
        explicacao: '0,20 · 360° = 72°.'
      },
      {
        enunciado: 'Ao construir um hexágono regular inscrito com compasso, o comprimento do lado é igual:',
        opcoes: ['Ao raio da circunferência', 'Ao diâmetro', 'À metade do raio', 'Ao dobro do raio'],
        correta: 0,
        explicacao: 'O hexágono regular divide-se em 6 triângulos equiláteros de lado igual ao raio r.'
      },
      {
        enunciado: 'Qual é o ângulo central de um <strong>triângulo equilátero</strong> inscrito na circunferência?',
        opcoes: ['120°', '60°', '90°', '180°'],
        correta: 0,
        explicacao: '360° ÷ 3 = 120°.'
      },
      {
        enunciado: 'Em um gráfico de setores, um setor representa <strong>35%</strong> do total. Qual é o seu ângulo central?',
        opcoes: ['108°', '126°', '144°', '135°'],
        correta: 1,
        explicacao: '0,35 · 360° = 126°.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Em uma pesquisa com <strong>40 alunos</strong>, 15 escolheram Futebol. Qual será o ângulo desse setor no gráfico?',
        opcoes: ['135°', '120°', '150°', '90°'],
        correta: 0,
        explicacao: '(15 / 40) · 360° = 15 · 9° = 135°.'
      },
      {
        enunciado: 'Se um setor circular mede <strong>54°</strong>, qual porcentagem do total ele representa?',
        opcoes: ['15%', '12%', '18%', '20%'],
        correta: 0,
        explicacao: '(54 / 360) · 100% = 0,15 · 100% = 15%.'
      },
      {
        enunciado: 'Qual é a medida de cada <strong>ângulo interno</strong> de um <strong>hexágono regular</strong>?',
        opcoes: ['60°', '108°', '120°', '135°'],
        correta: 2,
        explicacao: 'O ângulo central (igual ao externo) é 360° ÷ 6 = 60° ⇒ ângulo interno = 180° − 60° = 120°.'
      },
      {
        enunciado: 'Em uma pesquisa com <strong>120 pessoas</strong>, o setor correspondente a Cinema tem ângulo central de <strong>108°</strong>. Quantas pessoas escolheram Cinema?',
        opcoes: ['24 pessoas', '30 pessoas', '36 pessoas', '42 pessoas'],
        correta: 2,
        explicacao: '(108 ÷ 360) · 120 = 108 ÷ 3 = 36 pessoas.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-polig');
    if (!svg) return;
    iniciado = true;

    var nLados = 6;
    var elNome = document.getElementById('pol-nome');
    var elAng = document.getElementById('pol-ang');
    var elPct = document.getElementById('pol-pct');
    var camada = document.getElementById('camada-pol-dinamica');

    function desenhar() {
      var ac = 360 / nLados;
      var pct = (100 / nLados).toFixed(1).replace('.', ',');
      elNome.innerHTML = '<strong>Polígono:</strong> ' + (NOMES[nLados] || (nLados + ' lados'));
      elAng.innerHTML = '<strong>Ângulo central (360° ÷ ' + nLados + '):</strong> <strong style="color:#7c3aed;">' + ac + '°</strong>';
      elPct.innerHTML = '<strong>Cada setor no gráfico:</strong> ' + pct + '% da circunferência';

      var cx = 220, cy = 148, r = 104;
      var pts = [];
      for (var i = 0; i < nLados; i++) {
        var ang = -Math.PI / 2 + (i * 2 * Math.PI) / nLados;
        pts.push([cx + r * Math.cos(ang), cy + r * Math.sin(ang)]);
      }

      var h = '';
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4"/>';

      // Setor destacado (1º setor)
      var p0 = pts[0], p1 = pts[1];
      h += '<path d="M ' + cx + ' ' + cy + ' L ' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' Z" fill="#ede9fe" stroke="#7c3aed" stroke-width="2" opacity="0.9"/>';

      // Raios
      pts.forEach(function (p) {
        h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="#cbd5e1" stroke-width="1.2"/>';
      });

      // Polígono inscrito
      var polyPts = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      h += '<polygon points="' + polyPts + '" fill="none" stroke="#2563eb" stroke-width="3"/>';

      // Vértices
      pts.forEach(function (p) {
        h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4" fill="#1d4ed8"/>';
      });
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#7c3aed"/>';

      // Etiqueta do ângulo central
      var angMid = -Math.PI / 2 + Math.PI / nLados;
      var tx = cx + 48 * Math.cos(angMid), ty = cy + 48 * Math.sin(angMid);
      h += '<text x="' + tx.toFixed(1) + '" y="' + (ty + 4).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6d28d9">' + ac + '°</text>';

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-pol-n').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-pol-n').forEach(function (b) { b.classList.remove('ativo'); });
        btn.classList.add('ativo');
        nLados = parseInt(btn.getAttribute('data-n'), 10);
        desenhar();
      });
    });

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
            idAtividade: 'lab-8ef-l03-mod-37-38',
            titulo: 'Desafio: Polígonos e Setores',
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
