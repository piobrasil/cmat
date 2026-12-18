/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Números Racionais (I) — 3 Modos Visuais
   reta (Mód. 26–27) • mmc (Mód. 28–29) • setores (Mód. 30)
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
    var fs = opts.size || 14;
    var cor = opts.color || '#1e3a8a';
    var nStr = String(num);
    var sinal = '';
    if (nStr.charAt(0) === '-' || nStr.charAt(0) === '−') {
      sinal = '−';
      nStr = nStr.slice(1);
    }
    var dStr = String(den);
    var w = Math.max(nStr.length, dStr.length) * (fs * 0.62) + 8;
    var xF = sinal ? cx + fs * 0.34 : cx;
    var out = '';
    if (sinal) {
      out += '<text x="' + (xF - w / 2 - fs * 0.38) + '" y="' + (cy + fs * 0.32) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">−</text>';
    }
    out += '<text x="' + xF + '" y="' + (cy - 4) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + nStr + '</text>';
    out += '<line x1="' + (xF - w / 2) + '" y1="' + cy + '" x2="' + (xF + w / 2) + '" y2="' + cy + '" stroke="' + cor + '" stroke-width="1.6"/>';
    out += '<text x="' + xF + '" y="' + (cy + fs * 0.92) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + dStr + '</text>';
    return out;
  }

  var BANCO = {
    nivel1: [
      { enunciado: 'Qual fração corresponde ao número decimal <strong>−0,75</strong> na forma irredutível?', opcoes: [f('−3', 4), f('−7', 5), f('−3', 5), f('−75', 10)], correta: 0, explicacao: '−0,75 = ' + f('−75', 100) + ' = ' + f('−3', 4) + '.' },
      { enunciado: 'Calcule <strong>' + f(2, 5) + ' + ' + f(1, 5) + '</strong>:', opcoes: [f(3, 5), f(3, 10), f(2, 25), f(1, 5)], correta: 0, explicacao: 'Denominadores iguais: soma os numeradores e conserva o denominador (' + f(3, 5) + ').' },
      { enunciado: 'Calcule <strong>' + f(1, 2) + ' + ' + f(1, 3) + '</strong>:', opcoes: [f(5, 6), f(2, 5), f(1, 6), f(2, 6)], correta: 0, explicacao: 'MMC(2, 3) = 6 ⇒ ' + f(3, 6) + ' + ' + f(2, 6) + ' = ' + f(5, 6) + '.' },
      { enunciado: 'Qual número racional está localizado exatamente entre <strong>−1</strong> e <strong>0</strong>?', opcoes: ['−0,5', '+0,5', '−1,5', '−2'], correta: 0, explicacao: '−0,5 = ' + f('−1', 2) + ' fica exatamente no ponto médio entre −1 e 0.' }
    ],
    nivel2: [
      { enunciado: 'Calcule <strong>' + f('−3', 4) + ' + ' + f(1, 2) + '</strong>:', opcoes: [f('−1', 4), f('+1', 4), f('−2', 6), f('−5', 4)], correta: 0, explicacao: f('−3', 4) + ' + ' + f(2, 4) + ' = ' + f('−1', 4) + '.' },
      { enunciado: 'Calcule <strong>' + f(5, 6) + ' − ' + f(1, 4) + '</strong>:', opcoes: [f(7, 12), f(4, 2), f(1, 3), f(13, 12)], correta: 0, explicacao: 'MMC(6, 4) = 12 ⇒ ' + f(10, 12) + ' − ' + f(3, 12) + ' = ' + f(7, 12) + '.' },
      { enunciado: 'Qual comparação é verdadeira?', opcoes: [f('−1', 4) + ' &gt; ' + f('−3', 4), f('−1', 2) + ' &lt; ' + f('−5', 4), f(2, 3) + ' &lt; ' + f(1, 2), '−0,2 &lt; −0,8'], correta: 0, explicacao: 'Na reta numérica, −0,25 está à direita de −0,75.' },
      { enunciado: 'Um tanque tinha <strong>' + f(5, 6) + '</strong> de água e foram gastos <strong>' + f(1, 3) + '</strong>. Qual fração restou?', opcoes: [f(1, 2), f(4, 3), f(2, 3), f(1, 6)], correta: 0, explicacao: f(5, 6) + ' − ' + f(2, 6) + ' = ' + f(3, 6) + ' = ' + f(1, 2) + '.' }
    ],
    nivel3: [
      { enunciado: 'Calcule <strong>(' + f('−2', 3) + ') − (' + f('−5', 6) + ')</strong>:', opcoes: [f('+1', 6), f('−3', 2), f('−1', 6), f('+7', 6)], correta: 0, explicacao: f('−4', 6) + ' + ' + f(5, 6) + ' = ' + f('+1', 6) + '.' },
      { enunciado: 'Ana gastou <strong>' + f(1, 4) + '</strong> da mesada em livros e <strong>' + f(2, 5) + '</strong> em um jogo. Que fração da mesada sobrou?', opcoes: [f(7, 20), f(13, 20), f(3, 9), f(9, 20)], correta: 0, explicacao: 'Gasto: ' + f(5, 20) + ' + ' + f(8, 20) + ' = ' + f(13, 20) + '. Sobrou: 1 − ' + f(13, 20) + ' = ' + f(7, 20) + '.' }
    ]
  };

  function mdc(a, b) { a = Math.abs(a); b = Math.abs(b); return b === 0 ? a : mdc(b, a % b); }

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modoCena = svg.getAttribute('data-op-inicial') || 'mmc';
    var rngN1 = document.getElementById('rng-r1-n1');
    var rngD1 = document.getElementById('rng-r1-d1');
    var rngN2 = document.getElementById('rng-r1-n2');
    var rngD2 = document.getElementById('rng-r1-d2');
    var val1 = document.getElementById('val-r1-f1');
    var val2 = document.getElementById('val-r1-f2');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');
    var op = '+';

    function arcPath(cx, cy, r, a0, a1) {
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var large = (a1 - a0) > Math.PI ? 1 : 0;
      return 'M ' + cx + ' ' + cy + ' L ' + x0 + ' ' + y0 + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1 + ' ' + y1 + ' Z';
    }

    function desenhar() {
      var n1 = parseInt(rngN1.value, 10), d1 = parseInt(rngD1.value, 10);
      var n2 = parseInt(rngN2.value, 10), d2 = parseInt(rngD2.value, 10);
      val1.innerHTML = f(n1, d1);
      val2.innerHTML = f(n2, d2);

      var h = '';
      if (modoCena === 'reta') {
        var v1 = n1 / d1, v2 = n2 / d2;
        var cmp = v1 < v2 ? '<' : (v1 > v2 ? '>' : '=');
        var cmpHtml = v1 < v2 ? '&lt;' : (v1 > v2 ? '&gt;' : '=');
        elTel1.innerHTML = '<strong>Fração 1:</strong> ' + f(n1, d1) + ' = ' + v1.toFixed(3).replace('.', ',').replace('-', '−');
        elTel2.innerHTML = '<strong>Fração 2:</strong> ' + f(n2, d2) + ' = ' + v2.toFixed(3).replace('.', ',').replace('-', '−');
        elTel3.innerHTML = '<strong>Comparação em ℚ:</strong> <strong style="color:#1d4ed8;">' + f(n1, d1) + ' ' + cmpHtml + ' ' + f(n2, d2) + '</strong>';

        h += '<rect x="18" y="16" width="404" height="114" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">CONVERSÃO FRAÇÃO ↔ DECIMAL</text>';
        h += '<rect x="34" y="48" width="166" height="72" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>';
        h += svgFrac(82, 84, n1, d1, { size: 15, color: '#1d4ed8' });
        h += '<text x="150" y="89" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e40af">= ' + v1.toFixed(2).replace('.', ',').replace('-', '−') + '</text>';
        h += '<text x="220" y="92" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">' + cmp + '</text>';
        h += '<rect x="240" y="48" width="166" height="72" rx="10" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.8"/>';
        h += svgFrac(288, 84, n2, d2, { size: 15, color: '#6d28d9' });
        h += '<text x="356" y="89" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5b21b6">= ' + v2.toFixed(2).replace('.', ',').replace('-', '−') + '</text>';

        var x0 = 220, yA = 206, st = 64;
        h += '<line x1="22" y1="' + yA + '" x2="418" y2="' + yA + '" stroke="#0f172a" stroke-width="2.2"/>';
        for (var i = -3; i <= 3; i++) {
          var px = x0 + i * st;
          h += '<line x1="' + px + '" y1="' + (yA - 7) + '" x2="' + px + '" y2="' + (yA + 7) + '" stroke="' + (i === 0 ? '#dc2626' : '#334155') + '" stroke-width="1.8"/>';
          h += '<text x="' + px + '" y="' + (yA + 23) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">' + (i < 0 ? '−' + Math.abs(i) : i) + '</text>';
        }
        var p1 = x0 + Math.max(-3, Math.min(3, v1)) * st;
        var p2 = x0 + Math.max(-3, Math.min(3, v2)) * st;
        h += '<circle cx="' + p1 + '" cy="' + yA + '" r="7" fill="#2563eb" stroke="#fff" stroke-width="2"/>';
        h += svgFrac(p1, yA - 32, n1, d1, { size: 12, color: '#1d4ed8' });
        h += '<circle cx="' + p2 + '" cy="' + yA + '" r="7" fill="#7c3aed" stroke="#fff" stroke-width="2"/>';
        h += svgFrac(p2, yA + 44, n2, d2, { size: 12, color: '#6d28d9' });
      } else if (modoCena === 'setores') {
        var p1 = Math.max(0.05, Math.min(0.45, Math.abs(n1) / d1 || 0.25));
        var p2 = Math.max(0.05, Math.min(0.45, Math.abs(n2) / d2 || 0.25));
        var rest = Math.max(0, 1 - p1 - p2);
        var cx = 138, cy = 152, R = 96;
        var a0 = -Math.PI / 2;
        var a1 = a0 + p1 * 2 * Math.PI;
        var a2 = a1 + p2 * 2 * Math.PI;
        var a3 = a0 + 2 * Math.PI;

        h += '<text x="220" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">PARTES DO TODO &amp; COMPLEMENTO PARA 1 INTEIRO</text>';
        h += '<path d="' + arcPath(cx, cy, R, a0, a1) + '" fill="#3b82f6" stroke="#fff" stroke-width="2"/>';
        h += '<path d="' + arcPath(cx, cy, R, a1, a2) + '" fill="#8b5cf6" stroke="#fff" stroke-width="2"/>';
        if (rest > 0.001) h += '<path d="' + arcPath(cx, cy, R, a2, a3) + '" fill="#22c55e" stroke="#fff" stroke-width="2"/>';

        h += '<rect x="256" y="68" width="164" height="168" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>';
        h += '<circle cx="274" cy="100" r="7" fill="#3b82f6"/><text x="288" y="104" font-size="12" font-weight="700" fill="#1e293b">Parte 1: ' + Math.round(p1 * 100) + '%</text>';
        h += '<circle cx="274" cy="140" r="7" fill="#8b5cf6"/><text x="288" y="144" font-size="12" font-weight="700" fill="#1e293b">Parte 2: ' + Math.round(p2 * 100) + '%</text>';
        h += '<circle cx="274" cy="180" r="7" fill="#22c55e"/><text x="288" y="184" font-size="12" font-weight="800" fill="#15803d">Restante: ' + Math.round(rest * 100) + '%</text>';
        h += '<text x="338" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Soma total = 100% (1)</text>';

        elTel1.innerHTML = '<strong>Gasto acumulado:</strong> ' + Math.round((p1 + p2) * 100) + '% do inteiro';
        elTel2.innerHTML = '<strong>Complemento restante (1 − soma):</strong> <strong style="color:#16a34a;">' + Math.round(rest * 100) + '%</strong>';
        elTel3.innerHTML = '<strong>Regra:</strong> O inteiro completo equivale sempre à fração unitária 1.';
      } else {
        var mmc = (d1 * d2) / mdc(d1, d2);
        var e1 = n1 * (mmc / d1), e2 = n2 * (mmc / d2);
        var numR = op === '+' ? (e1 + e2) : (e1 - e2);
        var g = mdc(numR, mmc) || 1;
        var sn = numR / g, sd = mmc / g;
        var dec = (sn / sd).toFixed(3).replace('.', ',').replace('-', '−');
        var opSym = op === '+' ? '+' : '−';

        elTel1.innerHTML = '<strong>MMC(' + d1 + ', ' + d2 + ') = ' + mmc + ':</strong> ' + f(e1, mmc) + ' ' + opSym + ' ' + f(e2, mmc);
        elTel2.innerHTML = '<strong>Resultado irredutível:</strong> <strong style="color:#16a34a;">' + (sd === 1 ? String(sn).replace('-', '−') : f(sn, sd)) + '</strong>';
        elTel3.innerHTML = '<strong>Forma decimal aproximada:</strong> ' + dec;

        h += '<rect x="26" y="16" width="388" height="62" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
        h += svgFrac(112, 47, n1, d1, { size: 15, color: '#1e3a8a' });
        h += '<text x="158" y="53" text-anchor="middle" font-size="19" font-weight="800" fill="#1e3a8a">' + opSym + '</text>';
        h += svgFrac(204, 47, n2, d2, { size: 15, color: '#1e3a8a' });
        h += '<text x="252" y="53" text-anchor="middle" font-size="19" font-weight="800" fill="#1e3a8a">=</text>';
        if (sd === 1) {
          h += '<text x="312" y="54" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="800" fill="#15803d">' + String(sn).replace('-', '−') + '</text>';
        } else {
          h += svgFrac(312, 47, sn, sd, { size: 16, color: '#15803d' });
        }

        h += '<rect x="38" y="88" width="364" height="58" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>';
        h += '<text x="52" y="121" font-size="11" font-weight="800" fill="#475569">MMC = ' + mmc + ':</text>';
        h += svgFrac(164, 117, e1, mmc, { size: 13.5, color: '#334155' });
        h += '<text x="206" y="122" text-anchor="middle" font-size="16" font-weight="800" fill="#334155">' + opSym + '</text>';
        h += svgFrac(248, 117, e2, mmc, { size: 13.5, color: '#334155' });
        h += '<text x="292" y="122" text-anchor="middle" font-size="16" font-weight="800" fill="#334155">=</text>';
        h += svgFrac(342, 117, numR, mmc, { size: 13.5, color: '#15803d' });

        var x0m = 220, yAxis = 216, step = 62;
        h += '<line x1="24" y1="' + yAxis + '" x2="416" y2="' + yAxis + '" stroke="#0f172a" stroke-width="2.2"/>';
        for (var j = -3; j <= 3; j++) {
          var pxm = x0m + j * step;
          h += '<line x1="' + pxm + '" y1="' + (yAxis - 8) + '" x2="' + pxm + '" y2="' + (yAxis + 8) + '" stroke="' + (j === 0 ? '#dc2626' : '#334155') + '" stroke-width="1.6"/>';
          h += '<text x="' + pxm + '" y="' + (yAxis + 24) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">' + (j < 0 ? '−' + Math.abs(j) : j) + '</text>';
        }
        var rx = x0m + Math.max(-3, Math.min(3, sn / sd)) * step;
        h += '<circle cx="' + rx + '" cy="' + yAxis + '" r="7.5" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
        if (sd === 1) {
          h += '<text x="' + rx + '" y="' + (yAxis - 15) + '" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="800" fill="#15803d">' + String(sn).replace('-', '−') + '</text>';
        } else {
          h += svgFrac(rx, yAxis - 30, sn, sd, { size: 12, color: '#15803d' });
        }
      }

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-cena-r1').forEach(function (btn) {
      btn.addEventListener('click', function () {
        op = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-cena-r1').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-racionais1-' + modoCena, titulo: 'Desafio: Números Racionais (I)', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
