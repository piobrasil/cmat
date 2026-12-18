/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: MMC e MDC (3 Modos Visuais Distintos)
   ciclos (Mód. 21–22) • decomp (Mód. 23–24) • ladrilho (Mód. 25)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é o <strong>MMC(12, 18)</strong>?', opcoes: ['36', '6', '72', '24'], correta: 0, explicacao: 'Múltiplos de 12: 12, 24, 36... Múltiplos de 18: 18, 36... Logo MMC(12, 18) = 36.' },
      { enunciado: 'Qual é o <strong>MDC(12, 18)</strong>?', opcoes: ['6', '3', '12', '36'], correta: 0, explicacao: 'Divisores comuns de 12 e 18: {1, 2, 3, 6}. O maior é 6.' },
      { enunciado: 'Dois ônibus partem juntos às 8h. Um sai a cada <strong>15 min</strong> e o outro a cada <strong>20 min</strong>. Quando sairão juntos novamente?', opcoes: ['9h (após 60 min)', '8h35 (após 35 min)', '9h30 (após 90 min)', '8h45 (após 45 min)'], correta: 0, explicacao: 'Encontros periódicos usam MMC: MMC(15, 20) = 60 min = 1 hora ⇒ 9h.' },
      { enunciado: 'Dois números cujo <strong>MDC é igual a 1</strong> (como 8 e 15) são chamados de:', opcoes: ['Primos entre si', 'Números pares', 'Quadrados perfeitos', 'Múltiplos comuns'], correta: 0, explicacao: 'Quando MDC(a, b) = 1, dizemos que a e b são primos entre si.' }
    ],
    nivel2: [
      { enunciado: 'Queremos dividir <strong>24 lápis</strong> e <strong>36 borrachas</strong> no maior número possível de kits idênticos sem sobra. Quantos kits faremos?', opcoes: ['12 kits', '6 kits', '72 kits', '8 kits'], correta: 0, explicacao: 'Partilha máxima em grupos iguais usa MDC: MDC(24, 36) = 12 kits.' },
      { enunciado: 'Calcule o <strong>MMC(8, 12, 20)</strong>:', opcoes: ['120', '60', '240', '40'], correta: 0, explicacao: '8 = 2³, 12 = 2²·3, 20 = 2²·5 ⇒ MMC = 2³·3·5 = 120.' },
      { enunciado: 'Qual é o produto <strong>MMC(a, b) · MDC(a, b)</strong> quando <strong>a = 10</strong> e <strong>b = 15</strong>?', opcoes: ['150', '30', '5', '25'], correta: 0, explicacao: 'Propriedade fundamental: MMC(a,b)·MDC(a,b) = a·b = 10·15 = 150.' },
      { enunciado: 'Calcule o <strong>MDC(42, 70)</strong>:', opcoes: ['14', '7', '21', '28'], correta: 0, explicacao: '42 = 2·3·7 e 70 = 2·5·7 ⇒ MDC = 2·7 = 14.' }
    ],
    nivel3: [
      { enunciado: 'Um piso retangular de <strong>180 cm × 120 cm</strong> será revestido com ladrilhos quadrados iguais, do maior tamanho possível, sem cortes. Qual é o lado de cada ladrilho?', opcoes: ['60 cm', '30 cm', '40 cm', '90 cm'], correta: 0, explicacao: 'MDC(180, 120) = 60 cm (usando 3 × 2 = 6 ladrilhos).' },
      { enunciado: 'Três faróis piscam a cada <strong>6 s, 9 s e 15 s</strong>. Se piscaram juntos agora, em quantos segundos piscarão juntos novamente?', opcoes: ['90 s', '45 s', '180 s', '30 s'], correta: 0, explicacao: 'MMC(6, 9, 15) = 2 · 3² · 5 = 90 segundos.' }
    ]
  };

  function mdc(a, b) { return b === 0 ? a : mdc(b, a % b); }

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modoCena = svg.getAttribute('data-op-inicial') || 'decomp';
    var rngA = document.getElementById('rng-mm-a');
    var rngB = document.getElementById('rng-mm-b');
    var valA = document.getElementById('val-mm-a');
    var valB = document.getElementById('val-mm-b');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    if (modoCena === 'ciclos') {
      rngA.min = '2'; rngA.max = '12'; rngA.value = '4';
      rngB.min = '2'; rngB.max = '12'; rngB.value = '6';
    }

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      valA.textContent = String(a);
      valB.textContent = String(b);

      var g = mdc(a, b);
      var m = (a * b) / g;
      var h = '';

      elTel1.innerHTML = '<strong>MMC(' + a + ', ' + b + ') =</strong> <strong style="color:#2563eb;">' + m + '</strong>';
      elTel2.innerHTML = '<strong>MDC(' + a + ', ' + b + ') =</strong> <strong style="color:#16a34a;">' + g + '</strong>';
      elTel3.innerHTML = '<strong>Propriedade:</strong> MMC · MDC = ' + (m * g) + ' = ' + a + ' · ' + b;

      if (modoCena === 'ciclos') {
        // Linha do tempo de ciclos periódicos (Mód. 21-22)
        h += '<rect x="16" y="18" width="408" height="258" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">LINHA DO TEMPO DE CICLOS • 1º ENCONTRO = MMC(' + a + ', ' + b + ') = ' + m + '</text>';

        var maxT = Math.max(m, 12);
        var xL = 56, xR = 398, span = xR - xL;
        // Faixa A
        h += '<text x="24" y="102" font-size="11" font-weight="800" fill="#2563eb">A (' + a + 's)</text>';
        h += '<line x1="' + xL + '" y1="98" x2="' + xR + '" y2="98" stroke="#93c5fd" stroke-width="3"/>';
        for (var ta = 0; ta <= maxT; ta += a) {
          var pxa = xL + (ta / maxT) * span;
          h += '<circle cx="' + pxa + '" cy="98" r="' + (ta === m ? 8 : 5) + '" fill="' + (ta === m ? '#16a34a' : '#2563eb') + '"/>';
          if (ta <= m) h += '<text x="' + pxa + '" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">' + ta + '</text>';
        }
        // Faixa B
        h += '<text x="24" y="178" font-size="11" font-weight="800" fill="#7c3aed">B (' + b + 's)</text>';
        h += '<line x1="' + xL + '" y1="174" x2="' + xR + '" y2="174" stroke="#d8b4fe" stroke-width="3"/>';
        for (var tb = 0; tb <= maxT; tb += b) {
          var pxb = xL + (tb / maxT) * span;
          h += '<circle cx="' + pxb + '" cy="174" r="' + (tb === m ? 8 : 5) + '" fill="' + (tb === m ? '#16a34a' : '#7c3aed') + '"/>';
          if (tb <= m) h += '<text x="' + pxb + '" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6d28d9">' + tb + '</text>';
        }
        // Linha vertical de encontro no MMC
        var xm = xL + (m / maxT) * span;
        h += '<line x1="' + xm + '" y1="68" x2="' + xm + '" y2="215" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="5 3"/>';
        h += '<rect x="108" y="226" width="224" height="34" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>';
        h += '<text x="220" y="248" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803d">Encontro simultâneo em ' + m + ' s!</text>';
      } else if (modoCena === 'ladrilho') {
        // Ladrilhamento retangular A x B com quadrados MDC x MDC (Mód. 25)
        var cols = a / g, rows = b / g;
        var maxW = 290, maxH = 168;
        var sq = Math.min(maxW / cols, maxH / rows);
        var rw = sq * cols, rh = sq * rows;
        var sx = 220 - rw / 2, sy = 148 - rh / 2;

        h += '<text x="220" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">LADRILHAMENTO MÁXIMO SEM CORTES (' + a + ' × ' + b + ')</text>';
        for (var r = 0; r < rows; r++) {
          for (var c = 0; c < cols; c++) {
            h += '<rect x="' + (sx + c * sq) + '" y="' + (sy + r * sq) + '" width="' + sq + '" height="' + sq + '" fill="' + ((r + c) % 2 === 0 ? '#bbf7d0' : '#dcfce7') + '" stroke="#15803d" stroke-width="1.4"/>';
          }
        }
        h += '<text x="220" y="' + (sy + rh + 24) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">Lado do ladrilho = MDC(' + a + ', ' + b + ') = ' + g + ' • Total: ' + (cols * rows) + ' ladrilhos (' + cols + '×' + rows + ')</text>';
      } else {
        // Decomposição simultânea (Mód. 23-24)
        var ca = a, cb = b, d = 2, linhas = [];
        while (ca > 1 || cb > 1) {
          if (ca % d === 0 || cb % d === 0) {
            linhas.push([ca, cb, d, (ca % d === 0 && cb % d === 0)]);
            if (ca % d === 0) ca = ca / d;
            if (cb % d === 0) cb = cb / d;
          } else d++;
        }
        h += '<rect x="24" y="22" width="190" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="119" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">DECOMPOSIÇÃO SIMULTÂNEA</text>';
        h += '<line x1="146" y1="54" x2="146" y2="254" stroke="#0f172a" stroke-width="2.2"/>';
        var rowY = 72, dy = Math.min(26, Math.floor(170 / Math.max(1, linhas.length + 1)));
        linhas.forEach(function (ln) {
          h += '<text x="134" y="' + rowY + '" text-anchor="end" font-size="13.5" font-weight="700" fill="#1e293b">' + ln[0] + ', ' + ln[1] + '</text>';
          h += '<text x="160" y="' + rowY + '" text-anchor="start" font-size="14" font-weight="800" fill="' + (ln[3] ? '#16a34a' : '#2563eb') + '">' + ln[2] + (ln[3] ? ' ★' : '') + '</text>';
          rowY += dy;
        });
        h += '<text x="134" y="' + rowY + '" text-anchor="end" font-size="13.5" font-weight="800" fill="#16a34a">1, 1</text>';

        h += '<rect x="230" y="22" width="188" height="114" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
        h += '<text x="324" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">MÍNIMO MÚLTIPLO COMUM</text>';
        h += '<text x="324" y="88" text-anchor="middle" font-size="28" font-weight="800" fill="#1d4ed8">' + m + '</text>';
        h += '<rect x="230" y="152" width="188" height="118" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
        h += '<text x="324" y="178" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">MÁXIMO DIVISOR COMUM</text>';
        h += '<text x="324" y="218" text-anchor="middle" font-size="28" font-weight="800" fill="#15803d">' + g + '</text>';
        h += '<text x="324" y="246" text-anchor="middle" font-size="10.5" font-weight="600" fill="#166534">' + (g === 1 ? 'Primos entre si!' : '★ Fatores comuns em verde') + '</text>';
      }

      camada.innerHTML = h;
    }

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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-mmc-mdc-' + modoCena, titulo: 'Desafio: MMC e MDC', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
