/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Números Racionais (I) — 3 Modos Visuais
   reta (Mód. 26–27) • mmc (Mód. 28–29) • setores (Mód. 30)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Qual fração corresponde ao número decimal <strong>−0,75</strong> na forma irredutível?', opcoes: ['−3/4', '−7/5', '−3/5', '−75/10'], correta: 0, explicacao: '−0,75 = −75/100 = −3/4.' },
      { enunciado: 'Calcule <strong>2/5 + 1/5</strong>:', opcoes: ['3/5', '3/10', '2/25', '1/5'], correta: 0, explicacao: 'Denominadores iguais: soma os numeradores e conserva o denominador (3/5).' },
      { enunciado: 'Calcule <strong>1/2 + 1/3</strong>:', opcoes: ['5/6', '2/5', '1/6', '2/6'], correta: 0, explicacao: 'MMC(2, 3) = 6 ⇒ 3/6 + 2/6 = 5/6.' },
      { enunciado: 'Qual número racional está localizado exatamente entre <strong>−1</strong> e <strong>0</strong>?', opcoes: ['−0,5', '+0,5', '−1,5', '−2'], correta: 0, explicacao: '−0,5 = −1/2 fica exatamente no ponto médio entre −1 e 0.' }
    ],
    nivel2: [
      { enunciado: 'Calcule <strong>−3/4 + 1/2</strong>:', opcoes: ['−1/4', '+1/4', '−2/6', '−5/4'], correta: 0, explicacao: '−3/4 + 2/4 = −1/4.' },
      { enunciado: 'Calcule <strong>5/6 − 1/4</strong>:', opcoes: ['7/12', '4/2', '1/3', '13/12'], correta: 0, explicacao: 'MMC(6, 4) = 12 ⇒ 10/12 − 3/12 = 7/12.' },
      { enunciado: 'Qual comparação é verdadeira?', opcoes: ['−1/4 > −3/4', '−1/2 < −5/4', '2/3 < 1/2', '−0,2 < −0,8'], correta: 0, explicacao: 'Na reta numérica, −0,25 está à direita de −0,75.' },
      { enunciado: 'Um tanque tinha <strong>5/6</strong> de água e foram gastos <strong>1/3</strong>. Qual fração restou?', opcoes: ['1/2', '4/3', '2/3', '1/6'], correta: 0, explicacao: '5/6 − 2/6 = 3/6 = 1/2.' }
    ],
    nivel3: [
      { enunciado: 'Calcule <strong>(−2/3) − (−5/6)</strong>:', opcoes: ['+1/6', '−3/2', '−1/6', '+7/6'], correta: 0, explicacao: '−4/6 + 5/6 = +1/6.' },
      { enunciado: 'Ana gastou <strong>1/4</strong> da mesada em livros e <strong>2/5</strong> em um jogo. Que fração da mesada sobrou?', opcoes: ['7/20', '13/20', '3/9', '9/20'], correta: 0, explicacao: 'Gasto: 5/20 + 8/20 = 13/20. Sobrou: 1 − 13/20 = 7/20.' }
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
      val1.textContent = n1 + '/' + d1;
      val2.textContent = n2 + '/' + d2;

      var h = '';
      if (modoCena === 'reta') {
        // Comparador de 2 frações na reta numérica + barras decimais (Mód. 26-27)
        var v1 = n1 / d1, v2 = n2 / d2;
        var cmp = v1 < v2 ? '<' : (v1 > v2 ? '>' : '=');
        elTel1.innerHTML = '<strong>Fração 1:</strong> ' + n1 + '/' + d1 + ' = ' + v1.toFixed(3).replace('.', ',');
        elTel2.innerHTML = '<strong>Fração 2:</strong> ' + n2 + '/' + d2 + ' = ' + v2.toFixed(3).replace('.', ',');
        elTel3.innerHTML = '<strong>Comparação em ℚ:</strong> <strong style="color:#1d4ed8;">' + n1 + '/' + d1 + ' ' + cmp + ' ' + n2 + '/' + d2 + '</strong>';

        h += '<rect x="18" y="18" width="404" height="106" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">CONVERSÃO FRAÇÃO ↔ DECIMAL</text>';
        h += '<rect x="38" y="56" width="165" height="52" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>';
        h += '<text x="120" y="78" text-anchor="middle" font-size="15" font-weight="800" fill="#1d4ed8">' + n1 + '/' + d1 + '</text>';
        h += '<text x="120" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">= ' + v1.toFixed(2).replace('.', ',') + '</text>';
        h += '<text x="220" y="88" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">' + cmp + '</text>';
        h += '<rect x="237" y="56" width="165" height="52" rx="10" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.8"/>';
        h += '<text x="320" y="78" text-anchor="middle" font-size="15" font-weight="800" fill="#6d28d9">' + n2 + '/' + d2 + '</text>';
        h += '<text x="320" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">= ' + v2.toFixed(2).replace('.', ',') + '</text>';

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
        h += '<text x="' + p1 + '" y="' + (yA - 16) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">' + n1 + '/' + d1 + '</text>';
        h += '<circle cx="' + p2 + '" cy="' + yA + '" r="7" fill="#7c3aed" stroke="#fff" stroke-width="2"/>';
        h += '<text x="' + p2 + '" y="' + (yA + 42) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">' + n2 + '/' + d2 + '</text>';
      } else if (modoCena === 'setores') {
        // Gráfico de setores: Complemento para o inteiro (1 - (f1 + f2)) (Mód. 30)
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
        // Adição e Subtração via MMC (Mód. 28-29)
        var mmc = (d1 * d2) / mdc(d1, d2);
        var e1 = n1 * (mmc / d1), e2 = n2 * (mmc / d2);
        var numR = op === '+' ? (e1 + e2) : (e1 - e2);
        var g = mdc(numR, mmc) || 1;
        var sn = numR / g, sd = mmc / g;
        var dec = (sn / sd).toFixed(3).replace('.', ',');

        elTel1.innerHTML = '<strong>MMC(' + d1 + ', ' + d2 + ') = ' + mmc + ':</strong> ' + e1 + '/' + mmc + ' ' + op + ' ' + e2 + '/' + mmc;
        elTel2.innerHTML = '<strong>Resultado irredutível:</strong> <strong style="color:#16a34a;">' + (sd === 1 ? sn : (sn + '/' + sd)) + '</strong>';
        elTel3.innerHTML = '<strong>Forma decimal aproximada:</strong> ' + dec;

        h += '<rect x="30" y="24" width="380" height="54" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
        h += '<text x="220" y="57" text-anchor="middle" font-size="18" font-weight="800" fill="#1e3a8a">(' + n1 + '/' + d1 + ') ' + op + ' (' + n2 + '/' + d2 + ') = ' + (sd === 1 ? sn : (sn + '/' + sd)) + '</text>';
        h += '<rect x="44" y="94" width="352" height="44" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>';
        h += '<text x="220" y="121" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">Frações equivalentes: (' + e1 + '/' + mmc + ') ' + op + ' (' + e2 + '/' + mmc + ') = ' + numR + '/' + mmc + '</text>';

        var x0m = 220, yAxis = 210, step = 62;
        h += '<line x1="24" y1="' + yAxis + '" x2="416" y2="' + yAxis + '" stroke="#0f172a" stroke-width="2.2"/>';
        for (var j = -3; j <= 3; j++) {
          var pxm = x0m + j * step;
          h += '<line x1="' + pxm + '" y1="' + (yAxis - 8) + '" x2="' + pxm + '" y2="' + (yAxis + 8) + '" stroke="' + (j === 0 ? '#dc2626' : '#334155') + '" stroke-width="1.6"/>';
          h += '<text x="' + pxm + '" y="' + (yAxis + 24) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">' + (j < 0 ? '−' + Math.abs(j) : j) + '</text>';
        }
        var rx = x0m + Math.max(-3, Math.min(3, sn / sd)) * step;
        h += '<circle cx="' + rx + '" cy="' + yAxis + '" r="7.5" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
        h += '<text x="' + rx + '" y="' + (yAxis - 15) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">' + (sd === 1 ? sn : (sn + '/' + sd)) + '</text>';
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
