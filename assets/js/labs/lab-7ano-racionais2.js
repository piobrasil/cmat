/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Multiplicação e Divisão de Racionais
   Livro 2 • Diversidade em foco • Matemática • Cap. 7 (Mód. 31–35)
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

  var BANCO = {
    nivel1: [
      { enunciado: 'Calcule <strong>' + f(2, 3) + ' · ' + f(3, 5) + '</strong> na forma irredutível:', opcoes: [f(2, 5), f(6, 8), f(5, 8), f(6, 15) + ' sem simplificar'], correta: 0, explicacao: 'Cancelando o fator 3 em cima e embaixo, sobra ' + f(2, 5) + '.' },
      { enunciado: 'Qual é o número <strong>inverso</strong> de <strong>' + f('−4', 7) + '</strong>?', opcoes: [f('−7', 4), f('+7', 4), f('+4', 7), f('−4', 7)], correta: 0, explicacao: 'O inverso troca numerador e denominador mantendo o sinal: (' + f('−4', 7) + ') · (' + f('−7', 4) + ') = +1.' },
      { enunciado: 'Calcule <strong>' + f(3, 4) + ' ÷ ' + f(1, 2) + '</strong>:', opcoes: [f(3, 2), f(3, 8), f(2, 3), f(4, 6)], correta: 0, explicacao: 'Mantém a primeira e multiplica pelo inverso da segunda: ' + f(3, 4) + ' · ' + f(2, 1) + ' = ' + f(6, 4) + ' = ' + f(3, 2) + '.' },
      { enunciado: 'Quanto vale <strong>(' + f('−2', 5) + ') · (' + f('−5', 2) + ')</strong>?', opcoes: ['+1', '−1', f('+4', 25), '0'], correta: 0, explicacao: 'Um número racional multiplicado pelo seu inverso sempre resulta em +1.' },
      { enunciado: 'Calcule <strong>' + f(5, 6) + ' · ' + f(3, 10) + '</strong> na forma irredutível:', opcoes: [f(1, 4), f(8, 16), f(1, 2), f(3, 4)], correta: 0, explicacao: 'Cancelando 5 com 10 (→ ' + f(1, 2) + ') e 3 com 6 (→ ' + f(1, 2) + '): ' + f(1, 4) + '.' }
    ],
    nivel2: [
      { enunciado: 'Calcule <strong>(' + f('−4', 9) + ') · (' + f('+3', 8) + ')</strong> simplificado:', opcoes: [f('−1', 6), f('+1', 6), f('−12', 72), f('−7', 17)], correta: 0, explicacao: 'Simplificando 4 com 8 (→ ' + f(1, 2) + ') e 3 com 9 (→ ' + f(1, 3) + '): ' + f('−1', 6) + '.' },
      { enunciado: 'Calcule <strong>(' + f('−5', 6) + ') ÷ (' + f('+10', 3) + ')</strong>:', opcoes: [f('−1', 4), f('+1', 4), f('−50', 18), '−4'], correta: 0, explicacao: '(' + f('−5', 6) + ') · ' + f(3, 10) + ' = ' + f('−15', 60) + ' = ' + f('−1', 4) + '.' },
      { enunciado: 'Quantos copos de <strong>' + f(1, 4) + ' de litro</strong> podemos encher com uma jarra de <strong>' + f(3, 2) + ' litro</strong>?', opcoes: ['6 copos', '3 copos', '8 copos', '4 copos'], correta: 0, explicacao: f(3, 2) + ' ÷ ' + f(1, 4) + ' = ' + f(3, 2) + ' · 4 = 6 copos.' },
      { enunciado: 'Qual é o resultado de <strong>(' + f('−3', 5) + ') ÷ (' + f('−9', 10) + ')</strong>?', opcoes: [f('+2', 3), f('−2', 3), f('+27', 50), f('+3', 2)], correta: 0, explicacao: '(' + f('−3', 5) + ') · (' + f('−10', 9) + ') = ' + f('+30', 45) + ' = ' + f('+2', 3) + '.' },
      { enunciado: 'Calcule o produto <strong>(−0,4) · (−1,5)</strong>:', opcoes: ['+0,6', '−0,6', '+0,06', '−6'], correta: 0, explicacao: 'Sinais iguais dão resultado positivo: 0,4 · 1,5 = 0,6.' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>x = ' + f('−2', 3) + '</strong> e <strong>y = ' + f(4, 5) + '</strong>, quanto vale <strong>x ÷ y</strong>?', opcoes: [f('−5', 6), f('−8', 15), f('+5', 6), f('−6', 5)], correta: 0, explicacao: '(' + f('−2', 3) + ') · ' + f(5, 4) + ' = ' + f('−10', 12) + ' = ' + f('−5', 6) + '.' },
      { enunciado: 'Uma receita pede <strong>' + f(3, 4) + ' de xícara</strong> de açúcar. Para fazer <strong>' + f(2, 3) + ' da receita</strong>, quantas xícaras devo usar?', opcoes: [f(1, 2) + ' xícara', f(5, 7) + ' xícara', f(9, 8) + ' xícara', f(1, 4) + ' xícara'], correta: 0, explicacao: f(2, 3) + ' · ' + f(3, 4) + ' = ' + f(6, 12) + ' = ' + f(1, 2) + ' xícara.' },
      { enunciado: 'Calcule <strong>(' + f('−3', 4) + ') · (' + f(8, 9) + ') ÷ (' + f('−1', 3) + ')</strong>:', opcoes: ['+2', '−2', f('+2', 9), f('−1', 2)], correta: 0, explicacao: 'Primeiro o produto: ' + f('−24', 36) + ' = ' + f('−2', 3) + '. Dividindo por ' + f('−1', 3) + ': (' + f('−2', 3) + ') · (−3) = +2.' },
      { enunciado: 'Um rolo de fita tem <strong>7,5 m</strong> de comprimento e será cortado em pedaços de <strong>' + f(3, 8) + ' de metro</strong>. Quantos pedaços inteiros serão obtidos?', opcoes: ['20 pedaços', '15 pedaços', '24 pedaços', '18 pedaços'], correta: 0, explicacao: '7,5 = ' + f(15, 2) + '. Dividindo: ' + f(15, 2) + ' ÷ ' + f(3, 8) + ' = ' + f(15, 2) + ' · ' + f(8, 3) + ' = 5 · 4 = 20 pedaços.' }
    ]
  };

  function mdc(a, b) { a = Math.abs(a); b = Math.abs(b); return b === 0 ? a : mdc(b, a % b); }

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var op = svg.getAttribute('data-op-inicial') || 'mul';
    var rngN1 = document.getElementById('rng-r2-n1');
    var rngD1 = document.getElementById('rng-r2-d1');
    var rngN2 = document.getElementById('rng-r2-n2');
    var rngD2 = document.getElementById('rng-r2-d2');
    var val1 = document.getElementById('val-r2-f1');
    var val2 = document.getElementById('val-r2-f2');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var n1 = parseInt(rngN1.value, 10), d1 = parseInt(rngD1.value, 10);
      var n2 = parseInt(rngN2.value, 10), d2 = parseInt(rngD2.value, 10);
      val1.innerHTML = f(n1, d1);
      val2.innerHTML = f(n2, d2);

      var rn, rd;
      if (op === 'mul') {
        rn = n1 * n2; rd = d1 * d2;
      } else {
        rn = n1 * d2; rd = d1 * n2;
      }
      var g = mdc(rn, rd) || 1;
      var sn = rn / g, sd = rd / g;

      elTel1.innerHTML = op === 'mul'
        ? ('<strong>Multiplicação direta:</strong> ' + f(n1 + ' · ' + n2, d1 + ' · ' + d2) + ' = ' + f(rn, rd))
        : ('<strong>Multiplicar pelo inverso:</strong> ' + f(n1, d1) + ' · ' + f(d2, n2) + ' = ' + f(rn, rd));
      elTel2.innerHTML = '<strong>Forma irredutível:</strong> <strong style="color:#16a34a;">' + (sd === 1 ? sn : f(sn, sd)) + '</strong>';
      elTel3.innerHTML = '<strong>Decimal equivalente:</strong> ' + (sn / sd).toFixed(3).replace('.', ',');

      var h = '';
      for (var gx = 20; gx <= 420; gx += 20) h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      for (var gy = 20; gy <= 275; gy += 25) h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';

      h += '<rect x="34" y="14" width="372" height="58" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
      h += svgFrac(118, 43, n1, d1, { size: 15, color: '#1e3a8a' });
      h += '<text x="164" y="49" text-anchor="middle" font-size="20" font-weight="800" fill="#1e3a8a">' + (op === 'mul' ? '·' : '÷') + '</text>';
      h += svgFrac(210, 43, n2, d2, { size: 15, color: '#1e3a8a' });
      h += '<text x="258" y="49" text-anchor="middle" font-size="20" font-weight="800" fill="#1e3a8a">=</text>';
      if (sd === 1) {
        h += '<text x="316" y="50" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="800" fill="#15803d">' + sn + '</text>';
      } else {
        h += svgFrac(316, 43, sn, sd, { size: 16, color: '#15803d' });
      }

      if (op === 'mul') {
        var x0 = 90, y0 = 84, W = 260, H = 160;
        var cw = W / d1, ch = H / d2;
        for (var r = 0; r < d2; r++) {
          for (var c = 0; c < d1; c++) {
            var in1 = c < n1, in2 = r < n2;
            var fill = (in1 && in2) ? '#22c55e' : (in1 ? '#bfdbfe' : (in2 ? '#e9d5ff' : '#ffffff'));
            h += '<rect x="' + (x0 + c * cw) + '" y="' + (y0 + r * ch) + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#475569" stroke-width="1.2"/>';
          }
        }
        h += '<text x="220" y="268" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">Sobreposição verde: ' + rn + ' de ' + rd + ' partes</text>';
      } else {
        h += '<rect x="38" y="96" width="110" height="88" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
        h += '<text x="93" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">MANTÉM A 1ª</text>';
        h += svgFrac(93, 152, n1, d1, { size: 18, color: '#1d4ed8' });

        h += '<text x="166" y="152" text-anchor="middle" font-size="24" font-weight="800" fill="#16a34a">·</text>';

        h += '<rect x="184" y="96" width="110" height="88" rx="12" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>';
        h += '<text x="239" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">INVERTE A 2ª</text>';
        h += svgFrac(239, 152, d2, n2, { size: 18, color: '#6d28d9' });

        h += '<text x="311" y="152" text-anchor="middle" font-size="24" font-weight="800" fill="#334155">=</text>';

        h += '<rect x="328" y="96" width="84" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>';
        h += '<text x="370" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">RESULTADO</text>';
        if (sd === 1) {
          h += '<text x="370" y="158" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="800" fill="#15803d">' + sn + '</text>';
        } else {
          h += svgFrac(370, 152, sn, sd, { size: 18, color: '#15803d' });
        }

        h += '<text x="220" y="224" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">Dividir por uma fração equivale a multiplicar pelo seu inverso!</text>';
      }
      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-cena-r2').forEach(function (btn) {
      btn.addEventListener('click', function () {
        op = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-cena-r2').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        desenhar();
      });
    });

    [rngN1, rngD1, rngN2, rngD2].forEach(function (el) { el.addEventListener('input', desenhar); });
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-racionais2', titulo: 'Desafio: Multiplicação e Divisão em ℚ', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
