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
      { enunciado: 'Qual paralelogramo tem 4 ângulos retos e diagonais <strong>congruentes</strong>?', opcoes: ['Retângulo', 'Losango qualquer', 'Trapézio retângulo', 'Trapézio escaleno'], correta: 0, explicacao: 'O retângulo possui 4 ângulos de 90° e diagonais de mesmo comprimento.' }
    ],
    nivel2: [
      { enunciado: 'Em um losango, o ângulo interno mede <strong>110°</strong>. A diagonal que sai desse vértice forma com o lado:', opcoes: ['55°', '110°', '90°', '35°'], correta: 0, explicacao: 'Diagonal é bissetriz no losango: 110° ÷ 2 = 55°.' },
      { enunciado: 'Qual afirmação é <strong>SEMPRE verdadeira</strong>?', opcoes: ['Todo quadrado é retângulo e losango', 'Todo losango é quadrado', 'Todo retângulo é quadrado', 'Todo paralelogramo tem diagonais iguais'], correta: 0, explicacao: 'O quadrado reúne todas as propriedades de retângulo e losango.' }
    ],
    nivel3: [
      { enunciado: 'Um losango tem diagonais medindo <strong>6 cm e 8 cm</strong>. Quanto mede cada lado?', opcoes: ['5 cm', '7 cm', '10 cm', '14 cm'], correta: 0, explicacao: 'Metades das diagonais: 3 cm e 4 cm (triângulo retângulo) ⇒ lado = √(3²+4²) = 5 cm.' }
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
