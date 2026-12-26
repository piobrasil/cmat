/* =========================================================================
   CMAT 8º Ano — Laboratório: Regularidades, Grandezas e Escalas (Mód. 59–60)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Se dobrarmos todos os lados de um quadrado (k = 2), sua área fica quantas vezes maior?', opcoes: ['4 vezes', '2 vezes', '8 vezes', '3 vezes'], correta: 0, explicacao: 'A área escala com k² = 2² = 4.' },
      { enunciado: 'A soma de três números inteiros consecutivos <strong>n + (n+1) + (n+2)</strong> é sempre divisível por:', opcoes: ['3', '4', '5', '6'], correta: 0, explicacao: '3n + 3 = 3(n + 1), sempre múltiplo de 3.' },
      { enunciado: 'Se triplicarmos os lados de um retângulo (k = 3), seu <strong>perímetro</strong> multiplica por:', opcoes: ['3', '9', '6', '27'], correta: 0, explicacao: 'Perímetro é grandeza linear: escala por k = 3.' },
      { enunciado: 'Se dobrarmos todas as arestas de um cubo (k = 2), seu <strong>volume</strong> fica quantas vezes maior?', opcoes: ['2 vezes', '4 vezes', '6 vezes', '8 vezes'], correta: 3, explicacao: 'Volume é grandeza tridimensional: escala com k³ = 2³ = 8.' },
      { enunciado: 'A soma de dois números pares quaisquer <strong>2a + 2b</strong> é sempre:', opcoes: ['Um número par', 'Um número ímpar', 'Um múltiplo de 4', 'Um número primo'], correta: 0, explicacao: '2a + 2b = 2(a + b), que é sempre múltiplo de 2 (par).' }
    ],
    nivel2: [
      { enunciado: 'Um terreno tem área de <strong>20 m²</strong>. Se dobrarmos seu comprimento e sua largura, a nova área será:', opcoes: ['80 m²', '40 m²', '100 m²', '160 m²'], correta: 0, explicacao: '20 · 2² = 20 · 4 = 80 m².' },
      { enunciado: 'Se triplicarmos todas as arestas de um cubo (k = 3), seu <strong>volume</strong> multiplica por:', opcoes: ['27', '9', '6', '18'], correta: 0, explicacao: 'Volume escala com k³ = 3³ = 27.' },
      { enunciado: 'A soma de um número par (2a) com um número ímpar (2b + 1) resulta sempre em:', opcoes: ['Um número ímpar', 'Um número par', 'Um múltiplo de 4', 'Um número primo'], correta: 0, explicacao: '2a + 2b + 1 = 2(a + b) + 1, sempre ímpar.' },
      { enunciado: 'Se uma figura plana teve todos os lados multiplicados por <strong>k</strong> e sua <strong>área aumentou 25 vezes</strong>, qual foi o fator k?', opcoes: ['25', '5', '12,5', '625'], correta: 1, explicacao: 'A área escala com k²: k² = 25 ⇒ k = √25 = 5.' },
      { enunciado: 'Um quadrado tem perímetro de <strong>12 cm</strong>. Se triplicarmos cada lado (k = 3), qual será a nova <strong>área</strong>?', opcoes: ['27 cm²', '36 cm²', '81 cm²', '108 cm²'], correta: 2, explicacao: 'Lado inicial = 12 ÷ 4 = 3 cm; área inicial = 9 cm². Com k = 3: nova área = 9 · 3² = 9 · 9 = 81 cm².' }
    ],
    nivel3: [
      { enunciado: 'Um cubo de volume <strong>5 cm³</strong> tem suas arestas multiplicadas por 4. O novo volume será:', opcoes: ['320 cm³', '80 cm³', '20 cm³', '64 cm³'], correta: 0, explicacao: '5 · 4³ = 5 · 64 = 320 cm³.' },
      { enunciado: 'Se reduzirmos o lado de um quadrado à metade (k = 1/2), a área passa a ser:', opcoes: ['1/4 da original', '1/2 da original', '1/8 da original', '1/3 da original'], correta: 0, explicacao: '(1/2)² = 1/4 da área original.' },
      { enunciado: 'Um mapa está na escala <strong>1 : 100</strong> (cada comprimento real é 100 vezes maior). Uma sala que mede <strong>2 cm²</strong> no mapa tem qual área real?', opcoes: ['2 m²', '20 m²', '200 m²', '0,2 m²'], correta: 0, explicacao: 'A razão entre áreas é k² = 100² = 10 000. Logo área real = 2 · 10 000 = 20 000 cm². Como 1 m² = 10 000 cm², temos 2 m².' },
      { enunciado: 'Se aumentarmos o raio de uma circunferência em <strong>100%</strong> (dobrando o raio, k = 2), o que acontece com sua <strong>área</strong>?', opcoes: ['Dobra (+100%)', 'Triplica (+200%)', 'Quadruplica (+300%)', 'Fica 8 vezes maior (+700%)'], correta: 2, explicacao: 'Como A = πr², dobrar o raio multiplica a área por k² = 2² = 4 (quadruplica, isto é, aumenta 300%).' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-rm');
    if (!svg) return;
    iniciado = true;

    var rngL = document.getElementById('rng-rm-l');
    var rngK = document.getElementById('rng-rm-k');
    var valL = document.getElementById('val-rm-l');
    var valK = document.getElementById('val-rm-k');
    var elComp = document.getElementById('rm-comp');
    var elRegra = document.getElementById('rm-regra');
    var camada = document.getElementById('camada-rm-dinamica');

    function desenhar() {
      var L = parseInt(rngL.value, 10);
      var k = parseInt(rngK.value, 10);
      valL.textContent = L + ' m';
      valK.textContent = k + '×';
      var L2 = L * k;
      var P1 = 4 * L, P2 = 4 * L2;
      var A1 = L * L, A2 = L2 * L2;
      var V1 = L * L * L, V2 = L2 * L2 * L2;
      elComp.innerHTML = 'Perímetro: <strong>' + P1 + ' → ' + P2 + ' m</strong> (' + k + '×) • Área: <strong>' + A1 + ' → ' + A2 + ' m²</strong> (' + (k * k) + '×)';
      elRegra.innerHTML = 'Cubo equivalente (volume): <strong>' + V1 + ' → ' + V2 + ' m³</strong> (' + (k * k * k) + '×)';

      var h = '<rect x="14" y="14" width="412" height="236" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>';
      var cell = Math.min(34, Math.floor(150 / k));
      // Quadrado original à esquerda
      var s1 = cell;
      h += '<rect x="44" y="' + (210 - s1) + '" width="' + s1 + '" height="' + s1 + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>';
      h += '<text x="' + (44 + s1 / 2) + '" y="232" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">Original (L=' + L + ')</text>';

      // Seta
      h += '<text x="142" y="140" text-anchor="middle" font-size="15" font-weight="800" fill="#7c3aed">×' + k + ' →</text>';

      // Quadrado ampliado subdividido em k × k células!
      var ox = 200, s2 = cell * k, oy = 210 - s2;
      for (var r = 0; r < k; r++) {
        for (var c = 0; c < k; c++) {
          h += '<rect x="' + (ox + c * cell) + '" y="' + (oy + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>';
        }
      }
      h += '<text x="' + (ox + s2 / 2) + '" y="232" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">Ampliado: ' + (k * k) + ' cópias (A × ' + (k * k) + ')</text>';
      camada.innerHTML = h;
    }
    [rngL, rngK].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l04-mod-59-60',
            titulo: 'Desafio: Regularidades e Escalas',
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
