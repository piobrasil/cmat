/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Termômetro & Altitude/Profundidade (ℤ)
   Livro 1 • O ser humano e o mundo • Matemática • Cap. 1 • Módulos 1 e 2
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Um termômetro marca <strong>−6 °C</strong> de madrugada e sobe <strong>10 °C</strong> até o meio-dia. Qual é a nova temperatura?', opcoes: ['+4 °C', '−16 °C', '+16 °C', '−4 °C'], correta: 0, explicacao: '−6 + 10 = +4 °C.' },
      { enunciado: 'Um mergulhador desce até <strong>25 metros abaixo do nível do mar</strong>. Qual número inteiro representa sua posição?', opcoes: ['−25', '+25', '0', '−52'], correta: 0, explicacao: 'Abaixo do nível do mar (0 m) usamos números negativos: −25.' },
      { enunciado: 'O número inteiro <strong>0 (zero)</strong> representa o nível do mar. Ele é classificado como:', opcoes: ['Neutro (nem positivo nem negativo)', 'Positivo', 'Negativo', 'Irracional'], correta: 0, explicacao: 'O zero é a origem da reta numérica — não é positivo nem negativo.' },
      { enunciado: 'Qual conjunto representa os <strong>inteiros não negativos</strong> (ℤ<sub>+</sub>)?', opcoes: ['{0, +1, +2, +3, …}', '{+1, +2, +3, …}', '{…, −2, −1, 0}', '{…, −2, −1}'], correta: 0, explicacao: 'Não negativos incluem o 0 e todos os positivos.' },
      { enunciado: 'Qual é o número <strong>oposto (simétrico)</strong> de <strong>−14</strong>?', opcoes: ['+14', '−14', '0', '−41'], correta: 0, explicacao: 'Números opostos estão à mesma distância do zero, com sinais contrários: o oposto de −14 é +14.' }
    ],
    nivel2: [
      { enunciado: 'Um submarino está a <strong>−120 m</strong> e sobe <strong>45 m</strong>. Qual é sua nova cota?', opcoes: ['−75 m', '−165 m', '+75 m', '−85 m'], correta: 0, explicacao: 'Subir 45 m aproxima da superfície: −120 + 45 = −75 m.' },
      { enunciado: 'Em um prédio, o térreo é 0. Quem sai do <strong>3º subsolo (−3)</strong> e sobe <strong>8 andares</strong> chega ao:', opcoes: ['5º andar (+5)', '11º andar (+11)', '4º andar (+4)', '5º subsolo (−5)'], correta: 0, explicacao: '−3 + 8 = +5.' },
      { enunciado: 'Quantos números inteiros existem <strong>entre −5 e +4</strong> (sem contar os extremos)?', opcoes: ['8 números', '9 números', '7 números', '10 números'], correta: 0, explicacao: '−4, −3, −2, −1, 0, +1, +2, +3 (total: 8 números).' },
      { enunciado: 'Uma conta bancária com saldo <strong>−R$ 150,00</strong> recebe um depósito de <strong>R$ 220,00</strong>. Novo saldo:', opcoes: ['+R$ 70,00', '−R$ 70,00', '+R$ 370,00', '−R$ 370,00'], correta: 0, explicacao: '−150 + 220 = +70.' },
      { enunciado: 'Em uma cidade de montanha, a temperatura era <strong>+5 °C</strong> à tarde e caiu <strong>12 °C</strong> durante a noite. Qual temperatura marcou o termômetro?', opcoes: ['−7 °C', '+7 °C', '−17 °C', '+17 °C'], correta: 0, explicacao: '+5 − 12 = −7 °C.' }
    ],
    nivel3: [
      { enunciado: 'Um avião voa a <strong>+1 800 m</strong> exatamente acima de um submarino a <strong>−250 m</strong>. Qual é a distância vertical entre eles?', opcoes: ['2 050 m', '1 550 m', '1 800 m', '2 150 m'], correta: 0, explicacao: '1 800 − (−250) = 1 800 + 250 = 2 050 m.' },
      { enunciado: 'Quantos números inteiros <strong>não negativos</strong> existem entre −11 e +9?', opcoes: ['9 números (0 a +8)', '8 números', '10 números', '19 números'], correta: 0, explicacao: 'São {0, 1, 2, 3, 4, 5, 6, 7, 8}: 9 números inteiros não negativos.' },
      { enunciado: 'Um mergulhador saiu de um barco (<strong>0 m</strong>), desceu <strong>32 m</strong>, subiu <strong>14 m</strong> e depois desceu mais <strong>19 m</strong>. A que profundidade ele está?', opcoes: ['−37 m', '−27 m', '−65 m', '−33 m'], correta: 0, explicacao: '0 − 32 + 14 − 19 = −18 − 19 = −37 m (37 m abaixo do nível do mar).' },
      { enunciado: 'Um termômetro variou de <strong>−9 °C</strong> ao amanhecer para <strong>+13 °C</strong> à tarde. Se a temperatura subiu a um ritmo constante durante <strong>4 horas</strong>, quanto subiu em média por hora?', opcoes: ['5,5 °C/h', '4 °C/h', '6 °C/h', '1 °C/h'], correta: 0, explicacao: 'Variação total = 13 − (−9) = 22 °C. Em 4 horas: 22 ÷ 4 = 5,5 °C por hora.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var rngTemp = document.getElementById('rng-ta-temp');
    var rngAlt = document.getElementById('rng-ta-alt');
    var valTemp = document.getElementById('val-ta-temp');
    var valAlt = document.getElementById('val-ta-alt');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function fmt(n) { return n > 0 ? ('+' + n) : (n < 0 ? ('−' + Math.abs(n)) : '0'); }

    function desenhar() {
      var temp = parseInt(rngTemp.value, 10);
      var alt = parseInt(rngAlt.value, 10);
      valTemp.textContent = fmt(temp) + ' °C';
      valAlt.textContent = fmt(alt) + ' m';

      var estadoTemp = temp < 0 ? 'Abaixo de zero (congelamento!)' : (temp === 0 ? 'Ponto de congelamento (0 °C)' : 'Acima de zero (positivo)');
      var estadoAlt = alt < 0 ? ('Profundidade: ' + Math.abs(alt) + ' m abaixo do nível do mar') : (alt === 0 ? 'Exatamente ao nível do mar (0 m)' : ('Altitude: ' + alt + ' m acima do nível do mar'));

      elTel1.innerHTML = '<strong>Termômetro:</strong> <strong style="color:' + (temp < 0 ? '#0284c7' : '#dc2626') + ';">' + fmt(temp) + ' °C</strong> — ' + estadoTemp;
      elTel2.innerHTML = '<strong>Cota Vertical:</strong> <strong style="color:' + (alt < 0 ? '#1d4ed8' : '#15803d') + ';">' + fmt(alt) + ' m</strong> — ' + estadoAlt;
      elTel3.innerHTML = '<strong>Referencial zero (0):</strong> separa os valores negativos (abaixo) dos positivos (acima).';

      var h = '';
      // Painel Esquerdo: Termômetro (-30 a +40 °C)
      h += '<rect x="16" y="16" width="166" height="266" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
      h += '<text x="99" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">TERMÔMETRO (°C)</text>';

      var tTop = 58, tBot = 236, tMin = -30, tMax = 40;
      var yZeroT = tBot - ((0 - tMin) / (tMax - tMin)) * (tBot - tTop);
      var yCurT = tBot - ((temp - tMin) / (tMax - tMin)) * (tBot - tTop);

      // Tubo do termômetro
      h += '<rect x="64" y="' + tTop + '" width="22" height="' + (tBot - tTop) + '" rx="11" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>';
      var corT = temp < 0 ? '#0284c7' : (temp === 0 ? '#64748b' : '#ef4444');
      h += '<rect x="67" y="' + yCurT + '" width="16" height="' + (tBot - yCurT) + '" rx="8" fill="' + corT + '"/>';
      h += '<circle cx="75" cy="248" r="18" fill="' + corT + '" stroke="#475569" stroke-width="1.5"/>';

      // Ticks do termômetro
      for (var t = -30; t <= 40; t += 10) {
        var yt = tBot - ((t - tMin) / (tMax - tMin)) * (tBot - tTop);
        var isZ = t === 0;
        h += '<line x1="88" y1="' + yt + '" x2="' + (isZ ? 106 : 98) + '" y2="' + yt + '" stroke="' + (isZ ? '#dc2626' : '#475569') + '" stroke-width="' + (isZ ? 2 : 1.2) + '"/>';
        h += '<text x="110" y="' + (yt + 3.5) + '" font-size="10" font-weight="' + (isZ ? '800' : '600') + '" fill="' + (isZ ? '#dc2626' : '#475569') + '">' + fmt(t) + '°</text>';
      }
      h += '<text x="142" y="254" text-anchor="middle" font-size="14" font-weight="800" fill="' + corT + '">' + fmt(temp) + '°C</text>';

      // Painel Direito: Altitude e Profundidade (-200 a +200 m)
      h += '<rect x="196" y="16" width="228" height="266" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
      h += '<text x="310" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">ALTITUDE &amp; PROFUNDIDADE (m)</text>';

      var aTop = 56, aBot = 264, aMid = (aTop + aBot) / 2;
      // Céu e Oceano
      h += '<rect x="206" y="' + aTop + '" width="208" height="' + (aMid - aTop) + '" fill="#dbeafe"/>';
      h += '<rect x="206" y="' + aMid + '" width="208" height="' + (aBot - aMid) + '" fill="#1d4ed8" opacity="0.22"/>';
      // Montanha decorativa
      h += '<polygon points="212,' + aMid + ' 254,84 296,' + aMid + '" fill="#16a34a" opacity="0.42"/>';
      // Linha do nível do mar (0 m)
      h += '<line x1="206" y1="' + aMid + '" x2="414" y2="' + aMid + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>';
      h += '<text x="410" y="' + (aMid - 5) + '" text-anchor="end" font-size="9.5" font-weight="800" fill="#dc2626">Nível do mar (0 m)</text>';

      // Escala vertical (-200 a +200)
      for (var m = -200; m <= 200; m += 100) {
        var ym = aMid - (m / 200) * (aMid - aTop - 8);
        h += '<line x1="210" y1="' + ym + '" x2="218" y2="' + ym + '" stroke="#334155" stroke-width="1.3"/>';
        h += '<text x="221" y="' + (ym + 3.5) + '" font-size="9" font-weight="700" fill="#334155">' + fmt(m) + '</text>';
      }

      // Marcador (Drone/Balão se >= 0, Submarino se < 0)
      var yCurA = aMid - (alt / 200) * (aMid - aTop - 8);
      h += '<line x1="330" y1="' + aMid + '" x2="330" y2="' + yCurA + '" stroke="#0f172a" stroke-width="2" stroke-dasharray="3 2"/>';
      h += '<circle cx="330" cy="' + yCurA + '" r="10" fill="' + (alt < 0 ? '#1d4ed8' : '#16a34a') + '" stroke="#fff" stroke-width="2"/>';
      h += '<text x="330" y="' + (yCurA + 4) + '" text-anchor="middle" font-size="11" fill="#fff">' + (alt < 0 ? '⚓' : '▲') + '</text>';
      h += '<rect x="346" y="' + (yCurA - 11) + '" width="64" height="22" rx="6" fill="#0f172a"/>';
      h += '<text x="378" y="' + (yCurA + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">' + fmt(alt) + ' m</text>';

      camada.innerHTML = h;
    }

    rngTemp.addEventListener('input', desenhar);
    rngAlt.addEventListener('input', desenhar);
    desenhar();

    var botoesModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    botoesModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        botoesModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        if (pExp) pExp.style.display = (modo === 'explorar') ? '' : 'none';
        if (pDes) pDes.style.display = (modo === 'desafio') ? '' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'lab-desafio-box',
            top5Id: 'lab-top5-box',
            jogoId: 'lab-7ano-termometro-altitude',
            titulo: 'Desafio: Inteiros no Cotidiano (ℤ)',
            banco: BANCO
          });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
