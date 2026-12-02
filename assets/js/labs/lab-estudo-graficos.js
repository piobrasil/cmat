/* =========================================================================
   CMAT — Laboratório Interativo: Estúdio de Gráficos e Distorções Visuais
   Livro 8 • Grupo 10 • Módulos 147 a 150 (Estudo de gráficos)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CENARIOS = {
    marcas: {
      titulo: 'Preferência por Marca (%)',
      unidade: '%',
      categorias: ['Marca 1', 'Marca 2', 'Marca 3', 'Marca 4', 'Marca 5'],
      valores: [30, 19, 14, 25, 12],
      cores: ['#2563eb', '#0891b2', '#16a34a', '#7c3aed', '#f59e0b']
    },
    matriz: {
      titulo: 'Matriz Elétrica Brasileira (%)',
      unidade: '%',
      categorias: ['Hidráulica', 'Gás natural', 'Biomassa', 'Solar/Eólica', 'Outras'],
      valores: [65.2, 10.5, 8.2, 6.9, 9.2],
      cores: ['#0284c7', '#2563eb', '#16a34a', '#eab308', '#64748b']
    },
    pesquisa: {
      titulo: 'Evolução de Intenção de Votos (%)',
      unidade: '%',
      categorias: ['2/set', '7/set', '12/set', '27/set', '7/out'],
      dias: [0, 5, 10, 25, 35],
      valores: [24, 26, 28, 28, 35],
      cores: ['#2563eb', '#0891b2', '#16a34a', '#7c3aed', '#f59e0b']
    }
  };

  var PIRAMIDE_MS = [
    { faixa: '0-14', h: 11.4, m: 11.0 },
    { faixa: '15-29', h: 13.0, m: 12.6 },
    { faixa: '30-44', h: 11.7, m: 11.9 },
    { faixa: '45-59', h: 8.6, m: 9.0 },
    { faixa: '60+', h: 5.1, m: 5.7 }
  ];

  var estado = {
    modo: 'colunas', // 'colunas' | 'segmentos' | 'setores' | 'piramide'
    cenario: 'marcas',
    corteY: 0,
    eixoUniforme: false,
    faixaPiramide: 1
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtNum(v, casas) {
    var c = typeof casas === 'number' ? casas : 1;
    return Number(v).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function polarParaCart(cx, cy, r, angDeg) {
    var rad = (angDeg - 90) * Math.PI / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function caminhoSetor(cx, cy, r, angIni, angFim) {
    var p1 = polarParaCart(cx, cy, r, angIni);
    var p2 = polarParaCart(cx, cy, r, angFim);
    var grande = (angFim - angIni) > 180 ? 1 : 0;
    return 'M ' + cx + ' ' + cy + ' L ' + p1.x.toFixed(2) + ' ' + p1.y.toFixed(2) +
           ' A ' + r + ' ' + r + ' 0 ' + grande + ' 1 ' + p2.x.toFixed(2) + ' ' + p2.y.toFixed(2) + ' Z';
  }

  function desenharColunasOuSegmentos(cen) {
    var gMalha = byId('eg-malha');
    var gEixos = byId('eg-eixos');
    var gGrafico = byId('eg-grafico');
    var x0 = 64, y0 = 330, w = 366, h = 266;
    var yTop = y0 - h;

    var vals = cen.valores;
    var maxVal = Math.max.apply(null, vals);
    var minVal = Math.min.apply(null, vals);
    var limiteCorte = Math.max(0, Math.floor(minVal - 2));
    var baseY = Math.min(estado.corteY, limiteCorte);
    var topoY = Math.ceil((maxVal + 5) / 5) * 5;
    if (topoY <= baseY) topoY = baseY + 10;

    // Malha
    var m = '';
    for (var s = 0; s <= 10; s++) {
      var sy = y0 - (s / 10) * h;
      var prin = (s % 2 === 0);
      m += '<line x1="' + x0 + '" y1="' + sy.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + sy.toFixed(1) + '" stroke="' + (prin ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prin ? '1' : '0.75') + '"></line>';
    }
    for (var c = 0; c <= 10; c++) {
      var sx = x0 + (c / 10) * w;
      m += '<line x1="' + sx.toFixed(1) + '" y1="' + yTop + '" x2="' + sx.toFixed(1) + '" y2="' + y0 + '" stroke="#f1f5f9" stroke-width="0.75"></line>';
    }
    gMalha.innerHTML = m;

    // Eixos + Ticks
    var e = '';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w + 8) + '" y2="' + y0 + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + x0 + ',' + (yTop - 14) + ' ' + (x0 - 4) + ',' + (yTop - 6) + ' ' + (x0 + 4) + ',' + (yTop - 6) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (x0 + 6) + '" y="' + (yTop - 14) + '" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#0f172a">' + cen.titulo + '</text>';

    for (var t = 0; t <= 5; t++) {
      var vTick = baseY + (t / 5) * (topoY - baseY);
      var ty = y0 - (t / 5) * h;
      e += '<line x1="' + (x0 - 4) + '" y1="' + ty.toFixed(1) + '" x2="' + x0 + '" y2="' + ty.toFixed(1) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + (x0 - 7) + '" y="' + (ty + 3.5).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="700" fill="' + (baseY > 0 && t === 0 ? '#dc2626' : '#475569') + '">' + fmtNum(vTick, 1) + '%</text>';
    }
    if (baseY > 0) {
      e += '<text x="' + (x0 + w / 2) + '" y="' + (y0 + 34) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">⚠ Eixo truncado em ' + fmtNum(baseY, 0) + '% (não começa em 0%)</text>';
    }
    gEixos.innerHTML = e;

    var g = '';
    var n = vals.length;
    if (estado.modo === 'colunas') {
      var colW = w / n;
      var pad = colW * 0.22;
      vals.forEach(function (v, idx) {
        var frac = (v - baseY) / (topoY - baseY);
        var bh = Math.max(2, frac * h);
        var bx = x0 + idx * colW + pad;
        var bw = colW - 2 * pad;
        var by = y0 - bh;
        var cx = bx + bw / 2;
        g += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + cen.cores[idx] + '" opacity="0.9"></rect>';
        g += '<text x="' + cx.toFixed(1) + '" y="' + (by - 5).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">' + fmtNum(v, 1) + '%</text>';
        g += '<text x="' + cx.toFixed(1) + '" y="' + (y0 + 16) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#334155">' + cen.categorias[idx] + '</text>';
      });
    } else {
      // Gráfico de segmentos
      var pts = [];
      var dias = cen.dias || null;
      var maxDia = dias ? dias[dias.length - 1] : (n - 1);
      vals.forEach(function (v, idx) {
        var px;
        if (dias && !estado.eixoUniforme) {
          px = x0 + 20 + (dias[idx] / maxDia) * (w - 40);
        } else {
          px = x0 + 25 + (idx / Math.max(1, n - 1)) * (w - 50);
        }
        var py = y0 - ((v - baseY) / (topoY - baseY)) * h;
        pts.push({ x: px, y: py, v: v, cat: cen.categorias[idx] });
      });
      var pathStr = pts.map(function (p, i) { return (i === 0 ? 'M ' : 'L ') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); }).join(' ');
      g += '<path d="' + pathStr + '" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"></path>';
      pts.forEach(function (p) {
        g += '<line x1="' + p.x.toFixed(1) + '" y1="' + y0 + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 2"></line>';
        g += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="2"></circle>';
        g += '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 9).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#1e40af">' + fmtNum(p.v, 1) + '%</text>';
        g += '<text x="' + p.x.toFixed(1) + '" y="' + (y0 + 16) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#334155">' + p.cat + '</text>';
      });
      if (dias && estado.eixoUniforme) {
        g += '<text x="' + (x0 + w / 2) + '" y="' + (y0 + 34) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">⚠ Espaçamento temporal desproporcional (5 dias = 15 dias!)</text>';
      }
    }
    gGrafico.innerHTML = g;
  }

  function desenharSetores(cen) {
    byId('eg-malha').innerHTML = '';
    byId('eg-eixos').innerHTML = '<text x="230" y="42" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">' + cen.titulo + ' — Setores (360°)</text>';
    var soma = cen.valores.reduce(function (acc, v) { return acc + v; }, 0) || 1;
    var cx = 158, cy = 206, r = 110;
    var ang = 0;
    var g = '';
    cen.valores.forEach(function (v, idx) {
      var frac = v / soma;
      var deg = frac * 360;
      var path = caminhoSetor(cx, cy, r, ang, ang + deg);
      g += '<path d="' + path + '" fill="' + cen.cores[idx] + '" stroke="#ffffff" stroke-width="2"></path>';
      if (deg >= 22) {
        var mid = polarParaCart(cx, cy, r * 0.64, ang + deg / 2);
        g += '<text x="' + mid.x.toFixed(1) + '" y="' + (mid.y + 3).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#ffffff">' + fmtNum(deg, 0) + '°</text>';
      }
      // Legenda lateral
      var ly = 108 + idx * 42;
      var pctRel = frac * 100;
      var txtSub = Math.abs(soma - 100) > 0.5
        ? (fmtNum(v, 1) + '% (' + fmtNum(pctRel, 1) + '%) → ' + fmtNum(deg, 1) + '°')
        : (fmtNum(v, 1) + '% → ' + fmtNum(deg, 1) + '°');
      g += '<rect x="288" y="' + ly + '" width="13" height="13" rx="3" fill="' + cen.cores[idx] + '"></rect>';
      g += '<text x="306" y="' + (ly + 10.5) + '" font-family="-apple-system, sans-serif" font-size="9.8" font-weight="800" fill="#0f172a">' + cen.categorias[idx] + '</text>';
      g += '<text x="306" y="' + (ly + 23) + '" font-family="-apple-system, sans-serif" font-size="8.6" font-weight="600" fill="#475569">' + txtSub + '</text>';
      ang += deg;
    });
    if (Math.abs(soma - 100) > 0.5) {
      g += '<text x="230" y="356" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="8.6" font-weight="700" fill="#b45309">Série temporal (soma = ' + fmtNum(soma, 1) + '%): setores aplicam-se a partes de um todo (100%).</text>';
    }
    byId('eg-grafico').innerHTML = g;
  }

  function desenharPiramide() {
    var gMalha = byId('eg-malha');
    var gEixos = byId('eg-eixos');
    var gGrafico = byId('eg-grafico');
    var cx = 230, yBot = 330, h = 250, wMeio = 155;
    var yTop = yBot - h;

    var m = '';
    for (var k = -3; k <= 3; k++) {
      var sx = cx + (k / 3) * wMeio;
      m += '<line x1="' + sx.toFixed(1) + '" y1="' + yTop + '" x2="' + sx.toFixed(1) + '" y2="' + yBot + '" stroke="' + (k === 0 ? '#94a3b8' : '#e2e8f0') + '" stroke-width="1"></line>';
    }
    gMalha.innerHTML = m;

    var e = '<text x="230" y="42" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">Pirâmide Etária — Distribuição (%) por Sexo e Idade</text>';
    e += '<line x1="' + (cx - wMeio) + '" y1="' + yBot + '" x2="' + (cx + wMeio) + '" y2="' + yBot + '" stroke="#0f172a" stroke-width="1.6"></line>';
    e += '<line x1="' + cx + '" y1="' + yTop + '" x2="' + cx + '" y2="' + yBot + '" stroke="#0f172a" stroke-width="1.6"></line>';
    e += '<text x="' + (cx - wMeio * 0.5) + '" y="' + (yTop - 8) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#2563eb">Homens (%)</text>';
    e += '<text x="' + (cx + wMeio * 0.5) + '" y="' + (yTop - 8) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#7c3aed">Mulheres (%)</text>';
    [0, 5, 10, 15].forEach(function (v) {
      var dx = (v / 15) * wMeio;
      e += '<text x="' + (cx - dx).toFixed(1) + '" y="' + (yBot + 14) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">' + v + '%</text>';
      if (v > 0) {
        e += '<text x="' + (cx + dx).toFixed(1) + '" y="' + (yBot + 14) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">' + v + '%</text>';
      }
    });
    gEixos.innerHTML = e;

    var g = '';
    var n = PIRAMIDE_MS.length;
    var rowH = h / n;
    PIRAMIDE_MS.forEach(function (item, idx) {
      var by = yBot - (idx + 1) * rowH + 8;
      var bh = rowH - 16;
      var wh = (item.h / 15) * wMeio;
      var wm = (item.m / 15) * wMeio;
      var sel = (idx === estado.faixaPiramide);
      g += '<rect x="' + (cx - wh).toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + wh.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="#2563eb" opacity="' + (sel ? '1' : '0.68') + '"></rect>';
      g += '<rect x="' + cx + '" y="' + by.toFixed(1) + '" width="' + wm.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="#7c3aed" opacity="' + (sel ? '1' : '0.68') + '"></rect>';
      g += '<rect x="' + (cx - 22) + '" y="' + (by + bh / 2 - 8).toFixed(1) + '" width="44" height="16" rx="4" fill="#ffffff" stroke="' + (sel ? '#0f172a' : '#cbd5e1') + '"></rect>';
      g += '<text x="' + cx + '" y="' + (by + bh / 2 + 3.5).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">' + item.faixa + '</text>';
    });
    gGrafico.innerHTML = g;
  }

  function atualizar() {
    var cen = CENARIOS[estado.cenario];
    var rngCorte = byId('rng-eg-corte');
    var chkTempo = byId('chk-eg-tempo');
    var rngFaixa = byId('rng-eg-faixa');

    if (rngCorte) {
      var minVal = Math.min.apply(null, cen.valores);
      rngCorte.max = Math.max(0, Math.floor(minVal - 2));
      if (parseFloat(rngCorte.value) > parseFloat(rngCorte.max)) rngCorte.value = rngCorte.max;
      estado.corteY = parseFloat(rngCorte.value) || 0;
      byId('val-eg-corte').textContent = fmtNum(estado.corteY, 0) + '%';
    }
    if (chkTempo) {
      estado.eixoUniforme = chkTempo.checked;
    }
    if (rngFaixa) {
      estado.faixaPiramide = parseInt(rngFaixa.value, 10) || 0;
      byId('val-eg-faixa').textContent = PIRAMIDE_MS[estado.faixaPiramide].faixa + ' anos';
    }

    // Visibilidade dos controles por modo
    byId('wrap-eg-corte').style.display = (estado.modo === 'colunas' || estado.modo === 'segmentos') ? 'block' : 'none';
    byId('wrap-eg-tempo').style.display = (estado.modo === 'segmentos' && estado.cenario === 'pesquisa') ? 'flex' : 'none';
    byId('wrap-eg-faixa').style.display = (estado.modo === 'piramide') ? 'block' : 'none';

    if (estado.modo === 'setores') {
      desenharSetores(cen);
    } else if (estado.modo === 'piramide') {
      desenharPiramide();
    } else {
      desenharColunasOuSegmentos(cen);
    }

    // Telemetria e tabela
    var tel = byId('eg-telemetria');
    if (estado.modo === 'piramide') {
      var fx = PIRAMIDE_MS[estado.faixaPiramide];
      tel.innerHTML = '<strong>Faixa etária ' + fx.faixa + ' anos:</strong> Homens = <strong>' + fmtNum(fx.h, 1) + '%</strong> • Mulheres = <strong>' + fmtNum(fx.m, 1) + '%</strong> • Total da faixa = <strong>' + fmtNum(fx.h + fx.m, 1) + '%</strong> da população.';
    } else if (estado.modo === 'setores') {
      var soma = cen.valores.reduce(function (a, b) { return a + b; }, 0);
      var linhasTab = cen.categorias.map(function (cat, i) {
        var ang = (cen.valores[i] / soma) * 360;
        return '<tr><td style="padding:0.25rem; border:1px solid var(--border); font-weight:700;">' + cat + '</td><td style="padding:0.25rem; border:1px solid var(--border);">' + fmtNum(cen.valores[i], 1) + '%</td><td style="padding:0.25rem; border:1px solid var(--border);">' + fmtNum(ang, 1) + '°</td></tr>';
      }).join('');
      tel.innerHTML = '<strong>Conversão para ângulo central (regra de três com 360°):</strong><table style="width:100%; border-collapse:collapse; font-size:0.78rem; text-align:center; margin-top:0.45rem;"><thead><tr style="background:var(--bg-subtle);"><th style="padding:0.25rem; border:1px solid var(--border);">Categoria</th><th style="padding:0.25rem; border:1px solid var(--border);">%</th><th style="padding:0.25rem; border:1px solid var(--border);">Ângulo</th></tr></thead><tbody>' + linhasTab + '</tbody></table>';
    } else {
      var maxV = Math.max.apply(null, cen.valores);
      var minV = Math.min.apply(null, cen.valores);
      var razaoReal = maxV / minV;
      var razaoVisual = (maxV - estado.corteY) / Math.max(0.5, minV - estado.corteY);
      if (estado.corteY > 0) {
        tel.innerHTML = '<strong style="color:var(--red);">Alerta de Distorção (IBGE):</strong> O maior valor (' + fmtNum(maxV, 1) + '%) é <strong>' + fmtNum(razaoReal, 1) + '×</strong> o menor (' + fmtNum(minV, 1) + '%), mas ao cortar o eixo em ' + fmtNum(estado.corteY, 0) + '%, a barra maior parece <strong>' + fmtNum(razaoVisual, 1) + '×</strong> maior! Sempre verifique se o eixo começa no zero.';
      } else if (estado.modo === 'segmentos' && estado.cenario === 'pesquisa' && estado.eixoUniforme) {
        tel.innerHTML = '<strong style="color:var(--red);">Alerta de Escala Temporal:</strong> Entre 12/set e 27/set passaram-se <strong>15 dias</strong> (3× mais que os intervalos de 5 dias). Colocar todas as datas à mesma distância achata ou distorce a inclinação real da curva!';
      } else {
        tel.innerHTML = '<strong style="color:var(--green);">Leitura Proporcional Íntegra:</strong> Eixo vertical partindo de <strong>0%</strong> e escalas constantes garantem que a razão visual entre as alturas corresponda exatamente à razão numérica (' + fmtNum(razaoReal, 1) + '×).';
      }
    }
  }

  function iniciar() {
    if (!byId('svg-estudo-graficos')) return;

    document.querySelectorAll('.btn-eg-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.modo = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-eg-modo').forEach(function (b) {
          b.className = 'btn btn-sm ' + (b === btn ? 'btn-blue' : 'btn-outline') + ' btn-eg-modo';
        });
        atualizar();
      });
    });

    document.querySelectorAll('.btn-eg-cenario').forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.cenario = btn.getAttribute('data-cenario');
        if (estado.cenario === 'pesquisa' && estado.modo === 'colunas') {
          estado.modo = 'segmentos';
          document.querySelectorAll('.btn-eg-modo').forEach(function (b) {
            b.className = 'btn btn-sm ' + (b.getAttribute('data-modo') === 'segmentos' ? 'btn-blue' : 'btn-outline') + ' btn-eg-modo';
          });
        }
        document.querySelectorAll('.btn-eg-cenario').forEach(function (b) {
          b.className = 'btn btn-sm ' + (b === btn ? 'btn-blue' : 'btn-outline') + ' btn-eg-cenario';
        });
        byId('rng-eg-corte').value = 0;
        atualizar();
      });
    });

    byId('rng-eg-corte').addEventListener('input', atualizar);
    byId('chk-eg-tempo').addEventListener('change', atualizar);
    byId('rng-eg-faixa').addEventListener('input', atualizar);

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
