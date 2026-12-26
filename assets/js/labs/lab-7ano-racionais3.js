/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Fração de Quantidade e Potências em ℚ
   Livro 2 • Diversidade em foco • Matemática • Cap. 8 (Mód. 36–40)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  function f(n, d) {
    var s = String(n);
    var sinal = '';
    if (s.charAt(0) === '−' || s.charAt(0) === '-' || s.charAt(0) === '+') {
      sinal = s.charAt(0) === '-' ? '−' : s.charAt(0);
      s = s.slice(1);
    }
    return sinal + '<span class="frac"><span class="num">' + s + '</span><span class="den">' + d + '</span></span>';
  }

  function svgFrac(cx, cy, num, den, opts) {
    opts = opts || {};
    var fs = opts.size || 15;
    var cor = opts.color || '#1e3a8a';
    var nStr = String(num), dStr = String(den);
    var w = Math.max(nStr.length, dStr.length) * (fs * 0.62) + 8;
    var out = '';
    out += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + nStr + '</text>';
    out += '<line x1="' + (cx - w / 2) + '" y1="' + cy + '" x2="' + (cx + w / 2) + '" y2="' + cy + '" stroke="' + cor + '" stroke-width="1.6"/>';
    out += '<text x="' + cx + '" y="' + (cy + fs * 0.92) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + dStr + '</text>';
    return out;
  }

  function svgFracPow(cx, cy, num, den, expStr, color) {
    var out = '';
    out += '<text x="' + (cx - 20) + '" y="' + (cy + 10) + '" text-anchor="middle" font-family="Georgia,serif" font-size="34" font-weight="400" fill="' + color + '">(</text>';
    out += svgFrac(cx, cy, num, den, { size: 15, color: color });
    out += '<text x="' + (cx + 20) + '" y="' + (cy + 10) + '" text-anchor="middle" font-family="Georgia,serif" font-size="34" font-weight="400" fill="' + color + '">)</text>';
    out += '<text x="' + (cx + 30) + '" y="' + (cy - 10) + '" text-anchor="start" font-family="Georgia,serif" font-size="13" font-weight="800" fill="' + color + '">' + String(expStr).replace('-', '−') + '</text>';
    return out;
  }

  var BANCO = {
    nivel1: [
      { enunciado: 'Quanto vale <strong>' + f(3, 5) + ' de 40</strong>?', opcoes: ['24', '15', '30', '8'], correta: 0, explicacao: '(40 ÷ 5) · 3 = 8 · 3 = 24.' },
      { enunciado: 'Calcule <strong>(' + f('−2', 3) + ')<sup>2</sup></strong>:', opcoes: [f('+4', 9), f('−4', 9), f('+4', 6), f('−2', 9)], correta: 0, explicacao: '(' + f('−2', 3) + ') · (' + f('−2', 3) + ') = ' + f('+4', 9) + '.' },
      { enunciado: 'Quanto vale <strong>2<sup>−3</sup></strong>?', opcoes: [f(1, 8), '−8', '−6', f(1, 6)], correta: 0, explicacao: 'Expoente negativo inverte a base: 2<sup>−3</sup> = (' + f(1, 2) + ')<sup>3</sup> = ' + f(1, 8) + '.' },
      { enunciado: 'Qual é o valor de <strong>(' + f(3, 4) + ')<sup>−1</sup></strong>?', opcoes: [f(4, 3), f('−3', 4), f('−4', 3), f(3, 4)], correta: 0, explicacao: 'Elevar a −1 inverte a fração mantendo o sinal: ' + f(4, 3) + '.' },
      { enunciado: 'Quanto vale <strong>' + f(5, 6) + ' de 42</strong>?', opcoes: ['35', '30', '28', '7'], correta: 0, explicacao: '(42 ÷ 6) · 5 = 7 · 5 = 35.' }
    ],
    nivel2: [
      { enunciado: 'Calcule <strong>(' + f('−1', 2) + ')<sup>3</sup></strong>:', opcoes: [f('−1', 8), f('+1', 8), f('−1', 6), f('−3', 2)], correta: 0, explicacao: 'Expoente ímpar conserva o sinal negativo: ' + f('−1', 8) + '.' },
      { enunciado: 'Calcule <strong>(' + f(2, 5) + ')<sup>−2</sup></strong>:', opcoes: [f(25, 4), f(4, 25), f('−25', 4), f(10, 4)], correta: 0, explicacao: '(' + f(2, 5) + ')<sup>−2</sup> = (' + f(5, 2) + ')<sup>2</sup> = ' + f(25, 4) + '.' },
      { enunciado: 'Se <strong>' + f(2, 7) + '</strong> de uma estrada medem <strong>14 km</strong>, qual é o comprimento total da estrada?', opcoes: ['49 km', '28 km', '4 km', '42 km'], correta: 0, explicacao: f(1, 7) + ' mede 7 km ⇒ ' + f(7, 7) + ' medem 7 · 7 = 49 km.' },
      { enunciado: 'Quanto vale <strong>10<sup>−3</sup></strong> escrito em forma decimal?', opcoes: ['0,001', '0,01', '−1 000', '0,0001'], correta: 0, explicacao: '10<sup>−3</sup> = ' + f(1, 1000) + ' = 0,001.' },
      { enunciado: 'Calcule <strong>(' + f('−3', 4) + ')<sup>0</sup> + (' + f(2, 3) + ')<sup>2</sup></strong>:', opcoes: [f(13, 9), f(4, 9), f(1, 9), f('−5', 9)], correta: 0, explicacao: 'Qualquer base não nula elevada a 0 vale 1. Logo: 1 + ' + f(4, 9) + ' = ' + f(9, 9) + ' + ' + f(4, 9) + ' = ' + f(13, 9) + '.' }
    ],
    nivel3: [
      { enunciado: 'Calcule <strong>3<sup>−2</sup> + 3<sup>−1</sup></strong>:', opcoes: [f(4, 9), f(1, 27), '−12', f(2, 9)], correta: 0, explicacao: f(1, 9) + ' + ' + f(1, 3) + ' = ' + f(1, 9) + ' + ' + f(3, 9) + ' = ' + f(4, 9) + '.' },
      { enunciado: 'Calcule <strong>(' + f('−3', 2) + ')<sup>−2</sup> · (' + f(3, 2) + ')<sup>2</sup></strong>:', opcoes: ['1', f(81, 16), '−1', f(9, 4)], correta: 0, explicacao: f(4, 9) + ' · ' + f(9, 4) + ' = 1.' },
      { enunciado: 'Um reservatório tem <strong>600 L</strong> de capacidade. Estando com <strong>' + f(2, 3) + '</strong> de água, consumiram-se <strong>' + f(1, 4) + ' do que havia no reservatório</strong>. Quantos litros restaram?', opcoes: ['300 L', '250 L', '400 L', '150 L'], correta: 0, explicacao: 'Água inicial = ' + f(2, 3) + ' de 600 = 400 L. Consumo = ' + f(1, 4) + ' de 400 = 100 L. Restam 400 − 100 = 300 L.' },
      { enunciado: 'Simplifique a expressão <strong>5<sup>−1</sup> · (' + f(5, 2) + ')<sup>2</sup></strong>:', opcoes: [f(5, 4), f(25, 4), f(1, 4), f(5, 2)], correta: 0, explicacao: f(1, 5) + ' · ' + f(25, 4) + ' = ' + f(25, 20) + ' = ' + f(5, 4) + '.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'potneg';
    var rngA = document.getElementById('rng-r3-a');
    var rngB = document.getElementById('rng-r3-b');
    var rngE = document.getElementById('rng-r3-e');
    var valA = document.getElementById('val-r3-a');
    var valB = document.getElementById('val-r3-b');
    var valE = document.getElementById('val-r3-e');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      var e = parseInt(rngE.value, 10);
      valA.textContent = String(a);
      valB.textContent = String(b);
      valE.textContent = String(e).replace('-', '−');

      var h = '';
      for (var gx = 20; gx <= 420; gx += 20) h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      for (var gy = 20; gy <= 275; gy += 25) h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';

      if (modo === 'fracqtd') {
        var tot = b * 12;
        var num = Math.min(b, Math.max(1, a));
        var parte = (tot / b) * num;
        elTel1.innerHTML = '<strong>Fração de quantidade:</strong> ' + f(num, b) + ' de ' + tot + ' = <strong style="color:#16a34a;">' + parte + '</strong>';
        elTel2.innerHTML = '<strong>Valor de 1 parte (' + f(1, b) + '):</strong> ' + tot + ' ÷ ' + b + ' = ' + (tot / b);
        elTel3.innerHTML = '<strong>Restante:</strong> ' + f(b - num, b) + ' de ' + tot + ' = ' + (tot - parte);

        h += svgFrac(130, 44, num, b, { size: 16, color: '#1e3a8a' });
        h += '<text x="158" y="49" font-size="16" font-weight="800" fill="#1e3a8a">de ' + tot + ' = ' + parte + '</text>';
        var bw = 360 / b;
        for (var i = 0; i < b; i++) {
          var sel = i < num;
          h += '<rect x="' + (40 + i * bw) + '" y="86" width="' + (bw - 3) + '" height="88" rx="6" fill="' + (sel ? '#22c55e' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.4"/>';
          h += '<text x="' + (40 + i * bw + (bw - 3) / 2) + '" y="135" text-anchor="middle" font-size="13" font-weight="800" fill="' + (sel ? '#fff' : '#475569') + '">' + (tot / b) + '</text>';
        }
        h += '<text x="220" y="216" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">' + num + ' blocos selecionados × ' + (tot / b) + ' = ' + parte + '</text>';
      } else {
        var absE = Math.abs(e);
        var numF = e < 0 ? Math.pow(b, absE) : Math.pow(a, absE);
        var denF = e < 0 ? Math.pow(a, absE) : Math.pow(b, absE);
        if (e === 0) { numF = 1; denF = 1; }
        var eStr = String(e).replace('-', '−');
        elTel1.innerHTML = '<strong>Potência:</strong> (' + f(a, b) + ')<sup>' + eStr + '</sup> = <strong style="color:#16a34a;">' + (e === 0 ? '1' : f(numF, denF)) + '</strong>';
        elTel2.innerHTML = e < 0
          ? ('<strong>Inversão da base:</strong> (' + f(a, b) + ')<sup>' + eStr + '</sup> = (' + f(b, a) + ')<sup>' + absE + '</sup>')
          : (e === 0 ? '<strong>Expoente zero:</strong> qualquer base não nula elevada a 0 vale 1.' : '<strong>Expoente positivo:</strong> eleva numerador e denominador a ' + e + '.');
        elTel3.innerHTML = '<strong>Decimal equivalente:</strong> ' + (numF / denF).toFixed(4).replace('.', ',');

        h += '<rect x="34" y="22" width="372" height="68" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>';
        h += svgFracPow(150, 56, a, b, e, '#1e3a8a');
        h += '<text x="224" y="62" text-anchor="middle" font-size="22" font-weight="800" fill="#1e3a8a">=</text>';
        if (e === 0) {
          h += '<text x="282" y="63" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="800" fill="#15803d">1</text>';
        } else {
          h += svgFrac(282, 56, numF, denF, { size: 17, color: '#15803d' });
        }

        h += '<rect x="44" y="108" width="352" height="134" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="132" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">' + (e < 0 ? 'PASSO DA INVERSÃO (EXPOENTE NEGATIVO)' : 'CÁLCULO DIRETO DA POTÊNCIA') + '</text>';
        if (e < 0) {
          h += svgFracPow(155, 178, b, a, absE, '#15803d');
          h += '<text x="225" y="184" text-anchor="middle" font-size="20" font-weight="800" fill="#15803d">=</text>';
          h += svgFrac(284, 178, numF, denF, { size: 16, color: '#15803d' });
        } else if (e === 0) {
          h += '<text x="220" y="186" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="800" fill="#15803d">= 1</text>';
        } else {
          h += '<text x="155" y="172" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#15803d">' + a + '<tspan dy="-6" font-size="11">' + e + '</tspan></text>';
          h += '<line x1="136" y1="178" x2="174" y2="178" stroke="#15803d" stroke-width="1.6"/>';
          h += '<text x="155" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#15803d">' + b + '<tspan dy="-6" font-size="11">' + e + '</tspan></text>';
          h += '<text x="215" y="184" text-anchor="middle" font-size="20" font-weight="800" fill="#15803d">=</text>';
          h += svgFrac(276, 178, numF, denF, { size: 16, color: '#15803d' });
        }
        h += '<text x="220" y="230" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">Atenção: expoente negativo inverte a fração, não troca o sinal!</text>';
      }
      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-cena-r3').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-cena-r3').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        desenhar();
      });
    });

    [rngA, rngB, rngE].forEach(function (el) { el.addEventListener('input', desenhar); });
    desenhar();

    var botoesModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    botoesModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        botoesModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        if (pExp) pExp.style.display = (m === 'explorar') ? '' : 'none';
        if (pDes) pDes.style.display = (m === 'desafio') ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-racionais3', titulo: 'Desafio: Fração de Quantidade e Potências', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
