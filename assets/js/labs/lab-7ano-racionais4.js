/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Notação Científica, Raízes e Expressões em ℚ
   notacao (Mód. 41–42) • raizq (Mód. 43–44) • exprq (Mód. 45)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Escreva <strong>45 000</strong> em notação científica:', opcoes: ['4,5 · 10⁴', '45 · 10³', '0,45 · 10⁵', '4,5 · 10⁻⁴'], correta: 0, explicacao: 'A mantissa deve satisfazer 1 ≤ a < 10: 4,5 · 10⁴.' },
      { enunciado: 'Escreva <strong>0,0032</strong> em notação científica:', opcoes: ['3,2 · 10⁻³', '32 · 10⁻⁴', '3,2 · 10³', '0,32 · 10⁻²'], correta: 0, explicacao: 'A vírgula desloca 3 casas à direita: 3,2 · 10⁻³.' },
      { enunciado: 'Calcule <strong>√(9/25)</strong>:', opcoes: ['3/5', '9/5', '3/25', '1/5'], correta: 0, explicacao: '√9 / √25 = 3/5.' },
      { enunciado: 'Quanto vale <strong>√0,16</strong>?', opcoes: ['0,4', '0,04', '0,8', '4'], correta: 0, explicacao: '√(16/100) = 4/10 = 0,4.' }
    ],
    nivel2: [
      { enunciado: 'Qual número decimal corresponde a <strong>7,1 · 10⁻⁴</strong>?', opcoes: ['0,00071', '0,0071', '71 000', '0,000071'], correta: 0, explicacao: 'Deslocando a vírgula 4 casas à esquerda: 0,00071.' },
      { enunciado: 'Calcule <strong>√(49/64) − 1/8</strong>:', opcoes: ['3/4', '5/8', '1', '1/2'], correta: 0, explicacao: '7/8 − 1/8 = 6/8 = 3/4.' },
      { enunciado: 'A distância Terra–Sol é cerca de <strong>150 000 000 km</strong>. Em notação científica:', opcoes: ['1,5 · 10⁸ km', '15 · 10⁷ km', '1,5 · 10⁷ km', '1,5 · 10⁹ km'], correta: 0, explicacao: '8 casas à esquerda: 1,5 · 10⁸ km.' },
      { enunciado: 'Calcule <strong>√0,0081</strong>:', opcoes: ['0,09', '0,9', '0,009', '0,81'], correta: 0, explicacao: '√(81/10000) = 9/100 = 0,09.' }
    ],
    nivel3: [
      { enunciado: 'Calcule <strong>(1/2)² + √(9/16) − 2⁻¹</strong>:', opcoes: ['1/2', '1', '3/4', '1/4'], correta: 0, explicacao: '1/4 + 3/4 − 1/2 = 1 − 1/2 = 1/2.' },
      { enunciado: 'Multiplique em notação científica: <strong>(2 · 10⁵) · (4 · 10⁻²)</strong>:', opcoes: ['8 · 10³', '8 · 10⁻⁷', '6 · 10³', '8 · 10⁷'], correta: 0, explicacao: '(2·4)·10^(5−2) = 8 · 10³.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modoCena = svg.getAttribute('data-op-inicial') || 'notacao';
    var rngM = document.getElementById('rng-nc-m');
    var rngE = document.getElementById('rng-nc-e');
    var valM = document.getElementById('val-nc-m');
    var valE = document.getElementById('val-nc-e');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    if (modoCena === 'raizq') {
      rngM.min = '1'; rngM.max = '9'; rngM.step = '1'; rngM.value = '3';
      rngE.min = '2'; rngE.max = '10'; rngE.step = '1'; rngE.value = '5';
    }

    function desenhar() {
      var m = parseFloat(rngM.value);
      var e = parseInt(rngE.value, 10);
      var h = '';

      if (modoCena === 'raizq') {
        // Quadrado fracionário: Área = a²/b² -> Lado = a/b (Mód. 43-44)
        var a = Math.max(1, Math.min(9, Math.round(m)));
        var b = Math.max(a + 1, Math.min(10, Math.abs(e) || 5));
        valM.textContent = String(a);
        valE.textContent = String(b);

        elTel1.innerHTML = '<strong>Raiz da fração:</strong> √(' + (a * a) + '/' + (b * b) + ') = <strong style="color:#16a34a;">' + a + '/' + b + '</strong>';
        elTel2.innerHTML = '<strong>Verificação:</strong> (' + a + '/' + b + ')² = ' + (a * a) + '/' + (b * b);
        elTel3.innerHTML = '<strong>Raiz decimal equivalente:</strong> √(' + ((a * a) / (b * b)).toFixed(4).replace('.', ',') + ') ≈ ' + (a / b).toFixed(3).replace('.', ',');

        h += '<text x="220" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">QUADRADO FRACIONÁRIO: √(' + (a * a) + '/' + (b * b) + ') = ' + a + '/' + b + '</text>';
        var side = 180, sx = 130, sy = 48;
        var cell = side / b;
        for (var r = 0; r < b; r++) {
          for (var c = 0; c < b; c++) {
            var inSq = (r < a && c < a);
            h += '<rect x="' + (sx + c * cell) + '" y="' + (sy + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + (inSq ? '#22c55e' : '#f1f5f9') + '" stroke="#475569" stroke-width="1"/>';
          }
        }
        h += '<text x="220" y="254" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">Área verde = ' + (a * a) + '/' + (b * b) + ' da unidade • Lado = ' + a + '/' + b + '</text>';
      } else if (modoCena === 'exprq') {
        // Avaliador passo a passo de expressão racional (Mód. 45)
        var k = Math.max(2, Math.min(6, Math.round(m)));
        valM.textContent = String(k);
        valE.textContent = '1/' + k;
        var quad = '1/' + (k * k);
        var inv = k;
        elTel1.innerHTML = '<strong>Expressão:</strong> (1/' + k + ')⁻¹ + √(1/' + (k * k) + ') − 1/' + k;
        elTel2.innerHTML = '<strong>1º Potência negativa e Raiz:</strong> ' + inv + ' + 1/' + k + ' − 1/' + k;
        elTel3.innerHTML = '<strong>2º Cancelamento:</strong> <strong style="color:#16a34a;">= ' + inv + '</strong>';

        var steps = [
          { lbl: 'EXPRESSÃO INICIAL', txt: '(1/' + k + ')⁻¹  +  √(1/' + (k * k) + ')  −  1/' + k, bg: '#eff6ff', bd: '#2563eb', fg: '#1e3a8a' },
          { lbl: '1º EXPOENTE NEGATIVO (INVERTE)', txt: k + '  +  √(1/' + (k * k) + ')  −  1/' + k, bg: '#f3e8ff', bd: '#7c3aed', fg: '#5b21b6' },
          { lbl: '2º RADICIAÇÃO', txt: k + '  +  1/' + k + '  −  1/' + k, bg: '#fef3c7', bd: '#d97706', fg: '#92400e' },
          { lbl: '3º RESULTADO FINAL (OPOSTOS SE ANULAM)', txt: '= ' + inv, bg: '#dcfce7', bd: '#16a34a', fg: '#15803d' }
        ];
        steps.forEach(function (st, idx) {
          var y = 26 + idx * 62;
          h += '<rect x="28" y="' + y + '" width="384" height="50" rx="10" fill="' + st.bg + '" stroke="' + st.bd + '" stroke-width="1.6"/>';
          h += '<text x="42" y="' + (y + 16) + '" font-size="9" font-weight="800" fill="' + st.fg + '">' + st.lbl + '</text>';
          h += '<text x="220" y="' + (y + 38) + '" text-anchor="middle" font-size="15.5" font-weight="800" fill="' + st.fg + '">' + st.txt + '</text>';
        });
      } else {
        // Notação científica (Mód. 41-42)
        var mStr = m.toFixed(1).replace('.', ',');
        valM.textContent = mStr;
        valE.textContent = String(e);
        var val = m * Math.pow(10, e);
        var decStr = e >= 0 ? Math.round(val).toLocaleString('pt-BR') : val.toFixed(Math.abs(e) + 1).replace('.', ',');

        elTel1.innerHTML = '<strong>Notação científica:</strong> <strong style="color:#1d4ed8;">' + mStr + ' · 10<sup>' + e + '</sup></strong>';
        elTel2.innerHTML = '<strong>Forma decimal usual:</strong> <strong style="color:#16a34a;">' + decStr + '</strong>';
        elTel3.innerHTML = '<strong>Deslocamento da vírgula:</strong> ' + (e === 0 ? '0 casas' : (e > 0 ? (e + ' casas para a direita') : (Math.abs(e) + ' casas para a esquerda')));

        h += '<rect x="34" y="30" width="372" height="84" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
        h += '<text x="220" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">NOTAÇÃO CIENTÍFICA (1 ≤ a &lt; 10)</text>';
        h += '<text x="220" y="96" text-anchor="middle" font-size="28" font-weight="800" fill="#0f172a">' + mStr + ' · 10^' + (e < 0 ? ('(' + e + ')') : e) + '</text>';
        h += '<rect x="34" y="138" width="372" height="108" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
        h += '<text x="220" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">ESCRITA DECIMAL EQUIVALENTE</text>';
        h += '<text x="220" y="206" text-anchor="middle" font-size="22" font-weight="800" fill="#15803d">' + decStr + '</text>';
        h += '<text x="220" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">' + (e >= 0 ? 'Escala macroscópica (número grande)' : 'Escala microscópica (número muito pequeno)') + '</text>';
      }

      camada.innerHTML = h;
    }

    rngM.addEventListener('input', desenhar);
    rngE.addEventListener('input', desenhar);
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-racionais4-' + modoCena, titulo: 'Desafio: Cap. 9', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
