/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Bancada Pitagórica
   Livro 1 • Grupo 1 • Capítulo 3 • Módulos 13 a 15 (Teorema de Pitágoras)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Um triângulo retângulo tem catetos medindo <strong>3 cm</strong> e <strong>4 cm</strong>. Quanto mede sua hipotenusa?',
        opcoes: ['5 cm', '7 cm', '6 cm', '25 cm'],
        correta: 0,
        explicacao: 'a² = 3² + 4² = 9 + 16 = 25 ⇒ a = 5 cm.'
      },
      {
        enunciado: 'Em um triângulo retângulo, o maior lado (oposto ao ângulo de 90°) chama-se:',
        opcoes: ['Hipotenusa', 'Cateto menor', 'Mediatriz', 'Altura'],
        correta: 0,
        explicacao: 'A hipotenusa é sempre o lado oposto ao ângulo reto e o maior lado do triângulo retângulo.'
      },
      {
        enunciado: 'Os catetos de um triângulo retângulo medem <strong>6 m</strong> e <strong>8 m</strong>. Qual é a medida da hipotenusa?',
        opcoes: ['10 m', '14 m', '12 m', '100 m'],
        correta: 0,
        explicacao: 'a² = 6² + 8² = 36 + 64 = 100 ⇒ a = 10 m.'
      },
      {
        enunciado: 'Um terreno retangular mede <strong>30 m por 40 m</strong>. Qual é o comprimento da sua diagonal?',
        opcoes: ['50 m', '70 m', '35 m', '60 m'],
        correta: 0,
        explicacao: 'd² = 30² + 40² = 900 + 1600 = 2500 ⇒ d = 50 m.'
      },
      {
        enunciado: 'Os catetos de um triângulo retângulo medem <strong>9 cm</strong> e <strong>12 cm</strong>. Quanto mede sua hipotenusa?',
        opcoes: ['15 cm', '21 cm', '13 cm', '18 cm'],
        correta: 0,
        explicacao: 'a² = 9² + 12² = 81 + 144 = 225 ⇒ a = 15 cm.'
      }
    ],
    nivel2: [
      {
        enunciado: 'A hipotenusa de um triângulo retângulo mede <strong>13 cm</strong> e um dos catetos mede <strong>5 cm</strong>. Quanto mede o outro cateto?',
        opcoes: ['12 cm', '8 cm', '10 cm', '14 cm'],
        correta: 0,
        explicacao: '13² = 5² + c² ⇒ 169 − 25 = 144 ⇒ c = 12 cm.'
      },
      {
        enunciado: 'Qual é a medida exata da diagonal de um quadrado de lado <strong>6 cm</strong>?',
        opcoes: ['6√2 cm', '12 cm', '3√2 cm', '6√3 cm'],
        correta: 0,
        explicacao: 'd = ℓ√2 = 6√2 cm (pois d² = 6² + 6² = 72).'
      },
      {
        enunciado: 'Uma escada de <strong>5 m</strong> está apoiada em um muro, com a base a <strong>3 m</strong> da parede. Que altura ela alcança no muro?',
        opcoes: ['4 m', '2 m', '8 m', '4,5 m'],
        correta: 0,
        explicacao: '5² = 3² + h² ⇒ 25 − 9 = 16 ⇒ h = 4 m.'
      },
      {
        enunciado: 'Qual trio de medidas forma um <strong>triângulo retângulo</strong> (terno pitagórico)?',
        opcoes: ['8, 15 e 17', '4, 5 e 6', '5, 6 e 9', '7, 8 e 12'],
        correta: 0,
        explicacao: '8² + 15² = 64 + 225 = 289 = 17².'
      },
      {
        enunciado: 'A hipotenusa de um triângulo retângulo mede <strong>25 cm</strong> e um cateto mede <strong>7 cm</strong>. Qual é a medida do outro cateto?',
        opcoes: ['18 cm', '20 cm', '24 cm', '22 cm'],
        correta: 2,
        explicacao: '25² = 7² + c² ⇒ 625 − 49 = 576 ⇒ c = √576 = 24 cm.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Um triângulo retângulo isósceles tem catetos iguais a <strong>10 cm</strong>. Quanto mede a hipotenusa (use √2 ≈ 1,41)?',
        opcoes: ['14,1 cm', '20 cm', '12,5 cm', '17,3 cm'],
        correta: 0,
        explicacao: 'a = 10√2 ≈ 10 · 1,41 = 14,1 cm.'
      },
      {
        enunciado: 'Se os catetos de um triângulo retângulo medem <strong>1 u</strong> e <strong>2 u</strong>, a hipotenusa mede:',
        opcoes: ['√5 u', '√3 u', '3 u', '2,5 u'],
        correta: 0,
        explicacao: 'a² = 1² + 2² = 5 ⇒ a = √5 u (forma geométrica de construir √5 na reta!).'
      },
      {
        enunciado: 'Qual é a medida da altura de um triângulo equilátero de lado <strong>10 cm</strong>?',
        opcoes: ['5 cm', '5√2 cm', '10√3 cm', '5√3 cm'],
        correta: 3,
        explicacao: 'A altura divide o triângulo em dois retângulos de hipotenusa 10 e cateto 5: h² + 5² = 10² ⇒ h² = 75 ⇒ h = 5√3 cm.'
      },
      {
        enunciado: 'Um losango tem diagonais medindo <strong>12 cm</strong> e <strong>16 cm</strong>. Qual é o seu perímetro?',
        opcoes: ['28 cm', '40 cm', '48 cm', '56 cm'],
        correta: 1,
        explicacao: 'As diagonais cruzam-se perpendicularmente ao meio (6 cm e 8 cm). Lado: ℓ² = 6² + 8² = 100 ⇒ ℓ = 10 cm. Perímetro = 4 · 10 = 40 cm.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pitagoras');
    if (!svg) return;
    iniciado = true;

    var rngB = document.getElementById('rng-pit-b');
    var rngC = document.getElementById('rng-pit-c');
    var valB = document.getElementById('val-pit-b');
    var valC = document.getElementById('val-pit-c');
    var elEq = document.getElementById('pit-eq');
    var elHip = document.getElementById('pit-hip');
    var elTerno = document.getElementById('pit-terno');
    var camada = document.getElementById('camada-pit-dinamica');

    function desenhar() {
      var b = parseInt(rngB.value, 10);
      var c = parseInt(rngC.value, 10);
      var a2 = b * b + c * c;
      var a = Math.sqrt(a2);
      var inteiro = Math.abs(a - Math.round(a)) < 1e-9;

      valB.textContent = b + ' u';
      valC.textContent = c + ' u';
      elEq.innerHTML = '<strong>Relação das áreas:</strong> ' + b + '<sup>2</sup> + ' + c + '<sup>2</sup> = ' + (b * b) + ' + ' + (c * c) + ' = <strong>' + a2 + '</strong>';
      elHip.innerHTML = '<strong>Hipotenusa (a):</strong> ' + (inteiro ? ('√' + a2 + ' = <strong style="color:#16a34a;">' + Math.round(a) + ' u</strong>') : ('√' + a2 + ' ≈ <strong style="color:#7c3aed;">' + a.toFixed(2).replace('.', ',') + ' u</strong>'));
      elTerno.textContent = inteiro ? ('Terno pitagórico exato: (' + b + ', ' + c + ', ' + Math.round(a) + ')!') : 'Hipotenusa irracional (√' + a2 + ').';

      // Escala automática para caber com folga os 3 quadrados no SVG 440x320
      var esc = Math.min(18, Math.floor(110 / Math.max(b, c)));
      var ox = 165, oy = 215; // Vértice do ângulo reto
      var bx = ox + b * esc, by = oy;
      var cx = ox, cy = oy - c * esc;

      var h = '';
      // Malha quadriculada cartesiana
      for (var gx = 20; gx <= 420; gx += 20) {
        h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="300" stroke="#e2e8f0" stroke-width="0.8"/>';
      }
      for (var gy = 20; gy <= 300; gy += 20) {
        h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';
      }

      // Quadrado sobre cateto b (embaixo)
      var bw = b * esc;
      h += '<rect x="' + ox + '" y="' + oy + '" width="' + bw + '" height="' + bw + '" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8" opacity="0.85"/>';
      h += '<text x="' + (ox + bw / 2) + '" y="' + (oy + bw / 2 + 4) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">b² = ' + (b * b) + '</text>';

      // Quadrado sobre cateto c (à esquerda)
      var ch = c * esc;
      h += '<rect x="' + (ox - ch) + '" y="' + cy + '" width="' + ch + '" height="' + ch + '" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8" opacity="0.85"/>';
      h += '<text x="' + (ox - ch / 2) + '" y="' + (cy + ch / 2 + 4) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">c² = ' + (c * c) + '</text>';

      // Quadrado sobre a hipotenusa (vetor de C=(ox,cy) até B=(bx,oy))
      var vx = bx - cx, vy = oy - cy; // (bw, ch)
      var nx = vy, ny = -vx; // normal para fora (ch, -bw)
      var p1 = cx + ',' + cy;
      var p2 = bx + ',' + by;
      var p3 = (bx + nx) + ',' + (by + ny);
      var p4 = (cx + nx) + ',' + (cy + ny);
      var mxA = (cx + bx + nx) / 2;
      var myA = (cy + by + ny) / 2;
      h += '<polygon points="' + p1 + ' ' + p2 + ' ' + p3 + ' ' + p4 + '" fill="#dcfce7" stroke="#16a34a" stroke-width="2" opacity="0.85"/>';
      h += '<text x="' + mxA.toFixed(1) + '" y="' + (myA + 4).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">a² = ' + a2 + '</text>';

      // Triângulo retângulo central
      h += '<polygon points="' + ox + ',' + oy + ' ' + bx + ',' + by + ' ' + cx + ',' + cy + '" fill="#ffffff" stroke="#0f172a" stroke-width="2.6"/>';
      h += '<rect x="' + ox + '" y="' + (oy - 10) + '" width="10" height="10" fill="none" stroke="#0f172a" stroke-width="1.8"/>';

      camada.innerHTML = h;
    }

    rngB.addEventListener('input', desenhar);
    rngC.addEventListener('input', desenhar);

    document.querySelectorAll('.btn-atalho-pit').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngB.value = btn.getAttribute('data-b');
        rngC.value = btn.getAttribute('data-c');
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
            idAtividade: 'lab-8ef-l01-mod-13-15',
            titulo: 'Desafio: Teorema de Pitágoras',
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
