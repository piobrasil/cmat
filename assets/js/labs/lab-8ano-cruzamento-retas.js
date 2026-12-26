/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Tesoura de Retas Concorrentes (OPV)
   Livro 3 • Grupo 3 • Capítulo 7 • Módulos 41 e 42
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Dois ângulos <strong>opostos pelo vértice (OPV)</strong> são sempre:',
        opcoes: ['Congruentes (têm a mesma medida)', 'Complementares (somam 90°)', 'Suplementares (somam 180°)', 'Diferentes'],
        correta: 0,
        explicacao: 'Ângulos OPV possuem sempre exatamente a mesma medida.'
      },
      {
        enunciado: 'Duas retas se cruzam formando um ângulo de <strong>52°</strong>. Quanto mede o seu ângulo adjacente suplementar?',
        opcoes: ['128°', '38°', '52°', '138°'],
        correta: 0,
        explicacao: '180° − 52° = 128°.'
      },
      {
        enunciado: 'Dois ângulos cuja soma é igual a <strong>90°</strong> são chamados de:',
        opcoes: ['Complementares', 'Suplementares', 'Opostos pelo vértice', 'Replementares'],
        correta: 0,
        explicacao: 'Complementares somam 90°; suplementares somam 180°.'
      },
      {
        enunciado: 'A soma dos quatro ângulos formados no cruzamento de duas retas é sempre:',
        opcoes: ['360°', '180°', '90°', '270°'],
        correta: 0,
        explicacao: 'Os 4 ângulos ao redor do vértice completam uma volta inteira: 360°.'
      },
      {
        enunciado: 'Qual é o suplemento de um ângulo de <strong>115°</strong>?',
        opcoes: ['55°', '65°', '75°', '115°'],
        correta: 1,
        explicacao: 'Ângulos suplementares somam 180°: 180° − 115° = 65°.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Dois ângulos OPV medem <strong>3x − 10°</strong> e <strong>x + 50°</strong>. Qual é o valor de <strong>x</strong>?',
        opcoes: ['30°', '20°', '40°', '60°'],
        correta: 0,
        explicacao: '3x − 10 = x + 50 ⇒ 2x = 60 ⇒ x = 30°.'
      },
      {
        enunciado: 'Dois ângulos adjacentes suplementares medem <strong>2x</strong> e <strong>3x + 30°</strong>. Qual é o valor de <strong>x</strong>?',
        opcoes: ['30°', '36°', '42°', '25°'],
        correta: 0,
        explicacao: '2x + 3x + 30 = 180 ⇒ 5x = 150 ⇒ x = 30°.'
      },
      {
        enunciado: 'Qual é o complemento de um ângulo de <strong>27°</strong>?',
        opcoes: ['63°', '153°', '73°', '53°'],
        correta: 0,
        explicacao: '90° − 27° = 63°.'
      },
      {
        enunciado: 'Se dois ângulos OPV são suplementares entre si, cada um deles mede:',
        opcoes: ['90°', '45°', '60°', '180°'],
        correta: 0,
        explicacao: 'São iguais (x = x) e somam 180° (2x = 180° ⇒ x = 90°).'
      },
      {
        enunciado: 'Dois ângulos complementares medem <strong>2x</strong> e <strong>x + 15°</strong>. Quanto mede o <strong>maior</strong> deles?',
        opcoes: ['25°', '40°', '50°', '65°'],
        correta: 2,
        explicacao: '2x + (x + 15°) = 90° ⇒ 3x = 75° ⇒ x = 25°. Os ângulos são 50° e 40°; o maior mede 50°.'
      }
    ],
    nivel3: [
      {
        enunciado: 'O suplemento de um ângulo é igual ao triplo do seu complemento. Qual é esse ângulo?',
        opcoes: ['45°', '30°', '60°', '50°'],
        correta: 0,
        explicacao: '180 − x = 3(90 − x) ⇒ 180 − x = 270 − 3x ⇒ 2x = 90 ⇒ x = 45°.'
      },
      {
        enunciado: 'Se dois ângulos OPV medem <strong>4x − 20°</strong> e <strong>2x + 30°</strong>, quanto mede o ângulo <strong>adjacente</strong> a eles?',
        opcoes: ['100°', '80°', '25°', '110°'],
        correta: 0,
        explicacao: '4x − 20 = 2x + 30 ⇒ x = 25°. O ângulo OPV mede 80°, logo o adjacente suplementar mede 180° − 80° = 100°.'
      },
      {
        enunciado: 'A soma do complemento com o suplemento de um ângulo é igual a <strong>170°</strong>. Qual é a medida desse ângulo?',
        opcoes: ['40°', '50°', '60°', '45°'],
        correta: 1,
        explicacao: '(90° − x) + (180° − x) = 170° ⇒ 270° − 2x = 170° ⇒ 2x = 100° ⇒ x = 50°.'
      },
      {
        enunciado: 'Três retas se cruzam num único ponto formando seis ângulos. Três ângulos consecutivos acima de uma reta medem <strong>x</strong>, <strong>2x + 10°</strong> e <strong>x − 10°</strong>. Quanto mede o maior deles?',
        opcoes: ['45°', '90°', '100°', '110°'],
        correta: 2,
        explicacao: 'x + (2x + 10°) + (x − 10°) = 180° ⇒ 4x = 180° ⇒ x = 45°. Os ângulos medem 45°, 100° e 35°; o maior é 100°.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-opv');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-opv-ang');
    var valA = document.getElementById('val-opv-ang');
    var elOpv = document.getElementById('opv-iguais');
    var elSup = document.getElementById('opv-sup');
    var camada = document.getElementById('camada-opv-dinamica');

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = 180 - a;
      valA.textContent = a + '°';
      elOpv.innerHTML = '<strong>Ângulos OPV (congruentes):</strong> α = γ = <strong style="color:#2563eb;">' + a + '°</strong> &nbsp;e&nbsp; β = δ = <strong style="color:#7c3aed;">' + b + '°</strong>';
      elSup.innerHTML = '<strong>Adjacentes suplementares:</strong> α + β = ' + a + '° + ' + b + '° = <strong>180°</strong>';

      var cx = 220, cy = 148, len = 155;
      var rad = a * Math.PI / 180;
      var dx = len * Math.cos(rad), dy = len * Math.sin(rad);

      var h = '';
      h += '<line x1="' + (cx - len) + '" y1="' + cy + '" x2="' + (cx + len) + '" y2="' + cy + '" stroke="#0f172a" stroke-width="3"/>';
      h += '<line x1="' + (cx - dx).toFixed(1) + '" y1="' + (cy + dy).toFixed(1) + '" x2="' + (cx + dx).toFixed(1) + '" y2="' + (cy - dy).toFixed(1) + '" stroke="#0f172a" stroke-width="3"/>';

      // Setores visuais OPV (α e γ em azul, β e δ em roxo)
      var rArc = 52;
      var ax = cx + rArc * Math.cos(rad), ay = cy - rArc * Math.sin(rad);
      var gx = cx - rArc * Math.cos(rad), gy = cy + rArc * Math.sin(rad);

      h += '<path d="M ' + cx + ' ' + cy + ' L ' + (cx + rArc) + ' ' + cy + ' A ' + rArc + ' ' + rArc + ' 0 0 0 ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ' Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
      h += '<path d="M ' + cx + ' ' + cy + ' L ' + (cx - rArc) + ' ' + cy + ' A ' + rArc + ' ' + rArc + ' 0 0 0 ' + gx.toFixed(1) + ' ' + gy.toFixed(1) + ' Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';

      h += '<path d="M ' + cx + ' ' + cy + ' L ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ' A ' + rArc + ' ' + rArc + ' 0 0 0 ' + (cx - rArc) + ' ' + cy + ' Z" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>';
      h += '<path d="M ' + cx + ' ' + cy + ' L ' + gx.toFixed(1) + ' ' + gy.toFixed(1) + ' A ' + rArc + ' ' + rArc + ' 0 0 0 ' + (cx + rArc) + ' ' + cy + ' Z" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>';

      h += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#0f172a"/>';

      // Rótulos
      var mid1 = rad / 2, mid2 = (rad + Math.PI) / 2;
      h += '<text x="' + (cx + 76 * Math.cos(mid1)).toFixed(1) + '" y="' + (cy - 76 * Math.sin(mid1) + 4).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">' + a + '°</text>';
      h += '<text x="' + (cx - 76 * Math.cos(mid1)).toFixed(1) + '" y="' + (cy + 76 * Math.sin(mid1) + 4).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">' + a + '°</text>';
      h += '<text x="' + (cx + 76 * Math.cos(mid2)).toFixed(1) + '" y="' + (cy - 76 * Math.sin(mid2) + 4).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">' + b + '°</text>';
      h += '<text x="' + (cx - 76 * Math.cos(mid2)).toFixed(1) + '" y="' + (cy + 76 * Math.sin(mid2) + 4).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">' + b + '°</text>';

      camada.innerHTML = h;
    }

    rngA.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l03-mod-41-42',
            titulo: 'Desafio: Cruzamento de Retas (OPV)',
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
