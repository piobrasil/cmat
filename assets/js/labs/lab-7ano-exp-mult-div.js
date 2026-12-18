/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Expressões, Múltiplos, Divisores e Primos
   Modos visuais distintos: expr (Mód. 16–17) • mult (Mód. 18–19) • fat (Mód. 20)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Calcule <strong>20 − 3 · (−4)</strong>:', opcoes: ['+32', '+8', '−68', '+13'], correta: 0, explicacao: 'Primeiro a multiplicação: 3·(−4) = −12. Depois 20 − (−12) = 20 + 12 = +32.' },
      { enunciado: 'Qual destes números é <strong>primo</strong>?', opcoes: ['29', '27', '21', '1'], correta: 0, explicacao: '29 possui exatamente dois divisores naturais: 1 e 29.' },
      { enunciado: 'Qual é o conjunto de todos os divisores naturais de <strong>12</strong>?', opcoes: ['{1, 2, 3, 4, 6, 12}', '{1, 2, 3, 6, 12}', '{2, 3, 4, 6}', '{1, 2, 4, 6, 12}'], correta: 0, explicacao: 'D(12) = {1, 2, 3, 4, 6, 12}.' },
      { enunciado: 'Qual número é divisível simultaneamente por <strong>2 e por 3</strong> (logo por 6)?', opcoes: ['42', '45', '44', '49'], correta: 0, explicacao: '42 é par e 4 + 2 = 6 (múltiplo de 3), logo é divisível por 6.' }
    ],
    nivel2: [
      { enunciado: 'Qual é a decomposição em fatores primos de <strong>60</strong>?', opcoes: ['2² · 3 · 5', '2 · 3² · 5', '2³ · 3 · 5', '4 · 15'], correta: 0, explicacao: '60 = 2 · 30 = 2² · 15 = 2² · 3 · 5.' },
      { enunciado: 'Calcule <strong>−10 + [18 ÷ (−3) − (−2)²]</strong>:', opcoes: ['−20', '−12', '−16', '+4'], correta: 0, explicacao: '18 ÷ (−3) = −6; (−2)² = 4; [−6 − 4] = −10; −10 + (−10) = −20.' },
      { enunciado: 'Quantos divisores naturais positivos possui o número <strong>24 = 2³ · 3¹</strong>?', opcoes: ['8', '6', '4', '12'], correta: 0, explicacao: '(3 + 1)·(1 + 1) = 4 · 2 = 8 divisores.' },
      { enunciado: 'Qual é o único número primo par?', opcoes: ['2', '0', '4', 'Não existe'], correta: 0, explicacao: '2 tem apenas os divisores 1 e 2.' }
    ],
    nivel3: [
      { enunciado: 'Calcule <strong>{29 − [5 · (−3) + √64]} ÷ (−3)</strong>:', opcoes: ['−12', '+12', '−7', '+7'], correta: 0, explicacao: '5·(−3) = −15; −15 + 8 = −7; 29 − (−7) = 36; 36 ÷ (−3) = −12.' },
      { enunciado: 'Qual é o menor número natural que deve multiplicar <strong>18</strong> para obter um quadrado perfeito?', opcoes: ['2', '3', '6', '9'], correta: 0, explicacao: '18 = 2 · 3². Multiplicando por 2 obtemos 36 = 2² · 3² = 6².' }
    ]
  };

  function fatorar(n) {
    var passos = [], d = 2, cur = n;
    while (cur > 1) {
      while (cur % d === 0) { passos.push([cur, d]); cur = cur / d; }
      d++;
    }
    return passos;
  }

  function divisores(n) {
    var ds = [];
    for (var i = 1; i <= n; i++) if (n % i === 0) ds.push(i);
    return ds;
  }

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modoCena = svg.getAttribute('data-op-inicial') || 'fat';
    var rngN = document.getElementById('rng-fat-n');
    var valN = document.getElementById('val-fat-n');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var n = parseInt(rngN.value, 10);
      valN.textContent = String(n);
      var h = '';

      if (modoCena === 'expr') {
        // Avaliador passo a passo de expressão em ℤ parametrizada por n
        var a = (n % 9) + 2;      // 2..10
        var b = (n % 4) + 2;      // 2..5
        var c = -((n % 5) + 1);   // -1..-5
        var d = (n % 3) + 2;      // 2..4
        var p1 = d * d;
        var p2 = b * c;
        var res = a - p2 + p1;

        elTel1.innerHTML = '<strong>Expressão:</strong> ' + a + ' − ' + b + ' · (' + c + ') + (−' + d + ')²';
        elTel2.innerHTML = '<strong>1º Potência &amp; 2º Produto:</strong> (−' + d + ')² = +' + p1 + ' e ' + b + '·(' + c + ') = ' + p2;
        elTel3.innerHTML = '<strong>3º Soma final:</strong> ' + a + ' − (' + p2 + ') + ' + p1 + ' = <strong style="color:#16a34a;">+' + res + '</strong>';

        h += '<rect x="18" y="16" width="404" height="266" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">HIERARQUIA DE OPERAÇÕES EM ℤ (PASSO A PASSO)</text>';

        var steps = [
          { lbl: 'EXPRESSÃO INICIAL', txt: a + ' − ' + b + ' · (' + c + ') + (−' + d + ')²', bg: '#eff6ff', bd: '#2563eb', fg: '#1e3a8a' },
          { lbl: '1º POTÊNCIA', txt: a + ' − ' + b + ' · (' + c + ') + ' + p1, bg: '#f3e8ff', bd: '#7c3aed', fg: '#5b21b6' },
          { lbl: '2º MULTIPLICAÇÃO', txt: a + ' − (' + p2 + ') + ' + p1 + '  =  ' + a + ' + ' + Math.abs(p2) + ' + ' + p1, bg: '#fef3c7', bd: '#d97706', fg: '#92400e' },
          { lbl: '3º RESULTADO FINAL', txt: '= +' + res, bg: '#dcfce7', bd: '#16a34a', fg: '#15803d' }
        ];
        steps.forEach(function (st, idx) {
          var y = 56 + idx * 54;
          h += '<rect x="34" y="' + y + '" width="372" height="44" rx="10" fill="' + st.bg + '" stroke="' + st.bd + '" stroke-width="1.6"/>';
          h += '<text x="46" y="' + (y + 15) + '" font-size="9" font-weight="800" fill="' + st.fg + '">' + st.lbl + '</text>';
          h += '<text x="220" y="' + (y + 34) + '" text-anchor="middle" font-size="15.5" font-weight="800" fill="' + st.fg + '">' + st.txt + '</text>';
        });
      } else if (modoCena === 'mult') {
        // Grade interativa 1 a 50 destacando múltiplos de k (2..12)
        var k = Math.max(2, Math.min(12, n));
        valN.textContent = String(k);
        var mults = [];
        for (var i = 1; i <= 50; i++) if (i % k === 0) mults.push(i);

        elTel1.innerHTML = '<strong>Múltiplos de ' + k + ' até 50:</strong> ' + mults.length + ' números destacados em azul';
        elTel2.innerHTML = '<strong>Conjunto M(' + k + '):</strong> {0, ' + mults.slice(0, 5).join(', ') + ', …}';
        elTel3.innerHTML = '<strong>Divisores de ' + k + ':</strong> {' + divisores(k).join(', ') + '}';

        h += '<text x="220" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">GRADE DE MÚLTIPLOS DE ' + k + ' (1 A 50)</text>';
        for (var num = 1; num <= 50; num++) {
          var col = (num - 1) % 10, row = Math.floor((num - 1) / 10);
          var x = 22 + col * 40, y = 38 + row * 46;
          var isM = (num % k === 0);
          h += '<rect x="' + x + '" y="' + y + '" width="35" height="38" rx="7" fill="' + (isM ? '#2563eb' : '#f1f5f9') + '" stroke="' + (isM ? '#1d4ed8' : '#cbd5e1') + '" stroke-width="1.2"/>';
          h += '<text x="' + (x + 17.5) + '" y="' + (y + 24) + '" text-anchor="middle" font-size="13" font-weight="800" fill="' + (isM ? '#ffffff' : '#64748b') + '">' + num + '</text>';
        }
      } else {
        // Fatoração prima (Mód. 20)
        var passos = fatorar(n);
        var ds = divisores(n);
        var isPrimo = ds.length === 2;
        var mapa = {};
        passos.forEach(function (p) { mapa[p[1]] = (mapa[p[1]] || 0) + 1; });
        var fatStr = Object.keys(mapa).map(function (k) { return mapa[k] > 1 ? (k + '^' + mapa[k]) : k; }).join(' · ');

        elTel1.innerHTML = '<strong>Classificação:</strong> ' + (isPrimo ? '<strong style="color:#16a34a;">Número PRIMO</strong> (apenas 2 divisores)' : '<strong style="color:#2563eb;">Número COMPOSTO</strong> (' + ds.length + ' divisores)');
        elTel2.innerHTML = '<strong>Fatoração prima:</strong> ' + n + ' = ' + fatStr;
        elTel3.innerHTML = '<strong>Divisores D(' + n + '):</strong> {' + ds.join(', ') + '}';

        h += '<rect x="26" y="24" width="174" height="242" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="113" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">DECOMPOSIÇÃO PRIMA</text>';
        h += '<line x1="126" y1="58" x2="126" y2="248" stroke="#0f172a" stroke-width="2.2"/>';
        var rowY = 76, dy = Math.min(26, Math.floor(165 / Math.max(1, passos.length + 1)));
        passos.forEach(function (p) {
          h += '<text x="112" y="' + rowY + '" text-anchor="end" font-size="14" font-weight="700" fill="#1e293b">' + p[0] + '</text>';
          h += '<text x="140" y="' + rowY + '" text-anchor="start" font-size="14" font-weight="800" fill="#2563eb">' + p[1] + '</text>';
          rowY += dy;
        });
        h += '<text x="112" y="' + rowY + '" text-anchor="end" font-size="14" font-weight="800" fill="#16a34a">1</text>';

        h += '<rect x="216" y="24" width="200" height="106" rx="12" fill="' + (isPrimo ? '#dcfce7' : '#eff6ff') + '" stroke="' + (isPrimo ? '#16a34a' : '#2563eb') + '" stroke-width="1.8"/>';
        h += '<text x="316" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + (isPrimo ? '#166534' : '#1e40af') + '">' + (isPrimo ? 'PRIMO' : 'COMPOSTO') + '</text>';
        h += '<text x="316" y="84" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">' + n + ' = ' + fatStr + '</text>';
        h += '<text x="316" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Total de divisores: ' + ds.length + '</text>';

        h += '<rect x="216" y="146" width="200" height="120" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="316" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">DIVISORES NATURAIS</text>';
        ds.slice(0, 12).forEach(function (dv, idx) {
          var c2 = idx % 4, r2 = Math.floor(idx / 4);
          var cx = 244 + c2 * 46, cy = 192 + r2 * 28;
          h += '<rect x="' + (cx - 18) + '" y="' + (cy - 13) + '" width="36" height="22" rx="6" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1"/>';
          h += '<text x="' + cx + '" y="' + (cy + 2) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">' + dv + '</text>';
        });
      }

      camada.innerHTML = h;
    }

    if (modoCena === 'mult') {
      rngN.min = '2'; rngN.max = '12'; rngN.value = '6';
    }
    rngN.addEventListener('input', desenhar);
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-exp-mult-div-' + modoCena, titulo: 'Desafio: Cap. 4', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
