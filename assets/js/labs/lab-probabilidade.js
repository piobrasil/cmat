/* =========================================================================
   CMAT — Laboratório Interativo: Bancada de Probabilidade
   Livro 8 • Grupo 11 • Módulos 166 a 168 (Probabilidade)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var estado = {
    modo: 'urna', // 'urna' | 'dados' | 'simulador'
    // Urna
    vermelhasInit: 4,
    azuisInit: 4,
    reposicao: false,
    bolas: [],
    sorteios: [],
    // Dois dados
    filtroDados: 'prodPar',
    // Simulador
    contagens: [0, 0, 0, 0, 0, 0],
    totalLancamentos: 0
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function mdc(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) { var t = b; b = a % b; a = t; }
    return a || 1;
  }

  function fmtNum(v, casas) {
    var c = typeof casas === 'number' ? casas : 2;
    return Number(v).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function fmtProb(num, den) {
    if (!den) return '0';
    var d = mdc(num, den);
    var frac = num === 0 ? '0' : (num === den ? '1' : (num / d) + '/' + (den / d));
    var pct = fmtNum((num / den) * 100, 1) + '%';
    return frac + ' (' + pct + ')';
  }

  function reiniciarUrna() {
    estado.vermelhasInit = parseInt(byId('rng-pr-verm').value, 10) || 4;
    estado.azuisInit = parseInt(byId('rng-pr-azul').value, 10) || 4;
    estado.reposicao = byId('chk-pr-rep').checked;
    estado.bolas = [];
    for (var i = 0; i < estado.vermelhasInit; i++) estado.bolas.push('V');
    for (var j = 0; j < estado.azuisInit; j++) estado.bolas.push('A');
    estado.sorteios = [];
    atualizar();
  }

  function sortearBola() {
    if (!estado.bolas.length || estado.sorteios.length >= 2) return;
    var idx = Math.floor(Math.random() * estado.bolas.length);
    var cor = estado.bolas[idx];
    estado.sorteios.push(cor);
    if (!estado.reposicao) {
      estado.bolas.splice(idx, 1);
    }
    atualizar();
  }

  function desenharUrna() {
    var g = byId('pr-desenho');
    var vRest = estado.bolas.filter(function (b) { return b === 'V'; }).length;
    var aRest = estado.bolas.filter(function (b) { return b === 'A'; }).length;
    var totRest = estado.bolas.length;

    var html = '<text x="230" y="38" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#0f172a">Urna — ' + (estado.reposicao ? 'Com Reposição (Eventos Independentes)' : 'Sem Reposição (Eventos Dependentes)') + '</text>';

    // Desenho da urna
    html += '<path d="M 110 86 L 130 280 Q 132 300 154 300 L 306 300 Q 328 300 330 280 L 350 86" fill="#f8fafc" stroke="#334155" stroke-width="2.5"></path>';
    html += '<line x1="100" y1="86" x2="360" y2="86" stroke="#334155" stroke-width="3" stroke-linecap="round"></line>';

    // Bolas dentro da urna
    var cols = 5;
    estado.bolas.forEach(function (b, idx) {
      var row = Math.floor(idx / cols);
      var col = idx % cols;
      var bx = 158 + col * 36;
      var by = 272 - row * 34;
      var cor = b === 'V' ? '#dc2626' : '#2563eb';
      html += '<circle cx="' + bx + '" cy="' + by + '" r="13" fill="' + cor + '" stroke="#ffffff" stroke-width="1.8"></circle>';
    });

    // Bolas sorteadas
    html += '<text x="230" y="328" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#334155">Retiradas realizadas (' + estado.sorteios.length + '/2):</text>';
    estado.sorteios.forEach(function (s, idx) {
      var sx = 195 + idx * 70;
      var cor = s === 'V' ? '#dc2626' : '#2563eb';
      html += '<circle cx="' + sx + '" cy="354" r="14" fill="' + cor + '" stroke="#0f172a" stroke-width="1.8"></circle>';
      html += '<text x="' + sx + '" y="358" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#ffffff">' + (idx + 1) + 'ª</text>';
    });
    g.innerHTML = html;

    var etapaTxt;
    if (estado.sorteios.length === 0) {
      etapaTxt = 'Antes do 1º sorteio';
    } else if (estado.sorteios.length === 1) {
      etapaTxt = 'Após 1º sorteio (' + (estado.sorteios[0] === 'V' ? 'Vermelha' : 'Azul') + ')';
    } else {
      etapaTxt = 'Após 2º sorteio (' + (estado.sorteios[0] === 'V' ? 'Vermelha' : 'Azul') + ' e ' + (estado.sorteios[1] === 'V' ? 'Vermelha' : 'Azul') + ')';
    }
    byId('pr-resultado').innerHTML =
      '<strong>' + etapaTxt + ':</strong> n(U) = ' + totRest + ' bolas (' + vRest + ' vermelhas e ' + aRest + ' azuis)<br/>' +
      '• P(Vermelha) = <strong>' + fmtProb(vRest, totRest) + '</strong><br/>' +
      '• P(Azul) = <strong>' + fmtProb(aRest, totRest) + '</strong>';
  }

  function ehPrimo(n) {
    if (n < 2) return false;
    for (var i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  }

  function desenharDados6x6() {
    var g = byId('pr-desenho');
    var filtro = estado.filtroDados;
    var fav = 0;
    var html = '<text x="230" y="36" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.8" font-weight="800" fill="#0f172a">Espaço Amostral de 2 Dados — n(U) = 36 resultados</text>';

    var x0 = 96, y0 = 62, cell = 44;
    for (var d = 1; d <= 6; d++) {
      html += '<text x="' + (x0 + (d - 0.5) * cell) + '" y="' + (y0 - 8) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">' + d + '</text>';
      html += '<text x="' + (x0 - 12) + '" y="' + (y0 + (d - 0.5) * cell + 4) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">' + d + '</text>';
    }

    for (var r = 1; r <= 6; r++) {
      for (var c = 1; c <= 6; c++) {
        var prod = r * c;
        var soma = r + c;
        var ok = false;
        var valExib = prod;
        if (filtro === 'prodPar') ok = (prod % 2 === 0);
        else if (filtro === 'prodImpar') ok = (prod % 2 === 1);
        else if (filtro === 'prodPrimo') ok = ehPrimo(prod);
        else if (filtro === 'soma7') { ok = (soma === 7); valExib = soma; }
        else if (filtro === 'somaMaior9') { ok = (soma >= 9); valExib = soma; }
        else if (filtro === 'iguais') { ok = (r === c); valExib = r + ',' + c; }

        if (ok) fav++;
        var cx = x0 + (c - 1) * cell;
        var cy = y0 + (r - 1) * cell;
        html += '<rect x="' + cx + '" y="' + cy + '" width="' + cell + '" height="' + cell + '" fill="' + (ok ? '#dcfce7' : '#ffffff') + '" stroke="#cbd5e1" stroke-width="1"></rect>';
        html += '<text x="' + (cx + cell / 2) + '" y="' + (cy + 26) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="' + (ok ? '800' : '600') + '" fill="' + (ok ? '#15803d' : '#64748b') + '">' + valExib + '</text>';
      }
    }
    g.innerHTML = html;

    byId('pr-resultado').innerHTML =
      '<strong>Casos favoráveis n(E):</strong> ' + fav + ' de ' + 'n(U) = 36<br/>' +
      '<strong>Probabilidade P(E):</strong> ' + fmtProb(fav, 36);
  }

  function simularLancamentos(qtd) {
    for (var i = 0; i < qtd; i++) {
      var face = Math.floor(Math.random() * 6);
      estado.contagens[face]++;
      estado.totalLancamentos++;
    }
    atualizar();
  }

  function desenharSimulador() {
    var g = byId('pr-desenho');
    var x0 = 66, y0 = 328, w = 360, h = 258;
    var yTop = y0 - h;
    var tot = estado.totalLancamentos;
    var maxObsPct = 0;
    if (tot > 0) {
      for (var k = 0; k < 6; k++) {
        var pObs = (estado.contagens[k] / tot) * 100;
        if (pObs > maxObsPct) maxObsPct = pObs;
      }
    }
    var yMaxPct = maxObsPct <= 36 ? 40 : (maxObsPct <= 55 ? 60 : (maxObsPct <= 75 ? 80 : 100));
    var passoPct = yMaxPct <= 40 ? 10 : 20;

    var html = '';
    for (var s = 0; s <= 8; s++) {
      var sy = y0 - (s / 8) * h;
      html += '<line x1="' + x0 + '" y1="' + sy.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + sy.toFixed(1) + '" stroke="' + (s % 2 === 0 ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (s % 2 === 0 ? '1' : '0.75') + '"></line>';
    }
    html += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w + 8) + '" y2="' + y0 + '" stroke="#0f172a" stroke-width="1.8"></line>';
    html += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    html += '<text x="' + (x0 + 8) + '" y="' + (yTop - 16) + '" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#0f172a">Frequência Relativa (%) × Teórica (16,7%) — N = ' + tot + '</text>';

    for (var tv = 0; tv <= yMaxPct; tv += passoPct) {
      var ty = y0 - (tv / yMaxPct) * h;
      html += '<line x1="' + (x0 - 4) + '" y1="' + ty.toFixed(1) + '" x2="' + x0 + '" y2="' + ty.toFixed(1) + '" stroke="#334155" stroke-width="1.2"></line>';
      html += '<text x="' + (x0 - 7) + '" y="' + (ty + 3.5).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">' + tv + '%</text>';
    }

    // Linha teórica 1/6 = 16.67%
    var yTeo = y0 - ((100 / 6) / yMaxPct) * h;
    html += '<line x1="' + x0 + '" y1="' + yTeo.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + yTeo.toFixed(1) + '" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"></line>';
    html += '<text x="' + (x0 + w - 4) + '" y="' + (yTeo - 5).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9" font-weight="800" fill="#dc2626">Teórica: 1/6 ≈ 16,7%</text>';

    var colW = w / 6;
    for (var f = 0; f < 6; f++) {
      var pct = tot > 0 ? (estado.contagens[f] / tot) * 100 : 0;
      var bh = (Math.min(yMaxPct, pct) / yMaxPct) * h;
      var bx = x0 + f * colW + 12;
      var bw = colW - 24;
      var by = y0 - bh;
      html += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="#2563eb" opacity="0.88"></rect>';
      if (tot > 0) {
        html += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 5).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="8.8" font-weight="800" fill="#0f172a">' + fmtNum(pct, 1) + '%</text>';
      }
      html += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (y0 + 16) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Face ' + (f + 1) + '</text>';
    }
    g.innerHTML = html;

    byId('pr-resultado').innerHTML =
      '<strong>Total de lançamentos:</strong> ' + tot + '<br/>' +
      '<span style="font-size:0.8rem; color:var(--text-sec);">Quanto maior o número de repetições, mais a frequência relativa experimental de cada face tende a se aproximar da probabilidade teórica <strong>1/6 (≈ 16,7%)</strong>.</span>';
  }

  function atualizar() {
    byId('val-pr-verm').textContent = byId('rng-pr-verm').value;
    byId('val-pr-azul').textContent = byId('rng-pr-azul').value;
    if (estado.modo === 'urna') desenharUrna();
    else if (estado.modo === 'dados') desenharDados6x6();
    else desenharSimulador();
  }

  function alternarModo(modo) {
    estado.modo = modo;
    byId('painel-pr-urna').style.display = (modo === 'urna') ? 'block' : 'none';
    byId('painel-pr-dados').style.display = (modo === 'dados') ? 'block' : 'none';
    byId('painel-pr-sim').style.display = (modo === 'simulador') ? 'block' : 'none';
    document.querySelectorAll('.btn-pr-modo').forEach(function (b) {
      b.className = 'btn btn-sm ' + (b.getAttribute('data-modo') === modo ? 'btn-blue' : 'btn-outline') + ' btn-pr-modo';
    });
    atualizar();
  }

  function iniciar() {
    if (!byId('svg-probabilidade')) return;

    document.querySelectorAll('.btn-pr-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        alternarModo(btn.getAttribute('data-modo'));
      });
    });

    byId('rng-pr-verm').addEventListener('input', reiniciarUrna);
    byId('rng-pr-azul').addEventListener('input', reiniciarUrna);
    byId('chk-pr-rep').addEventListener('change', reiniciarUrna);
    byId('btn-pr-sortear').addEventListener('click', sortearBola);
    byId('btn-pr-reiniciar').addEventListener('click', reiniciarUrna);

    document.querySelectorAll('.btn-pr-filtro').forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.filtroDados = btn.getAttribute('data-filtro');
        document.querySelectorAll('.btn-pr-filtro').forEach(function (b) {
          b.className = 'btn btn-sm ' + (b === btn ? 'btn-blue' : 'btn-outline') + ' btn-pr-filtro';
        });
        atualizar();
      });
    });

    document.querySelectorAll('.btn-pr-lancar').forEach(function (btn) {
      btn.addEventListener('click', function () {
        simularLancamentos(parseInt(btn.getAttribute('data-qtd'), 10));
      });
    });
    byId('btn-pr-zerar').addEventListener('click', function () {
      estado.contagens = [0, 0, 0, 0, 0, 0];
      estado.totalLancamentos = 0;
      atualizar();
    });

    reiniciarUrna();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
