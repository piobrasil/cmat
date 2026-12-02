/* =========================================================================
   CMAT — Laboratório Interativo: Projeções Ortogonais & Perspectiva (Mód. 179–180)
   2 Modos: 1) Construtor Isométrico 3x3 + 3 Vistas  2) Desafio Espacial (6 Missões)
   Livro 9 • Grupo 12 • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  function byId(id) { return document.getElementById(id); }
  function elSvg(tag, attrs, texto) {
    var el = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { el.setAttribute(k, String(attrs[k])); });
    if (typeof texto === 'string') el.textContent = texto;
    return el;
  }
  function limpar(n) { while (n && n.firstChild) n.removeChild(n.firstChild); }
  function txtSvg(parent, x, y, txt, cor, tam, peso, anc) {
    parent.appendChild(elSvg('text', {
      x: x, y: y, 'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 11, 'font-weight': peso || 700, fill: cor || '#0f172a'
    }, txt));
  }

  function iniciar() {
    var svg = byId('svg-projecoes-perspectiva');
    if (!svg) return;

    var gCena = byId('proj-cena');
    var btnsModo = document.querySelectorAll('.btn-proj-modo');
    var pM1 = byId('proj-painel-m1');
    var pM2 = byId('proj-painel-m2');
    var matrizBox = byId('proj-matriz');
    var btnsPreset = document.querySelectorAll('.btn-proj-preset');
    var outEq = byId('proj-eq');
    var outDet = byId('proj-detalhes');

    // Desafio (Modo 2)
    var dPlacar = byId('proj-d-placar');
    var dTitulo = byId('proj-d-titulo');
    var dPerg = byId('proj-d-perg');
    var dOpcoes = byId('proj-d-opcoes');
    var dFeed = byId('proj-d-feed');
    var btnDica = byId('btn-proj-dica');
    var btnProx = byId('btn-proj-prox');

    var modo = 'construtor';
    // Matriz 3x3: r=0 é fundo, r=2 é frente; c=0 é esquerda, c=2 é direita
    var grid = [
      [2, 1, 0],
      [1, 1, 0],
      [1, 0, 0]
    ];

    function desenharCuboIso(cx, cy, s, corTopo, corEsq, corDir, strokeCor) {
      var dx = s * 0.866;
      var dy = s * 0.5;
      // Vértice superior central do cubo: (cx, cy)
      var topo = cx + ',' + (cy - s) + ' ' + (cx + dx) + ',' + (cy - dy) + ' ' + cx + ',' + cy + ' ' + (cx - dx) + ',' + (cy - dy);
      var esq = (cx - dx) + ',' + (cy - dy) + ' ' + cx + ',' + cy + ' ' + cx + ',' + (cy + s) + ' ' + (cx - dx) + ',' + (cy + dy);
      var dir = cx + ',' + cy + ' ' + (cx + dx) + ',' + (cy - dy) + ' ' + (cx + dx) + ',' + (cy + dy) + ' ' + cx + ',' + (cy + s);

      gCena.appendChild(elSvg('polygon', { points: topo, fill: corTopo || '#dbeafe', stroke: strokeCor || '#1d4ed8', 'stroke-width': 1.3 }));
      gCena.appendChild(elSvg('polygon', { points: esq, fill: corEsq || '#93c5fd', stroke: strokeCor || '#1d4ed8', 'stroke-width': 1.3 }));
      gCena.appendChild(elSvg('polygon', { points: dir, fill: corDir || '#60a5fa', stroke: strokeCor || '#1d4ed8', 'stroke-width': 1.3 }));
    }

    function desenharPilhaIsometrica(mat, originX, originY, s) {
      var dx = s * 0.866;
      var dy = s * 0.5;

      // Grade isométrica do piso (3x3)
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          var bx = originX + (c - r) * dx;
          var by = originY + (c + r) * dy;
          var pBase = bx + ',' + by + ' ' + (bx + dx) + ',' + (by + dy) + ' ' + bx + ',' + (by + 2 * dy) + ' ' + (bx - dx) + ',' + (by + dy);
          gCena.appendChild(elSvg('polygon', { points: pBase, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
        }
      }

      // Pintor: soma (r + c) crescente (trás -> frente), depois altura k crescente (baixo -> cima)
      for (var sum = 0; sum <= 4; sum++) {
        for (var r2 = 0; r2 < 3; r2++) {
          var c2 = sum - r2;
          if (c2 < 0 || c2 >= 3) continue;
          var alt = mat[r2][c2];
          for (var k = 0; k < alt; k++) {
            var pxC = originX + (c2 - r2) * dx;
            var pyC = originY + (c2 + r2) * dy + dy - k * s;
            desenharCuboIso(pxC, pyC, s);
          }
        }
      }

      // Setas de orientação
      txtSvg(gCena, originX - 64, originY + 122, 'Frontal ↗', '#7c3aed', 9.5, 800);
      txtSvg(gCena, originX + 68, originY + 122, '↖ Lateral', '#16a34a', 9.5, 800);
    }

    function calcularVistas(mat) {
      // Frontal (olhando de baixo/frente na direção r: colunas c=0..2, altura max ao longo de r)
      // Vista Frontal: matriz [linha_altura 0..2 (2=topo, 0=base)][c=0..2]
      var frontal = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      var lateral = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      var superior = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];

      for (var c = 0; c < 3; c++) {
        var maxC = Math.max(mat[0][c], mat[1][c], mat[2][c]);
        for (var h = 0; h < maxC; h++) frontal[2 - h][c] = 1;
      }
      for (var r = 0; r < 3; r++) {
        var maxR = Math.max(mat[r][0], mat[r][1], mat[r][2]);
        for (var h2 = 0; h2 < maxR; h2++) lateral[2 - h2][2 - r] = 1;
      }
      for (var r2 = 0; r2 < 3; r2++) {
        for (var c2 = 0; c2 < 3; c2++) {
          superior[r2][c2] = mat[r2][c2] > 0 ? 1 : 0;
        }
      }
      return { frontal: frontal, lateral: lateral, superior: superior };
    }

    function desenharMiniMalha(x0, y0, cell, mat3x3, titulo, fillCor, strokeCor) {
      txtSvg(gCena, x0 + (cell * 3) / 2, y0 - 7, titulo, strokeCor, 9.8, 800);
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          var ativo = mat3x3[r][c] === 1;
          gCena.appendChild(elSvg('rect', {
            x: x0 + c * cell, y: y0 + r * cell, width: cell, height: cell,
            fill: ativo ? fillCor : '#ffffff',
            stroke: ativo ? strokeCor : '#cbd5e1',
            'stroke-width': ativo ? 1.5 : 1
          }));
        }
      }
    }

    function montarBotoesMatriz() {
      limpar(matrizBox);
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          (function (rr, cc) {
            var val = grid[rr][cc];
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn btn-outline btn-sm';
            btn.style.padding = '0.5rem 0';
            btn.style.fontWeight = '800';
            btn.style.background = val === 0 ? '#ffffff' : (val === 1 ? '#dbeafe' : (val === 2 ? '#93c5fd' : '#2563eb'));
            btn.style.color = val === 3 ? '#ffffff' : '#0f172a';
            btn.textContent = String(val);
            btn.title = 'Clique para alterar altura da coluna';
            btn.addEventListener('click', function () {
              grid[rr][cc] = (grid[rr][cc] + 1) % 4;
              montarBotoesMatriz();
              renderConstrutor();
            });
            matrizBox.appendChild(btn);
          })(r, c);
        }
      }
    }

    function renderConstrutor() {
      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 24, y: 22, width: 412, height: 334, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      txtSvg(gCena, 148, 42, 'Perspectiva Isométrica', '#0f172a', 11, 800);
      desenharPilhaIsometrica(grid, 148, 134, 26);

      // Painel lateral com as 3 projeções ortogonais
      gCena.appendChild(elSvg('line', { x1: 282, y1: 32, x2: 282, y2: 344, stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      txtSvg(gCena, 360, 42, 'Projeções Ortogonais', '#0f172a', 11, 800);

      var vistas = calcularVistas(grid);
      desenharMiniMalha(324, 62, 24, vistas.frontal, 'Vista Frontal', '#ede9fe', '#7c3aed');
      desenharMiniMalha(324, 162, 24, vistas.lateral, 'Vista Lateral', '#dcfce7', '#16a34a');
      desenharMiniMalha(324, 262, 24, vistas.superior, 'Vista Superior', '#fef3c7', '#d97706');

      var total = 0;
      for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) total += grid[r][c];
      outEq.innerHTML = 'Total da pilha: <strong>' + total + (total === 1 ? ' cubo' : ' cubos') + '</strong> (V = ' + total + ' u<sup>3</sup>)';
      outDet.innerHTML =
        '<div>• <strong>Frontal:</strong> máxima altura em cada coluna (esq → dir).</div>' +
        '<div>• <strong>Lateral:</strong> máxima altura em cada fileira (frente → trás).</div>' +
        '<div>• <strong>Superior:</strong> marca todas as casas com pelo menos 1 cubo.</div>';
    }

    /* ===================================================================
       MODO 2: DESAFIO DAS VISTAS (6 MISSÕES)
       =================================================================== */
    var missoes = [
      {
        titulo: 'Missão 1 — Contagem de Cubos',
        perg: 'Observando a pilha isométrica exibida ao lado, quantos cubos unitários formam esse sólido?',
        mat: [[2, 1, 0], [1, 0, 0], [1, 0, 0]],
        tipo: 'iso_contar',
        opcoes: ['4 cubos', '5 cubos', '6 cubos', '7 cubos'],
        correta: 1,
        dica: 'Conte a torre do fundo (2 cubos) e some os cubos individuais da frente/lateral.',
        explicacao: 'Há 2 cubos na coluna de trás-esquerda + 1 no meio-esquerda + 1 na frente-esquerda + 1 atrás no meio = 5 cubos.'
      },
      {
        titulo: 'Missão 2 — Reconstrução Pelas 3 Vistas',
        perg: 'As 3 projeções ortogonais ao lado pertencem a uma pilha de base 2×2 (sem buracos ocultos). Qual é o volume mínimo possível em cubos?',
        mat: [[2, 1, 0], [1, 1, 0], [0, 0, 0]],
        tipo: 'vistas_min',
        opcoes: ['4 cubos', '5 cubos', '6 cubos', '7 cubos'],
        correta: 1,
        dica: 'A Vista Superior mostra 4 casas ocupadas na base; apenas uma posição sobe ao 2º andar.',
        explicacao: 'São 4 cubos na camada 1 + 1 cubo no 2º andar (cruzamento da coluna esquerda com a fileira de trás) = 5 cubos.'
      },
      {
        titulo: 'Missão 3 — Máximo com Cubo Oculto',
        perg: 'Com estas 3 projeções (base 2×2 na Superior, e altura 2 em ambas as colunas da Frontal e fileiras da Lateral), qual é o MÁXIMO de cubos que cabem sem alterar nenhuma vista?',
        mat: [[2, 2, 0], [2, 1, 0], [0, 0, 0]],
        tipo: 'vistas_max',
        opcoes: ['6 cubos', '7 cubos', '8 cubos', '9 cubos'],
        correta: 2,
        dica: 'Cada posição da base 2×2 tem teto dado pelo menor valor entre sua coluna na Frontal e sua fileira na Lateral.',
        explicacao: 'As 4 casas da base 2×2 enxergam altura 2 tanto na Frontal quanto na Lateral — portanto todas as 4 podem ter altura 2 (4 × 2 = 8 cubos) sem alterar nenhuma vista!'
      },
      {
        titulo: 'Missão 4 — Escada Completa',
        perg: 'Qual é o volume dessa escada 3×3 formada por fileiras de alturas 3, 2 e 1?',
        mat: [[3, 3, 3], [2, 2, 2], [1, 1, 1]],
        tipo: 'iso_contar',
        opcoes: ['12 cubos', '15 cubos', '18 cubos', '21 cubos'],
        correta: 2,
        dica: 'Cada fileira tem 3 colunas de mesma altura: 3·3 + 3·2 + 3·1.',
        explicacao: '9 cubos atrás + 6 no meio + 3 na frente = 18 cubos.'
      },
      {
        titulo: 'Missão 5 — Vistas Idênticas?',
        perg: 'Qual vista dessa pilha em forma de torre diagonal (alturas 3, 2 e 1 na diagonal) forma um quadrado 3×3 totalmente preenchido?',
        mat: [[3, 0, 0], [0, 2, 0], [0, 0, 1]],
        tipo: 'iso_vista',
        opcoes: ['Nenhuma das três vistas', 'Apenas a Vista Superior', 'Frontal e Lateral', 'Todas as três vistas'],
        correta: 0,
        dica: 'Na Vista Superior só a diagonal fica pintada; na Frontal as alturas caem 3, 2, 1 (escada).',
        explicacao: 'A Superior pinta apenas 3 casas diagonais; a Frontal e a Lateral formam uma escada de 6 quadradinhos — nenhuma preenche os 9 quadrados.'
      },
      {
        titulo: 'Missão 6 — Projeção de Sólido Simétrico',
        perg: 'Quantos quadradinhos ficam preenchidos na Vista Superior (planta) desta pirâmide em degraus?',
        mat: [[1, 1, 1], [1, 2, 1], [1, 1, 1]],
        tipo: 'iso_contar',
        opcoes: ['5 quadradinhos', '8 quadradinhos', '9 quadradinhos', '10 quadradinhos'],
        correta: 2,
        dica: 'A Vista Superior enxerga todas as colunas da base que têm pelo menos 1 cubo.',
        explicacao: 'Como todas as 9 casas da base 3×3 possuem pelo menos 1 cubo, a Vista Superior é um quadrado 3×3 completo (9 quadradinhos), embora o sólido tenha 10 cubos.'
      }
    ];

    var idxM = 0;
    var acertos = 0;
    var respondidas = {};

    function renderDesafio() {
      var m = missoes[idxM];
      dPlacar.textContent = 'Acertos: ' + acertos + ' / ' + missoes.length;
      dTitulo.textContent = m.titulo;
      dPerg.textContent = m.perg;
      dFeed.style.display = 'none';
      limpar(dOpcoes);

      m.opcoes.forEach(function (op, i) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-outline btn-sm';
        btn.style.justifyContent = 'flex-start';
        btn.style.textAlign = 'left';
        btn.textContent = String.fromCharCode(65 + i) + ') ' + op;
        btn.addEventListener('click', function () {
          var ok = i === m.correta;
          if (ok && !respondidas[idxM]) {
            respondidas[idxM] = true;
            acertos++;
            dPlacar.textContent = 'Acertos: ' + acertos + ' / ' + missoes.length;
          }
          dFeed.style.display = 'block';
          dFeed.className = ok ? 'passo conclusao visivel' : 'alerta-conceitual';
          dFeed.innerHTML = (ok ? '<strong>Correto!</strong> ' : '<strong>Tente revisar:</strong> ') + m.explicacao;
        });
        dOpcoes.appendChild(btn);
      });

      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 24, y: 22, width: 412, height: 334, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      if (m.tipo === 'vistas_min' || m.tipo === 'vistas_max') {
        txtSvg(gCena, 230, 44, 'Analise as 3 Projeções Ortogonais', '#0f172a', 11.5, 800);
        var vistas = calcularVistas(m.mat);
        desenharMiniMalha(56, 102, 32, vistas.frontal, 'Vista Frontal', '#ede9fe', '#7c3aed');
        desenharMiniMalha(182, 102, 32, vistas.lateral, 'Vista Lateral', '#dcfce7', '#16a34a');
        desenharMiniMalha(308, 102, 32, vistas.superior, 'Vista Superior', '#fef3c7', '#d97706');
        txtSvg(gCena, 230, 264, 'Base máxima: 3 × 3 • Altura máxima: 3 cubos', '#475569', 10.5, 700);
      } else {
        txtSvg(gCena, 230, 44, 'Observe a Pilha em Perspectiva Isométrica', '#0f172a', 11.5, 800);
        desenharPilhaIsometrica(m.mat, 230, 150, 32);
      }
    }

    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pM1.style.display = modo === 'construtor' ? 'block' : 'none';
        pM2.style.display = modo === 'desafio' ? 'block' : 'none';
        if (modo === 'construtor') renderConstrutor();
        else renderDesafio();
      });
    });

    btnsPreset.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-preset');
        if (p === 'escada') grid = [[3, 3, 3], [2, 2, 2], [1, 1, 1]];
        else if (p === 'torreL') grid = [[2, 1, 0], [1, 0, 0], [1, 1, 0]];
        else if (p === 'ponte') grid = [[1, 1, 1], [1, 2, 1], [1, 1, 1]];
        else grid = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
        montarBotoesMatriz();
        renderConstrutor();
      });
    });

    if (btnDica) {
      btnDica.addEventListener('click', function () {
        dFeed.style.display = 'block';
        dFeed.className = 'exemplo-box';
        dFeed.innerHTML = '<strong>Dica:</strong> ' + missoes[idxM].dica;
      });
    }
    if (btnProx) {
      btnProx.addEventListener('click', function () {
        idxM = (idxM + 1) % missoes.length;
        renderDesafio();
      });
    }

    montarBotoesMatriz();
    renderConstrutor();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
