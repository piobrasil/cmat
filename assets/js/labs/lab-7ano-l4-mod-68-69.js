/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Igualdade e equação
   Módulo dedicado (livro-4/mod-68-69.html) • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  function f(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function svgFrac(cx, cy, num, den, fs, cor) {
    var w = Math.max(String(num).length, String(den).length) * (fs * 0.65) + 10;
    return '<text x="' + cx + '" y="' + (cy - 3) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + num + '</text>' +
      '<line x1="' + (cx - w / 2) + '" y1="' + cy + '" x2="' + (cx + w / 2) + '" y2="' + cy + '" stroke="' + cor + '" stroke-width="1.6"/>' +
      '<text x="' + cx + '" y="' + (cy + fs * 0.92) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + den + '</text>';
  }
  var BANCO = {
    nivel1: [
      { enunciado: 'Resolva a equação <strong>3x − 7 = 14</strong>:', opcoes: ['x = 7', 'x = 3', 'x = 21', 'x = −7'], correta: 0, explicacao: '3x = 21 ⇒ x = 7.' },
      { enunciado: 'Qual é a raiz da equação <strong>5x + 10 = 0</strong>?', opcoes: ['x = −2', 'x = +2', 'x = −10', 'x = 5'], correta: 0, explicacao: '5x = −10 ⇒ x = −2.' },
      { enunciado: 'A área de um retângulo de lados <strong>x</strong> e <strong>6</strong> é 42. Quanto vale x?', opcoes: ['7', '36', '6', '8'], correta: 0, explicacao: '6x = 42 ⇒ x = 7.' },
      { enunciado: 'Na equação <strong>' + f('x', 4) + ' = 9</strong>, qual é o valor de x?', opcoes: ['36', '13', '5', '2,25'], correta: 0, explicacao: 'Multiplicando ambos os lados por 4: x = 36.' },
      { enunciado: 'Em uma balança equilibrada há <strong>x + 5</strong> de um lado e <strong>13</strong> do outro. Qual é o valor de <strong>x</strong>?', opcoes: ['8', '18', '7', '9'], correta: 0, explicacao: 'Subtraindo 5 dos dois lados: x + 5 − 5 = 13 − 5 ⇒ x = 8.' }
    ],
    nivel2: [
      { enunciado: 'Resolva <strong>4x − 5 = 2x + 11</strong>:', opcoes: ['x = 8', 'x = 3', 'x = 6', 'x = 16'], correta: 0, explicacao: '2x = 16 ⇒ x = 8.' },
      { enunciado: 'Resolva a equação fracionária <strong>' + f('x', 2) + ' + ' + f('x', 3) + ' = 10</strong>:', opcoes: ['x = 12', 'x = 6', 'x = 20', 'x = 15'], correta: 0, explicacao: 'MMC(2, 3) = 6 ⇒ 3x + 2x = 60 ⇒ 5x = 60 ⇒ x = 12.' },
      { enunciado: 'O dobro de um número somado com 9 resulta em 35. Que número é esse?', opcoes: ['13', '22', '17', '26'], correta: 0, explicacao: '2x + 9 = 35 ⇒ 2x = 26 ⇒ x = 13.' },
      { enunciado: 'Resolva <strong>3(x − 2) = 2x + 5</strong>:', opcoes: ['x = 11', 'x = 7', 'x = 1', 'x = 13'], correta: 0, explicacao: '3x − 6 = 2x + 5 ⇒ x = 11.' },
      { enunciado: 'Qual princípio de equivalência transforma <strong>x − 9 = 15</strong> em <strong>x = 24</strong>?', opcoes: ['Aditivo (somar 9 aos dois membros)', 'Multiplicativo (dividir por 9)', 'Aditivo (subtrair 9 dos dois membros)', 'Multiplicativo (multiplicar por 9)'], correta: 0, explicacao: 'Somar o mesmo número (9) aos dois membros preserva a igualdade: x − 9 + 9 = 15 + 9 ⇒ x = 24.' }
    ],
    nivel3: [
      { enunciado: 'A soma de três inteiros consecutivos é <strong>54</strong>. Qual é o maior deles?', opcoes: ['19', '18', '17', '20'], correta: 0, explicacao: '(x−1)+x+(x+1) = 54 ⇒ 3x = 54 ⇒ x = 18; o maior é 19.' },
      { enunciado: 'Resolva <strong>' + f('x + 1', 2) + ' − ' + f('x − 2', 3) + ' = 3</strong>:', opcoes: ['x = 11', 'x = 7', 'x = 5', 'x = 13'], correta: 0, explicacao: '3(x + 1) − 2(x − 2) = 18 ⇒ 3x + 3 − 2x + 4 = 18 ⇒ x = 11.' },
      { enunciado: 'Para que valor de <strong>k</strong> a igualdade <strong>2x + k = 15</strong> tem como raiz <strong>x = 4</strong>?', opcoes: ['k = 7', 'k = 11', 'k = 5', 'k = 8'], correta: 0, explicacao: 'Substituindo x = 4: 2 · 4 + k = 15 ⇒ 8 + k = 15 ⇒ k = 7.' },
      { enunciado: 'Em uma igualdade, <strong>3x + 4</strong> equivale a <strong>5x − 8</strong>. Qual é o valor da expressão <strong>2x + 1</strong>?', opcoes: ['13', '6', '12', '15'], correta: 0, explicacao: '3x + 4 = 5x − 8 ⇒ 12 = 2x ⇒ x = 6. Logo, 2x + 1 = 2 · 6 + 1 = 13.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'eq1';
    var rngA = document.getElementById('rng-l4-a');
    var rngB = document.getElementById('rng-l4-b');
    var valA = document.getElementById('val-l4-a');
    var valB = document.getElementById('val-l4-b');
    var elTel1 = document.getElementById('tel-1'), elTel2 = document.getElementById('tel-2'), elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10);
      valA.textContent = String(a); valB.textContent = String(b);
      var h = '';

      if (modo === 'area_alg') {
        var x = Math.max(2, a), L = Math.max(2, b);
        var per = 2 * (x + L), area = x * L;
        elTel1.innerHTML = '<strong>Expressões algébricas:</strong> Perímetro = 2(x + ' + L + ') • Área = ' + L + 'x';
        elTel2.innerHTML = '<strong>Para x = ' + x + ':</strong> Perímetro = <strong style="color:#2563eb;">' + per + ' u</strong> • Área = <strong style="color:#16a34a;">' + area + ' u²</strong>';
        elTel3.innerHTML = '<strong>Volume (altura 2):</strong> V = 2·' + L + '·x = ' + (2 * area) + ' u³';

        var rw = Math.min(240, x * 24), rh = Math.min(150, L * 18);
        var sx = 220 - rw / 2, sy = 152 - rh / 2;
        h += '<rect x="' + sx + '" y="' + sy + '" width="' + rw + '" height="' + rh + '" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>';
        h += '<text x="220" y="' + (sy - 10) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">Base = x = ' + x + '</text>';
        h += '<text x="' + (sx - 10) + '" y="156" text-anchor="end" font-size="13" font-weight="800" fill="#6d28d9">h = ' + L + '</text>';
        h += '<text x="220" y="156" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d">A = ' + L + 'x = ' + area + '</text>';
      } else if (modo === 'frac_eq') {
        var d1 = Math.max(2, Math.min(5, a)), rhs = Math.max(2, b);
        var xSol = d1 * rhs;
        elTel1.innerHTML = '<strong>Equação com fração:</strong> ' + f('x', d1) + ' + 2 = ' + (rhs + 2);
        elTel2.innerHTML = '<strong>Passo 1 (subtrai 2):</strong> ' + f('x', d1) + ' = ' + rhs;
        elTel3.innerHTML = '<strong>Passo 2 (multiplica por ' + d1 + '):</strong> <strong style="color:#16a34a;">x = ' + xSol + '</strong>';

        h += '<rect x="34" y="24" width="372" height="68" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>';
        h += '<text x="50" y="40" font-size="9" font-weight="800" fill="#1e3a8a">EQUAÇÃO INICIAL</text>';
        h += svgFrac(160, 62, 'x', d1, 15, '#1e3a8a');
        h += '<text x="190" y="67" font-family="Georgia,serif" font-size="18" font-weight="800" fill="#1e3a8a">+  2  =  ' + (rhs + 2) + '</text>';

        h += '<rect x="34" y="104" width="372" height="68" rx="12" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.8"/>';
        h += '<text x="50" y="120" font-size="9" font-weight="800" fill="#5b21b6">ISOLAR O TERMO FRACIONÁRIO</text>';
        h += svgFrac(178, 142, 'x', d1, 15, '#5b21b6');
        h += '<text x="208" y="147" font-family="Georgia,serif" font-size="18" font-weight="800" fill="#5b21b6">=  ' + rhs + '</text>';

        h += '<rect x="34" y="184" width="372" height="68" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>';
        h += '<text x="50" y="200" font-size="9" font-weight="800" fill="#15803d">MULTIPLICAR PELO DENOMINADOR (' + d1 + ')</text>';
        h += '<text x="220" y="232" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="800" fill="#15803d">x  =  ' + d1 + ' · ' + rhs + '  =  ' + xSol + '</text>';
      } else {
        // Resolvedor passo a passo ax + b = a*4 + b
        var sol = 4, rhs2 = a * sol + b;
        elTel1.innerHTML = '<strong>Equação do 1º grau:</strong> ' + a + 'x + ' + b + ' = ' + rhs2;
        elTel2.innerHTML = '<strong>Isolando ' + a + 'x:</strong> ' + a + 'x = ' + rhs2 + ' − ' + b + ' = ' + (a * sol);
        elTel3.innerHTML = '<strong>Raiz da equação:</strong> <strong style="color:#16a34a;">x = ' + (a * sol) + ' ÷ ' + a + ' = ' + sol + '</strong>';

        var passos = [
          ['EQUAÇÃO ORIGINAL', a + 'x + ' + b + ' = ' + rhs2, '#eff6ff', '#2563eb', '#1e3a8a'],
          ['1º PRINCÍPIO ADITIVO (−' + b + ' nos dois lados)', a + 'x = ' + (a * sol), '#f3e8ff', '#7c3aed', '#5b21b6'],
          ['2º PRINCÍPIO MULTIPLICATIVO (÷' + a + ' nos dois lados)', 'x = ' + sol + '   (Prova: ' + a + '·' + sol + ' + ' + b + ' = ' + rhs2 + ' ✓)', '#dcfce7', '#16a34a', '#15803d']
        ];
        passos.forEach(function (s, i) {
          var y = 36 + i * 78;
          h += '<rect x="30" y="' + y + '" width="380" height="60" rx="12" fill="' + s[2] + '" stroke="' + s[3] + '" stroke-width="1.8"/>';
          h += '<text x="46" y="' + (y + 18) + '" font-size="9.5" font-weight="800" fill="' + s[4] + '">' + s[0] + '</text>';
          h += '<text x="220" y="' + (y + 44) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + s[4] + '">' + s[1] + '</text>';
        });
      }
      camada.innerHTML = h;
    }

    rngA.addEventListener('input', desenhar); rngB.addEventListener('input', desenhar);
    desenhar();
    document.querySelectorAll('.btn-lab-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-lab-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        document.getElementById('painel-lab-explorar').style.display = m === 'explorar' ? '' : 'none';
        document.getElementById('painel-lab-desafio').style.display = m === 'desafio' ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-l4-mod-68-69' + modo, titulo: 'Desafio: Igualdade e equação', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
