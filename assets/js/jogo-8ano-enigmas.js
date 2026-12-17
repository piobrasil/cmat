/* =========================================================================
   CMAT 8º Ano — Vila Brisa: Enigmas Visuais Interativos (SVG 100% Offline)
   Fase 1: Atalho Diagonal (Pitágoras) + Rotatória de π
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function embaralhar(arr) {
    var copia = arr.slice();
    for (var i = copia.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copia[i];
      copia[i] = copia[j];
      copia[j] = tmp;
    }
    return copia;
  }

  function montarEnigmaFase1(container, opcoes) {
    var estado = { etapa: 1, trena: 35, volta: 25 };
    var opcoesEtapa2 = embaralhar([
      { val: '31.4', txt: '31,4 m' },
      { val: '62.8', txt: '62,8 m' },
      { val: '15.7', txt: '15,7 m' },
      { val: '100', txt: '100 m' }
    ]);
    var olhoVivo = (opcoes && opcoes.olhoVivo) || 3;

    function render() {
      if (estado.etapa === 1) {
        var dist = estado.trena;
        var alvo = 50;
        var acertou = (dist === alvo);
        var pct = Math.min(1, dist / 60);
        // Praça retangular 30x40: A(70,220), B(310,220), C(310,40) → diagonal = 300px = 50m
        var xEnd = 70 + 240 * Math.min(1, dist / 50);
        var yEnd = 220 - 180 * Math.min(1, dist / 50);

        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag ciano">Enigma Visual 1/2 • Teorema de Pitágoras</span>' +
              '<h3>Ajuste a Trena do Atalho Diagonal</h3>' +
              '<p>A praça retangular mede <strong>30 m de altura</strong> por <strong>40 m de largura</strong>. Ajuste a trena do Breno para o comprimento exato da <strong>diagonal</strong> e corte caminho antes do Seu Severino!</p>' +
            '</div>' +
            '<div class="vb-enigma-svg-wrap">' +
              '<svg width="440" height="270" viewBox="0 0 440 270" style="max-width:100%; height:auto;" role="img" aria-label="Praça retangular 30m por 40m com trena diagonal">' +
                '<rect x="20" y="16" width="400" height="232" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>' +
                '<rect x="70" y="40" width="240" height="180" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>' +
                '<rect x="296" y="206" width="14" height="14" fill="none" stroke="#38bdf8" stroke-width="1.8"/>' +
                '<text x="190" y="240" text-anchor="middle" font-size="13" font-weight="800" fill="#7dd3fc">40 m</text>' +
                '<text x="334" y="134" text-anchor="start" font-size="13" font-weight="800" fill="#7dd3fc">30 m</text>' +
                (olhoVivo >= 4 ? '<text x="190" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#fbbf24">Olho Vivo: d² = 30² + 40² = 900 + 1600</text>' : '') +
                '<line x1="70" y1="220" x2="' + xEnd.toFixed(1) + '" y2="' + yEnd.toFixed(1) + '" stroke="' + (acertou ? '#34d399' : '#f59e0b') + '" stroke-width="4" stroke-dasharray="7 4" stroke-linecap="round"/>' +
                '<circle cx="70" cy="220" r="6" fill="#34d399"/>' +
                '<circle cx="310" cy="40" r="6" fill="#f43f5e"/>' +
                '<text x="54" y="225" text-anchor="end" font-size="11" font-weight="800" fill="#34d399">Turma</text>' +
                '<text x="322" y="44" text-anchor="start" font-size="11" font-weight="800" fill="#fda4af">Saída</text>' +
                '<rect x="135" y="106" width="110" height="30" rx="8" fill="#0f172a" stroke="' + (acertou ? '#34d399' : '#f59e0b') + '" stroke-width="2"/>' +
                '<text x="190" y="126" text-anchor="middle" font-size="14" font-weight="800" fill="' + (acertou ? '#34d399' : '#fde68a') + '">Trena: ' + dist + ' m</text>' +
                '<text x="412" y="262" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="10" font-weight="600" fill="#94a3b8" opacity="0.75">Prof. Pedro Ivo Brasil</text>' +
              '</svg>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<label for="vb-rng-trena"><strong>Comprimento da diagonal (m):</strong> <span id="vb-lbl-trena" style="color:#38bdf8;">' + dist + ' m</span></label>' +
              '<input id="vb-rng-trena" type="range" min="30" max="70" step="1" value="' + dist + '" />' +
              '<div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-top:0.65rem;">' +
                '<button id="vb-btn-check-1" type="button" class="btn-arena ciano" style="flex:1;">Confirmar Atalho Diagonal</button>' +
              '</div>' +
              '<div id="vb-fb-enigma" style="margin-top:0.55rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';

        var rng = document.getElementById('vb-rng-trena');
        rng.addEventListener('input', function () {
          estado.trena = parseInt(rng.value, 10);
          render();
        });
        document.getElementById('vb-btn-check-1').addEventListener('click', function () {
          var fb = document.getElementById('vb-fb-enigma');
          if (estado.trena === 50) {
            fb.style.color = '#34d399';
            fb.textContent = '✓ Perfeito! √(30² + 40²) = √2500 = 50 m (economia de 20 m)! Avançando para a rotatória...';
            setTimeout(function () {
              estado.etapa = 2;
              render();
            }, 950);
          } else {
            fb.style.color = '#fbbf24';
            fb.textContent = 'Ainda não bateu! Dica: aplique d² = 30² + 40² e extraia a raiz quadrada.';
          }
        });
      } else {
        // Etapa 2: Rotatória circular de diâmetro 10 m (π ≈ 3,14 → C = 31,4 m)
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag esmeralda">Enigma Visual 2/2 • π e Perímetro da Circunferência</span>' +
              '<h3>Calcule o Contorno da Rotatória</h3>' +
              '<p>O carrinho elétrico do Seu Severino precisa dar 1 volta na rotatória circular de <strong>diâmetro d = 10 m</strong>. Usando <strong>π ≈ 3,14</strong>, qual distância o carrinho percorre em 1 volta completa?</p>' +
            '</div>' +
            '<div class="vb-enigma-svg-wrap">' +
              '<svg width="440" height="240" viewBox="0 0 440 240" style="max-width:100%; height:auto;" role="img" aria-label="Rotatória circular de diâmetro 10 metros">' +
                '<rect x="20" y="14" width="400" height="204" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>' +
                '<circle cx="220" cy="116" r="74" fill="#1e293b" stroke="#34d399" stroke-width="4"/>' +
                '<line x1="146" y1="116" x2="294" y2="116" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="6 4"/>' +
                '<circle cx="220" cy="116" r="4" fill="#fbbf24"/>' +
                '<rect x="178" y="98" width="84" height="24" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="1.4"/>' +
                '<text x="220" y="114" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fde68a">d = 10 m</text>' +
                '<text x="220" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a7f3d0">C = π · d (π ≈ 3,14)</text>' +
                '<text x="412" y="232" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="10" font-weight="600" fill="#94a3b8" opacity="0.75">Prof. Pedro Ivo Brasil</text>' +
              '</svg>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<div class="grid-2" style="gap:0.55rem;">' +
                opcoesEtapa2.map(function (o) {
                  return '<button type="button" class="btn-arena ciano vb-opt-pi" data-val="' + o.val + '">' + o.txt + '</button>';
                }).join('') +
              '</div>' +
              '<div id="vb-fb-enigma2" style="margin-top:0.65rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';

        container.querySelectorAll('.vb-opt-pi').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var fb = document.getElementById('vb-fb-enigma2');
            if (btn.getAttribute('data-val') === '31.4') {
              fb.style.color = '#34d399';
              fb.textContent = '✓ Exato! C = π · d = 3,14 · 10 = 31,4 m! A turma driblou o carrinho e chegou ao portão!';
              setTimeout(function () {
                if (opcoes && typeof opcoes.onConcluir === 'function') opcoes.onConcluir();
              }, 1000);
            } else {
              fb.style.color = '#fbbf24';
              fb.textContent = 'Ops! Lembre-se: 10 m já é o DIÂMETRO (d), então use C = π · d.';
            }
          });
        });
      }
    }

    render();
  }

  function montarEnigmaFase2(container, opcoes) {
    var estado = { etapa: 1, lonas2xy: 2, lonasxy: 1 };
    var opcoesEtapa2 = embaralhar([
      { v: '1500', txt: '1 500 litros' },
      { v: '150', txt: '150 litros' },
      { v: '3000', txt: '3 000 litros' },
      { v: '4000', txt: '4 000 litros' }
    ]);

    function render() {
      if (estado.etapa === 1) {
        var areaTotal = estado.lonas2xy * 2 + estado.lonasxy * 1; // em unidades de xy; alvo = 8xy
        var ok = (areaTotal === 8);

        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag ciano">Enigma Visual 1/2 • Área Algébrica do QG</span>' +
              '<h3>Encaixe as Lonas para Bater Exatamente 8xy</h3>' +
              '<p>O espaço livre entre as árvores da Praça Central permite uma área exata de <strong>8xy</strong>. Ajuste a quantidade de lonas grandes (<strong>2xy</strong> cada) e lonas médias (<strong>xy</strong> cada) para fechar <strong>8xy</strong> sem estourar o limite da Dona Clotilde!</p>' +
            '</div>' +
            '<div class="vb-enigma-svg-wrap">' +
              '<svg width="440" height="230" viewBox="0 0 440 230" style="max-width:100%; height:auto;" role="img" aria-label="Planta algébrica do QG com lonas de área 2xy e xy">' +
                '<rect x="20" y="14" width="400" height="196" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>' +
                '<text x="220" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#7dd3fc">META DO ESPAÇO PERMITIDO: 8xy</text>' +
                '<rect x="44" y="54" width="352" height="58" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>' +
                '<rect x="44" y="54" width="' + Math.min(352, Math.round((areaTotal / 10) * 352)) + '" height="58" rx="8" fill="' + (ok ? '#10b981' : (areaTotal > 8 ? '#ef4444' : '#0284c7')) + '" opacity="0.85"/>' +
                '<line x1="' + (44 + Math.round(0.8 * 352)) + '" y1="48" x2="' + (44 + Math.round(0.8 * 352)) + '" y2="118" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="5 3"/>' +
                '<text x="' + (44 + Math.round(0.8 * 352)) + '" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fde68a">Limite 8xy</text>' +
                '<text x="220" y="90" text-anchor="middle" font-size="18" font-weight="800" fill="#ffffff">' + estado.lonas2xy + '(2xy) + ' + estado.lonasxy + '(xy) = ' + areaTotal + 'xy</text>' +
                '<text x="220" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="' + (ok ? '#34d399' : '#cbd5e1') + '">' + (ok ? '✓ ENCAIXE PERFEITO (8xy)!' : (areaTotal < 8 ? 'Faltam ' + (8 - areaTotal) + 'xy para completar' : 'Passou ' + (areaTotal - 8) + 'xy do limite!')) + '</text>' +
                '<text x="412" y="222" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="10" font-weight="600" fill="#94a3b8" opacity="0.75">Prof. Pedro Ivo Brasil</text>' +
              '</svg>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<label><strong>Lonas grandes (2xy cada):</strong> <span style="color:#38bdf8;">' + estado.lonas2xy + '</span></label>' +
              '<input id="vb-f2-l2" type="range" min="0" max="5" step="1" value="' + estado.lonas2xy + '" />' +
              '<label><strong>Lonas médias (xy cada):</strong> <span style="color:#a78bfa;">' + estado.lonasxy + '</span></label>' +
              '<input id="vb-f2-l1" type="range" min="0" max="5" step="1" value="' + estado.lonasxy + '" />' +
              '<button id="vb-f2-check1" type="button" class="btn-arena ciano" style="margin-top:0.4rem;">Confirmar Planta do QG</button>' +
              '<div id="vb-f2-fb1" style="font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';

        document.getElementById('vb-f2-l2').addEventListener('input', function (e) {
          estado.lonas2xy = parseInt(e.target.value, 10); render();
        });
        document.getElementById('vb-f2-l1').addEventListener('input', function (e) {
          estado.lonasxy = parseInt(e.target.value, 10); render();
        });
        document.getElementById('vb-f2-check1').addEventListener('click', function () {
          var fb = document.getElementById('vb-f2-fb1');
          if (areaTotal === 8) {
            fb.style.color = '#34d399';
            fb.textContent = '✓ Perfeito! ' + estado.lonas2xy + '·(2xy) + ' + estado.lonasxy + '·(xy) = 8xy! Agora confira a piscininha do QG...';
            setTimeout(function () { estado.etapa = 2; render(); }, 950);
          } else {
            fb.style.color = '#fbbf24';
            fb.textContent = 'Ajuste os controles até que a soma algébrica feche exatamente 8xy!';
          }
        });
      } else {
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag esmeralda">Enigma Visual 2/2 • Volume e Capacidade</span>' +
              '<h3>Calcule a Capacidade da Piscininha do QG</h3>' +
              '<p>A piscininha retangular do QG mede <strong>2 m × 1,5 m × 0,5 m</strong>. Lembrando que <strong>1 m³ = 1 000 litros</strong>, quantos litros de água ela comporta?</p>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<div class="grid-2" style="gap:0.55rem;">' +
                opcoesEtapa2.map(function (o) {
                  return '<button type="button" class="btn-arena ciano vb-f2-opt" data-v="' + o.v + '">' + o.txt + '</button>';
                }).join('') +
              '</div>' +
              '<div id="vb-f2-fb2" style="margin-top:0.6rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';

        container.querySelectorAll('.vb-f2-opt').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var fb = document.getElementById('vb-f2-fb2');
            if (btn.getAttribute('data-v') === '1500') {
              fb.style.color = '#34d399';
              fb.textContent = '✓ Exato! V = 2 · 1,5 · 0,5 = 1,5 m³ = 1 500 L! Hora de rebater Dona Clotilde!';
              setTimeout(function () {
                if (opcoes && typeof opcoes.onConcluir === 'function') opcoes.onConcluir();
              }, 1000);
            } else {
              fb.style.color = '#fbbf24';
              fb.textContent = 'Quase! Multiplique 2 · 1,5 · 0,5 em m³ e depois multiplique por 1 000.';
            }
          });
        });
      }
    }

    render();
  }

  function montarEnigmaFase3(container, opcoes) {
    var estado = { etapa: 1, ang: 40 };
    var opcoesEtapa2 = embaralhar([
      { v: 'ok', txt: '5 cm, 7 cm e 9 cm' },
      { v: 'no', txt: '3 cm, 4 cm e 8 cm' },
      { v: 'no', txt: '4 cm, 6 cm e 10 cm' },
      { v: 'no', txt: '2 cm, 3 cm e 6 cm' }
    ]);

    function render() {
      if (estado.etapa === 1) {
        var alvo = 65; // alterno interno de 65°
        var ok = (estado.ang === alvo);
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag ciano">Enigma Visual 1/2 • Vigas Paralelas &amp; Alternos Internos</span>' +
              '<h3>Calibre o Sensor da Torre do Relógio</h3>' +
              '<p>O feixe de luz cruza duas vigas paralelas formando <strong>65°</strong> na viga superior. Ajuste o espelho inferior para o ângulo <strong>alterno interno</strong> exato e redirecione o sensor!</p>' +
            '</div>' +
            '<div class="vb-enigma-svg-wrap">' +
              '<svg width="440" height="225" viewBox="0 0 440 225" style="max-width:100%; height:auto;" role="img" aria-label="Duas vigas paralelas cortadas por feixe de luz">' +
                '<rect x="20" y="12" width="400" height="195" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>' +
                '<line x1="40" y1="68" x2="400" y2="68" stroke="#94a3b8" stroke-width="5"/>' +
                '<line x1="40" y1="158" x2="400" y2="158" stroke="#94a3b8" stroke-width="5"/>' +
                '<line x1="275" y1="26" x2="165" y2="196" stroke="#fbbf24" stroke-width="3.5"/>' +
                '<text x="216" y="92" font-size="13" font-weight="800" fill="#fde68a">65°</text>' +
                '<text x="202" y="148" font-size="14" font-weight="800" fill="' + (ok ? '#34d399' : '#38bdf8') + '">θ = ' + estado.ang + '°</text>' +
                '<text x="220" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7dd3fc">Vigas paralelas (r // s) → alternos internos são congruentes!</text>' +
                '<text x="412" y="218" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="10" font-weight="600" fill="#94a3b8" opacity="0.75">Prof. Pedro Ivo Brasil</text>' +
              '</svg>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<label><strong>Ângulo do sensor inferior (θ):</strong> <span style="color:#38bdf8;">' + estado.ang + '°</span></label>' +
              '<input id="vb-f3-ang" type="range" min="30" max="125" step="5" value="' + estado.ang + '" />' +
              '<button id="vb-f3-check1" type="button" class="btn-arena ciano" style="margin-top:0.4rem;">Disparar Feixe Calibrado</button>' +
              '<div id="vb-f3-fb1" style="font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';

        document.getElementById('vb-f3-ang').addEventListener('input', function (e) {
          estado.ang = parseInt(e.target.value, 10); render();
        });
        document.getElementById('vb-f3-check1').addEventListener('click', function () {
          var fb = document.getElementById('vb-f3-fb1');
          if (estado.ang === 65) {
            fb.style.color = '#34d399';
            fb.textContent = '✓ Perfeito! Alternos internos em paralelas são congruentes (65°)! Agora escolha as 3 ripas da engrenagem...';
            setTimeout(function () { estado.etapa = 2; render(); }, 950);
          } else {
            fb.style.color = '#fbbf24';
            fb.textContent = 'Quase! Em retas paralelas, ângulos alternos internos têm exatamente a mesma medida.';
          }
        });
      } else {
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag esmeralda">Enigma Visual 2/2 • Condição de Existência de um Triângulo</span>' +
              '<h3>Escolha o Único Trio de Ripas que Fecha um Triângulo Rígido</h3>' +
              '<p>Para travar a engrenagem do Sargento Pontual, selecione o conjunto de <strong>3 ripas</strong> que satisfaz a desigualdade triangular (cada lado &lt; soma dos outros dois):</p>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<div class="grid-2" style="gap:0.55rem;">' +
                opcoesEtapa2.map(function (o) {
                  return '<button type="button" class="btn-arena ciano vb-f3-opt" data-v="' + o.v + '">' + o.txt + '</button>';
                }).join('') +
              '</div>' +
              '<div id="vb-f3-fb2" style="margin-top:0.6rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';

        container.querySelectorAll('.vb-f3-opt').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var fb = document.getElementById('vb-f3-fb2');
            if (btn.getAttribute('data-v') === 'ok') {
              fb.style.color = '#34d399';
              fb.textContent = '✓ Exato! 5 + 7 = 12 > 9 — engrenagem travada! Hora de encarar o Sargento Pontual!';
              setTimeout(function () {
                if (opcoes && typeof opcoes.onConcluir === 'function') opcoes.onConcluir();
              }, 1000);
            } else {
              fb.style.color = '#fbbf24';
              fb.textContent = 'Essas ripas não fecham triângulo! Teste se a soma dos dois menores supera estritamente o maior.';
            }
          });
        });
      }
    }

    render();
  }

  function montarEnigmaFase4(container, opcoes) {
    var estado = { etapa: 1, ang: 90 };
    var opcoesEtapa2 = embaralhar([
      { v: 'ok', txt: 'x² + 6x + 9' },
      { v: 'no', txt: 'x² + 9' },
      { v: 'no', txt: 'x² + 3x + 9' },
      { v: 'no', txt: '2x + 6' }
    ]);
    function render() {
      if (estado.etapa === 1) {
        var ok = estado.ang === 120;
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag ciano">Enigma Visual 1/2 • Polígonos Regulares &amp; Ladrilhamento</span>' +
              '<h3>Calibre o Ângulo Interno do Azulejo Hexagonal</h3>' +
              '<p>Os azulejos originais da praça são <strong>hexágonos regulares (n = 6)</strong>. Ajuste o ângulo interno exato (aᵢ) para que 3 azulejos fechem 360° perfeitamente!</p>' +
            '</div>' +
            '<div class="vb-enigma-svg-wrap">' +
              '<svg width="440" height="230" viewBox="0 0 440 230" style="max-width:100%; height:auto;" role="img" aria-label="Hexágono regular da Praça dos Azulejos">' +
                '<rect x="20" y="14" width="400" height="196" rx="12" fill="#0f172a" stroke="#334155"/>' +
                '<polygon points="220,38 286,76 286,152 220,190 154,152 154,76" fill="' + (ok ? '#064e3b' : '#1e293b') + '" stroke="' + (ok ? '#34d399' : '#38bdf8') + '" stroke-width="3.5"/>' +
                '<text x="220" y="120" text-anchor="middle" font-size="18" font-weight="800" fill="' + (ok ? '#34d399' : '#fde68a') + '">aᵢ = ' + estado.ang + '°</text>' +
                '<text x="220" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#94a3b8">Hexágono regular (n = 6)</text>' +
                '<text x="412" y="222" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="10" font-weight="600" fill="#94a3b8" opacity="0.75">Prof. Pedro Ivo Brasil</text>' +
              '</svg>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<label for="vb-f4-rng"><strong>Ângulo interno aᵢ:</strong> <span style="color:#38bdf8;">' + estado.ang + '°</span></label>' +
              '<input id="vb-f4-rng" type="range" min="60" max="150" step="6" value="' + estado.ang + '" />' +
              '<button id="vb-f4-ok1" type="button" class="btn-arena ciano" style="margin-top:0.65rem;">Encaixar Azulejo Hexagonal</button>' +
              '<div id="vb-f4-fb1" style="margin-top:0.55rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';
        document.getElementById('vb-f4-rng').addEventListener('input', function (e) { estado.ang = parseInt(e.target.value, 10); render(); });
        document.getElementById('vb-f4-ok1').addEventListener('click', function () {
          var fb = document.getElementById('vb-f4-fb1');
          if (estado.ang === 120) {
            fb.style.color = '#34d399';
            fb.textContent = '✓ Exato! aₑ = 360°/6 = 60° ⇒ aᵢ = 120° (3 · 120° = 360°)! Vamos ao painel de área...';
            setTimeout(function () { estado.etapa = 2; render(); }, 900);
          } else {
            fb.style.color = '#fbbf24';
            fb.textContent = 'Ainda não encaixou! Dica: calcule aₑ = 360° ÷ 6 e subtraia de 180°.';
          }
        });
      } else {
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag esmeralda">Enigma Visual 2/2 • Quadrado da Soma</span>' +
              '<h3>Feche o Painel Quadrado de Lado (x + 3)</h3>' +
              '<p>Qual expressão algébrica representa a área total do painel quadrado de lado <strong>(x + 3)</strong>?</p>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<div class="grid-2" style="gap:0.55rem;">' +
                opcoesEtapa2.map(function (o) { return '<button type="button" class="btn-arena ciano vb-f4-opt" data-v="' + o.v + '">' + o.txt + '</button>'; }).join('') +
              '</div>' +
              '<div id="vb-f4-fb2" style="margin-top:0.6rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';
        container.querySelectorAll('.vb-f4-opt').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var fb = document.getElementById('vb-f4-fb2');
            if (btn.getAttribute('data-v') === 'ok') {
              fb.style.color = '#34d399';
              fb.textContent = '✓ Perfeito! (x + 3)² = x² + 6x + 9! Hora de encarar a Arquiteta Valéria!';
              setTimeout(function () { if (opcoes && typeof opcoes.onConcluir === 'function') opcoes.onConcluir(); }, 950);
            } else {
              fb.style.color = '#fbbf24';
              fb.textContent = 'Quase! Não esqueça o termo central +2·x·3 = +6x!';
            }
          });
        });
      }
    }
    render();
  }

  function montarEnigmaFase5(container, opcoes) {
    var estado = { etapa: 1 };
    var op1 = embaralhar([
      { v: 'ok', txt: '(x + 5)(x − 5)' },
      { v: 'no', txt: '(x − 5)²' },
      { v: 'no', txt: '(x + 25)(x − 1)' },
      { v: 'no', txt: 'x(x − 25)' }
    ]);
    var op2 = embaralhar([
      { v: 'ok', txt: 'x − 3  (x ≠ −3)' },
      { v: 'no', txt: 'x + 3' },
      { v: 'no', txt: 'x − 9' },
      { v: 'no', txt: '3' }
    ]);
    function render() {
      if (estado.etapa === 1) {
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag ciano">Enigma Visual 1/2 • Fatoração (Diferença de Quadrados)</span>' +
              '<h3>Desmonte o Código do Circuito Principal</h3>' +
              '<p>A placa do fliperama está travada na expressão <strong>x² − 25</strong>. Selecione a fatoração exata para destravar o primeiro fusível:</p>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<div class="grid-2" style="gap:0.55rem;">' +
                op1.map(function (o) { return '<button type="button" class="btn-arena ciano vb-f5-o1" data-v="' + o.v + '">' + o.txt + '</button>'; }).join('') +
              '</div>' +
              '<div id="vb-f5-fb1" style="margin-top:0.6rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';
        container.querySelectorAll('.vb-f5-o1').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var fb = document.getElementById('vb-f5-fb1');
            if (btn.getAttribute('data-v') === 'ok') {
              fb.style.color = '#34d399';
              fb.textContent = '✓ Fusível destravado! x² − 25 = (x + 5)(x − 5)! Avançando para a fração algébrica...';
              setTimeout(function () { estado.etapa = 2; render(); }, 900);
            } else {
              fb.style.color = '#fbbf24';
              fb.textContent = 'Ops! Diferença de dois quadrados: a² − b² = (a + b)(a − b).';
            }
          });
        });
      } else {
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag esmeralda">Enigma Visual 2/2 • Simplificação de Fração Algébrica</span>' +
              '<h3>Limpe o Sinal da Placa: (x² − 9) / (x + 3)</h3>' +
              '<p>Fatore o numerador e cancele o fator comum para simplificar <strong>(x² − 9) / (x + 3)</strong>:</p>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<div class="grid-2" style="gap:0.55rem;">' +
                op2.map(function (o) { return '<button type="button" class="btn-arena ciano vb-f5-o2" data-v="' + o.v + '">' + o.txt + '</button>'; }).join('') +
              '</div>' +
              '<div id="vb-f5-fb2" style="margin-top:0.6rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';
        container.querySelectorAll('.vb-f5-o2').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var fb = document.getElementById('vb-f5-fb2');
            if (btn.getAttribute('data-v') === 'ok') {
              fb.style.color = '#34d399';
              fb.textContent = '✓ Circuito limpo! (x+3)(x−3)/(x+3) = x − 3! Hora de encarar o Técnico Trava-Tudo!';
              setTimeout(function () { if (opcoes && typeof opcoes.onConcluir === 'function') opcoes.onConcluir(); }, 950);
            } else {
              fb.style.color = '#fbbf24';
              fb.textContent = 'Fatore x² − 9 como (x + 3)(x − 3) antes de cancelar!';
            }
          });
        });
      }
    }
    render();
  }

  function montarEnigmaFase6(container, opcoes) {
    var estado = { etapa: 1, med: 10 };
    var op2 = embaralhar([
      { v: 'ok', txt: '90° (perpendiculares)' },
      { v: 'no', txt: '60°' },
      { v: 'no', txt: '45°' },
      { v: 'no', txt: '120°' }
    ]);
    function render() {
      if (estado.etapa === 1) {
        var ok = estado.med === 14;
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag ciano">Enigma Visual 1/2 • Base Média do Trapézio</span>' +
              '<h3>Instale a Viga Central da Rampa de Skate</h3>' +
              '<p>A rampa trapezoidal tem <strong>base maior B = 18 m</strong> e <strong>base menor b = 10 m</strong>. Ajuste a viga da <strong>base média (M)</strong> ao comprimento exato!</p>' +
            '</div>' +
            '<div class="vb-enigma-svg-wrap">' +
              '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Rampa trapezoidal da Pista de Skate">' +
                '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
                '<polygon points="90,178 350,178 295,58 145,58" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>' +
                '<line x1="118" y1="118" x2="322" y2="118" stroke="' + (ok ? '#34d399' : '#f59e0b') + '" stroke-width="5"/>' +
                '<text x="220" y="48" text-anchor="middle" font-size="12.5" font-weight="800" fill="#a78bfa">b = 10 m</text>' +
                '<text x="220" y="194" text-anchor="middle" font-size="12.5" font-weight="800" fill="#7dd3fc">B = 18 m</text>' +
                '<text x="220" y="110" text-anchor="middle" font-size="14" font-weight="800" fill="' + (ok ? '#34d399' : '#fde68a') + '">Viga M = ' + estado.med + ' m</text>' +
                '<text x="412" y="212" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="10" font-weight="600" fill="#94a3b8" opacity="0.75">Prof. Pedro Ivo Brasil</text>' +
              '</svg>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<label for="vb-f6-rng"><strong>Comprimento da Base Média M:</strong> <span style="color:#38bdf8;">' + estado.med + ' m</span></label>' +
              '<input id="vb-f6-rng" type="range" min="8" max="20" step="1" value="' + estado.med + '" />' +
              '<button id="vb-f6-ok1" type="button" class="btn-arena ciano" style="margin-top:0.65rem;">Fixar Viga Central</button>' +
              '<div id="vb-f6-fb1" style="margin-top:0.55rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';
        document.getElementById('vb-f6-rng').addEventListener('input', function (e) { estado.med = parseInt(e.target.value, 10); render(); });
        document.getElementById('vb-f6-ok1').addEventListener('click', function () {
          var fb = document.getElementById('vb-f6-fb1');
          if (estado.med === 14) {
            fb.style.color = '#34d399';
            fb.textContent = '✓ Rampa travada! M = (18 + 10) ÷ 2 = 14 m! Verificando o suporte em losango...';
            setTimeout(function () { estado.etapa = 2; render(); }, 900);
          } else {
            fb.style.color = '#fbbf24';
            fb.textContent = 'Ainda não! Dica: a base média é a média aritmética M = (B + b) ÷ 2.';
          }
        });
      } else {
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag esmeralda">Enigma Visual 2/2 • Diagonais do Losango</span>' +
              '<h3>Confirme o Cruzamento do Suporte em Losango</h3>' +
              '<p>As duas barras diagonais do suporte em forma de <strong>losango</strong> se cruzam formando sempre qual ângulo?</p>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<div class="grid-2" style="gap:0.55rem;">' +
                op2.map(function (o) { return '<button type="button" class="btn-arena ciano vb-f6-o2" data-v="' + o.v + '">' + o.txt + '</button>'; }).join('') +
              '</div>' +
              '<div id="vb-f6-fb2" style="margin-top:0.6rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';
        container.querySelectorAll('.vb-f6-o2').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var fb = document.getElementById('vb-f6-fb2');
            if (btn.getAttribute('data-v') === 'ok') {
              fb.style.color = '#34d399';
              fb.textContent = '✓ Exato! Diagonais do losango são sempre perpendiculares (90°)! Hora do duelo com o Engenheiro Plumo!';
              setTimeout(function () { if (opcoes && typeof opcoes.onConcluir === 'function') opcoes.onConcluir(); }, 950);
            } else {
              fb.style.color = '#fbbf24';
              fb.textContent = 'Lembre-se da propriedade assinatura do losango: suas diagonais são perpendiculares!';
            }
          });
        });
      }
    }
    render();
  }

  function montarEnigmaFase7(container, opcoes) {
    var estado = { etapa: 1, x: 0, y: 1 };
    var op2 = embaralhar([
      { v: 'ok', txt: '2 horas' },
      { v: 'no', txt: '4,5 horas' },
      { v: 'no', txt: '9 horas' },
      { v: 'no', txt: '3 horas' }
    ]);
    function render() {
      if (estado.etapa === 1) {
        var ok = (estado.x === 2 && estado.y === 3);
        var ox = 70, oy = 186, sc = 28;
        var grid = '';
        for (var gx = 0; gx <= 6; gx++) {
          var px = ox + gx * sc;
          grid += '<line x1="' + px + '" y1="28" x2="' + px + '" y2="' + oy + '" stroke="#334155" stroke-width="1"/>';
          grid += '<text x="' + px + '" y="' + (oy + 14) + '" text-anchor="middle" font-size="9.5" fill="#94a3b8">' + gx + '</text>';
        }
        for (var gy = 0; gy <= 5; gy++) {
          var py = oy - gy * sc;
          grid += '<line x1="' + ox + '" y1="' + py + '" x2="' + (ox + 6 * sc) + '" y2="' + py + '" stroke="#334155" stroke-width="1"/>';
          grid += '<text x="' + (ox - 8) + '" y="' + (py + 3) + '" text-anchor="end" font-size="9.5" fill="#94a3b8">' + gy + '</text>';
        }
        var ptx = ox + estado.x * sc, pty = oy - estado.y * sc;
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag ciano">Enigma Visual 1/2 • Interseção de Retas no Plano Cartesiano</span>' +
              '<h3>Localize o Ponto de Cruzamento das Duas Rotas</h3>' +
              '<p>Mova o marcador <strong>(x, y)</strong> até o ponto exato onde as retas <strong>y = x + 1</strong> (azul) e <strong>y = −x + 5</strong> (roxa) se cruzam!</p>' +
            '</div>' +
            '<div class="vb-enigma-svg-wrap">' +
              '<svg width="440" height="225" viewBox="0 0 440 225" style="max-width:100%; height:auto;" role="img" aria-label="Plano cartesiano da Ponte do Cruzamento">' +
                '<rect x="20" y="14" width="400" height="196" rx="12" fill="#0f172a" stroke="#334155"/>' +
                grid +
                '<line x1="' + ox + '" y1="' + (oy - 1 * sc) + '" x2="' + (ox + 4 * sc) + '" y2="' + (oy - 5 * sc) + '" stroke="#38bdf8" stroke-width="3"/>' +
                '<line x1="' + ox + '" y1="' + (oy - 5 * sc) + '" x2="' + (ox + 5 * sc) + '" y2="' + oy + '" stroke="#c084fc" stroke-width="3"/>' +
                '<circle cx="' + ptx + '" cy="' + pty + '" r="7" fill="' + (ok ? '#34d399' : '#f59e0b') + '" stroke="#fff" stroke-width="2"/>' +
                '<text x="330" y="90" text-anchor="middle" font-size="14" font-weight="800" fill="' + (ok ? '#34d399' : '#fde68a') + '">Marcador: (' + estado.x + ', ' + estado.y + ')</text>' +
                '<text x="330" y="116" text-anchor="middle" font-size="11" fill="#7dd3fc">Reta 1: y = x + 1</text>' +
                '<text x="330" y="134" text-anchor="middle" font-size="11" fill="#d8b4fe">Reta 2: y = −x + 5</text>' +
                '<text x="412" y="218" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="10" font-weight="600" fill="#94a3b8" opacity="0.75">Prof. Pedro Ivo Brasil</text>' +
              '</svg>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<div class="grid-2" style="gap:0.65rem;">' +
                '<div><label><strong>x = ' + estado.x + '</strong></label><input id="vb-f7-rx" type="range" min="0" max="5" value="' + estado.x + '" /></div>' +
                '<div><label><strong>y = ' + estado.y + '</strong></label><input id="vb-f7-ry" type="range" min="0" max="5" value="' + estado.y + '" /></div>' +
              '</div>' +
              '<button id="vb-f7-ok1" type="button" class="btn-arena ciano" style="margin-top:0.65rem;">Confirmar Ponto de Cruzamento</button>' +
              '<div id="vb-f7-fb1" style="margin-top:0.55rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';
        document.getElementById('vb-f7-rx').addEventListener('input', function (e) { estado.x = parseInt(e.target.value, 10); render(); });
        document.getElementById('vb-f7-ry').addEventListener('input', function (e) { estado.y = parseInt(e.target.value, 10); render(); });
        document.getElementById('vb-f7-ok1').addEventListener('click', function () {
          var fb = document.getElementById('vb-f7-fb1');
          if (estado.x === 2 && estado.y === 3) {
            fb.style.color = '#34d399';
            fb.textContent = '✓ Alvo travado em P(2, 3)! Agora sincronize as comportas do canal...';
            setTimeout(function () { estado.etapa = 2; render(); }, 900);
          } else {
            fb.style.color = '#fbbf24';
            fb.textContent = 'Ainda não! Iguale x + 1 = −x + 5 para descobrir x e depois calcule y.';
          }
        });
      } else {
        container.innerHTML =
          '<div class="vb-enigma-box">' +
            '<div class="vb-enigma-topo">' +
              '<span class="fase-tag esmeralda">Enigma Visual 2/2 • Equação Fracionária das Comportas</span>' +
              '<h3>Calcule o Tempo das Duas Comportas Juntas</h3>' +
              '<p>A comporta A enche o canal em <strong>3 horas</strong> e a comporta B em <strong>6 horas</strong> (1/3 + 1/6 = 1/t). Em quantas horas enchem juntas?</p>' +
            '</div>' +
            '<div class="vb-enigma-ctrl">' +
              '<div class="grid-2" style="gap:0.55rem;">' +
                op2.map(function (o) { return '<button type="button" class="btn-arena ciano vb-f7-o2" data-v="' + o.v + '">' + o.txt + '</button>'; }).join('') +
              '</div>' +
              '<div id="vb-f7-fb2" style="margin-top:0.6rem; font-size:0.86rem; font-weight:700;"></div>' +
            '</div>' +
          '</div>';
        container.querySelectorAll('.vb-f7-o2').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var fb = document.getElementById('vb-f7-fb2');
            if (btn.getAttribute('data-v') === 'ok') {
              fb.style.color = '#34d399';
              fb.textContent = '✓ Comportas sincronizadas em 2 horas! Hora de encarar a Controladora Lúcia!';
              setTimeout(function () { if (opcoes && typeof opcoes.onConcluir === 'function') opcoes.onConcluir(); }, 950);
            } else {
              fb.style.color = '#fbbf24';
              fb.textContent = 'Some as frações: 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2 ⇒ t = 2 h!';
            }
          });
        });
      }
    }
    render();
  }

  function montarEnigmaSimples2Etapas(container, opcoes, cfg) {
    var estado = { etapa: 1 };
    var o1 = embaralhar(cfg.op1), o2 = embaralhar(cfg.op2);
    function render() {
      var cur = estado.etapa === 1 ? cfg.e1 : cfg.e2;
      var lista = estado.etapa === 1 ? o1 : o2;
      var svgWrap = cur.svg ? '<div class="vb-enigma-svg-wrap">' + cur.svg + '</div>' : '';
      container.innerHTML =
        '<div class="vb-enigma-box">' +
          '<div class="vb-enigma-topo">' +
            '<span class="fase-tag ' + (estado.etapa === 1 ? 'ciano' : 'esmeralda') + '">Enigma Visual ' + estado.etapa + '/2 • ' + cur.tag + '</span>' +
            '<h3>' + cur.titulo + '</h3>' +
            '<p>' + cur.desc + '</p>' +
          '</div>' +
          svgWrap +
          '<div class="vb-enigma-ctrl">' +
            '<div class="grid-2" style="gap:0.55rem;">' +
              lista.map(function (o) { return '<button type="button" class="btn-arena ciano vb-gen-opt" data-v="' + o.v + '">' + o.txt + '</button>'; }).join('') +
            '</div>' +
            '<div id="vb-gen-fb" style="margin-top:0.6rem; font-size:0.86rem; font-weight:700;"></div>' +
          '</div>' +
        '</div>';
      container.querySelectorAll('.vb-gen-opt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var fb = document.getElementById('vb-gen-fb');
          if (btn.getAttribute('data-v') === 'ok') {
            fb.style.color = '#34d399';
            fb.textContent = cur.okMsg;
            setTimeout(function () {
              if (estado.etapa === 1) { estado.etapa = 2; render(); }
              else if (opcoes && typeof opcoes.onConcluir === 'function') opcoes.onConcluir();
            }, 900);
          } else {
            fb.style.color = '#fbbf24';
            fb.textContent = cur.errMsg;
          }
        });
      });
    }
    render();
  }

  var VB_WM = '<text x="412" y="212" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="10" font-weight="600" fill="#94a3b8" opacity="0.75">Prof. Pedro Ivo Brasil</text>';

  function montarEnigmaFase8(c, o) {
    var svg1 = '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Reflexão no eixo y">' +
      '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
      '<line x1="60" y1="150" x2="380" y2="150" stroke="#475569" stroke-width="1.6"/>' +
      '<line x1="220" y1="26" x2="220" y2="190" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>' +
      '<text x="228" y="40" font-size="11" font-weight="800" fill="#38bdf8">Espelho (eixo y)</text>' +
      '<circle cx="316" cy="78" r="7" fill="#34d399"/><text x="330" y="82" font-size="12.5" font-weight="800" fill="#34d399">A(4, 3)</text>' +
      '<line x1="124" y1="78" x2="316" y2="78" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<circle cx="124" cy="78" r="7" fill="#f59e0b"/><text x="110" y="82" text-anchor="end" font-size="12.5" font-weight="800" fill="#fde68a">A\'(?, ?)</text>' +
      VB_WM + '</svg>';
    var svg2 = '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Baricentro na razão 2:1">' +
      '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
      '<polygon points="220,34 110,180 330,180" fill="#1e293b" stroke="#38bdf8" stroke-width="2.6"/>' +
      '<line x1="220" y1="34" x2="220" y2="180" stroke="#f59e0b" stroke-width="3"/>' +
      '<circle cx="220" cy="131" r="6.5" fill="#34d399"/>' +
      '<text x="234" y="92" font-size="12.5" font-weight="800" fill="#fde68a">AG = 2 partes</text>' +
      '<text x="234" y="160" font-size="12" font-weight="800" fill="#94a3b8">GM = 1 parte</text>' +
      '<text x="220" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7dd3fc">Mediana total AM = 15 cm</text>' +
      VB_WM + '</svg>';
    montarEnigmaSimples2Etapas(c, o, {
      e1: { tag: 'Reflexão no Eixo y', titulo: 'Quebre o Espelho Falso', desc: 'Um triângulo tem vértice em <strong>A(4, 3)</strong>. Qual é o seu reflexo exato em relação ao <strong>eixo y</strong>?', svg: svg1, okMsg: '✓ Reflexo real confirmado: (−4, 3)! Avançando para o baricentro...', errMsg: 'A reflexão no eixo y troca apenas o sinal de x!' },
      op1: [{ v: 'ok', txt: '(−4, 3)' }, { v: 'no', txt: '(4, −3)' }, { v: 'no', txt: '(−4, −3)' }, { v: 'no', txt: '(3, 4)' }],
      e2: { tag: 'Baricentro (Razão 2:1)', titulo: 'Equilibre a Plataforma Triangular', desc: 'A mediana AM mede <strong>15 cm</strong>. A que distância AG do vértice A fica o <strong>baricentro G</strong>?', svg: svg2, okMsg: '✓ Plataforma equilibrada em AG = 10 cm! Hora de encarar o Ilusionista Espelho!', errMsg: 'O baricentro divide a mediana na razão 2:1 (2/3 a partir do vértice).' },
      op2: [{ v: 'ok', txt: '10 cm' }, { v: 'no', txt: '5 cm' }, { v: 'no', txt: '7,5 cm' }, { v: 'no', txt: '12 cm' }]
    });
  }

  function montarEnigmaFase9(c, o) {
    var svg1 = '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Mediana vs Outlier">' +
      '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
      '<text x="220" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="#7dd3fc">Rol dos dados: [ 4 , 5 , 5 , 6 , 50 ]</text>' +
      '<rect x="70" y="138" width="42" height="32" rx="4" fill="#38bdf8"/><rect x="130" y="130" width="42" height="40" rx="4" fill="#38bdf8"/>' +
      '<rect x="190" y="130" width="42" height="40" rx="4" fill="#34d399" stroke="#fff" stroke-width="2"/>' +
      '<rect x="250" y="122" width="42" height="48" rx="4" fill="#38bdf8"/><rect x="310" y="54" width="42" height="116" rx="4" fill="#f43f5e"/>' +
      '<text x="211" y="188" text-anchor="middle" font-size="11.5" font-weight="800" fill="#34d399">Centro!</text>' +
      '<text x="331" y="188" text-anchor="middle" font-size="11" font-weight="800" fill="#fda4af">Outlier (50)</text>' +
      VB_WM + '</svg>';
    var svg2 = '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Gráfico de Setores 30%">' +
      '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
      '<circle cx="170" cy="110" r="72" fill="#1e293b" stroke="#475569" stroke-width="2"/>' +
      '<path d="M 170 110 L 170 38 A 72 72 0 0 1 238 132 Z" fill="#34d399" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="322" y="96" text-anchor="middle" font-size="15" font-weight="800" fill="#34d399">Fatia = 30%</text>' +
      '<text x="322" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#cbd5e1">α = 30% × 360° = ?</text>' +
      VB_WM + '</svg>';
    montarEnigmaSimples2Etapas(c, o, {
      e1: { tag: 'Mediana vs. Outlier', titulo: 'Desmascare a Média Inflada', desc: 'A rádio usou os dados <strong>{4, 5, 5, 6, 50}</strong> para anunciar média 14. Qual é a <strong>mediana real</strong> desse grupo?', svg: svg1, okMsg: '✓ Blefe exposto! A mediana real é 5! Checando o gráfico de setores...', errMsg: 'Na lista ordenada de 5 elementos, a mediana é o 3º valor (do meio)!' },
      op1: [{ v: 'ok', txt: '5' }, { v: 'no', txt: '14' }, { v: 'no', txt: '6' }, { v: 'no', txt: '50' }],
      e2: { tag: 'Gráfico de Setores', titulo: 'Corrija o Ângulo do Telão', desc: 'No telão, <strong>30%</strong> do público votou a favor da música. Qual é o ângulo central exato no gráfico de setores?', svg: svg2, okMsg: '✓ Telão corrigido (108°)! Hora de encarar a Radialista Distorção!', errMsg: 'Multiplique 30% por 360° (ou 30 × 3,6°).' },
      op2: [{ v: 'ok', txt: '108°' }, { v: 'no', txt: '90°' }, { v: 'no', txt: '30°' }, { v: 'no', txt: '120°' }]
    });
  }

  function montarEnigmaFase10(c, o) {
    var svg1 = '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Inequação com coeficiente negativo">' +
      '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
      '<text x="220" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="#fde68a">−2x ≥ 10</text>' +
      '<text x="220" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#f43f5e">Atenção: dividir por (−2) INVERTE o sinal!</text>' +
      '<line x1="60" y1="156" x2="380" y2="156" stroke="#64748b" stroke-width="2.5"/>' +
      '<circle cx="170" cy="156" r="6" fill="#38bdf8"/><text x="170" y="178" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7dd3fc">−5</text>' +
      VB_WM + '</svg>';
    var svg2 = '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Interseção de intervalos 3 < x <= 7">' +
      '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
      '<text x="220" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="#34d399">Interseção:  3 &lt; x ≤ 7</text>' +
      '<line x1="60" y1="126" x2="380" y2="126" stroke="#475569" stroke-width="2.5"/>' +
      '<line x1="140" y1="126" x2="300" y2="126" stroke="#34d399" stroke-width="7"/>' +
      '<circle cx="140" cy="126" r="7" fill="#0f172a" stroke="#34d399" stroke-width="3"/>' +
      '<circle cx="300" cy="126" r="7" fill="#34d399"/>' +
      '<text x="140" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="#fbbf24">3 (aberta ○)</text>' +
      '<text x="300" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="#34d399">7 (fechada ●)</text>' +
      VB_WM + '</svg>';
    montarEnigmaSimples2Etapas(c, o, {
      e1: { tag: 'Inequação com Negativo', titulo: 'Destrave a Balança do Píer', desc: 'Qual é a solução exata da inequação <strong>−2x ≥ 10</strong>?', svg: svg1, okMsg: '✓ Sinal invertido com perfeição: x ≤ −5! Verificando a faixa da feira...', errMsg: 'Ao dividir por −2, o sinal ≥ precisa inverter para ≤!' },
      op1: [{ v: 'ok', txt: 'x ≤ −5' }, { v: 'no', txt: 'x ≥ −5' }, { v: 'no', txt: 'x ≤ 5' }, { v: 'no', txt: 'x ≥ 5' }],
      e2: { tag: 'Sistema de Inequações', titulo: 'Encontre a Margem Segura', desc: 'As barracas precisam respeitar <strong>x > 3</strong> e <strong>x ≤ 7</strong>. Quais inteiros estão nessa faixa?', svg: svg2, okMsg: '✓ Margem segura confirmada {4, 5, 6, 7}! Hora de encarar o Fiscal Cota-Zero!', errMsg: '3 é bolinha aberta (não entra) e 7 é bolinha fechada (entra)!' },
      op2: [{ v: 'ok', txt: '4, 5, 6 e 7' }, { v: 'no', txt: '3, 4, 5, 6 e 7' }, { v: 'no', txt: '4, 5 e 6' }, { v: 'no', txt: '3, 4, 5 e 6' }]
    });
  }

  function montarEnigmaFase11(c, o) {
    var svg1 = '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Ângulo Central 120 vs Inscrito">' +
      '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
      '<circle cx="220" cy="112" r="74" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<line x1="220" y1="112" x2="156" y2="149" stroke="#f59e0b" stroke-width="2.5"/>' +
      '<line x1="220" y1="112" x2="284" y2="149" stroke="#f59e0b" stroke-width="2.5"/>' +
      '<line x1="220" y1="38" x2="156" y2="149" stroke="#34d399" stroke-width="2.5"/>' +
      '<line x1="220" y1="38" x2="284" y2="149" stroke="#34d399" stroke-width="2.5"/>' +
      '<text x="220" y="138" text-anchor="middle" font-size="13" font-weight="800" fill="#fde68a">Central = 120°</text>' +
      '<text x="220" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#34d399">Inscrito = ?</text>' +
      VB_WM + '</svg>';
    var svg2 = '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Segmentos Tangentes PA = PB">' +
      '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
      '<circle cx="150" cy="112" r="56" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<line x1="340" y1="112" x2="174" y2="62" stroke="#34d399" stroke-width="3"/>' +
      '<line x1="340" y1="112" x2="174" y2="162" stroke="#34d399" stroke-width="3"/>' +
      '<line x1="150" y1="112" x2="340" y2="112" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>' +
      '<line x1="150" y1="112" x2="174" y2="62" stroke="#f59e0b" stroke-width="2.2"/>' +
      '<text x="148" y="88" font-size="11.5" font-weight="800" fill="#fde68a">r = 5 m</text>' +
      '<text x="255" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#cbd5e1">PO = 13 m</text>' +
      '<text x="268" y="74" font-size="12" font-weight="800" fill="#34d399">PA = ?</text>' +
      VB_WM + '</svg>';
    montarEnigmaSimples2Etapas(c, o, {
      e1: { tag: 'Ângulo Central vs. Inscrito', titulo: 'Sincronize as Cabines da Roda-Gigante', desc: 'O arco luminoso entre duas cabines tem ângulo central de <strong>120°</strong>. Quanto mede o <strong>ângulo inscrito</strong> que enxerga esse mesmo arco?', svg: svg1, okMsg: '✓ Cabines sincronizadas em 60°! Verificando os cabos tangentes...', errMsg: 'O ângulo inscrito mede sempre a METADE do ângulo central!' },
      op1: [{ v: 'ok', txt: '60°' }, { v: 'no', txt: '120°' }, { v: 'no', txt: '240°' }, { v: 'no', txt: '30°' }],
      e2: { tag: 'Segmentos Tangentes', titulo: 'Libere os Cabos PA e PB', desc: 'De um poste P distante <strong>13 m</strong> do centro da roda (raio <strong>5 m</strong>), quanto mede cada cabo tangente PA = PB?', svg: svg2, okMsg: '✓ Cabos liberados (12 m)! Hora de encarar a Operadora Órbita!', errMsg: 'Use Pitágoras no triângulo retângulo PAO: PA² + 5² = 13²!' },
      op2: [{ v: 'ok', txt: '12 m' }, { v: 'no', txt: '8 m' }, { v: 'no', txt: '10 m' }, { v: 'no', txt: '18 m' }]
    });
  }

  function montarEnigmaFase12(c, o) {
    var svg1 = '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Painel combinatório PFC">' +
      '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
      '<rect x="54" y="54" width="90" height="92" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2.2"/><text x="99" y="102" text-anchor="middle" font-size="24" font-weight="800" fill="#38bdf8">3</text><text x="99" y="130" text-anchor="middle" font-size="11" fill="#cbd5e1">Cores</text>' +
      '<text x="159" y="106" text-anchor="middle" font-size="20" font-weight="800" fill="#f59e0b">×</text>' +
      '<rect x="175" y="54" width="90" height="92" rx="10" fill="#1e293b" stroke="#34d399" stroke-width="2.2"/><text x="220" y="102" text-anchor="middle" font-size="24" font-weight="800" fill="#34d399">4</text><text x="220" y="130" text-anchor="middle" font-size="11" fill="#cbd5e1">Símbolos</text>' +
      '<text x="281" y="106" text-anchor="middle" font-size="20" font-weight="800" fill="#f59e0b">×</text>' +
      '<rect x="296" y="54" width="90" height="92" rx="10" fill="#1e293b" stroke="#c084fc" stroke-width="2.2"/><text x="341" y="102" text-anchor="middle" font-size="24" font-weight="800" fill="#c084fc">2</text><text x="341" y="130" text-anchor="middle" font-size="11" fill="#cbd5e1">Números</text>' +
      '<text x="220" y="176" text-anchor="middle" font-size="13" font-weight="800" fill="#fde68a">Princípio Fundamental da Contagem = ?</text>' +
      VB_WM + '</svg>';
    var cells = '';
    for (var r = 1; r <= 6; r++) {
      for (var col = 1; col <= 6; col++) {
        var s = r + col, is7 = (s === 7);
        cells += '<rect x="' + (142 + (col - 1) * 26) + '" y="' + (28 + (r - 1) * 26) + '" width="23" height="23" rx="4" fill="' + (is7 ? '#34d399' : '#1e293b') + '" stroke="' + (is7 ? '#fff' : '#334155') + '"/>';
        cells += '<text x="' + (153.5 + (col - 1) * 26) + '" y="' + (44 + (r - 1) * 26) + '" text-anchor="middle" font-size="11" font-weight="800" fill="' + (is7 ? '#0f172a' : '#94a3b8') + '">' + s + '</text>';
      }
    }
    var svg2 = '<svg width="440" height="220" viewBox="0 0 440 220" style="max-width:100%; height:auto;" role="img" aria-label="Matriz 6x6 de Dois Dados">' +
      '<rect x="20" y="14" width="400" height="186" rx="12" fill="#0f172a" stroke="#334155"/>' +
      cells +
      '<text x="360" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#34d399">Diagonal</text>' +
      '<text x="360" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#fde68a">6 / 36!</text>' +
      VB_WM + '</svg>';
    montarEnigmaSimples2Etapas(c, o, {
      e1: { tag: 'Princípio Fundamental da Contagem', titulo: 'Decifre o Painel da Torre Cinza-Chumbo', desc: 'O painel do Mr. PIB exige uma senha de <strong>3 opções</strong>: 3 cores × 4 símbolos × 2 números. Quantas combinações existem?', svg: svg1, okMsg: '✓ Painel destravado (24 combinações)! Último bloqueio de probabilidade...', errMsg: 'Pelo PFC, multiplique as opções de cada etapa: 3 × 4 × 2!' },
      op1: [{ v: 'ok', txt: '24 combinações' }, { v: 'no', txt: '9 combinações' }, { v: 'no', txt: '14 combinações' }, { v: 'no', txt: '18 combinações' }],
      e2: { tag: 'Probabilidade em Dois Dados', titulo: 'A Chave Suprema do Gerador', desc: 'Ao lançar <strong>dois dados comuns</strong> (36 pares), qual soma tem a <strong>maior probabilidade</strong> de sair?', svg: svg2, okMsg: '✓ Chave aceita (Soma 7 com 6/36)! Prepare-se para o Duelo Final contra Mr. PIB!', errMsg: 'Conte quantos pares formam cada soma: a soma 7 tem 6 pares (6/36 = 1/6)!' },
      op2: [{ v: 'ok', txt: 'Soma 7 (6/36)' }, { v: 'no', txt: 'Soma 12 (1/36)' }, { v: 'no', txt: 'Soma 2 (1/36)' }, { v: 'no', txt: 'Soma 10 (3/36)' }]
    });
  }

  window.CMAT_VB_ENIGMAS = {
    montarFase1: montarEnigmaFase1,
    montarFase2: montarEnigmaFase2,
    montarFase3: montarEnigmaFase3,
    montarFase4: montarEnigmaFase4,
    montarFase5: montarEnigmaFase5,
    montarFase6: montarEnigmaFase6,
    montarFase7: montarEnigmaFase7,
    montarFase8: montarEnigmaFase8,
    montarFase9: montarEnigmaFase9,
    montarFase10: montarEnigmaFase10,
    montarFase11: montarEnigmaFase11,
    montarFase12: montarEnigmaFase12
  };
})();
