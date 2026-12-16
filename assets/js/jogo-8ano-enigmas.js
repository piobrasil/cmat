/* =========================================================================
   CMAT 8º Ano — Vila Brisa: Enigmas Visuais Interativos (SVG 100% Offline)
   Fase 1: Atalho Diagonal (Pitágoras) + Rotatória de π
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function montarEnigmaFase1(container, opcoes) {
    var estado = { etapa: 1, trena: 35, volta: 25 };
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
                '<button type="button" class="btn-arena ciano vb-opt-pi" data-val="31.4">31,4 m</button>' +
                '<button type="button" class="btn-arena ciano vb-opt-pi" data-val="62.8">62,8 m</button>' +
                '<button type="button" class="btn-arena ciano vb-opt-pi" data-val="15.7">15,7 m</button>' +
                '<button type="button" class="btn-arena ciano vb-opt-pi" data-val="100">100 m</button>' +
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

  window.CMAT_VB_ENIGMAS = {
    montarFase1: montarEnigmaFase1
  };
})();
