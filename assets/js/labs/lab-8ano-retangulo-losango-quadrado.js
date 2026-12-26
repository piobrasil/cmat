/* =========================================================================
   CMAT 8º Ano — Laboratório: Retângulo, Losango e Quadrado (Mód. 97–99)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Qual paralelogramo tem diagonais <strong>sempre perpendiculares</strong> e bissetrizes dos ângulos?', opcoes: ['Losango', 'Retângulo qualquer', 'Trapézio isósceles', 'Paralelogramo qualquer'], correta: 0, explicacao: 'No losango (e no quadrado), as diagonais formam 90° e dividem os ângulos ao meio.' },
      { enunciado: 'Qual paralelogramo tem 4 ângulos retos e diagonais <strong>congruentes</strong>?', opcoes: ['Retângulo', 'Losango qualquer', 'Trapézio retângulo', 'Trapézio escaleno'], correta: 0, explicacao: 'O retângulo possui 4 ângulos de 90° e diagonais de mesmo comprimento.' },
      { enunciado: 'Qual quadrilátero reúne as propriedades de <strong>retângulo e losango</strong> ao mesmo tempo?', opcoes: ['Quadrado', 'Trapézio isósceles', 'Paralelogramo qualquer', 'Deltoide'], correta: 0, explicacao: 'O quadrado tem 4 lados congruentes (losango) e 4 ângulos de 90° (retângulo).' },
      { enunciado: 'Em um retângulo, se uma diagonal mede <strong>14 cm</strong>, quanto mede a outra diagonal?', opcoes: ['14 cm', '7 cm', '28 cm', '10 cm'], correta: 0, explicacao: 'As diagonais de todo retângulo são congruentes: AC = BD = 14 cm.' },
      { enunciado: 'Qual é a medida do ângulo formado por cada diagonal com o lado de um <strong>quadrado</strong>?', opcoes: ['45°', '90°', '60°', '30°'], correta: 0, explicacao: 'No quadrado, as diagonais são bissetrizes dos ângulos de 90° ⇒ 90° ÷ 2 = 45°.' }
    ],
    nivel2: [
      { enunciado: 'Em um losango, o ângulo interno mede <strong>110°</strong>. A diagonal que sai desse vértice forma com o lado:', opcoes: ['55°', '110°', '90°', '35°'], correta: 0, explicacao: 'Diagonal é bissetriz no losango: 110° ÷ 2 = 55°.' },
      { enunciado: 'Qual afirmação é <strong>SEMPRE verdadeira</strong>?', opcoes: ['Todo quadrado é retângulo e losango', 'Todo losango é quadrado', 'Todo retângulo é quadrado', 'Todo paralelogramo tem diagonais iguais'], correta: 0, explicacao: 'O quadrado reúne todas as propriedades de retângulo e losango.' },
      { enunciado: 'Em um retângulo ABCD, as diagonais AC e BD cruzam-se em M. Se AM = <strong>7 cm</strong>, quanto mede a diagonal BD?', opcoes: ['14 cm', '7 cm', '21 cm', '3,5 cm'], correta: 0, explicacao: 'As diagonais se bissetam (AC = 2 · AM = 14 cm) e são congruentes (BD = AC = 14 cm).' },
      { enunciado: 'Em um losango, um ângulo interno agudo mede <strong>64°</strong>. Quanto mede um ângulo obtuso desse losango?', opcoes: ['116°', '64°', '128°', '26°'], correta: 0, explicacao: 'Ângulos consecutivos de um losango são suplementares: 180° − 64° = 116°.' },
      { enunciado: 'O perímetro de um quadrado é <strong>36 cm</strong>. Qual é a medida de cada lado e a soma dos seus 4 ângulos internos?', opcoes: ['9 cm e 360°', '6 cm e 360°', '9 cm e 180°', '12 cm e 360°'], correta: 0, explicacao: 'Lado = 36 ÷ 4 = 9 cm; em todo quadrilátero, os ângulos internos somam 360° (4 · 90° = 360°).' }
    ],
    nivel3: [
      { enunciado: 'Um losango tem diagonais medindo <strong>6 cm e 8 cm</strong>. Quanto mede cada lado?', opcoes: ['5 cm', '7 cm', '10 cm', '14 cm'], correta: 0, explicacao: 'Metades das diagonais: 3 cm e 4 cm (triângulo retângulo) ⇒ lado = √(3²+4²) = 5 cm.' },
      { enunciado: 'Um losango tem lado medindo <strong>13 cm</strong> e diagonal menor medindo <strong>10 cm</strong>. Quanto mede a diagonal maior?', opcoes: ['24 cm', '12 cm', '18 cm', '26 cm'], correta: 0, explicacao: 'Metade da diagonal menor = 5 cm. No triângulo retângulo: (D/2)² + 5² = 13² ⇒ (D/2)² = 169 − 25 = 144 ⇒ D/2 = 12 cm ⇒ D = 24 cm.' },
      { enunciado: 'Um retângulo tem perímetro de <strong>34 cm</strong> e uma diagonal de <strong>13 cm</strong>. Quais são as medidas dos seus lados?', opcoes: ['5 cm e 12 cm', '6 cm e 11 cm', '7 cm e 10 cm', '8 cm e 9 cm'], correta: 0, explicacao: 'Semiperímetro: a + b = 17 e pelo triângulo retângulo: a² + b² = 13² = 169. Testando 5 e 12: 5 + 12 = 17 e 25 + 144 = 169 ✓.' },
      { enunciado: 'Em um losango ABCD, a diagonal AC forma um ângulo de <strong>(2x + 10)°</strong> com o lado AB, e o ângulo interno Â mede <strong>(5x + 5)°</strong>. Quanto mede o ângulo obtuso B̂?', opcoes: ['80°', '100°', '120°', '95°'], correta: 1, explicacao: 'Como a diagonal é bissetriz no losango: 2(2x + 10) = 5x + 5 ⇒ 4x + 20 = 5x + 5 ⇒ x = 15. Logo Â = 5(15) + 5 = 80° e B̂ = 180° − 80° = 100°.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-rlq');
    if (!svg) return;
    iniciado = true;

    var fig = 'retangulo', elRes = document.getElementById('rlq-res'), camada = document.getElementById('camada-rlq-dinamica');
    function desenhar() {
      var h = '';
      if (fig === 'retangulo') {
        elRes.innerHTML = '<strong>Retângulo:</strong> 4 ângulos de 90° • Diagonais <strong>iguais</strong> (AC = BD) que se cruzam no ponto médio.';
        h += '<rect x="100" y="62" width="240" height="148" fill="#dbeafe" stroke="#2563eb" stroke-width="2.6"/>';
        h += '<line x1="100" y1="62" x2="340" y2="210" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 3"/>';
        h += '<line x1="340" y1="62" x2="100" y2="210" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 3"/>';
        h += '<rect x="100" y="196" width="14" height="14" fill="none" stroke="#1e40af" stroke-width="1.8"/>';
        h += '<text x="220" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">AC = BD (diagonais congruentes)</text>';
      } else if (fig === 'losango') {
        elRes.innerHTML = '<strong>Losango:</strong> 4 lados iguais • Diagonais <strong>perpendiculares (90°)</strong> e <strong>bissetrizes</strong> dos ângulos.';
        h += '<polygon points="220,42 350,138 220,234 90,138" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.6"/>';
        h += '<line x1="220" y1="42" x2="220" y2="234" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>';
        h += '<line x1="90" y1="138" x2="350" y2="138" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>';
        h += '<rect x="220" y="124" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="2"/>';
        h += '<text x="220" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">Diagonais ⊥ (90°) e bissetrizes</text>';
      } else {
        elRes.innerHTML = '<strong>Quadrado:</strong> 4 lados iguais + 4 ângulos de 90° • Diagonais <strong>iguais, perpendiculares (90°) e a 45°</strong> dos lados!';
        h += '<rect x="142" y="54" width="156" height="156" fill="#dcfce7" stroke="#16a34a" stroke-width="2.6"/>';
        h += '<line x1="142" y1="54" x2="298" y2="210" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3"/>';
        h += '<line x1="298" y1="54" x2="142" y2="210" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3"/>';
        h += '<text x="220" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">Retângulo + Losango = Quadrado (45° / 90°)</text>';
      }
      camada.innerHTML = h;
    }
    document.querySelectorAll('.btn-rlq').forEach(function (b) {
      b.addEventListener('click', function () {
        fig = b.getAttribute('data-fig');
        document.querySelectorAll('.btn-rlq').forEach(function (x) { x.classList.toggle('ativo', x === b); });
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
            idAtividade: 'lab-8ef-l05-mod-97-99',
            titulo: 'Desafio: Retângulo, Losango e Quadrado',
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
