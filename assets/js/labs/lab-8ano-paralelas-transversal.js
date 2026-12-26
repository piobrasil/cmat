/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Retas Paralelas e Transversal
   Livro 3 • Grupo 3 • Capítulo 7 • Módulos 43 a 45
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Duas retas paralelas r // s são cortadas por uma transversal t. Dois ângulos <strong>correspondentes</strong> são sempre:',
        opcoes: ['Congruentes (iguais)', 'Suplementares (somam 180°)', 'Complementares', 'Opostos'],
        correta: 0,
        explicacao: 'Ângulos correspondentes em paralelas têm exatamente a mesma medida.'
      },
      {
        enunciado: 'Dois ângulos <strong>colaterais internos</strong> formados por r // s e uma transversal t são sempre:',
        opcoes: ['Suplementares (somam 180°)', 'Congruentes', 'Complementares', 'Iguais a 90°'],
        correta: 0,
        explicacao: 'Colaterais (internos ou externos) estão do mesmo lado da transversal e somam 180°.'
      },
      {
        enunciado: 'Dois ângulos <strong>alternos internos</strong> entre retas paralelas são sempre:',
        opcoes: ['Congruentes (iguais)', 'Suplementares', 'Complementares', 'Diferentes'],
        correta: 0,
        explicacao: 'Alternos internos (e alternos externos) em retas paralelas são congruentes.'
      },
      {
        enunciado: 'Se r // s e um dos ângulos agudos formados pela transversal mede <strong>65°</strong>, quanto mede o seu colateral interno?',
        opcoes: ['115°', '65°', '25°', '125°'],
        correta: 0,
        explicacao: 'Colaterais internos somam 180°: 180° − 65° = 115°.'
      },
      {
        enunciado: 'Duas retas paralelas r // s são cortadas por uma transversal t. Se um ângulo mede <strong>48°</strong>, quanto medem seus ângulos <strong>alternos externos</strong>?',
        opcoes: ['132°', '48°', '42°', '96°'],
        correta: 1,
        explicacao: 'Ângulos alternos externos entre retas paralelas são congruentes (iguais): 48°.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Em r // s cortadas por t, dois ângulos <strong>alternos internos</strong> medem <strong>2x + 15°</strong> e <strong>3x − 25°</strong>. Quanto vale x?',
        opcoes: ['40°', '30°', '20°', '50°'],
        correta: 0,
        explicacao: '2x + 15 = 3x − 25 ⇒ x = 40°.'
      },
      {
        enunciado: 'Dois ângulos <strong>colaterais internos</strong> entre retas paralelas medem <strong>x</strong> e <strong>2x + 30°</strong>. Qual é o valor de x?',
        opcoes: ['50°', '60°', '45°', '70°'],
        correta: 0,
        explicacao: 'x + 2x + 30 = 180 ⇒ 3x = 150 ⇒ x = 50°.'
      },
      {
        enunciado: 'Dois ângulos <strong>colaterais externos</strong> entre paralelas medem <strong>4x</strong> e <strong>5x</strong>. Quanto mede o menor deles?',
        opcoes: ['80°', '20°', '100°', '60°'],
        correta: 0,
        explicacao: '4x + 5x = 180 ⇒ 9x = 180 ⇒ x = 20°. O menor mede 4 · 20° = 80°.'
      },
      {
        enunciado: 'Se uma transversal corta r // s formando um ângulo de <strong>124°</strong>, qual é a medida de cada ângulo agudo da figura?',
        opcoes: ['56°', '66°', '34°', '124°'],
        correta: 0,
        explicacao: 'Os 8 ângulos se dividem em quatro de 124° e quatro de 180° − 124° = 56°.'
      },
      {
        enunciado: 'Dois ângulos <strong>correspondentes</strong> entre paralelas r // s medem <strong>4x − 10°</strong> e <strong>2x + 30°</strong>. Quanto mede cada um desses ângulos?',
        opcoes: ['20°', '110°', '70°', '80°'],
        correta: 2,
        explicacao: '4x − 10 = 2x + 30 ⇒ 2x = 40 ⇒ x = 20°. Substituindo: 4 · 20° − 10° = 70°.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Dois ângulos <strong>correspondentes</strong> medem <strong>5x − 20°</strong> e <strong>3x + 16°</strong>. Qual é a medida do <strong>colateral externo</strong> a eles?',
        opcoes: ['110°', '70°', '18°', '90°'],
        correta: 0,
        explicacao: '5x − 20 = 3x + 16 ⇒ 2x = 36 ⇒ x = 18°. O ângulo mede 5(18) − 20 = 70°; seu colateral mede 180° − 70° = 110°.'
      },
      {
        enunciado: 'Entre duas paralelas r // s, uma linha quebrada forma um "bico" (regra do bico) com ângulos agudos de 32° e 48° voltados para a esquerda. O ângulo do bico voltado para a direita mede:',
        opcoes: ['80°', '100°', '16°', '90°'],
        correta: 0,
        explicacao: 'Traçando uma paralela pelo vértice, o ângulo do bico é a soma dos alternos internos: 32° + 48° = 80°.'
      },
      {
        enunciado: 'Em r // s cortadas por t, dois ângulos <strong>colaterais internos</strong> medem <strong>3x + 12°</strong> e <strong>2x + 18°</strong>. Qual é a diferença entre as medidas do maior e do menor ângulo?',
        opcoes: ['30°', '12°', '24°', '36°'],
        correta: 2,
        explicacao: '(3x + 12) + (2x + 18) = 180 ⇒ 5x + 30 = 180 ⇒ x = 30°. Os ângulos medem 102° e 78°; a diferença é 102° − 78° = 24°.'
      },
      {
        enunciado: 'Entre duas retas paralelas r // s, uma poligonal em zigue-zague (regra do bico) tem ângulos de <strong>25°</strong> e <strong>50°</strong> abertos para a direita, e um ângulo <strong>x</strong> aberto para a esquerda. Além disso, há outro ângulo de <strong>35°</strong> aberto para a esquerda. Qual é o valor de <strong>x</strong>?',
        opcoes: ['35°', '75°', '50°', '40°'],
        correta: 3,
        explicacao: 'Pela regra do bico, a soma dos ângulos para a esquerda iguala a soma para a direita: x + 35° = 25° + 50° ⇒ x = 75° − 35° = 40°.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-par');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-par-ang');
    var valA = document.getElementById('val-par-ang');
    var elAlt = document.getElementById('par-alt');
    var elCol = document.getElementById('par-col');
    var camada = document.getElementById('camada-par-dinamica');

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = 180 - a;
      valA.textContent = a + '°';
      elAlt.innerHTML = '<strong>Correspondentes &amp; Alternos (iguais):</strong> <strong style="color:#2563eb;">' + a + '°</strong> (agudos) e <strong style="color:#7c3aed;">' + b + '°</strong> (obtusos)';
      elCol.innerHTML = '<strong>Colaterais internos/externos:</strong> ' + a + '° + ' + b + '° = <strong>180°</strong> (suplementares)';

      var y1 = 96, y2 = 200;
      var rad = a * Math.PI / 180;
      var cot = 1 / Math.tan(rad);
      var cx1 = 220 + ((148 - y1) * cot);
      var cx2 = 220 + ((148 - y2) * cot);

      var h = '';
      // Retas paralelas r e s
      h += '<line x1="32" y1="' + y1 + '" x2="408" y2="' + y1 + '" stroke="#0f172a" stroke-width="2.8"/>';
      h += '<line x1="32" y1="' + y2 + '" x2="408" y2="' + y2 + '" stroke="#0f172a" stroke-width="2.8"/>';
      h += '<text x="396" y="' + (y1 - 8) + '" font-size="13" font-weight="800" fill="#334155">r</text>';
      h += '<text x="396" y="' + (y2 - 8) + '" font-size="13" font-weight="800" fill="#334155">s</text>';

      // Transversal t
      var xTop = 220 + (148 - 30) * cot;
      var xBot = 220 + (148 - 266) * cot;
      h += '<line x1="' + xTop.toFixed(1) + '" y1="30" x2="' + xBot.toFixed(1) + '" y2="266" stroke="#dc2626" stroke-width="2.6"/>';
      h += '<text x="' + (xTop + 10).toFixed(1) + '" y="42" font-size="13" font-weight="800" fill="#dc2626">t</text>';

      // Destaque dos 4 ângulos internos (colaterais + alternos)
      h += '<circle cx="' + cx1.toFixed(1) + '" cy="' + y1 + '" r="4.5" fill="#0f172a"/>';
      h += '<circle cx="' + cx2.toFixed(1) + '" cy="' + y2 + '" r="4.5" fill="#0f172a"/>';

      h += '<rect x="' + (cx1 - 48).toFixed(1) + '" y="' + (y1 + 8) + '" width="40" height="22" rx="5" fill="#dbeafe" stroke="#2563eb"/>';
      h += '<text x="' + (cx1 - 28).toFixed(1) + '" y="' + (y1 + 23) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">' + a + '°</text>';

      h += '<rect x="' + (cx1 + 10).toFixed(1) + '" y="' + (y1 + 8) + '" width="44" height="22" rx="5" fill="#ede9fe" stroke="#7c3aed"/>';
      h += '<text x="' + (cx1 + 32).toFixed(1) + '" y="' + (y1 + 23) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">' + b + '°</text>';

      h += '<rect x="' + (cx2 - 50).toFixed(1) + '" y="' + (y2 - 30) + '" width="44" height="22" rx="5" fill="#ede9fe" stroke="#7c3aed"/>';
      h += '<text x="' + (cx2 - 28).toFixed(1) + '" y="' + (y2 - 15) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">' + b + '°</text>';

      h += '<rect x="' + (cx2 + 8).toFixed(1) + '" y="' + (y2 - 30) + '" width="40" height="22" rx="5" fill="#dbeafe" stroke="#2563eb"/>';
      h += '<text x="' + (cx2 + 28).toFixed(1) + '" y="' + (y2 - 15) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">' + a + '°</text>';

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
            idAtividade: 'lab-8ef-l03-mod-43-45',
            titulo: 'Desafio: Paralelas e Transversal',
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
