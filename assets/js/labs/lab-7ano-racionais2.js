/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Multiplicação e Divisão de Racionais
   Livro 2 • Diversidade em foco • Matemática • Cap. 7 (Mód. 31–35)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Calcule <strong>(2/3) · (3/5)</strong> na forma irredutível:', opcoes: ['2/5', '6/8', '5/8', '6/15 sem simplificar'], correta: 0, explicacao: 'Cancelando o fator 3 em cima e embaixo, sobra 2/5.' },
      { enunciado: 'Qual é o número <strong>inverso</strong> de <strong>−4/7</strong>?', opcoes: ['−7/4', '+7/4', '+4/7', '−4/7'], correta: 0, explicacao: 'O inverso troca numerador e denominador mantendo o sinal: (−4/7)·(−7/4) = +1.' },
      { enunciado: 'Calcule <strong>(3/4) ÷ (1/2)</strong>:', opcoes: ['3/2', '3/8', '2/3', '4/6'], correta: 0, explicacao: 'Mantém a primeira e multiplica pelo inverso da segunda: (3/4)·(2/1) = 6/4 = 3/2.' },
      { enunciado: 'Quanto vale <strong>(−2/5) · (−5/2)</strong>?', opcoes: ['+1', '−1', '+4/25', '0'], correta: 0, explicacao: 'Um número racional multiplicado pelo seu inverso sempre resulta em +1.' }
    ],
    nivel2: [
      { enunciado: 'Calcule <strong>(−4/9) · (+3/8)</strong> simplificado:', opcoes: ['−1/6', '+1/6', '−12/72', '−7/17'], correta: 0, explicacao: 'Simplificando 4 com 8 (→ 1/2) e 3 com 9 (→ 1/3): −1/6.' },
      { enunciado: 'Calcule <strong>(−5/6) ÷ (+10/3)</strong>:', opcoes: ['−1/4', '+1/4', '−50/18', '−4'], correta: 0, explicacao: '(−5/6)·(3/10) = −15/60 = −1/4.' },
      { enunciado: 'Quantos copos de <strong>1/4 de litro</strong> podemos encher com uma jarra de <strong>3/2 litro</strong>?', opcoes: ['6 copos', '3 copos', '8 copos', '4 copos'], correta: 0, explicacao: '(3/2) ÷ (1/4) = (3/2)·4 = 6 copos.' },
      { enunciado: 'Qual é o resultado de <strong>(−3/5) ÷ (−9/10)</strong>?', opcoes: ['+2/3', '−2/3', '+27/50', '+3/2'], correta: 0, explicacao: '(−3/5)·(−10/9) = +30/45 = +2/3.' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>x = −2/3</strong> e <strong>y = 4/5</strong>, quanto vale <strong>x ÷ y</strong>?', opcoes: ['−5/6', '−8/15', '+5/6', '−6/5'], correta: 0, explicacao: '(−2/3)·(5/4) = −10/12 = −5/6.' },
      { enunciado: 'Uma receita pede <strong>3/4 de xícara</strong> de açúcar. Para fazer <strong>2/3 da receita</strong>, quantas xícaras devo usar?', opcoes: ['1/2 xícara', '5/7 xícara', '9/8 xícara', '1/4 xícara'], correta: 0, explicacao: '(2/3)·(3/4) = 6/12 = 1/2 xícara.' }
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
      val1.textContent = n1 + '/' + d1;
      val2.textContent = n2 + '/' + d2;

      var rn, rd;
      if (op === 'mul') {
        rn = n1 * n2; rd = d1 * d2;
      } else {
        rn = n1 * d2; rd = d1 * n2;
      }
      var g = mdc(rn, rd) || 1;
      var sn = rn / g, sd = rd / g;

      elTel1.innerHTML = op === 'mul'
        ? ('<strong>Multiplicação direta:</strong> (' + n1 + ' · ' + n2 + ') / (' + d1 + ' · ' + d2 + ') = ' + rn + '/' + rd)
        : ('<strong>Multiplicar pelo inverso:</strong> (' + n1 + '/' + d1 + ') · (' + d2 + '/' + n2 + ') = ' + rn + '/' + rd);
      elTel2.innerHTML = '<strong>Forma irredutível:</strong> <strong style="color:#16a34a;">' + (sd === 1 ? sn : (sn + '/' + sd)) + '</strong>';
      elTel3.innerHTML = '<strong>Decimal equivalente:</strong> ' + (sn / sd).toFixed(3).replace('.', ',');

      var h = '';
      for (var gx = 20; gx <= 420; gx += 20) h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      for (var gy = 20; gy <= 275; gy += 25) h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';

      h += '<rect x="34" y="20" width="372" height="44" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
      h += '<text x="220" y="47" text-anchor="middle" font-size="16.5" font-weight="800" fill="#1e3a8a">(' + n1 + '/' + d1 + ') ' + (op === 'mul' ? '·' : '÷') + ' (' + n2 + '/' + d2 + ') = ' + (sd === 1 ? sn : (sn + '/' + sd)) + '</text>';

      if (op === 'mul') {
        // Modelo de área (retângulo d1 colunas x d2 linhas)
        var x0 = 90, y0 = 84, W = 260, H = 165;
        var cw = W / d1, ch = H / d2;
        for (var r = 0; r < d2; r++) {
          for (var c = 0; c < d1; c++) {
            var in1 = c < n1, in2 = r < n2;
            var fill = (in1 && in2) ? '#22c55e' : (in1 ? '#bfdbfe' : (in2 ? '#e9d5ff' : '#ffffff'));
            h += '<rect x="' + (x0 + c * cw) + '" y="' + (y0 + r * ch) + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#475569" stroke-width="1.2"/>';
          }
        }
        h += '<text x="220" y="270" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">Sobreposição verde: ' + rn + ' de ' + rd + ' partes = ' + (sd === 1 ? sn : (sn + '/' + sd)) + '</text>';
      } else {
        // Fluxo visual da inversão
        h += '<rect x="38" y="96" width="110" height="78" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
        h += '<text x="93" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">MANTÉM A 1ª</text>';
        h += '<text x="93" y="156" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">' + n1 + '/' + d1 + '</text>';

        h += '<text x="166" y="142" text-anchor="middle" font-size="24" font-weight="800" fill="#16a34a">·</text>';

        h += '<rect x="184" y="96" width="110" height="78" rx="12" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>';
        h += '<text x="239" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">INVERTE A 2ª</text>';
        h += '<text x="239" y="156" text-anchor="middle" font-size="22" font-weight="800" fill="#6d28d9">' + d2 + '/' + n2 + '</text>';

        h += '<text x="311" y="142" text-anchor="middle" font-size="24" font-weight="800" fill="#334155">=</text>';

        h += '<rect x="328" y="96" width="84" height="78" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>';
        h += '<text x="370" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">RESULTADO</text>';
        h += '<text x="370" y="156" text-anchor="middle" font-size="20" font-weight="800" fill="#15803d">' + (sd === 1 ? sn : (sn + '/' + sd)) + '</text>';

        h += '<text x="220" y="216" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">Dividir por ' + n2 + '/' + d2 + ' equivale a multiplicar pelo inverso ' + d2 + '/' + n2 + '.</text>';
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
