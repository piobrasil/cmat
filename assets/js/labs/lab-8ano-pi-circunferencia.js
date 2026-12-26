/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Roda Desenrolada de π
   Livro 1 • Grupo 1 • Capítulo 3 • Módulos 8 e 9 (π e perímetro da circunferência)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'A razão entre o comprimento <strong>C</strong> de qualquer circunferência e o seu diâmetro <strong>d</strong> é sempre igual ao número irracional:',
        opcoes: ['π (≈ 3,14159...)', '2 (exato)', '3,14 (racional exato)', '√2 (≈ 1,414...)'],
        correta: 0,
        explicacao: 'Para toda circunferência, C / d = π ≈ 3,14159265..., um número irracional.'
      },
      {
        enunciado: 'Uma circunferência tem raio <strong>r = 5 cm</strong>. Usando π ≈ 3,14, qual é o seu comprimento (perímetro)?',
        opcoes: ['31,4 cm', '15,7 cm', '78,5 cm', '62,8 cm'],
        correta: 0,
        explicacao: 'C = 2 · π · r = 2 · 3,14 · 5 = 31,4 cm.'
      },
      {
        enunciado: 'Se o diâmetro de uma roda mede <strong>10 cm</strong>, qual é o seu comprimento aproximado (π ≈ 3,14)?',
        opcoes: ['31,4 cm', '62,8 cm', '15,7 cm', '314 cm'],
        correta: 0,
        explicacao: 'C = π · d = 3,14 · 10 = 31,4 cm.'
      },
      {
        enunciado: 'Por que o número <strong>π</strong> é classificado como <strong>irracional</strong>?',
        opcoes: ['Possui representação decimal infinita e não periódica', 'É uma dízima periódica simples', 'Pode ser escrito exatamente como 314/100', 'É um número negativo'],
        correta: 0,
        explicacao: 'Números irracionais têm infinitas casas decimais sem padrão periódico e não podem ser escritos como a/b (a, b ∈ ℤ).'
      },
      {
        enunciado: 'O raio de uma circunferência mede <strong>7 cm</strong>. Qual é o seu comprimento exato em função de π?',
        opcoes: ['7π cm', '14π cm', '49π cm', '28π cm'],
        correta: 1,
        explicacao: 'C = 2 · π · r = 2 · π · 7 = 14π cm.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Uma pista circular tem comprimento de <strong>62,8 m</strong>. Usando π ≈ 3,14, qual é o <strong>raio</strong> dessa pista?',
        opcoes: ['10 m', '20 m', '5 m', '31,4 m'],
        correta: 0,
        explicacao: '62,8 = 2 · 3,14 · r ⇒ 62,8 = 6,28r ⇒ r = 10 m.'
      },
      {
        enunciado: 'Uma bicicleta tem roda de raio <strong>30 cm</strong>. Em 1 volta completa (π ≈ 3,14), que distância ela percorre?',
        opcoes: ['188,4 cm', '94,2 cm', '376,8 cm', '180 cm'],
        correta: 0,
        explicacao: 'C = 2 · 3,14 · 30 = 188,4 cm.'
      },
      {
        enunciado: 'Se dobrarmos o raio de uma circunferência, o seu comprimento (perímetro):',
        opcoes: ['Também dobra', 'Quadruplica', 'Aumenta em 2 cm', 'Fica reduzido à metade'],
        correta: 0,
        explicacao: 'C = 2πr é diretamente proporcional ao raio r.'
      },
      {
        enunciado: 'Qual é o comprimento exato (em função de π) de um semicírculo (apenas o arco) de raio <strong>8 cm</strong>?',
        opcoes: ['8π cm', '16π cm', '4π cm', '64π cm'],
        correta: 0,
        explicacao: 'Metade da circunferência: (2π · 8) / 2 = 8π cm.'
      },
      {
        enunciado: 'Qual é o perímetro total (arco + diâmetro) de um semicírculo de raio <strong>5 cm</strong> usando π ≈ 3,14?',
        opcoes: ['15,7 cm', '20,7 cm', '25,7 cm', '31,4 cm'],
        correta: 2,
        explicacao: 'Arco = π · r = 3,14 · 5 = 15,7 cm; diâmetro = 2 · 5 = 10 cm. Perímetro total = 15,7 + 10 = 25,7 cm.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Uma rotatória circular tem diâmetro de <strong>20 m</strong>. Um ciclista dá <strong>5 voltas completas</strong> nela (π ≈ 3,14). Quantos metros percorreu?',
        opcoes: ['314 m', '628 m', '157 m', '31,4 m'],
        correta: 0,
        explicacao: '1 volta = π · d = 3,14 · 20 = 62,8 m; 5 voltas = 5 · 62,8 = 314 m.'
      },
      {
        enunciado: 'Um barbante de <strong>125,6 cm</strong> envolve exatamente uma lata cilíndrica (π ≈ 3,14). Qual é o <strong>diâmetro</strong> da lata?',
        opcoes: ['40 cm', '20 cm', '10 cm', '80 cm'],
        correta: 0,
        explicacao: 'd = C / π = 125,6 / 3,14 = 40 cm.'
      },
      {
        enunciado: 'Uma bicicleta tem rodas de diâmetro <strong>0,5 m</strong>. Quantas voltas completas cada roda dá para percorrer <strong>314 m</strong> (use π ≈ 3,14)?',
        opcoes: ['100 voltas', '157 voltas', '250 voltas', '200 voltas'],
        correta: 3,
        explicacao: '1 volta = π · d = 3,14 · 0,5 = 1,57 m. Número de voltas = 314 ÷ 1,57 = 200 voltas.'
      },
      {
        enunciado: 'Uma pista de atletismo tem duas retas de <strong>80 m</strong> e duas semicircunferências de raio <strong>20 m</strong> nas pontas. Qual é o comprimento total da pista (use π ≈ 3,14)?',
        opcoes: ['222,8 m', '285,6 m', '320,0 m', '205,6 m'],
        correta: 1,
        explicacao: 'As duas semicircunferências formam 1 circunferência: 2 · 3,14 · 20 = 125,6 m. Retas = 2 · 80 = 160 m. Total = 160 + 125,6 = 285,6 m.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pi');
    if (!svg) return;
    iniciado = true;

    var rngR = document.getElementById('rng-pi-raio');
    var rngVolta = document.getElementById('rng-pi-volta');
    var valR = document.getElementById('val-pi-raio');
    var valVolta = document.getElementById('val-pi-volta');
    var elDiam = document.getElementById('pi-diam');
    var elComp = document.getElementById('pi-comp');
    var elRazao = document.getElementById('pi-razao');
    var camada = document.getElementById('camada-pi-dinamica');

    function desenhar() {
      var r = parseFloat(rngR.value);
      var frac = parseFloat(rngVolta.value) / 100;
      var d = 2 * r;
      var C = Math.PI * d;

      valR.textContent = r.toFixed(1).replace('.', ',') + ' cm';
      valVolta.textContent = Math.round(frac * 100) + '% da volta';
      elDiam.innerHTML = '<strong>Diâmetro (d = 2r):</strong> ' + d.toFixed(1).replace('.', ',') + ' cm';
      elComp.innerHTML = '<strong>Comprimento (C = 2πr):</strong> ' + C.toFixed(2).replace('.', ',') + ' cm (exato: ' + d.toFixed(1).replace('.', ',') + 'π cm)';
      elRazao.innerHTML = '<strong>Razão C / d:</strong> ' + C.toFixed(2).replace('.', ',') + ' ÷ ' + d.toFixed(1).replace('.', ',') + ' = <strong style="color:#7c3aed;">3,14159... = π</strong>';

      var baseY = 225;
      var x0 = 56;
      var pxPorDiam = 96; // 1 diâmetro = 96 px na reta
      var raioPx = Math.max(18, Math.min(46, r * 7.5));
      var distPx = frac * Math.PI * pxPorDiam;
      var cx = x0 + distPx;
      var cy = baseY - raioPx;
      var ang = frac * 2 * Math.PI;

      var h = '';
      // Malha
      for (var gx = 32; gx <= 416; gx += 24) {
        h += '<line x1="' + gx + '" y1="24" x2="' + gx + '" y2="264" stroke="#e2e8f0" stroke-width="0.8"/>';
      }
      for (var gy = 24; gy <= 264; gy += 24) {
        h += '<line x1="32" y1="' + gy + '" x2="416" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';
      }

      // Reta graduada em múltiplos de d
      h += '<line x1="36" y1="' + baseY + '" x2="412" y2="' + baseY + '" stroke="#0f172a" stroke-width="2.4"/>';
      for (var m = 0; m <= 3; m++) {
        var mx = x0 + m * pxPorDiam;
        h += '<line x1="' + mx + '" y1="' + (baseY - 7) + '" x2="' + mx + '" y2="' + (baseY + 7) + '" stroke="#0f172a" stroke-width="2"/>';
        h += '<text x="' + mx + '" y="' + (baseY + 24) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + (m === 0 ? '0' : m + 'd') + '</text>';
      }
      var piX = x0 + Math.PI * pxPorDiam;
      h += '<line x1="' + piX.toFixed(1) + '" y1="' + (baseY - 10) + '" x2="' + piX.toFixed(1) + '" y2="' + (baseY + 10) + '" stroke="#7c3aed" stroke-width="2.4"/>';
      h += '<text x="' + piX.toFixed(1) + '" y="' + (baseY + 26) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#7c3aed">π·d ≈ 3,14d</text>';

      // Rastro desenrolado
      h += '<line x1="' + x0 + '" y1="' + baseY + '" x2="' + cx.toFixed(1) + '" y2="' + baseY + '" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>';

      // Roda
      h += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + raioPx + '" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>';
      // Raio girando
      var rx = cx + raioPx * Math.sin(ang);
      var ry = cy + raioPx * Math.cos(ang);
      h += '<line x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + rx.toFixed(1) + '" y2="' + ry.toFixed(1) + '" stroke="#dc2626" stroke-width="2.4"/>';
      h += '<circle cx="' + rx.toFixed(1) + '" cy="' + ry.toFixed(1) + '" r="4.5" fill="#dc2626"/>';
      h += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="3.5" fill="#1e3a8a"/>';

      // Destaque numérico
      h += '<rect x="115" y="34" width="210" height="32" rx="8" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>';
      h += '<text x="220" y="55" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6d28d9">Desenrolado: ' + (frac * C).toFixed(2).replace('.', ',') + ' cm (' + (frac * Math.PI).toFixed(2).replace('.', ',') + 'd)</text>';

      camada.innerHTML = h;
    }

    rngR.addEventListener('input', desenhar);
    rngVolta.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l01-mod-08-09',
            titulo: 'Desafio: π e Circunferência',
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
