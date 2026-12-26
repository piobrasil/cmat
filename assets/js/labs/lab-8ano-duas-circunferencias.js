/* =========================================================================
   CMAT 8º Ano — Laboratório: Duas Circunferências (Mód. 161)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Com R = 6, r = 3 e distância d = 9 (d = R + r), as circunferências são:', opcoes: ['Tangentes externas', 'Secantes', 'Externas', 'Tangentes internas'], correta: 0, explicacao: 'd = R + r ⇒ tangentes externas (1 ponto).' },
      { enunciado: 'Quando <strong>d = 0</strong> (mesmo centro), elas são:', opcoes: ['Concêntricas', 'Secantes', 'Externas', 'Tangentes'], correta: 0, explicacao: 'Mesmo centro = concêntricas!' },
      { enunciado: 'Com R = 7, r = 4 e distância d = 15 (d > R + r), as circunferências são:', opcoes: ['Secantes', 'Externas', 'Tangentes externas', 'Concêntricas'], correta: 1, explicacao: 'R + r = 7 + 4 = 11. Como d = 15 > 11, não têm pontos em comum (externas).' },
      { enunciado: 'Com R = 9, r = 4 e distância d = 3 (0 < d < R − r), as circunferências são:', opcoes: ['Tangentes internas', 'Secantes', 'Internas', 'Externas'], correta: 2, explicacao: 'R − r = 9 − 4 = 5. Como 0 < 3 < 5, uma está totalmente dentro da outra (internas).' },
      { enunciado: 'Duas circunferências <strong>secantes</strong> possuem quantos pontos em comum?', opcoes: ['0 pontos', '1 ponto', 'Infinitos pontos', '2 pontos'], correta: 3, explicacao: 'Circunferências secantes se cruzam em exatamente 2 pontos distintos.' }
    ],
    nivel2: [
      { enunciado: 'Com R = 8, r = 5 e d = 10, a posição relativa é:', opcoes: ['Secantes (2 pontos)', 'Externas', 'Internas', 'Tangentes'], correta: 0, explicacao: 'R − r = 3 < 10 < 13 = R + r ⇒ secantes.' },
      { enunciado: 'Com R = 10 cm, r = 6 cm e d = 16 cm, as circunferências são:', opcoes: ['Secantes', 'Tangentes externas', 'Externas', 'Tangentes internas'], correta: 1, explicacao: 'R + r = 10 + 6 = 16 = d ⇒ tangentes externas (1 ponto em comum).' },
      { enunciado: 'Duas circunferências de raios <strong>5 cm</strong> e <strong>2 cm</strong> têm distância entre os centros igual a <strong>3 cm</strong>. Elas são:', opcoes: ['Externas', 'Secantes', 'Tangentes internas', 'Concêntricas'], correta: 2, explicacao: 'R − r = 5 − 2 = 3 = d ⇒ tangentes internas (1 ponto em comum).' },
      { enunciado: 'Para que duas circunferências de raios <strong>7 cm</strong> e <strong>4 cm</strong> sejam secantes, a distância d entre os centros deve satisfazer:', opcoes: ['d = 11 cm', 'd > 11 cm', 'd < 3 cm', '3 cm < d < 11 cm'], correta: 3, explicacao: 'Secantes exigem R − r < d < R + r ⇒ 7 − 4 < d < 7 + 4 ⇒ 3 cm < d < 11 cm.' },
      { enunciado: 'Duas circunferências são tangentes externas e têm raios <strong>8 cm</strong> e <strong>5 cm</strong>. Qual é a distância entre seus centros?', opcoes: ['3 cm', '13 cm', '6,5 cm', '40 cm'], correta: 1, explicacao: 'Em circunferências tangentes externas, d = R + r = 8 + 5 = 13 cm.' }
    ],
    nivel3: [
      { enunciado: 'Com R = 6, r = 3 e d = 3 (d = R − r), as circunferências são:', opcoes: ['Tangentes internas', 'Tangentes externas', 'Secantes', 'Concêntricas'], correta: 0, explicacao: 'd = R − r ⇒ tangentes internas.' },
      { enunciado: 'Duas circunferências de raios <strong>12 cm</strong> e <strong>r</strong> (com r < 12 cm) são tangentes internas e a distância entre seus centros é <strong>7 cm</strong>. Qual é o valor de r?', opcoes: ['19 cm', '6 cm', '5 cm', '8 cm'], correta: 2, explicacao: 'Para tangentes internas, d = R − r ⇒ 7 = 12 − r ⇒ r = 12 − 7 = 5 cm.' },
      { enunciado: 'Duas circunferências são <strong>concêntricas</strong> e possuem raios <strong>10 cm</strong> e <strong>6 cm</strong>. Qual é a largura da coroa circular formada entre elas?', opcoes: ['16 cm', '8 cm', '4 cm', '5 cm'], correta: 2, explicacao: 'Em circunferências concêntricas (d = 0), a largura da coroa circular é R − r = 10 − 6 = 4 cm.' },
      { enunciado: 'Duas circunferências tangentes externas têm centros separados por <strong>18 cm</strong>. Se o raio da maior é o <strong>dobro</strong> do raio da menor, quanto mede o raio da maior?', opcoes: ['6 cm', '9 cm', '15 cm', '12 cm'], correta: 3, explicacao: 'd = R + r = 18 com R = 2r ⇒ 2r + r = 18 ⇒ 3r = 18 ⇒ r = 6 cm e R = 2 · 6 = 12 cm.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-dc');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-dc-d'), val = document.getElementById('val-dc-d');
    var elRes = document.getElementById('dc-res'), camada = document.getElementById('camada-dc-dinamica');
    function desenhar() {
      var d = parseInt(rng.value, 10), R = 6, r = 3, sc = 13, c1x = 160, cy = 140, c2x = c1x + d * sc;
      val.textContent = d + ' cm';
      var cls = d === 0 ? 'CONCÊNTRICAS (d = 0)' : (d < 3 ? 'INTERNAS (0 < d < R − r)' : (d === 3 ? 'TANGENTES INTERNAS (d = R − r)' : (d < 9 ? 'SECANTES (R − r < d < R + r)' : (d === 9 ? 'TANGENTES EXTERNAS (d = R + r)' : 'EXTERNAS (d > R + r)'))));
      elRes.textContent = cls;
      var h = '<circle cx="' + c1x + '" cy="' + cy + '" r="' + (R * sc) + '" fill="#dbeafe" fill-opacity="0.45" stroke="#2563eb" stroke-width="2.5"/>';
      h += '<circle cx="' + c2x + '" cy="' + cy + '" r="' + (r * sc) + '" fill="#ede9fe" fill-opacity="0.55" stroke="#7c3aed" stroke-width="2.5"/>';
      h += '<line x1="' + c1x + '" y1="' + cy + '" x2="' + c2x + '" y2="' + cy + '" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 3"/>';
      h += '<circle cx="' + c1x + '" cy="' + cy + '" r="4" fill="#2563eb"/><circle cx="' + c2x + '" cy="' + cy + '" r="4" fill="#7c3aed"/>';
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
            idAtividade: 'lab-8ef-l08-mod-161', titulo: 'Desafio: Duas Circunferências', banco: BANCO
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
