/* =========================================================================
   CMAT 8º Ano — Laboratório: Contagem — PFC (Mód. 169–171)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Com 4 camisetas e 3 calças, quantas combinações diferentes existem?', opcoes: ['12', '7', '16', '9'], correta: 0, explicacao: '4 · 3 = 12 combinações.' },
      { enunciado: 'Quantos números de 3 algarismos <strong>distintos</strong> formamos com {1, 2, 3, 4, 5}?', opcoes: ['60', '125', '15', '20'], correta: 0, explicacao: '5 · 4 · 3 = 60.' },
      { enunciado: 'Uma lanchonete oferece 3 tipos de sanduíche e 5 tipos de suco. De quantas maneiras um cliente pode escolher 1 sanduíche e 1 suco?', opcoes: ['8', '15', '12', '10'], correta: 1, explicacao: 'Pelo PFC: 3 · 5 = 15 opções.' },
      { enunciado: 'Para ir da cidade A até B há 2 estradas, e de B até C há 4 estradas. De quantas formas diferentes se vai de A até C passando por B?', opcoes: ['6', '16', '8', '12'], correta: 2, explicacao: 'Pelo PFC: 2 · 4 = 8 caminhos distintos.' },
      { enunciado: 'Com 3 camisetas, 2 calças e 2 pares de tênis, quantos visuais diferentes podem ser montados?', opcoes: ['7', '9', '10', '12'], correta: 3, explicacao: 'Pelo PFC: 3 · 2 · 2 = 12 combinações.' }
    ],
    nivel2: [
      { enunciado: 'Quantas senhas de 3 dígitos (podendo repetir) formamos com {1, 2, 3, 4}?', opcoes: ['64', '24', '12', '16'], correta: 0, explicacao: '4 · 4 · 4 = 64.' },
      { enunciado: 'Quantos números de <strong>2 algarismos distintos</strong> podem ser formados usando {2, 4, 6, 8}?', opcoes: ['12', '16', '8', '24'], correta: 0, explicacao: '4 opções para as dezenas · 3 opções restantes para as unidades = 12.' },
      { enunciado: 'De quantas maneiras diferentes <strong>4 amigos</strong> podem sentar-se em fila em 4 cadeiras?', opcoes: ['16', '24', '12', '8'], correta: 1, explicacao: '4 · 3 · 2 · 1 = 24 maneiras.' },
      { enunciado: 'Uma senha é formada por 1 vogal (entre A, E, I, O, U) seguida de 1 algarismo par (entre 0, 2, 4, 6, 8). Quantas senhas distintas existem?', opcoes: ['10', '20', '25', '50'], correta: 2, explicacao: '5 vogais · 5 algarismos pares = 25 senhas.' },
      { enunciado: 'Lançando um dado comum de 6 faces e uma moeda simultaneamente, quantos resultados possíveis existem?', opcoes: ['8', '36', '6', '12'], correta: 3, explicacao: '6 resultados do dado · 2 resultados da moeda = 12 resultados possíveis.' }
    ],
    nivel3: [
      { enunciado: 'Lançando 3 moedas simultaneamente, quantos resultados possíveis existem?', opcoes: ['8', '6', '9', '4'], correta: 0, explicacao: '2 · 2 · 2 = 8.' },
      { enunciado: 'Quantos números <strong>ímpares</strong> de 3 algarismos <strong>distintos</strong> podem ser formados com {1, 2, 3, 4, 5}?', opcoes: ['36', '60', '24', '45'], correta: 0, explicacao: 'Começamos pela restrição (unidade ímpar: 1, 3 ou 5 → 3 opções). Depois restam 4 opções para a centena e 3 para a dezena: 4 · 3 · 3 = 36.' },
      { enunciado: 'Quantos números de <strong>3 algarismos distintos</strong> podem ser formados com os algarismos {0, 1, 2, 3, 4}?', opcoes: ['60', '48', '125', '100'], correta: 1, explicacao: 'A centena não pode ser zero (4 opções). A dezena pode ser zero, restando 4 opções. Para a unidade restam 3 opções: 4 · 4 · 3 = 48.' },
      { enunciado: 'Uma senha é composta por <strong>2 letras distintas</strong> escolhidas entre {A, B, C, D} seguidas de <strong>2 algarismos distintos</strong> entre {1, 2, 3, 4, 5}. Quantas senhas diferentes existem?', opcoes: ['160', '300', '240', '400'], correta: 2, explicacao: 'Letras: 4 · 3 = 12 possibilidades. Algarismos: 5 · 4 = 20 possibilidades. Total pelo PFC: 12 · 20 = 240.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pfc');
    if (!svg) return;
    iniciado = true;
    var rM = document.getElementById('rng-pfc-m'), rN = document.getElementById('rng-pfc-n'), rP = document.getElementById('rng-pfc-p');
    var vM = document.getElementById('val-pfc-m'), vN = document.getElementById('val-pfc-n'), vP = document.getElementById('val-pfc-p');
    var elRes = document.getElementById('pfc-res'), camada = document.getElementById('camada-pfc-dinamica');
    function desenhar() {
      var m = parseInt(rM.value, 10), n = parseInt(rN.value, 10), p = parseInt(rP.value, 10), tot = m * n * p;
      vM.textContent = m; vN.textContent = n; vP.textContent = p;
      elRes.innerHTML = m + ' × ' + n + ' × ' + p + ' = <strong>' + tot + ' combinações</strong>';
      var h = '<rect x="20" y="24" width="400" height="222" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>';
      var cols = [[56, m, 'Camisetas', '#2563eb', '#dbeafe'], [172, n, 'Calças', '#16a34a', '#dcfce7'], [288, p, 'Tênis', '#7c3aed', '#ede9fe']];
      cols.forEach(function (c, idx) {
        h += '<rect x="' + c[0] + '" y="48" width="96" height="104" rx="10" fill="' + c[4] + '" stroke="' + c[3] + '" stroke-width="2"/>';
        h += '<text x="' + (c[0] + 48) + '" y="96" text-anchor="middle" font-size="28" font-weight="800" fill="' + c[3] + '">' + c[1] + '</text>';
        h += '<text x="' + (c[0] + 48) + '" y="132" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">' + c[2] + '</text>';
        if (idx < 2) h += '<text x="' + (c[0] + 106) + '" y="106" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">×</text>';
      });
      h += '<rect x="56" y="172" width="328" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
      h += '<text x="220" y="206" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">Total pelo PFC = ' + tot + ' combinações</text>';
      camada.innerHTML = h;
    }
    [rM, rN, rP].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l09-mod-169-171', titulo: 'Desafio: Princípio Fundamental da Contagem', banco: BANCO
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
