/* =========================================================================
   CMAT — Laboratório Interativo: Tabelas, Rol e Intervalos de Classe (a ⊢ b)
   Livro 8 • Grupo 10 • Módulos 145 e 146 (Organização de dados em tabelas)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CENARIOS = {
    moradores: {
      rotulo: 'Moradores por apartamento',
      unidade: 'moradores',
      amplitude: 1,
      dados: [2, 3, 1, 2, 2, 2, 3, 0, 0, 4, 5, 2, 3, 3, 3, 2, 4, 0, 4, 1],
      teste: 2
    },
    alturas: {
      rotulo: 'Alturas dos alunos (cm)',
      unidade: 'cm',
      amplitude: 5,
      dados: [165, 178, 173, 174, 165, 162, 177, 174, 179, 160, 161, 175, 164, 161, 175, 166, 167, 162, 171, 172],
      teste: 165
    },
    notas: {
      rotulo: 'Notas da avaliação',
      unidade: 'pontos',
      amplitude: 2,
      dados: [1.5, 3.0, 4.5, 5.0, 6.0, 6.5, 7.5, 8.0, 9.0, 2.0, 4.0, 5.5, 6.0, 7.0, 8.5, 3.5, 5.0, 6.5, 7.5, 9.5],
      teste: 6.0
    }
  };

  var estado = {
    modo: 'intervalos', // 'pontual' | 'intervalos'
    amplitude: 5,
    mostrarRol: true,
    dados: CENARIOS.alturas.dados.slice(),
    valorTeste: 165
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtNum(v, casas) {
    if (!isFinite(v)) return '—';
    var c = typeof casas === 'number' ? casas : 1;
    return Number(v).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function lerDadosTexto(txt) {
    var bruto = (txt || '').trim();
    if (!bruto) return [];
    var tokens;
    if (/[;\n]/.test(bruto)) {
      tokens = bruto.split(/[;\n]+/);
    } else if (/\d,\d/.test(bruto) && /\s+/.test(bruto)) {
      // Números decimais com vírgula separados por espaço (ex.: "1,5 3,0 4,5")
      tokens = bruto.split(/\s+/);
    } else if (bruto.indexOf(',') !== -1) {
      tokens = bruto.split(',');
    } else {
      tokens = bruto.split(/\s+/);
    }
    var nums = [];
    tokens.forEach(function (t) {
      var limpo = t.trim().replace(',', '.');
      if (!limpo) return;
      var n = parseFloat(limpo);
      if (isFinite(n)) nums.push(n);
    });
    return nums;
  }

  function construirClasses(rol, amp) {
    var min = rol[0];
    var max = rol[rol.length - 1];
    var inicio = Math.floor(min / amp) * amp;
    var classes = [];
    var a = inicio;
    var guarda = 0;
    while (a <= max && guarda < 18) {
      var b = +(a + amp).toFixed(6);
      classes.push({ a: a, b: b, fa: 0, fechadaDir: false });
      a = b;
      guarda++;
    }
    // Se algum elemento caiu exatamente no limite superior do último intervalo, cria mais uma classe aberta à direita
    if (classes.length && max >= classes[classes.length - 1].b - 1e-9) {
      var ult = classes[classes.length - 1];
      classes.push({ a: ult.b, b: +(ult.b + amp).toFixed(6), fa: 0, fechadaDir: false });
    }
    rol.forEach(function (x) {
      for (var i = 0; i < classes.length; i++) {
        if (x >= classes[i].a - 1e-9 && x < classes[i].b - 1e-9) {
          classes[i].fa++;
          break;
        }
      }
    });
    return classes;
  }

  function construirPontual(rol) {
    var mapa = {};
    var ordem = [];
    rol.forEach(function (x) {
      var k = String(x);
      if (!mapa[k]) {
        mapa[k] = { valor: x, fa: 0 };
        ordem.push(mapa[k]);
      }
      mapa[k].fa++;
    });
    return ordem;
  }

  function desenharGrafico(linhas, total, indiceDestaque) {
    var gMalha = byId('tf-malha');
    var gEixos = byId('tf-eixos');
    var gBarras = byId('tf-barras');
    if (!gMalha || !gEixos || !gBarras) return;

    var x0 = 62, y0 = 334, w = 368, h = 278;
    var yTop = y0 - h;
    var maxFa = 1;
    linhas.forEach(function (l) {
      if (l.fa > maxFa) maxFa = l.fa;
    });
    var yMax = Math.max(4, Math.ceil(maxFa * 1.2));
    var passoTick = yMax <= 8 ? 1 : Math.ceil(yMax / 6);
    yMax = Math.ceil(yMax / passoTick) * passoTick;

    // Malha quadriculada fina e linhas principais
    var m = '';
    var subPassos = 10;
    for (var s = 0; s <= subPassos; s++) {
      var sy = y0 - (s / subPassos) * h;
      var prin = (s % 2 === 0);
      m += '<line x1="' + x0 + '" y1="' + sy.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + sy.toFixed(1) + '" stroke="' + (prin ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prin ? '1' : '0.75') + '"></line>';
    }
    var nCols = Math.max(linhas.length, 1);
    var colW = w / nCols;
    for (var c = 0; c <= nCols; c++) {
      var sx = x0 + c * colW;
      m += '<line x1="' + sx.toFixed(1) + '" y1="' + yTop + '" x2="' + sx.toFixed(1) + '" y2="' + y0 + '" stroke="#f1f5f9" stroke-width="0.9"></line>';
    }
    gMalha.innerHTML = m;

    // Eixos com setas e ticks numéricos
    var e = '';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w + 10) + '" y2="' + y0 + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + (x0 + w + 14) + ',' + y0 + ' ' + (x0 + w + 6) + ',' + (y0 - 4) + ' ' + (x0 + w + 6) + ',' + (y0 + 4) + '" fill="#0f172a"></polygon>';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + x0 + ',' + (yTop - 14) + ' ' + (x0 - 4) + ',' + (yTop - 6) + ' ' + (x0 + 4) + ',' + (yTop - 6) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (x0 - 6) + '" y="' + (yTop - 16) + '" text-anchor="start" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Frequência absoluta</text>';

    for (var tv = 0; tv <= yMax; tv += passoTick) {
      var ty = y0 - (tv / yMax) * h;
      e += '<line x1="' + (x0 - 4) + '" y1="' + ty.toFixed(1) + '" x2="' + x0 + '" y2="' + ty.toFixed(1) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + (x0 - 7) + '" y="' + (ty + 3.5).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#475569">' + tv + '</text>';
    }
    gEixos.innerHTML = e;

    // Barras
    var b = '';
    var pad = Math.min(12, colW * 0.22);
    linhas.forEach(function (item, idx) {
      var bh = (item.fa / yMax) * h;
      var bx = x0 + idx * colW + pad;
      var bw = Math.max(8, colW - 2 * pad);
      var by = y0 - bh;
      var cx = bx + bw / 2;
      var destaque = (idx === indiceDestaque);
      var cor = destaque ? '#7c3aed' : '#2563eb';
      var borda = destaque ? '#4c1d95' : '#1d4ed8';

      b += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + cor + '" stroke="' + borda + '" stroke-width="1.2" opacity="0.9"></rect>';
      var fr = total > 0 ? (item.fa / total) * 100 : 0;
      if (item.fa > 0) {
        var txtTop = colW < 48 ? String(item.fa) : (item.fa + ' (' + fmtNum(fr, 0) + '%)');
        b += '<text x="' + cx.toFixed(1) + '" y="' + (by - 5).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="' + (colW < 36 ? '8.5' : '9.5') + '" font-weight="800" fill="' + (destaque ? '#6d28d9' : '#0f172a') + '">' + txtTop + '</text>';
      }
      b += '<line x1="' + cx.toFixed(1) + '" y1="' + y0 + '" x2="' + cx.toFixed(1) + '" y2="' + (y0 + 4) + '" stroke="#334155" stroke-width="1.2"></line>';
      if (linhas.length > 7) {
        var yRot = (idx % 2 === 0) ? (y0 + 15) : (y0 + 27);
        b += '<text x="' + cx.toFixed(1) + '" y="' + yRot + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="' + (linhas.length > 11 ? '7.4' : '8.2') + '" font-weight="700" fill="#334155">' + item.rotuloCurto + '</text>';
      } else {
        b += '<text x="' + cx.toFixed(1) + '" y="' + (y0 + 16) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.2" font-weight="700" fill="#334155">' + item.rotuloCurto + '</text>';
      }
    });
    gBarras.innerHTML = b;
  }

  function atualizar() {
    var inpDados = byId('inp-tf-dados');
    var rngAmp = byId('rng-tf-amp');
    var rngTeste = byId('rng-tf-teste');
    if (!inpDados || !rngAmp) return;

    var dados = lerDadosTexto(inpDados.value);
    if (!dados.length) {
      byId('tf-diagnostico').innerHTML = '<span style="color:var(--red);">Digite ao menos um valor numérico válido separado por vírgula ou ponto e vírgula.</span>';
      return;
    }
    estado.dados = dados;
    estado.amplitude = parseFloat(rngAmp.value) || 5;
    byId('val-tf-amp').textContent = fmtNum(estado.amplitude, 1);

    var rol = dados.slice().sort(function (a, b) { return a - b; });
    var min = rol[0];
    var max = rol[rol.length - 1];
    var total = rol.length;

    // Atualiza faixa do verificador de extremo
    if (rngTeste) {
      var minR = Math.floor(min / estado.amplitude) * estado.amplitude;
      var maxR = Math.ceil((max + estado.amplitude) / estado.amplitude) * estado.amplitude;
      rngTeste.min = minR;
      rngTeste.max = maxR;
      rngTeste.step = estado.amplitude >= 5 ? 1 : 0.5;
      var vt = parseFloat(rngTeste.value);
      if (!isFinite(vt) || vt < minR || vt > maxR) {
        vt = minR + estado.amplitude;
        rngTeste.value = vt;
      }
      estado.valorTeste = vt;
      byId('val-tf-teste').textContent = fmtNum(vt, 1);
    }

    var linhas = [];
    var indiceDestaque = -1;

    if (estado.modo === 'intervalos') {
      var classes = construirClasses(rol, estado.amplitude);
      classes.forEach(function (cl, idx) {
        var rot = fmtNum(cl.a, 1) + ' ⊢ ' + fmtNum(cl.b, 1);
        var rotNot = '[' + fmtNum(cl.a, 1) + '; ' + fmtNum(cl.b, 1) + '[';
        linhas.push({
          rotulo: rot + ' <span style="color:var(--text-muted); font-size:0.75rem;">' + rotNot + '</span>',
          rotuloCurto: fmtNum(cl.a, 1) + '⊢' + fmtNum(cl.b, 1),
          fa: cl.fa,
          a: cl.a,
          b: cl.b
        });
        if (estado.valorTeste >= cl.a - 1e-9 && estado.valorTeste < cl.b - 1e-9) {
          indiceDestaque = idx;
        }
      });
    } else {
      var pontos = construirPontual(rol);
      pontos.forEach(function (p, idx) {
        linhas.push({
          rotulo: fmtNum(p.valor, 1),
          rotuloCurto: fmtNum(p.valor, 1),
          fa: p.fa
        });
        if (Math.abs(p.valor - estado.valorTeste) < 1e-9) indiceDestaque = idx;
      });
    }

    // Diagnóstico de extremos e verificador a ⊢ b
    var diag = '<strong>Total de dados:</strong> ' + total + ' • <strong>Mínimo:</strong> ' + fmtNum(min, 1) + ' • <strong>Máximo:</strong> ' + fmtNum(max, 1) + ' • <strong>Amplitude total:</strong> ' + fmtNum(max - min, 1);
    if (estado.modo === 'intervalos' && indiceDestaque !== -1) {
      var clSel = linhas[indiceDestaque];
      var ehBorda = Math.abs(estado.valorTeste - clSel.a) < 1e-9;
      diag += '<br/><span style="color:var(--purple);"><strong>Regra de intervalo (' + fmtNum(estado.valorTeste, 1) + '):</strong></span> pertence à classe <strong>' + clSel.rotuloCurto + '</strong>' + (ehBorda ? ' (entra no limite fechado à esquerda e <strong>não</strong> no intervalo anterior aberto à direita!).' : '.');
    }
    byId('tf-diagnostico').innerHTML = diag;

    // Rol ordenado
    var boxRol = byId('tf-rol');
    if (boxRol) {
      if (estado.mostrarRol) {
        boxRol.style.display = 'block';
        boxRol.innerHTML = '<strong>Rol ordenado (crescente):</strong> ' + rol.map(function (v, idx) {
          if (idx === 0) return '<span style="color:var(--blue); font-weight:800;">' + fmtNum(v, 1) + ' (mín)</span>';
          if (idx === rol.length - 1) return '<span style="color:var(--red); font-weight:800;">' + fmtNum(v, 1) + ' (máx)</span>';
          return fmtNum(v, 1);
        }).join(', ');
      } else {
        boxRol.style.display = 'none';
      }
    }

    // Tabela de frequências
    var tHtml = '<table style="width:100%; border-collapse:collapse; font-size:0.8rem; text-align:center;"><thead><tr style="background:var(--bg-subtle);"><th style="padding:0.32rem; border:1px solid var(--border);">' + (estado.modo === 'intervalos' ? 'Classe (a ⊢ b)' : 'Valor') + '</th><th style="padding:0.32rem; border:1px solid var(--border);">Freq. Absoluta</th><th style="padding:0.32rem; border:1px solid var(--border);">Freq. Relativa (%)</th></tr></thead><tbody>';
    linhas.forEach(function (l, idx) {
      var fr = total > 0 ? (l.fa / total) * 100 : 0;
      var bg = (idx === indiceDestaque) ? 'background:#f5f3ff;' : '';
      tHtml += '<tr style="' + bg + '"><td style="padding:0.28rem; border:1px solid var(--border); font-weight:700;">' + l.rotulo + '</td><td style="padding:0.28rem; border:1px solid var(--border);">' + l.fa + '</td><td style="padding:0.28rem; border:1px solid var(--border);">' + fmtNum(fr, 1) + '%</td></tr>';
    });
    tHtml += '<tr style="background:var(--bg-subtle); font-weight:800;"><td style="padding:0.3rem; border:1px solid var(--border);">Total</td><td style="padding:0.3rem; border:1px solid var(--border);">' + total + '</td><td style="padding:0.3rem; border:1px solid var(--border);">100%</td></tr></tbody></table>';
    byId('tf-tabela').innerHTML = tHtml;

    // Mostrar/ocultar controles exclusivos de intervalos
    var wrapAmp = byId('wrap-tf-amp');
    if (wrapAmp) wrapAmp.style.display = (estado.modo === 'intervalos') ? 'block' : 'none';

    desenharGrafico(linhas, total, indiceDestaque);
  }

  function iniciar() {
    var inp = byId('inp-tf-dados');
    if (!inp) return;

    inp.addEventListener('input', atualizar);
    byId('rng-tf-amp').addEventListener('input', atualizar);
    byId('rng-tf-teste').addEventListener('input', atualizar);

    var chkRol = byId('chk-tf-rol');
    if (chkRol) {
      chkRol.addEventListener('change', function () {
        estado.mostrarRol = chkRol.checked;
        atualizar();
      });
    }

    document.querySelectorAll('.btn-tf-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.modo = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-tf-modo').forEach(function (b) {
          b.className = 'btn btn-sm ' + (b === btn ? 'btn-blue' : 'btn-outline') + ' btn-tf-modo';
        });
        atualizar();
      });
    });

    document.querySelectorAll('.btn-tf-cenario').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var chave = btn.getAttribute('data-cenario');
        var cen = CENARIOS[chave];
        if (!cen) return;
        inp.value = cen.dados.map(function (v) { return String(v); }).join(', ');
        byId('rng-tf-amp').value = cen.amplitude;
        byId('rng-tf-teste').value = cen.teste;
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
