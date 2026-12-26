/* =========================================================================
   CMAT 8º Ano — Laboratório: Reta e Circunferência (Mód. 160)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Quando <strong>d = r</strong>, a reta é:', opcoes: ['Tangente (1 ponto em comum)', 'Secante (2 pontos)', 'Externa (0 pontos)', 'Diâmetro'], correta: 0, explicacao: 'd = r caracteriza a reta tangente.' },
      { enunciado: 'No ponto de tangência, o ângulo entre o raio e a tangente é sempre:', opcoes: ['90°', '45°', '60°', '180°'], correta: 0, explicacao: 'Raio ⊥ tangente (90°).' },
      { enunciado: 'Quando a distância <strong>d</strong> do centro à reta é <strong>maior que o raio r</strong> (d > r), a reta é:', opcoes: ['Tangente', 'Externa', 'Secante', 'Corda'], correta: 1, explicacao: 'd > r significa que a reta não toca a circunferência (externa).' },
      { enunciado: 'Quando <strong>d < r</strong>, a reta é:', opcoes: ['Tangente', 'Externa', 'Secante', 'Perpendicular'], correta: 2, explicacao: 'd < r indica que a reta corta a circunferência em 2 pontos (secante).' },
      { enunciado: 'Quantos pontos em comum têm uma reta <strong>externa</strong> e uma circunferência?', opcoes: ['1 ponto', '2 pontos', 'Infinitos pontos', '0 pontos'], correta: 3, explicacao: 'A reta externa não intercepta a circunferência (0 pontos).' }
    ],
    nivel2: [
      { enunciado: 'Uma circunferência tem diâmetro 14 cm. Uma reta a 9 cm do centro é:', opcoes: ['Externa (d > r)', 'Tangente', 'Secante', 'Interna'], correta: 0, explicacao: 'r = 7 cm e d = 9 cm > 7 cm ⇒ externa.' },
      { enunciado: 'Uma circunferência tem raio <strong>8 cm</strong>. Uma reta está a <strong>8 cm</strong> do centro. Essa reta é:', opcoes: ['Tangente', 'Secante', 'Externa', 'Interna'], correta: 0, explicacao: 'Como d = r = 8 cm, a reta é tangente.' },
      { enunciado: 'Uma circunferência tem diâmetro <strong>20 cm</strong>. Uma reta está a <strong>7 cm</strong> do centro. Essa reta é:', opcoes: ['Tangente', 'Secante', 'Externa', 'Paralela ao diâmetro'], correta: 1, explicacao: 'r = 20 ÷ 2 = 10 cm e d = 7 cm < 10 cm ⇒ secante.' },
      { enunciado: 'Se uma reta é tangente a uma circunferência de raio <strong>r = 4x − 2</strong> e está a distância <strong>d = 14 cm</strong> do centro, quanto vale x?', opcoes: ['3', '5', '4', '6'], correta: 2, explicacao: 'Para ser tangente, d = r ⇒ 4x − 2 = 14 ⇒ 4x = 16 ⇒ x = 4.' },
      { enunciado: 'Para que uma reta a <strong>6 cm</strong> do centro seja <strong>externa</strong> a uma circunferência de raio <strong>r</strong>, deve-se ter:', opcoes: ['r < 6 cm', 'r = 6 cm', 'r > 6 cm', 'r ≥ 6 cm'], correta: 0, explicacao: 'Para ser externa, d > r ⇒ 6 > r ⇒ r < 6 cm.' }
    ],
    nivel3: [
      { enunciado: 'Uma reta secante intercepta a circunferência em exatamente:', opcoes: ['2 pontos', '1 ponto', '0 pontos', '3 pontos'], correta: 0, explicacao: 'd < r ⇒ a reta atravessa a circunferência em 2 pontos.' },
      { enunciado: 'De um ponto P externo a uma circunferência de centro O e raio <strong>6 cm</strong>, traça-se uma tangente PT. Se <strong>OP = 10 cm</strong>, quanto mede PT?', opcoes: ['6 cm', '8 cm', '4 cm', '12 cm'], correta: 1, explicacao: 'Como o raio é perpendicular à tangente em T, temos um triângulo retângulo: PT² + 6² = 10² ⇒ PT² = 64 ⇒ PT = 8 cm.' },
      { enunciado: 'Uma reta é <strong>secante</strong> a uma circunferência de raio <strong>10 cm</strong> e está a distância <strong>d = 6 cm</strong> do centro. Qual é o comprimento da <strong>corda</strong> determinada na circunferência?', opcoes: ['8 cm', '12 cm', '16 cm', '20 cm'], correta: 2, explicacao: 'A perpendicular do centro divide a corda ao meio (m). Pelo triângulo retângulo: m² + 6² = 10² ⇒ m² = 64 ⇒ m = 8 cm. Logo a corda inteira mede 2 · 8 = 16 cm.' },
      { enunciado: 'Uma circunferência de raio <strong>5 cm</strong> tem reta tangente em T e ponto P sobre a reta tal que <strong>PT = 12 cm</strong>. Qual é a distância <strong>OP</strong>?', opcoes: ['13 cm', '17 cm', '11 cm', '15 cm'], correta: 0, explicacao: 'Como OT ⊥ PT, OP² = 5² + 12² = 25 + 144 = 169 ⇒ OP = 13 cm.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-rc');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-rc-d'), val = document.getElementById('val-rc-d');
    var elRes = document.getElementById('rc-res'), camada = document.getElementById('camada-rc-dinamica');
    function desenhar() {
      var d = parseInt(rng.value, 10), r = 5, sc = 18, cx = 175, cy = 140, rx = cx + d * sc;
      val.textContent = d + ' cm';
      var cor = d < r ? '#2563eb' : (d === r ? '#16a34a' : '#dc2626');
      var txt = d < r ? 'SECANTE (d < r • 2 pontos)' : (d === r ? 'TANGENTE (d = r • 1 ponto, 90°!)' : 'EXTERNA (d > r • 0 pontos)');
      elRes.innerHTML = '<span style="color:' + cor + ';">' + txt + '</span>';
      var h = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * sc) + '" fill="#eff6ff" stroke="#1e40af" stroke-width="2.5"/>';
      h += '<line x1="' + rx + '" y1="24" x2="' + rx + '" y2="256" stroke="' + cor + '" stroke-width="3"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + rx + '" y2="' + cy + '" stroke="#475569" stroke-width="1.8" stroke-dasharray="4 3"/>';
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#0f172a"/>';
      if (d === r) h += '<circle cx="' + rx + '" cy="' + cy + '" r="6" fill="#16a34a"/>';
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
            idAtividade: 'lab-8ef-l08-mod-160', titulo: 'Desafio: Reta e Circunferência', banco: BANCO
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
