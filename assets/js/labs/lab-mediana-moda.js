/* =========================================================================
   CMAT — Laboratório Interativo: Montador de Rol, Mediana e Moda
   Livro 8 • Grupo 11 • Módulos 160 a 162 (Mediana e moda)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CENARIOS = {
    impar: {
      dados: [2, 1, 3, 2, 2, 4, 5, 3, 1, 1, 2],
      extremo: 5
    },
    par: {
      dados: [4, 7, 5, 8, 9, 4, 5, 7],
      extremo: 9
    },
    bimodal: {
      dados: [38, 38, 38, 38, 40, 42, 44, 44, 44, 44],
      extremo: 44
    },
    amodal: {
      dados: [38, 40, 42, 44],
      extremo: 44
    },
    extremo: {
      dados: [10, 12, 13, 14, 15, 15, 45],
      extremo: 45
    }
  };

  var estado = {
    ordenado: true
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtNum(v, casas) {
    var c = typeof casas === 'number' ? casas : 2;
    return Number(v).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function lerDados(txt) {
    var partes = (txt || '').split(/[;,\s]+/);
    var arr = [];
    partes.forEach(function (p) {
      var limpo = p.trim();
      if (!limpo) return;
      var v = parseFloat(limpo);
      if (isFinite(v)) arr.push(v);
    });
    return arr;
  }

  function calcularModa(rol) {
    var freq = {};
    var maxF = 0;
    rol.forEach(function (v) {
      var k = String(v);
      freq[k] = (freq[k] || 0) + 1;
      if (freq[k] > maxF) maxF = freq[k];
    });
    var chaves = Object.keys(freq).sort(function (a, b) { return parseFloat(a) - parseFloat(b); });
    if (maxF <= 1 || chaves.every(function (k) { return freq[k] === maxF; })) {
      return { tipo: 'Amodal (sem moda)', modas: [], maxF: maxF };
    }
    var modas = chaves.filter(function (k) { return freq[k] === maxF; }).map(parseFloat);
    var tipo = modas.length === 1 ? 'Unimodal' : (modas.length === 2 ? 'Bimodal' : 'Multimodal');
    return { tipo: tipo, modas: modas, maxF: maxF };
  }

  function desenhar(brutos, rol, ma, md, infoModa, idxCentro1, idxCentro2) {
    var gMalha = byId('mm-malha');
    var gCartoes = byId('mm-cartoes');
    var gReta = byId('mm-reta');

    // Malha de fundo na região da reta numérica
    var x0 = 48, x1 = 412, yReta = 290;
    var m = '';
    for (var k = 0; k <= 10; k++) {
      var sx = x0 + (k / 10) * (x1 - x0);
      m += '<line x1="' + sx.toFixed(1) + '" y1="228" x2="' + sx.toFixed(1) + '" y2="338" stroke="' + (k % 2 === 0 ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="1"></line>';
    }
    for (var r = 0; r <= 4; r++) {
      var sy = 232 + r * 26;
      m += '<line x1="' + x0 + '" y1="' + sy + '" x2="' + x1 + '" y2="' + sy + '" stroke="#f1f5f9" stroke-width="0.9"></line>';
    }
    gMalha.innerHTML = m;

    // Cartões do conjunto (brutos ou rol ordenado)
    var lista = estado.ordenado ? rol : brutos;
    var n = lista.length;
    var maxPorLinha = 9;
    var linhas = Math.ceil(n / maxPorLinha);
    var cHtml = '<text x="230" y="38" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#0f172a">' + (estado.ordenado ? 'Rol Ordenado (Crescente)' : 'Sequência Bruta (como coletada)') + ' — n = ' + n + '</text>';

    var cardW = Math.min(36, (376 - (Math.min(n, maxPorLinha) - 1) * 6) / Math.min(n, maxPorLinha));
    lista.forEach(function (val, idx) {
      var row = Math.floor(idx / maxPorLinha);
      var col = idx % maxPorLinha;
      var qtdNaLinha = (row === linhas - 1) ? (n - row * maxPorLinha) : maxPorLinha;
      var larguraLinha = qtdNaLinha * cardW + (qtdNaLinha - 1) * 6;
      var startX = 230 - larguraLinha / 2;
      var cx = startX + col * (cardW + 6);
      var cy = 54 + row * 48;

      var ehCentro = estado.ordenado && (idx === idxCentro1 || idx === idxCentro2);
      var ehModa = infoModa.modas.some(function (mv) { return Math.abs(mv - val) < 1e-9; });

      var fill = ehCentro ? '#f5f3ff' : (ehModa ? '#ecfdf5' : '#ffffff');
      var stroke = ehCentro ? '#7c3aed' : (ehModa ? '#16a34a' : '#cbd5e1');
      var sw = ehCentro ? '2.4' : (ehModa ? '1.8' : '1.2');

      cHtml += '<rect x="' + cx.toFixed(1) + '" y="' + cy + '" width="' + cardW.toFixed(1) + '" height="34" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"></rect>';
      cHtml += '<text x="' + (cx + cardW / 2).toFixed(1) + '" y="' + (cy + 21) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="' + (ehCentro ? '#6d28d9' : '#0f172a') + '">' + fmtNum(val, 1) + '</text>';
      if (ehCentro) {
        cHtml += '<text x="' + (cx + cardW / 2).toFixed(1) + '" y="' + (cy + 44) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="8" font-weight="800" fill="#6d28d9">centro</text>';
      }
    });
    gCartoes.innerHTML = cHtml;

    // Reta numérica comparando M_a, M_d e M_o
    var minV = rol[0];
    var maxV = rol[rol.length - 1];
    if (Math.abs(maxV - minV) < 1e-6) { minV -= 2; maxV += 2; }
    var padSpan = (maxV - minV) * 0.1;
    var rMin = minV - padSpan;
    var rMax = maxV + padSpan;
    function toRx(v) { return x0 + ((v - rMin) / (rMax - rMin)) * (x1 - x0); }

    var rHtml = '<text x="230" y="218" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#334155">Posição das Medidas de Tendência Central na Reta</text>';
    rHtml += '<line x1="' + x0 + '" y1="' + yReta + '" x2="' + (x1 + 10) + '" y2="' + yReta + '" stroke="#0f172a" stroke-width="1.8"></line>';
    rHtml += '<polygon points="' + (x1 + 14) + ',' + yReta + ' ' + (x1 + 6) + ',' + (yReta - 4) + ' ' + (x1 + 6) + ',' + (yReta + 4) + '" fill="#0f172a"></polygon>';

    for (var t = 0; t <= 5; t++) {
      var tv = rMin + (t / 5) * (rMax - rMin);
      var tx = toRx(tv);
      rHtml += '<line x1="' + tx.toFixed(1) + '" y1="' + (yReta - 4) + '" x2="' + tx.toFixed(1) + '" y2="' + (yReta + 4) + '" stroke="#334155" stroke-width="1.2"></line>';
      rHtml += '<text x="' + tx.toFixed(1) + '" y="' + (yReta + 16) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">' + fmtNum(tv, 1) + '</text>';
    }

    // Pontos dos dados na reta
    rol.forEach(function (v) {
      rHtml += '<circle cx="' + toRx(v).toFixed(1) + '" cy="' + yReta + '" r="3.2" fill="#94a3b8"></circle>';
    });

    // Marcador Mediana
    var xMd = toRx(md);
    var xMdLbl = Math.max(74, Math.min(386, xMd));
    rHtml += '<line x1="' + xMd.toFixed(1) + '" y1="' + (yReta - 34) + '" x2="' + xMd.toFixed(1) + '" y2="' + yReta + '" stroke="#7c3aed" stroke-width="2"></line>';
    rHtml += '<circle cx="' + xMd.toFixed(1) + '" cy="' + yReta + '" r="5.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.8"></circle>';
    rHtml += '<text x="' + xMdLbl.toFixed(1) + '" y="' + (yReta - 39) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#6d28d9">Md=' + fmtNum(md, 2) + '</text>';

    // Marcador Média
    var xMa = toRx(ma);
    var xMaLbl = Math.max(74, Math.min(386, xMa));
    rHtml += '<line x1="' + xMa.toFixed(1) + '" y1="' + yReta + '" x2="' + xMa.toFixed(1) + '" y2="' + (yReta + 32) + '" stroke="#2563eb" stroke-width="2"></line>';
    rHtml += '<circle cx="' + xMa.toFixed(1) + '" cy="' + yReta + '" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.8"></circle>';
    rHtml += '<text x="' + xMaLbl.toFixed(1) + '" y="' + (yReta + 43) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#1d4ed8">Ma=' + fmtNum(ma, 2) + '</text>';

    // Marcador Moda(s)
    infoModa.modas.forEach(function (mv) {
      var xMo = toRx(mv);
      rHtml += '<circle cx="' + xMo.toFixed(1) + '" cy="' + (yReta - 14) + '" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"></circle>';
    });
    gReta.innerHTML = rHtml;
  }

  function atualizar() {
    var inp = byId('inp-mm-dados');
    var rngExt = byId('rng-mm-extremo');
    if (!inp) return;

    var brutos = lerDados(inp.value);
    if (!brutos.length) return;

    var rol = brutos.slice().sort(function (a, b) { return a - b; });
    var n = rol.length;

    // Atualiza extremo pelo slider se o usuário o moveu
    var soma = rol.reduce(function (a, b) { return a + b; }, 0);
    var ma = soma / n;

    var md = 0;
    var idx1 = -1, idx2 = -1;
    var passoMd = '';
    if (n % 2 === 1) {
      idx1 = Math.floor(n / 2);
      md = rol[idx1];
      passoMd = 'Quantidade ímpar (' + n + ' termos): o termo central é o ' + (idx1 + 1) + 'º do rol ⇒ <strong>M<sub>d</sub> = ' + fmtNum(md, 2) + '</strong>.';
    } else {
      idx1 = n / 2 - 1;
      idx2 = n / 2;
      md = (rol[idx1] + rol[idx2]) / 2;
      passoMd = 'Quantidade par (' + n + ' termos): média dos dois centrais (' + (idx1 + 1) + 'º e ' + (idx2 + 1) + 'º) ⇒ (' + fmtNum(rol[idx1], 1) + ' + ' + fmtNum(rol[idx2], 1) + ') ÷ 2 = <strong>M<sub>d</sub> = ' + fmtNum(md, 2) + '</strong>.';
    }

    var infoModa = calcularModa(rol);
    var txtModa = infoModa.modas.length
      ? infoModa.modas.map(function (v) { return fmtNum(v, 1); }).join(' e ') + ' (' + infoModa.tipo + ' • ' + infoModa.maxF + '×)'
      : infoModa.tipo;

    if (rngExt) {
      var maiorAtual = rol[rol.length - 1];
      if (maiorAtual > parseFloat(rngExt.max)) {
        rngExt.max = Math.ceil(maiorAtual * 1.5);
      }
      rngExt.value = String(maiorAtual);
      byId('val-mm-extremo').textContent = fmtNum(maiorAtual, 1);
    }

    byId('mm-mediana-box').innerHTML = passoMd;
    byId('mm-resumo').innerHTML =
      '<div><strong>Média (M<sub>a</sub>):</strong> ' + fmtNum(ma, 2) + '</div>' +
      '<div style="color:var(--purple);"><strong>Mediana (M<sub>d</sub>):</strong> ' + fmtNum(md, 2) + '</div>' +
      '<div style="color:var(--green);"><strong>Moda (M<sub>o</sub>):</strong> ' + txtModa + '</div>';

    desenhar(brutos, rol, ma, md, infoModa, idx1, idx2);
  }

  function iniciar() {
    var inp = byId('inp-mm-dados');
    if (!inp) return;

    inp.addEventListener('input', atualizar);

    var chkRol = byId('chk-mm-rol');
    if (chkRol) {
      chkRol.addEventListener('change', function () {
        estado.ordenado = chkRol.checked;
        atualizar();
      });
    }

    var rngExt = byId('rng-mm-extremo');
    if (rngExt) {
      rngExt.addEventListener('input', function () {
        var arr = lerDados(inp.value);
        if (!arr.length) return;
        // Substitui o maior valor atual pelo valor do controle deslizante
        var idxMax = 0;
        for (var i = 1; i < arr.length; i++) {
          if (arr[i] > arr[idxMax]) idxMax = i;
        }
        arr[idxMax] = parseFloat(rngExt.value);
        inp.value = arr.join(', ');
        atualizar();
      });
    }

    document.querySelectorAll('.btn-mm-cenario').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cen = CENARIOS[btn.getAttribute('data-cenario')];
        if (!cen) return;
        inp.value = cen.dados.join(', ');
        if (rngExt) {
          rngExt.max = Math.max(80, cen.extremo * 2);
          rngExt.value = cen.extremo;
        }
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
