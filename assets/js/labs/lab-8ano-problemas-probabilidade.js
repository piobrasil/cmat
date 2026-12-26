/* =========================================================================
   CMAT 8º Ano — Laboratório: Matriz de Dois Dados (Mód. 178–180)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Ao lançar dois dados comuns, quantos pares ordenados existem no espaço amostral?', opcoes: ['36', '12', '18', '6'], correta: 0, explicacao: '6 · 6 = 36 pares.' },
      { enunciado: 'Qual soma tem a <strong>maior probabilidade</strong> ao lançar dois dados?', opcoes: ['Soma 7 (6/36)', 'Soma 12 (1/36)', 'Soma 2 (1/36)', 'Soma 6 (5/36)'], correta: 0, explicacao: 'Soma 7 tem 6 combinações: (1,6) até (6,1).' },
      { enunciado: 'Ao lançar dois dados comuns, quantos pares dão <strong>soma 2</strong>?', opcoes: ['1 par', '2 pares', '3 pares', '6 pares'], correta: 0, explicacao: 'Apenas o par (1, 1) resulta em soma 2.' },
      { enunciado: 'Qual é a probabilidade de obter <strong>soma 13</strong> ao lançar dois dados comuns de 6 faces?', opcoes: ['1/36', '1/12', '0', '1/6'], correta: 2, explicacao: 'A maior soma possível é 6 + 6 = 12, logo soma 13 é evento impossível (0).' },
      { enunciado: 'Quantos resultados possíveis há ao lançar <strong>três moedas</strong> distintas?', opcoes: ['6', '8', '4', '9'], correta: 1, explicacao: 'Pelo princípio multiplicativo: 2 · 2 · 2 = 8 resultados.' }
    ],
    nivel2: [
      { enunciado: 'Qual é a probabilidade de obter <strong>soma 8</strong> em dois dados?', opcoes: ['5/36', '6/36', '4/36', '1/12'], correta: 0, explicacao: '(2,6), (3,5), (4,4), (5,3), (6,2) → 5/36.' },
      { enunciado: 'Ao lançar dois dados comuns, qual é a probabilidade de saírem <strong>números iguais</strong> (dupla)?', opcoes: ['1/36', '1/12', '1/3', '1/6 (6/36)'], correta: 3, explicacao: 'São 6 duplas: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6) ⇒ 6/36 = 1/6.' },
      { enunciado: 'Em dois dados comuns, qual é a probabilidade de obter <strong>soma 5</strong>?', opcoes: ['4/36 (1/9)', '5/36', '3/36 (1/12)', '6/36 (1/6)'], correta: 0, explicacao: 'Pares favoráveis: (1,4), (2,3), (3,2), (4,1) ⇒ 4/36 = 1/9.' },
      { enunciado: 'Lançando dois dados comuns, qual é a probabilidade de obter <strong>soma 10</strong>?', opcoes: ['2/36 (1/18)', '4/36 (1/9)', '3/36 (1/12)', '5/36'], correta: 2, explicacao: 'Pares favoráveis: (4,6), (5,5), (6,4) ⇒ 3/36 = 1/12.' },
      { enunciado: 'No lançamento de dois dados comuns, qual é a probabilidade de obter <strong>soma par</strong>?', opcoes: ['1/3', '1/2 (18/36)', '1/4', '2/3'], correta: 1, explicacao: 'Dos 36 pares, 18 têm soma par e 18 têm soma ímpar ⇒ 18/36 = 1/2.' }
    ],
    nivel3: [
      { enunciado: 'Lançando duas moedas honestas, qual é a probabilidade de sair <strong>Cara nas duas</strong>?', opcoes: ['1/4 (25%)', '1/2 (50%)', '1/3', '3/4'], correta: 0, explicacao: '(1/2) · (1/2) = 1/4.' },
      { enunciado: 'Ao lançar dois dados comuns, qual é a probabilidade de a soma ser <strong>pelo menos 10</strong>?', opcoes: ['5/36', '1/12 (3/36)', '1/6 (6/36)', '7/36'], correta: 2, explicacao: 'Soma 10 (3 casos) + soma 11 (2 casos) + soma 12 (1 caso) = 6 casos ⇒ 6/36 = 1/6.' },
      { enunciado: 'Ao lançar dois dados comuns de 6 faces, qual é a probabilidade de a <strong>soma ser menor que 5</strong>?', opcoes: ['1/9 (4/36)', '1/6 (6/36)', '5/36', '1/12 (3/36)'], correta: 1, explicacao: 'Soma 2: (1,1); soma 3: (1,2), (2,1); soma 4: (1,3), (2,2), (3,1). Total: 6 casos favoráveis ⇒ 6/36 = 1/6.' },
      { enunciado: 'Ao lançar um dado comum e uma moeda honesta ao mesmo tempo, qual é a probabilidade de sair <strong>Cara na moeda</strong> e um <strong>número primo</strong> no dado?', opcoes: ['1/6', '1/3', '1/4 (25%)', '1/2 (50%)'], correta: 2, explicacao: 'P(Cara) = 1/2 e P(primo) = 3/6 = 1/2 ⇒ P = (1/2) · (1/2) = 1/4 = 25%.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-dd');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-dd-s'), val = document.getElementById('val-dd-s');
    var elRes = document.getElementById('dd-res'), camada = document.getElementById('camada-dd-dinamica');
    function desenhar() {
      var alvo = parseInt(rng.value, 10), fav = 0;
      val.textContent = alvo;
      var h = '', ox = 114, oy = 32, cell = 34;
      for (var r = 1; r <= 6; r++) {
        h += '<text x="' + (ox - 12) + '" y="' + (oy + (r - 1) * cell + 22) + '" text-anchor="end" font-size="11" font-weight="800" fill="#475569">' + r + '</text>';
        h += '<text x="' + (ox + (r - 1) * cell + 17) + '" y="' + (oy - 8) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">' + r + '</text>';
        for (var c = 1; c <= 6; c++) {
          var s = r + c, ok = (s === alvo);
          if (ok) fav++;
          var x = ox + (c - 1) * cell, y = oy + (r - 1) * cell;
          h += '<rect x="' + x + '" y="' + y + '" width="' + (cell - 3) + '" height="' + (cell - 3) + '" rx="5" fill="' + (ok ? '#2563eb' : '#f1f5f9') + '" stroke="' + (ok ? '#1d4ed8' : '#cbd5e1') + '"/>';
          h += '<text x="' + (x + 15.5) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + (ok ? '#ffffff' : '#334155') + '">' + s + '</text>';
        }
      }
      elRes.innerHTML = 'P(soma = ' + alvo + ') = <strong>' + fav + '/36</strong> (' + (fav / 36 * 100).toFixed(1).replace('.', ',') + '%)';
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
            idAtividade: 'lab-8ef-l09-mod-178-180', titulo: 'Desafio: Dois Dados e Probabilidade', banco: BANCO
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
