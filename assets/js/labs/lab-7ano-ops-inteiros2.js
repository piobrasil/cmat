/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Divisão, Potenciação e Raiz Quadrada em ℤ
   Livro 1 • O ser humano e o mundo • Matemática • Cap. 3 (Mód. 11–15)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Calcule o quociente <strong>(−42) ÷ (+6)</strong>:', opcoes: ['−7', '+7', '−6', '+6'], correta: 0, explicacao: 'Sinais diferentes na divisão geram quociente negativo: −42 ÷ 6 = −7.' },
      { enunciado: 'Quanto vale <strong>(−3)²</strong>?', opcoes: ['+9', '−9', '+6', '−6'], correta: 0, explicacao: '(−3)² = (−3)·(−3) = +9 (expoente par torna o resultado positivo).' },
      { enunciado: 'Quanto vale <strong>(−2)³</strong>?', opcoes: ['−8', '+8', '−6', '+6'], correta: 0, explicacao: '(−2)³ = (−2)·(−2)·(−2) = −8 (expoente ímpar conserva o sinal da base).' },
      { enunciado: 'Qual é o valor de <strong>√81</strong>?', opcoes: ['9', '−9', '8', '40,5'], correta: 0, explicacao: '9² = 81 e 9 ≥ 0, portanto √81 = 9.' },
      { enunciado: 'Quanto vale <strong>(−5)<sup>0</sup></strong>?', opcoes: ['+1', '−1', '0', '−5'], correta: 0, explicacao: 'Todo número inteiro não nulo elevado a zero resulta em +1.' }
    ],
    nivel2: [
      { enunciado: 'Compare <strong>(−5)²</strong> e <strong>−5²</strong>. Os resultados são, respectivamente:', opcoes: ['+25 e −25', '+25 e +25', '−25 e −25', '−10 e +10'], correta: 0, explicacao: '(−5)² = (−5)·(−5) = +25, mas −5² = −(5·5) = −25.' },
      { enunciado: 'Calcule <strong>(−72) ÷ (−9)</strong>:', opcoes: ['+8', '−8', '+9', '−9'], correta: 0, explicacao: 'Sinais iguais na divisão geram quociente positivo: +8.' },
      { enunciado: 'Qual das raízes abaixo <strong>NÃO existe</strong> no conjunto dos números inteiros ℤ?', opcoes: ['√(−16)', '−√16', '√0', '√144'], correta: 0, explicacao: 'Nenhum número inteiro elevado ao quadrado resulta em −16.' },
      { enunciado: 'Quanto vale <strong>(−1)¹⁰⁰ + (−1)⁹⁹</strong>?', opcoes: ['0', '+2', '−2', '+1'], correta: 0, explicacao: '(−1)¹⁰⁰ = +1 e (−1)⁹⁹ = −1; logo +1 + (−1) = 0.' },
      { enunciado: 'Qual é o valor de <strong>(−36) ÷ (+4) + √100</strong>?', opcoes: ['+1', '−19', '+19', '−1'], correta: 0, explicacao: '−36 ÷ 4 = −9 e √100 = 10; logo −9 + 10 = +1.' }
    ],
    nivel3: [
      { enunciado: 'Calcule <strong>(−4)² − √49 + (−3)³</strong>:', opcoes: ['−18', '+36', '−36', '+18'], correta: 0, explicacao: '16 − 7 + (−27) = 9 − 27 = −18.' },
      { enunciado: 'Qual é o resultado de <strong>[(−2)⁴ ÷ (−4)] + √121</strong>?', opcoes: ['+7', '+15', '−7', '+11'], correta: 0, explicacao: '[16 ÷ (−4)] + 11 = −4 + 11 = +7.' },
      { enunciado: 'Calcule <strong>(−3)³ ÷ (+9) − (−2)² + √64</strong>:', opcoes: ['+1', '+9', '−1', '+15'], correta: 0, explicacao: '(−27 ÷ 9) − 4 + 8 = −3 − 4 + 8 = +1.' },
      { enunciado: 'Qual é o resultado de <strong>[(−5)² − 5²] + (−1)<sup>15</sup> · √169</strong>?', opcoes: ['−13', '+37', '+13', '−63'], correta: 0, explicacao: '(−5)² = +25 e 5² = 25, logo 25 − 25 = 0. Como (−1)<sup>15</sup> = −1 e √169 = 13: 0 + (−1)·13 = −13.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modoCena = svg.getAttribute('data-op-inicial') || 'pot';
    var rngA = document.getElementById('rng-p2-a');
    var rngB = document.getElementById('rng-p2-b');
    var lblA = document.getElementById('lbl-p2-a');
    var lblB = document.getElementById('lbl-p2-b');
    var valA = document.getElementById('val-p2-a');
    var valB = document.getElementById('val-p2-b');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function fmt(n) { return n > 0 ? ('+' + n) : (n < 0 ? ('−' + Math.abs(n)) : '0'); }

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      var h = '';
      for (var gx = 20; gx <= 420; gx += 20) h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      for (var gy = 20; gy <= 275; gy += 25) h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';

      if (modoCena === 'div') {
        lblA.textContent = 'Dividendo (múltiplo)';
        lblB.textContent = 'Divisor (não nulo)';
        var divisor = b === 0 ? 1 : b;
        var dividendo = a * divisor;
        valA.textContent = fmt(dividendo);
        valB.textContent = fmt(divisor);
        var q = dividendo / divisor;

        elTel1.innerHTML = '<strong>Divisão exata:</strong> (' + fmt(dividendo) + ') ÷ (' + fmt(divisor) + ') = <strong style="color:#16a34a;">' + fmt(q) + '</strong>';
        elTel2.innerHTML = '<strong>Prova real:</strong> (' + fmt(q) + ') · (' + fmt(divisor) + ') = ' + fmt(dividendo);
        elTel3.innerHTML = '<strong>Regra de sinais:</strong> ' + (dividendo * divisor >= 0 ? 'Sinais iguais ⇒ quociente positivo.' : 'Sinais diferentes ⇒ quociente negativo.');

        h += '<rect x="50" y="34" width="340" height="44" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
        h += '<text x="220" y="62" text-anchor="middle" font-size="18" font-weight="800" fill="#1e3a8a">(' + fmt(dividendo) + ') ÷ (' + fmt(divisor) + ') = ' + fmt(q) + '</text>';
        h += '<rect x="64" y="108" width="312" height="118" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="138" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">OPERAÇÃO INVERSA DA MULTIPLICAÇÃO</text>';
        h += '<text x="220" y="172" text-anchor="middle" font-size="17" font-weight="800" fill="#15803d">(' + fmt(q) + ') · (' + fmt(divisor) + ') = ' + fmt(dividendo) + '</text>';
        h += '<text x="220" y="204" text-anchor="middle" font-size="11.5" font-weight="600" fill="#64748b">Lembrete: divisão por zero não existe em ℤ!</text>';
      } else if (modoCena === 'pot') {
        lblA.textContent = 'Base inteira (a)';
        lblB.textContent = 'Expoente natural (n)';
        var n = Math.max(0, Math.min(5, Math.abs(b)));
        valA.textContent = fmt(a);
        valB.textContent = String(n);
        var pComPar = Math.pow(a, n);
        var pSemPar = (a < 0) ? -Math.pow(Math.abs(a), n) : pComPar;

        elTel1.innerHTML = '<strong>Com parênteses:</strong> (' + fmt(a) + ')<sup>' + n + '</sup> = <strong style="color:#16a34a;">' + fmt(pComPar) + '</strong>';
        elTel2.innerHTML = '<strong>Sem parênteses:</strong> ' + (a < 0 ? ('−' + Math.abs(a) + '<sup>' + n + '</sup> = <strong style="color:#dc2626;">' + fmt(pSemPar) + '</strong>') : (a + '<sup>' + n + '</sup> = ' + fmt(pSemPar)));
        elTel3.innerHTML = '<strong>Paridade do expoente:</strong> ' + (n % 2 === 0 ? 'Expoente PAR ⇒ (−a)ⁿ é positivo.' : 'Expoente ÍMPAR ⇒ (−a)ⁿ mantém o sinal da base.');

        h += '<rect x="34" y="34" width="178" height="110" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
        h += '<text x="123" y="62" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">COM PARÊNTESES</text>';
        h += '<text x="123" y="96" text-anchor="middle" font-size="19" font-weight="800" fill="#0f172a">(' + fmt(a) + ')^' + n + '</text>';
        h += '<text x="123" y="128" text-anchor="middle" font-size="22" font-weight="800" fill="#15803d">= ' + fmt(pComPar) + '</text>';

        h += '<rect x="228" y="34" width="178" height="110" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>';
        h += '<text x="317" y="62" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">SEM PARÊNTESES</text>';
        h += '<text x="317" y="96" text-anchor="middle" font-size="19" font-weight="800" fill="#0f172a">' + (a < 0 ? '−' + Math.abs(a) : a) + '^' + n + '</text>';
        h += '<text x="317" y="128" text-anchor="middle" font-size="22" font-weight="800" fill="#dc2626">= ' + fmt(pSemPar) + '</text>';

        var prod = [];
        for (var k = 0; k < n; k++) prod.push('(' + fmt(a) + ')');
        h += '<rect x="34" y="170" width="372" height="74" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="196" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">EXPANSÃO MULTIPLICATIVA</text>';
        h += '<text x="220" y="224" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">' + (n === 0 ? 'Por definição, a⁰ = 1 (para a ≠ 0)' : prod.join(' · ') + ' = ' + fmt(pComPar)) + '</text>';
      } else {
        lblA.textContent = 'Lado do quadrado (L)';
        lblB.textContent = 'Sinal do radicando';
        var L = Math.max(1, Math.min(12, Math.abs(a) || 4));
        var neg = b < 0;
        var rad = neg ? -(L * L) : (L * L);
        valA.textContent = String(L);
        valB.textContent = neg ? 'Negativo' : 'Positivo';

        elTel1.innerHTML = '<strong>Radicando:</strong> ' + fmt(rad);
        elTel2.innerHTML = neg
          ? '<strong>Resultado em ℤ:</strong> <strong style="color:#dc2626;">Não existe!</strong> Nenhum inteiro ao quadrado é negativo.'
          : '<strong>Resultado em ℤ:</strong> √' + rad + ' = <strong style="color:#16a34a;">' + L + '</strong> (pois ' + L + '² = ' + rad + ').';
        elTel3.innerHTML = '<strong>Área do quadrado perfeito:</strong> ' + L + ' × ' + L + ' = ' + (L * L) + ' quadradinhos.';

        if (neg) {
          h += '<rect x="52" y="54" width="336" height="168" rx="16" fill="#fef2f2" stroke="#ef4444" stroke-width="2.2"/>';
          h += '<text x="220" y="108" text-anchor="middle" font-size="26" font-weight="800" fill="#b91c1c">√(' + fmt(rad) + ') ∉ ℤ</text>';
          h += '<text x="220" y="146" text-anchor="middle" font-size="13" font-weight="700" fill="#7f1d1d">Todo quadrado de inteiro é ≥ 0:</text>';
          h += '<text x="220" y="174" text-anchor="middle" font-size="13" font-weight="600" fill="#991b1b">(+' + L + ')² = +' + (L * L) + '   e   (−' + L + ')² = +' + (L * L) + '</text>';
        } else {
          var cell = Math.min(20, Math.floor(170 / L));
          var side = cell * L;
          var sx = 220 - side / 2, sy = 148 - side / 2;
          for (var r = 0; r < L; r++) {
            for (var c = 0; c < L; c++) {
              h += '<rect x="' + (sx + c * cell) + '" y="' + (sy + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>';
            }
          }
          h += '<text x="220" y="38" text-anchor="middle" font-size="17" font-weight="800" fill="#15803d">√' + (L * L) + ' = ' + L + '   (' + L + '² = ' + (L * L) + ')</text>';
          h += '<text x="220" y="' + (sy + side + 22) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Lado = ' + L + ' u • Área = ' + (L * L) + ' u²</text>';
        }
      }
      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-cena-p2').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoCena = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-cena-p2').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        desenhar();
      });
    });

    rngA.addEventListener('input', desenhar);
    rngB.addEventListener('input', desenhar);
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
            jogoId: 'lab-7ano-ops-inteiros2',
            titulo: 'Desafio: Divisão, Potências e Raízes',
            banco: BANCO
          });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) {
    if (e && e.detail && e.detail.aba === 'lab') iniciar();
  });
})();
