/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Mesa de Régua e Compasso
   Livro 1 • Grupo 1 • Capítulo 1 • Módulos 1 e 2 (Construções geométricas)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Duas retas coplanares que <strong>não possuem nenhum ponto em comum</strong> são chamadas de:',
        opcoes: ['Paralelas distintas', 'Concorrentes', 'Perpendiculares', 'Coincidentes'],
        correta: 0,
        explicacao: 'Retas coplanares sem ponto de interseção são paralelas distintas (r // s).'
      },
      {
        enunciado: 'Quando duas retas concorrentes formam entre si <strong>quatro ângulos retos (90°)</strong>, elas são:',
        opcoes: ['Perpendiculares', 'Paralelas', 'Coincidentes', 'Reversas'],
        correta: 0,
        explicacao: 'Retas concorrentes que se cruzam formando 90° são perpendiculares (r ⊥ s).'
      },
      {
        enunciado: 'A reta perpendicular a um segmento que passa exatamente pelo seu <strong>ponto médio</strong> chama-se:',
        opcoes: ['Mediatriz', 'Bissetriz', 'Semirreta', 'Diagonal'],
        correta: 0,
        explicacao: 'A mediatriz divide o segmento ao meio formando 90° com ele.'
      },
      {
        enunciado: 'A semirreta interna a um ângulo que o divide em <strong>dois ângulos congruentes</strong> é a:',
        opcoes: ['Bissetriz', 'Mediatriz', 'Altura', 'Tangente'],
        correta: 0,
        explicacao: 'A bissetriz parte do vértice e divide o ângulo em duas partes de mesma medida.'
      },
      {
        enunciado: 'Qual ente primitivo da Geometria é representado por uma <strong>letra maiúscula</strong> (como A, B, P)?',
        opcoes: ['Ponto', 'Reta', 'Plano', 'Ângulo'],
        correta: 0,
        explicacao: 'Por convenção: pontos usam letras maiúsculas (A), retas letras minúsculas (r) e planos letras gregas (α).'
      }
    ],
    nivel2: [
      {
        enunciado: 'A bissetriz de um ângulo de <strong>74°</strong> o divide em dois ângulos congruentes de:',
        opcoes: ['37°', '36°', '42°', '148°'],
        correta: 0,
        explicacao: '74° ÷ 2 = 37°.'
      },
      {
        enunciado: 'Um segmento AB mede <strong>14,6 cm</strong>. A mediatriz m intercepta AB no ponto M. Quanto mede AM?',
        opcoes: ['7,3 cm', '7,8 cm', '6,3 cm', '29,2 cm'],
        correta: 0,
        explicacao: 'M é o ponto médio de AB, logo AM = 14,6 ÷ 2 = 7,3 cm.'
      },
      {
        enunciado: 'Na construção da mediatriz de um segmento AB com compasso, a abertura usada deve ser:',
        opcoes: ['Maior que a metade de AB', 'Exatamente igual a um quarto de AB', 'Menor que a metade de AB', 'Sempre igual a 1 cm'],
        correta: 0,
        explicacao: 'Para que os arcos centrados em A e B se cruzem em dois pontos, o raio deve ser maior que AB/2.'
      },
      {
        enunciado: 'Todo ponto P pertencente à <strong>mediatriz</strong> de um segmento AB tem a propriedade de:',
        opcoes: ['Ser equidistante de A e de B (PA = PB)', 'Estar sempre mais próximo de A', 'Formar ângulo de 45° com AB', 'Pertencer ao próprio segmento AB'],
        correta: 0,
        explicacao: 'A mediatriz é o lugar geométrico dos pontos equidistantes das extremidades do segmento.'
      },
      {
        enunciado: 'Duas retas concorrentes formam um ângulo agudo de <strong>65°</strong>. Quanto mede cada um dos ângulos obtusos formados?',
        opcoes: ['25°', '65°', '115°', '125°'],
        correta: 2,
        explicacao: 'O ângulo obtuso é suplementar ao agudo: 180° − 65° = 115°.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Se a semirreta OC é bissetriz de AÔB e m(AÔC) = <strong>2x + 10°</strong> e m(CÔB) = <strong>3x − 5°</strong>, qual é a medida do ângulo completo AÔB?',
        opcoes: ['80°', '40°', '15°', '60°'],
        correta: 0,
        explicacao: '2x + 10 = 3x − 5 → x = 15°. Cada metade mede 2(15) + 10 = 40°, logo AÔB = 80°.'
      },
      {
        enunciado: 'Três retas coplanares r, s e t satisfazem <strong>r // s</strong> e <strong>t ⊥ r</strong>. Qual é a posição relativa entre t e s?',
        opcoes: ['t ⊥ s (perpendiculares)', 't // s (paralelas)', 't e s são coincidentes', 'Não se cruzam'],
        correta: 0,
        explicacao: 'Se uma reta é perpendicular a uma de duas paralelas no mesmo plano, ela também é perpendicular à outra.'
      },
      {
        enunciado: 'Se traçarmos a bissetriz de um ângulo reto e, em seguida, a bissetriz de uma das metades obtidas, qual ângulo será formado?',
        opcoes: ['22,5°', '30°', '45°', '15°'],
        correta: 0,
        explicacao: '90° ÷ 2 = 45° e 45° ÷ 2 = 22,5°.'
      },
      {
        enunciado: 'Um ponto P pertence à mediatriz de um segmento AB. Se <strong>PA = 4x − 3</strong> e <strong>PB = 2x + 9</strong>, qual é a medida de <strong>PB</strong>?',
        opcoes: ['6', '18', '21', '24'],
        correta: 2,
        explicacao: 'Como PA = PB: 4x − 3 = 2x + 9 ⇒ 2x = 12 ⇒ x = 6. Logo, PB = 2 · 6 + 9 = 21.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-construcoes');
    if (!svg) return;
    iniciado = true;

    var modoLab = 'explorar';
    var cena = 'mediatriz';
    var passo = 3;
    var anguloGraus = 64;
    var compSeg = 180;

    var elCenas = document.querySelectorAll('.btn-cena-geo');
    var rngPasso = document.getElementById('rng-geo-passo');
    var valPasso = document.getElementById('val-geo-passo');
    var rngParam = document.getElementById('rng-geo-param');
    var valParam = document.getElementById('val-geo-param');
    var lblParam = document.getElementById('lbl-geo-param');
    var wrapPasso = document.getElementById('wrap-geo-passo');
    var telTitulo = document.getElementById('geo-tel-titulo');
    var telDesc = document.getElementById('geo-tel-desc');
    var telProp = document.getElementById('geo-tel-prop');
    var camada = document.getElementById('camada-geo-dinamica');
    var tools = window.CMAT_DEMO && window.CMAT_DEMO.tools;
    var gTools = tools ? tools.camada(svg, 'cmat-tools-geo-const') : null;
    var toggleTools = tools ? tools.criarToggle(document.getElementById('painel-lab-explorar'), desenhar, {
      titulo: 'Régua, compasso e esquadro',
      dicaInativo: 'Dica: ative para apoiar os instrumentos reais sobre cada passo da construção!'
    }) : null;

    function desenhar() {
      var h = '';
      // Malha quadriculada fina
      for (var gx = 20; gx <= 420; gx += 20) {
        h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="300" stroke="#e2e8f0" stroke-width="0.8"/>';
      }
      for (var gy = 20; gy <= 300; gy += 20) {
        h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';
      }

      if (cena === 'mediatriz') {
        var cx = 220, cy = 165;
        var half = compSeg / 2;
        var ax = cx - half, bx = cx + half;
        var r = Math.round(compSeg * 0.68);
        var dy = Math.sqrt(Math.max(100, r * r - half * half));

        // Segmento AB
        h += '<line x1="' + ax + '" y1="' + cy + '" x2="' + bx + '" y2="' + cy + '" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>';
        h += '<circle cx="' + ax + '" cy="' + cy + '" r="4.5" fill="#2563eb"/><text x="' + (ax - 12) + '" y="' + (cy + 5) + '" font-size="13" font-weight="800" fill="#1e3a8a">A</text>';
        h += '<circle cx="' + bx + '" cy="' + cy + '" r="4.5" fill="#2563eb"/><text x="' + (bx + 8) + '" y="' + (cy + 5) + '" font-size="13" font-weight="800" fill="#1e3a8a">B</text>';

        if (passo >= 1) {
          h += '<circle cx="' + ax + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.85"/>';
        }
        if (passo >= 2) {
          h += '<circle cx="' + bx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.85"/>';
          h += '<circle cx="' + cx + '" cy="' + (cy - dy).toFixed(1) + '" r="4" fill="#dc2626"/>';
          h += '<circle cx="' + cx + '" cy="' + (cy + dy).toFixed(1) + '" r="4" fill="#dc2626"/>';
          h += '<text x="' + (cx + 8) + '" y="' + (cy - dy + 4).toFixed(1) + '" font-size="12" font-weight="700" fill="#dc2626">P</text>';
          h += '<text x="' + (cx + 8) + '" y="' + (cy + dy + 4).toFixed(1) + '" font-size="12" font-weight="700" fill="#dc2626">Q</text>';
        }
        if (passo >= 3) {
          h += '<line x1="' + cx + '" y1="30" x2="' + cx + '" y2="295" stroke="#16a34a" stroke-width="2.6"/>';
          h += '<rect x="' + cx + '" y="' + (cy - 12) + '" width="12" height="12" fill="none" stroke="#16a34a" stroke-width="1.8"/>';
          h += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#16a34a"/>';
          h += '<text x="' + (cx + 16) + '" y="' + (cy + 16) + '" font-size="12" font-weight="800" fill="#15803d">M (Ponto médio)</text>';
          h += '<text x="' + (cx + 8) + '" y="44" font-size="12" font-weight="800" fill="#15803d">m (mediatriz)</text>';
        }

        var cmTot = (compSeg / 20).toFixed(1).replace('.', ',');
        var cmMet = (compSeg / 40).toFixed(1).replace('.', ',');
        telTitulo.textContent = 'Construção da Mediatriz (Passo ' + passo + ' de 3)';
        var descPassos = [
          'Segmento AB de comprimento ' + cmTot + ' cm pronto sobre o plano.',
          'Passo 1: Compasso centrado em A com abertura maior que a metade de AB.',
          'Passo 2: Mesma abertura centrada em B — os arcos se cruzam em P e Q.',
          'Passo 3: Reta PQ é a mediatriz m: perpendicular a AB (90°) e AM = MB = ' + cmMet + ' cm.'
        ];
        telDesc.textContent = descPassos[passo];
        telProp.innerHTML = '<strong>Propriedade:</strong> Todo ponto da mediatriz é equidistante de A e B (PA = PB).';
      } else if (cena === 'bissetriz') {
        var ox = 85, oy = 245, len = 270;
        var rad = anguloGraus * Math.PI / 180;
        var x1 = ox + len, y1 = oy;
        var x2 = ox + len * Math.cos(rad), y2 = oy - len * Math.sin(rad);
        var r1 = 110;
        var p1x = ox + r1, p1y = oy;
        var p2x = ox + r1 * Math.cos(rad), p2y = oy - r1 * Math.sin(rad);

        h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + x1 + '" y2="' + y1 + '" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>';
        h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>';
        h += '<circle cx="' + ox + '" cy="' + oy + '" r="4.5" fill="#2563eb"/><text x="' + (ox - 16) + '" y="' + (oy + 5) + '" font-size="13" font-weight="800" fill="#1e3a8a">O</text>';

        if (passo >= 1) {
          h += '<path d="M ' + p1x + ' ' + p1y + ' A ' + r1 + ' ' + r1 + ' 0 0 0 ' + p2x.toFixed(1) + ' ' + p2y.toFixed(1) + '" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 3"/>';
          h += '<circle cx="' + p1x + '" cy="' + p1y + '" r="3.8" fill="#7c3aed"/>';
          h += '<circle cx="' + p2x.toFixed(1) + '" cy="' + p2y.toFixed(1) + '" r="3.8" fill="#7c3aed"/>';
        }
        var midRad = rad / 2;
        var dCross = r1 * Math.cos(midRad) + Math.sqrt(Math.max(100, 95 * 95 - Math.pow(r1 * Math.sin(midRad), 2)));
        var px = ox + dCross * Math.cos(midRad), py = oy - dCross * Math.sin(midRad);
        if (passo >= 2) {
          h += '<circle cx="' + p1x + '" cy="' + p1y + '" r="95" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.75"/>';
          h += '<circle cx="' + p2x.toFixed(1) + '" cy="' + p2y.toFixed(1) + '" r="95" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.75"/>';
          h += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4.2" fill="#dc2626"/>';
          h += '<text x="' + (px + 8).toFixed(1) + '" y="' + (py + 4).toFixed(1) + '" font-size="12" font-weight="800" fill="#dc2626">P</text>';
        }
        if (passo >= 3) {
          var bxEnd = ox + 260 * Math.cos(midRad), byEnd = oy - 260 * Math.sin(midRad);
          h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + bxEnd.toFixed(1) + '" y2="' + byEnd.toFixed(1) + '" stroke="#16a34a" stroke-width="2.6"/>';
          h += '<text x="' + (bxEnd - 6).toFixed(1) + '" y="' + (byEnd - 8).toFixed(1) + '" font-size="12" font-weight="800" fill="#15803d">Bissetriz (' + (anguloGraus / 2).toFixed(1).replace('.', ',') + '°)</text>';
        }

        telTitulo.textContent = 'Construção da Bissetriz — Ângulo de ' + anguloGraus + '° (Passo ' + passo + ' de 3)';
        var dBis = [
          'Ângulo AÔB de abertura ' + anguloGraus + '° pronto no plano.',
          'Passo 1: Compasso em O traçando um arco que corta os dois lados do ângulo.',
          'Passo 2: Com a mesma abertura, arcos centrados nos dois cortes determinam o ponto P.',
          'Passo 3: Semirreta OP divide AÔB em dois ângulos congruentes de ' + (anguloGraus / 2).toFixed(1).replace('.', ',') + '°.'
        ];
        telDesc.textContent = dBis[passo];
        telProp.innerHTML = '<strong>Relação:</strong> m(AÔP) = m(PÔB) = ' + (anguloGraus / 2).toFixed(1).replace('.', ',') + '°.';
      } else {
        // Posições relativas de retas coplanares
        var ang = anguloGraus;
        var yBase = 185;
        h += '<line x1="40" y1="' + yBase + '" x2="400" y2="' + yBase + '" stroke="#2563eb" stroke-width="3"/>';
        h += '<text x="392" y="' + (yBase - 10) + '" font-size="13" font-weight="800" fill="#1d4ed8">r</text>';

        if (ang === 0) {
          h += '<line x1="40" y1="125" x2="400" y2="125" stroke="#16a34a" stroke-width="3"/>';
          h += '<text x="392" y="115" font-size="13" font-weight="800" fill="#15803d">s</text>';
          telTitulo.textContent = 'Retas Paralelas Distintas (r // s)';
          telDesc.textContent = 'Estão no mesmo plano e mantêm distância constante — nunca se cruzam (r ∩ s = ∅).';
          telProp.innerHTML = '<strong>Ângulo entre elas:</strong> 0° (mesma direção).';
        } else if (ang === 90) {
          h += '<line x1="220" y1="45" x2="220" y2="285" stroke="#dc2626" stroke-width="3"/>';
          h += '<rect x="220" y="' + (yBase - 14) + '" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="2"/>';
          h += '<circle cx="220" cy="' + yBase + '" r="4.5" fill="#0f172a"/>';
          h += '<text x="230" y="58" font-size="13" font-weight="800" fill="#dc2626">s</text>';
          telTitulo.textContent = 'Retas Concorrentes Perpendiculares (r ⊥ s)';
          telDesc.textContent = 'Cruzam-se em um único ponto P formando quatro ângulos retos de 90°.';
          telProp.innerHTML = '<strong>Interseção:</strong> 1 único ponto • <strong>Ângulo:</strong> 90°.';
        } else {
          var radR = ang * Math.PI / 180;
          var dx = 155 * Math.cos(radR), dy2 = 155 * Math.sin(radR);
          h += '<line x1="' + (220 - dx).toFixed(1) + '" y1="' + (yBase + dy2).toFixed(1) + '" x2="' + (220 + dx).toFixed(1) + '" y2="' + (yBase - dy2).toFixed(1) + '" stroke="#7c3aed" stroke-width="3"/>';
          h += '<circle cx="220" cy="' + yBase + '" r="4.5" fill="#0f172a"/>';
          h += '<text x="' + (220 + dx - 8).toFixed(1) + '" y="' + (yBase - dy2 - 8).toFixed(1) + '" font-size="13" font-weight="800" fill="#6d28d9">s</text>';
          telTitulo.textContent = 'Retas Concorrentes Oblíquas (ângulo de ' + ang + '°)';
          telDesc.textContent = 'Cruzam-se em um único ponto formando dois ângulos agudos (' + Math.min(ang, 180 - ang) + '°) e dois obtusos (' + Math.max(ang, 180 - ang) + '°).';
          telProp.innerHTML = '<strong>Interseção:</strong> 1 único ponto • <strong>Suplementar:</strong> ' + (180 - ang) + '°.';
        }
      }

      camada.innerHTML = h;

      if (gTools) {
        while (gTools.firstChild) gTools.removeChild(gTools.firstChild);
        if (toggleTools && toggleTools.isAtivo()) {
          if (cena === 'mediatriz') {
            var mCx = 220, mCy = 165, mHalf = compSeg / 2;
            var mAx = mCx - mHalf, mBx = mCx + mHalf;
            var mR = Math.round(compSeg * 0.68);
            var mCm = (compSeg / 20).toFixed(1).replace('.', ',') + ' cm';
            if (passo === 0) {
              tools.regua(gTools, mAx, mCy, mBx, mCy, { side: 1, margin: 16, graduada: true, tickStep: 10, width: 20, label: mCm, opacity: 0.88 });
              tools.lapis(gTools, mBx, mCy, { cor: '#0f172a', angleDeg: -42, opacity: 0.92 });
            } else if (passo === 1) {
              var tA = tools.arcTip(mAx, mCy, mR, 38);
              tools.compasso(gTools, mAx, mCy, tA[0], tA[1], { cor: '#7c3aed', legLen: 92, opacity: 0.94 });
            } else if (passo === 2) {
              var tB = tools.arcTip(mBx, mCy, mR, 142);
              tools.compasso(gTools, mBx, mCy, tB[0], tB[1], { cor: '#0284c7', legLen: 92, opacity: 0.94 });
            } else {
              tools.regua(gTools, mCx, 286, mCx, 30, { side: -1, margin: 8, graduada: false, width: 20, label: 'régua', opacity: 0.84 });
              tools.lapis(gTools, mCx, 46, { cor: '#16a34a', angleDeg: -32, opacity: 0.92 });
            }
          } else if (cena === 'bissetriz') {
            var bOx = 85, bOy = 245, bRad = anguloGraus * Math.PI / 180, bR1 = 110;
            var bP2x = bOx + bR1 * Math.cos(bRad), bP2y = bOy - bR1 * Math.sin(bRad);
            var bMid = bRad / 2;
            var bDCross = bR1 * Math.cos(bMid) + Math.sqrt(Math.max(100, 95 * 95 - Math.pow(bR1 * Math.sin(bMid), 2)));
            var bPx = bOx + bDCross * Math.cos(bMid), bPy = bOy - bDCross * Math.sin(bMid);
            if (passo === 0) {
              tools.transferidor(gTools, bOx, bOy, 72, 0, { opacity: 0.72 });
            } else if (passo === 1) {
              var tb1 = tools.arcTip(bOx, bOy, bR1, anguloGraus / 2);
              tools.compasso(gTools, bOx, bOy, tb1[0], tb1[1], { cor: '#7c3aed', legLen: 88, opacity: 0.94 });
            } else if (passo === 2) {
              tools.compasso(gTools, bP2x, bP2y, bPx, bPy, { cor: '#0284c7', legLen: 86, opacity: 0.94 });
            } else {
              var bEx = bOx + 255 * Math.cos(bMid), bEy = bOy - 255 * Math.sin(bMid);
              tools.regua(gTools, bOx, bOy, bEx, bEy, { side: 1, margin: 14, graduada: false, width: 20, label: 'régua', opacity: 0.84 });
              tools.lapis(gTools, bEx, bEy, { cor: '#16a34a', angleDeg: -38, opacity: 0.92 });
            }
          } else {
            if (anguloGraus === 0) {
              tools.regua(gTools, 88, 200, 88, 108, { side: -1, graduada: false, width: 16, margin: 10, opacity: 0.76 });
              tools.esquadro(gTools, 88, 125, 0, { leg1: 92, leg2: 44, flip: -1, opacity: 0.78 });
            } else if (anguloGraus === 90) {
              tools.esquadro(gTools, 220, 185, 0, { leg1: 72, leg2: 64, flip: 1, opacity: 0.76 });
            } else {
              tools.transferidor(gTools, 220, 185, 76, 0, { opacity: 0.68 });
            }
          }
        }
      }
    }

    function atualizarControlesCena() {
      if (cena === 'mediatriz') {
        wrapPasso.style.display = 'block';
        lblParam.textContent = 'Comprimento do segmento AB';
        rngParam.min = '100'; rngParam.max = '260'; rngParam.step = '20';
        rngParam.value = String(compSeg);
        valParam.textContent = (compSeg / 20).toFixed(1).replace('.', ',') + ' cm';
      } else if (cena === 'bissetriz') {
        wrapPasso.style.display = 'block';
        lblParam.textContent = 'Abertura do ângulo AÔB';
        rngParam.min = '24'; rngParam.max = '120'; rngParam.step = '4';
        if (anguloGraus < 24 || anguloGraus > 120) anguloGraus = 64;
        rngParam.value = String(anguloGraus);
        valParam.textContent = anguloGraus + '°';
      } else {
        wrapPasso.style.display = 'none';
        lblParam.textContent = 'Inclinação da reta s (0° = paralelas, 90° = perpendiculares)';
        rngParam.min = '0'; rngParam.max = '135'; rngParam.step = '15';
        rngParam.value = String(Math.round(anguloGraus / 15) * 15);
        anguloGraus = parseInt(rngParam.value, 10);
        valParam.textContent = anguloGraus + '°';
      }
      valPasso.textContent = 'Passo ' + passo + ' / 3';
      desenhar();
    }

    elCenas.forEach(function (btn) {
      btn.addEventListener('click', function () {
        elCenas.forEach(function (b) { b.classList.remove('ativo'); });
        btn.classList.add('ativo');
        cena = btn.getAttribute('data-cena');
        atualizarControlesCena();
      });
    });

    rngPasso.addEventListener('input', function () {
      passo = parseInt(rngPasso.value, 10);
      valPasso.textContent = 'Passo ' + passo + ' / 3';
      desenhar();
    });

    rngParam.addEventListener('input', function () {
      var v = parseInt(rngParam.value, 10);
      if (cena === 'mediatriz') {
        compSeg = v;
        valParam.textContent = (compSeg / 20).toFixed(1).replace('.', ',') + ' cm';
      } else {
        anguloGraus = v;
        valParam.textContent = anguloGraus + '°';
      }
      desenhar();
    });

    // Alternância Exploração / Desafio
    var btnsModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoLab = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pExp.style.display = (modoLab === 'explorar') ? 'block' : 'none';
        pDes.style.display = (modoLab === 'desafio') ? 'block' : 'none';
        if (modoLab === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'lab-desafio-box',
            top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l01-mod-01-02',
            titulo: 'Desafio: Construções Geométricas',
            banco: BANCO
          });
        }
      });
    });

    atualizarControlesCena();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  document.addEventListener('cmat:tabchange', function (ev) {
    if (ev.detail && ev.detail.aba === 'lab') iniciar();
  });
})();
