/* =========================================================================
   CMAT — Laboratório Interativo: Balança da Média Aritmética e Ponderada
   Livro 8 • Grupo 11 • Módulos 157 a 159 (Média aritmética e média ponderada)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CENARIOS = {
    boletim: {
      titulo: 'Boletim com Pesos (0 a 10)',
      escalaMax: 10,
      itens: [
        { nome: 'Avaliação 1', valor: 6.5, peso: 3 },
        { nome: 'Avaliação 2', valor: 7.5, peso: 3 },
        { nome: 'Trabalho 1', valor: 5.5, peso: 2 },
        { nome: 'Trabalho 2', valor: 9.0, peso: 1 }
      ]
    },
    disciplinas: {
      titulo: 'Notas por Disciplina (Pesos Iguais)',
      escalaMax: 10,
      itens: [
        { nome: 'Matemática', valor: 9.5, peso: 1 },
        { nome: 'Português', valor: 8.5, peso: 1 },
        { nome: 'História', valor: 6.9, peso: 1 },
        { nome: 'Ciências', valor: 5.3, peso: 1 },
        { nome: 'Artes', valor: 4.2, peso: 1 }
      ]
    },
    massas: {
      titulo: 'Massas Repetidas (Frequência = Peso)',
      escalaMax: 100,
      itens: [
        { nome: 'Grupo 80 kg', valor: 80, peso: 3 },
        { nome: 'Grupo 82 kg', valor: 82, peso: 4 },
        { nome: 'Grupo 86 kg', valor: 86, peso: 3 }
      ]
    }
  };

  var estado = {
    modo: 'balanca', // 'balanca' | 'meta'
    escalaMax: 10,
    itens: JSON.parse(JSON.stringify(CENARIOS.boletim.itens))
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtNum(v, casas) {
    var c = typeof casas === 'number' ? casas : 2;
    return Number(v).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function calcularMedias(itens) {
    var somaSimples = 0;
    var somaProd = 0;
    var somaPesos = 0;
    itens.forEach(function (it) {
      somaSimples += it.valor;
      somaProd += it.valor * it.peso;
      somaPesos += it.peso;
    });
    return {
      ma: itens.length ? (somaSimples / itens.length) : 0,
      mp: somaPesos ? (somaProd / somaPesos) : 0,
      somaProd: somaProd,
      somaPesos: somaPesos
    };
  }

  function desenharGrafico(itens, ma, mp, escalaMax, metaInfo) {
    var gMalha = byId('med-malha');
    var gEixos = byId('med-eixos');
    var gBarras = byId('med-barras');
    var x0 = 62, y0 = 326, w = 368, h = 258;
    var yTop = y0 - h;

    var m = '';
    for (var s = 0; s <= 10; s++) {
      var sy = y0 - (s / 10) * h;
      m += '<line x1="' + x0 + '" y1="' + sy.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + sy.toFixed(1) + '" stroke="' + (s % 2 === 0 ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (s % 2 === 0 ? '1' : '0.75') + '"></line>';
    }
    var nCols = Math.max(itens.length, 1);
    for (var c = 0; c <= nCols; c++) {
      var sx = x0 + (c / nCols) * w;
      m += '<line x1="' + sx.toFixed(1) + '" y1="' + yTop + '" x2="' + sx.toFixed(1) + '" y2="' + y0 + '" stroke="#f1f5f9" stroke-width="0.85"></line>';
    }
    gMalha.innerHTML = m;

    var e = '';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w + 8) + '" y2="' + y0 + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + x0 + ',' + (yTop - 14) + ' ' + (x0 - 4) + ',' + (yTop - 6) + ' ' + (x0 + 4) + ',' + (yTop - 6) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (x0 + 6) + '" y="' + (yTop - 12) + '" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#0f172a">' + (metaInfo ? 'Meta na Última Avaliação' : 'Comparativo de Valores e Média') + '</text>';

    for (var t = 0; t <= 5; t++) {
      var valT = (t / 5) * escalaMax;
      var ty = y0 - (t / 5) * h;
      e += '<line x1="' + (x0 - 4) + '" y1="' + ty.toFixed(1) + '" x2="' + x0 + '" y2="' + ty.toFixed(1) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + (x0 - 7) + '" y="' + (ty + 3.5).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.2" font-weight="700" fill="#475569">' + fmtNum(valT, 0) + '</text>';
    }
    gEixos.innerHTML = e;

    var b = '';
    var colW = w / nCols;
    var pad = Math.min(16, colW * 0.24);
    itens.forEach(function (it, idx) {
      var vClamp = Math.max(0, Math.min(escalaMax, it.valor));
      var bh = (vClamp / escalaMax) * h;
      var bx = x0 + idx * colW + pad;
      var bw = Math.max(12, colW - 2 * pad);
      var by = y0 - bh;
      var cx = bx + bw / 2;
      var ehMeta = metaInfo && idx === itens.length - 1;
      var cor = ehMeta ? (metaInfo.possivel ? '#16a34a' : '#dc2626') : '#2563eb';
      b += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + cor + '" opacity="0.88"></rect>';
      var txtVal = (ehMeta && it.valor > escalaMax) ? (fmtNum(it.valor, 1) + ' (>10!)') : fmtNum(it.valor, 1);
      var yVal = (ehMeta && it.valor > escalaMax) ? (by + 14) : (by - 6);
      var corVal = (ehMeta && it.valor > escalaMax) ? '#ffffff' : '#0f172a';
      b += '<text x="' + cx.toFixed(1) + '" y="' + yVal.toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="' + corVal + '">' + txtVal + '</text>';
      b += '<text x="' + cx.toFixed(1) + '" y="' + (y0 + 15) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="8.6" font-weight="700" fill="#334155">' + it.nome + '</text>';
      b += '<text x="' + cx.toFixed(1) + '" y="' + (y0 + 27) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="8" font-weight="700" fill="#64748b">peso ' + it.peso + '</text>';
    });

    if (metaInfo) {
      var yMeta = y0 - (Math.min(escalaMax, metaInfo.alvo) / escalaMax) * h;
      b += '<line x1="' + x0 + '" y1="' + yMeta.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + yMeta.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="6 3"></line>';
      var yMetaLbl = yMeta < yTop + 18 ? (yMeta + 13) : (yMeta - 5);
      b += '<text x="' + (x0 + 6) + '" y="' + yMetaLbl.toFixed(1) + '" text-anchor="start" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#6d28d9">Média-alvo = ' + fmtNum(metaInfo.alvo, 1) + '</text>';
    } else {
      var yMa = y0 - (Math.min(escalaMax, ma) / escalaMax) * h;
      var yMp = y0 - (Math.min(escalaMax, mp) / escalaMax) * h;
      b += '<line x1="' + x0 + '" y1="' + yMa.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + yMa.toFixed(1) + '" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 3"></line>';
      b += '<text x="' + (x0 + 6) + '" y="' + (yMa - 5).toFixed(1) + '" font-family="-apple-system, sans-serif" font-size="9" font-weight="800" fill="#15803d">Mₐ = ' + fmtNum(ma, 2) + '</text>';
      if (Math.abs(mp - ma) > 0.01) {
        b += '<line x1="' + x0 + '" y1="' + yMp.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + yMp.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.2"></line>';
        b += '<text x="' + (x0 + w - 4) + '" y="' + (yMp + 12).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.2" font-weight="800" fill="#6d28d9">Mₚ = ' + fmtNum(mp, 2) + '</text>';
      }
    }
    gBarras.innerHTML = b;
  }

  function renderizarControlesItens() {
    var cont = byId('med-lista-itens');
    if (!cont) return;
    var html = '';
    estado.itens.forEach(function (it, idx) {
      var passoV = estado.escalaMax <= 10 ? 0.1 : 1;
      var minV = estado.escalaMax <= 10 ? 0 : 50;
      html +=
        '<div style="display:grid; grid-template-columns:1.1fr 1fr 0.7fr; gap:0.4rem; align-items:center; margin-bottom:0.4rem; font-size:0.8rem;">' +
          '<span style="font-weight:700; color:var(--text-main);">' + it.nome + '</span>' +
          '<input type="range" class="med-inp-val" data-idx="' + idx + '" min="' + minV + '" max="' + estado.escalaMax + '" step="' + passoV + '" value="' + it.valor + '" />' +
          '<div style="display:flex; align-items:center; gap:0.25rem; justify-content:flex-end;">' +
            '<span style="font-weight:800; color:var(--blue); min-width:30px; text-align:right;">' + fmtNum(it.valor, 1) + '</span>' +
            '<input type="number" class="med-inp-peso" data-idx="' + idx + '" min="1" max="10" value="' + it.peso + '" title="Peso" style="width:42px; padding:0.18rem; border:1px solid var(--border); border-radius:4px; text-align:center; font-weight:700;" />' +
          '</div>' +
        '</div>';
    });
    cont.innerHTML = html;

    cont.querySelectorAll('.med-inp-val').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var i = parseInt(inp.getAttribute('data-idx'), 10);
        estado.itens[i].valor = parseFloat(inp.value) || 0;
        var spanVal = inp.nextElementSibling ? inp.nextElementSibling.querySelector('span') : null;
        if (spanVal) spanVal.textContent = fmtNum(estado.itens[i].valor, 1);
        atualizar();
      });
    });
    cont.querySelectorAll('.med-inp-peso').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var i = parseInt(inp.getAttribute('data-idx'), 10);
        var p = parseInt(inp.value, 10);
        estado.itens[i].peso = (isFinite(p) && p >= 1) ? p : 1;
        atualizar();
      });
    });
  }

  function atualizar() {
    if (estado.modo === 'balanca') {
      var res = calcularMedias(estado.itens);
      byId('med-resultado').innerHTML =
        '<div><strong>Média Aritmética (M<sub>a</sub>):</strong> ' + fmtNum(res.ma, 2) + '</div>' +
        '<div style="color:var(--purple);"><strong>Média Ponderada (M<sub>p</sub>):</strong> ' + fmtNum(res.mp, 2) + ' <span style="font-size:0.78rem; color:var(--text-sec);">(' + fmtNum(res.somaProd, 1) + ' ÷ ' + res.somaPesos + ')</span></div>';
      desenharGrafico(estado.itens, res.ma, res.mp, estado.escalaMax, null);
    } else {
      var n1 = parseFloat(byId('rng-med-n1').value);
      var n2 = parseFloat(byId('rng-med-n2').value);
      var p1 = parseInt(byId('rng-med-p1').value, 10) || 1;
      var p2 = parseInt(byId('rng-med-p2').value, 10) || 1;
      var p3 = parseInt(byId('rng-med-p3').value, 10) || 1;
      var alvo = parseFloat(byId('rng-med-alvo').value);

      byId('val-med-n1').textContent = fmtNum(n1, 1);
      byId('val-med-n2').textContent = fmtNum(n2, 1);
      byId('val-med-p1').textContent = p1;
      byId('val-med-p2').textContent = p2;
      byId('val-med-p3').textContent = p3;
      byId('val-med-alvo').textContent = fmtNum(alvo, 1);

      var somaP = p1 + p2 + p3;
      var necessaria = (alvo * somaP - (n1 * p1 + n2 * p2)) / p3;
      var possivel = (necessaria >= 0 && necessaria <= 10);

      var msg = '<strong>Equação da Meta:</strong> (' + fmtNum(n1, 1) + '·' + p1 + ' + ' + fmtNum(n2, 1) + '·' + p2 + ' + x·' + p3 + ') ÷ ' + somaP + ' = ' + fmtNum(alvo, 1) + '<br/>';
      if (necessaria <= 0) {
        msg += '<strong style="color:var(--green);">Meta já garantida!</strong> Mesmo tirando 0, sua média já atinge ' + fmtNum(alvo, 1) + '.';
      } else if (necessaria <= 10) {
        msg += '<strong style="color:var(--green);">Nota necessária na 3ª etapa: x = ' + fmtNum(necessaria, 2) + '</strong> (meta alcançável na escala de 0 a 10).';
      } else {
        msg += '<strong style="color:var(--red);">Nota necessária: x = ' + fmtNum(necessaria, 2) + '</strong> — ultrapassa 10,0! Com esses pesos e notas anteriores, a meta não é atingível em uma prova de 0 a 10.';
      }
      byId('med-resultado').innerHTML = msg;

      var itensMeta = [
        { nome: 'Nota 1', valor: n1, peso: p1 },
        { nome: 'Nota 2', valor: n2, peso: p2 },
        { nome: 'Nota 3 (meta)', valor: Math.max(0, necessaria), peso: p3 }
      ];
      desenharGrafico(itensMeta, alvo, alvo, 10, { alvo: alvo, possivel: possivel });
    }
  }

  function alternarModo(modo) {
    estado.modo = modo;
    byId('painel-med-balanca').style.display = (modo === 'balanca') ? 'block' : 'none';
    byId('painel-med-meta').style.display = (modo === 'meta') ? 'block' : 'none';
    document.querySelectorAll('.btn-med-modo').forEach(function (b) {
      b.className = 'btn btn-sm ' + (b.getAttribute('data-modo') === modo ? 'btn-blue' : 'btn-outline') + ' btn-med-modo';
    });
    atualizar();
  }

  function iniciar() {
    if (!byId('svg-medias')) return;

    renderizarControlesItens();

    document.querySelectorAll('.btn-med-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        alternarModo(btn.getAttribute('data-modo'));
      });
    });

    document.querySelectorAll('.btn-med-cenario').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var chave = btn.getAttribute('data-cenario');
        var cen = CENARIOS[chave];
        if (!cen) return;
        estado.escalaMax = cen.escalaMax;
        estado.itens = JSON.parse(JSON.stringify(cen.itens));
        alternarModo('balanca');
        renderizarControlesItens();
        atualizar();
      });
    });

    ['rng-med-n1', 'rng-med-n2', 'rng-med-p1', 'rng-med-p2', 'rng-med-p3', 'rng-med-alvo'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', atualizar);
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
