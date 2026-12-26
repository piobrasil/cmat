/* =========================================================================
   CMAT 8º Ano — Laboratório: Circunferência, Corda e Diâmetro (Mód. 158)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'A maior corda de qualquer circunferência é o:', opcoes: ['Diâmetro (2r)', 'Raio', 'Arco', 'Setor'], correta: 0, explicacao: 'O diâmetro passa pelo centro e mede 2r.' },
      { enunciado: 'Uma circunferência tem raio 5 cm e uma corda está a 3 cm do centro. A corda mede:', opcoes: ['8 cm', '4 cm', '6 cm', '10 cm'], correta: 0, explicacao: 'Metade = √(25−9) = 4 ⇒ corda = 8 cm.' },
      { enunciado: 'Um segmento que une o centro da circunferência a qualquer ponto dela chama-se:', opcoes: ['Corda', 'Raio', 'Diâmetro', 'Secante'], correta: 1, explicacao: 'O raio liga o centro O a um ponto da circunferência.' },
      { enunciado: 'Uma reta perpendicular a uma corda que passa pelo centro da circunferência divide a corda:', opcoes: ['Em razão 2 : 1', 'Em 3 partes iguais', 'Ao meio (no ponto médio)', 'Em partes desiguais'], correta: 2, explicacao: 'Toda perpendicular baixada do centro sobre uma corda passa pelo seu ponto médio.' },
      { enunciado: 'Se o diâmetro de uma circunferência mede <strong>18 cm</strong>, quanto mede seu raio?', opcoes: ['36 cm', '6 cm', '12 cm', '9 cm'], correta: 3, explicacao: 'Raio = diâmetro ÷ 2 = 18 ÷ 2 = 9 cm.' }
    ],
    nivel2: [
      { enunciado: 'Se uma corda está à distância d = 0 do centro (r = 5 cm), seu comprimento é:', opcoes: ['10 cm (diâmetro)', '5 cm', '0 cm', '8 cm'], correta: 0, explicacao: 'Passa pelo centro ⇒ é um diâmetro (2·5 = 10 cm).' },
      { enunciado: 'Uma circunferência tem raio <strong>13 cm</strong> e uma corda está a <strong>5 cm</strong> do centro. Quanto mede a corda?', opcoes: ['24 cm', '12 cm', '16 cm', '18 cm'], correta: 0, explicacao: 'Meia corda = √(13² − 5²) = √144 = 12 cm ⇒ corda = 2 · 12 = 24 cm.' },
      { enunciado: 'Em uma circunferência de raio <strong>10 cm</strong>, uma corda mede <strong>16 cm</strong>. Qual é a distância do centro até essa corda?', opcoes: ['8 cm', '6 cm', '4 cm', '2 cm'], correta: 1, explicacao: 'Meia corda = 8 cm ⇒ d = √(10² − 8²) = √36 = 6 cm.' },
      { enunciado: 'Em uma circunferência de raio <strong>15 cm</strong>, duas cordas AB e CD medem <strong>20 cm</strong> cada. A distância de cada uma até o centro é:', opcoes: ['Diferente para cada corda', 'Zero', 'Igual para ambas', 'Igual ao raio'], correta: 2, explicacao: 'Cordas congruentes em uma mesma circunferência equidistam do centro.' },
      { enunciado: 'Quanto mais uma corda se afasta do centro de uma circunferência, seu comprimento:', opcoes: ['Aumenta', 'Permanece constante', 'Torna-se igual ao diâmetro', 'Diminui'], correta: 3, explicacao: 'Pela relação corda = 2·√(r² − d²), aumentar d diminui o comprimento da corda.' }
    ],
    nivel3: [
      { enunciado: 'Uma corda de 12 cm está a 8 cm do centro. Qual é o raio da circunferência?', opcoes: ['10 cm', '14 cm', '20 cm', '6 cm'], correta: 0, explicacao: 'r = √(6² + 8²) = √100 = 10 cm.' },
      { enunciado: 'Em uma circunferência de raio <strong>17 cm</strong>, uma corda mede <strong>30 cm</strong>. Qual é a distância do centro até essa corda?', opcoes: ['8 cm', '15 cm', '7 cm', '12 cm'], correta: 0, explicacao: 'Meia corda = 15 cm ⇒ d = √(17² − 15²) = √(289 − 225) = √64 = 8 cm.' },
      { enunciado: 'Em uma circunferência de raio <strong>10 cm</strong>, duas cordas paralelas estão em <strong>lados opostos</strong> do centro e medem <strong>16 cm</strong> e <strong>12 cm</strong>. Qual é a distância entre essas duas cordas?', opcoes: ['2 cm', '14 cm', '10 cm', '12 cm'], correta: 1, explicacao: 'd₁ = √(10² − 8²) = 6 cm e d₂ = √(10² − 6²) = 8 cm. Como estão em lados opostos: 6 + 8 = 14 cm.' },
      { enunciado: 'Em uma circunferência de diâmetro <strong>26 cm</strong>, uma corda mede <strong>24 cm</strong>. Qual é a <strong>flecha</strong> (distância do ponto médio da corda até o ponto mais próximo da circunferência)?', opcoes: ['5 cm', '12 cm', '8 cm', '13 cm'], correta: 2, explicacao: 'Raio r = 13 cm e meia corda = 12 cm ⇒ d = √(13² − 12²) = 5 cm. Flecha = r − d = 13 − 5 = 8 cm.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-cc');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-cc-d'), val = document.getElementById('val-cc-d');
    var elRes = document.getElementById('cc-res'), camada = document.getElementById('camada-cc-dinamica');
    function desenhar() {
      var d = parseInt(rng.value, 10), r = 5, meia = Math.sqrt(r * r - d * d), corda = 2 * meia;
      val.textContent = d + ' cm';
      elRes.innerHTML = (d === 0 ? '<strong>DIÂMETRO!</strong> ' : '') + 'Corda = 2·√(25 − ' + (d * d) + ') = <strong>' + (Number.isInteger(corda) ? corda : corda.toFixed(2).replace('.', ',')) + ' cm</strong>';
      var cx = 220, cy = 140, R = 95, dy = (d / r) * R, dx = (meia / r) * R;
      var h = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eff6ff" stroke="#2563eb" stroke-width="2.6"/>';
      h += '<line x1="' + (cx - dx).toFixed(1) + '" y1="' + (cy + dy).toFixed(1) + '" x2="' + (cx + dx).toFixed(1) + '" y2="' + (cy + dy).toFixed(1) + '" stroke="#dc2626" stroke-width="3.6"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy + dy).toFixed(1) + '" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 3"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + dx).toFixed(1) + '" y2="' + (cy + dy).toFixed(1) + '" stroke="#16a34a" stroke-width="2.2"/>';
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#0f172a"/><text x="' + (cx - 14) + '" y="' + (cy - 6) + '" font-size="12" font-weight="800" fill="#0f172a">O</text>';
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
            idAtividade: 'lab-8ef-l08-mod-158', titulo: 'Desafio: Corda e Diâmetro', banco: BANCO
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
