/* =========================================================================
   CMAT — Laboratório Interativo: Fábrica de Possibilidades (PFC, Árvore e Placas)
   Livro 8 • Grupo 11 • Módulos 163 a 165 (Contagem)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CENARIOS_PFC = {
    cadeado: { etapas: 3, n1: 3, n2: 3, n3: 3, n4: 1, rep: true, rotulos: ['A,B,C', 'A,B,C', 'A,B,C', ''], desc: 'Senhas com 3 letras (A, B, C) com repetição' },
    podio: { etapas: 3, n1: 3, n2: 3, n3: 3, n4: 1, rep: false, rotulos: ['1º lugar', '2º lugar', '3º lugar', ''], desc: 'Ordem de chegada de 3 atletas (sem repetição)' },
    sanduiche: { etapas: 4, n1: 3, n2: 4, n3: 3, n4: 5, rep: true, rotulos: ['Pães', 'Carnes', 'Queijos', 'Molhos'], desc: 'Combinações de sanduíches (3 × 4 × 3 × 5)' },
    danca: { etapas: 2, n1: 3, n2: 3, n3: 1, n4: 1, rep: true, rotulos: ['Moças', 'Rapazes', '', ''], desc: 'Formação de 1 casal para dança (3 × 3)' }
  };

  var PLACAS = {
    antiga: {
      titulo: 'Placa Padrão Antigo (LLL-NNNN)',
      slots: [
        { tipo: 'L', qtd: 26, ex: 'A' }, { tipo: 'L', qtd: 26, ex: 'B' }, { tipo: 'L', qtd: 26, ex: 'C' },
        { tipo: 'N', qtd: 10, ex: '1' }, { tipo: 'N', qtd: 10, ex: '2' }, { tipo: 'N', qtd: 10, ex: '3' }, { tipo: 'N', qtd: 10, ex: '4' }
      ],
      nota: '26³ · 10⁴ = 175.760.000 combinações teóricas (excluindo 0000: 26³ · 9.999 = 175.742.424).'
    },
    mercosul: {
      titulo: 'Placa Padrão Mercosul (LLLNLNN)',
      slots: [
        { tipo: 'L', qtd: 26, ex: 'B' }, { tipo: 'L', qtd: 26, ex: 'R' }, { tipo: 'L', qtd: 26, ex: 'A' },
        { tipo: 'N', qtd: 10, ex: '2' }, { tipo: 'L', qtd: 26, ex: 'E' }, { tipo: 'N', qtd: 10, ex: '1' }, { tipo: 'N', qtd: 10, ex: '9' }
      ],
      nota: '26⁴ · 10³ = 456.976.000 combinações (aumento de 281.216.000 placas em relação ao modelo antigo!).'
    },
    senhaNumRep: {
      titulo: 'Senha de 5 Algarismos (Com Repetição)',
      slots: [
        { tipo: 'N', qtd: 10, ex: '4' }, { tipo: 'N', qtd: 10, ex: '4' }, { tipo: 'N', qtd: 10, ex: '7' },
        { tipo: 'N', qtd: 10, ex: '0' }, { tipo: 'N', qtd: 10, ex: '9' }
      ],
      nota: '10 · 10 · 10 · 10 · 10 = 100.000 senhas possíveis.'
    },
    senhaNumDist: {
      titulo: 'Senha de 5 Algarismos (Distintos)',
      slots: [
        { tipo: 'N', qtd: 10, ex: '4' }, { tipo: 'N', qtd: 9, ex: '7' }, { tipo: 'N', qtd: 8, ex: '1' },
        { tipo: 'N', qtd: 7, ex: '0' }, { tipo: 'N', qtd: 6, ex: '9' }
      ],
      nota: '10 · 9 · 8 · 7 · 6 = 30.240 senhas sem repetição (logo, 100.000 − 30.240 = 69.760 têm ao menos uma repetição!).'
    }
  };

  var estado = {
    modo: 'pfc', // 'pfc' | 'placas'
    placaSel: 'mercosul'
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtInt(n) {
    return Math.round(n).toLocaleString('pt-BR');
  }

  function desenharPFC(fatores, rotulos, rep) {
    var g = byId('pfc-desenho');
    var total = fatores.reduce(function (a, b) { return a * b; }, 1);
    var html = '<text x="230" y="38" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#0f172a">Princípio Fundamental da Contagem (' + (rep ? 'Com Repetição' : 'Sem Repetição') + ')</text>';

    // Tracinhos multiplicativos no topo
    var nEt = fatores.length;
    var boxW = 64;
    var gap = 24;
    var totalW = nEt * boxW + (nEt - 1) * gap;
    var startX = 230 - totalW / 2;

    fatores.forEach(function (f, i) {
      var bx = startX + i * (boxW + gap);
      html += '<rect x="' + bx.toFixed(1) + '" y="56" width="' + boxW + '" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"></rect>';
      html += '<text x="' + (bx + boxW / 2).toFixed(1) + '" y="84" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="16" font-weight="800" fill="#1d4ed8">' + f + '</text>';
      html += '<text x="' + (bx + boxW / 2).toFixed(1) + '" y="114" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="8.8" font-weight="700" fill="#475569">' + (rotulos[i] || ('Etapa ' + (i + 1))) + '</text>';
      if (i < nEt - 1) {
        html += '<text x="' + (bx + boxW + gap / 2).toFixed(1) + '" y="84" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="15" font-weight="800" fill="#0f172a">×</text>';
      }
    });

    // Se total <= 27 e até 3 etapas, desenha Diagrama de Árvore
    if (total > 0 && total <= 27 && nEt <= 3) {
      html += '<text x="230" y="142" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#6d28d9">Diagrama de Árvore (' + total + ' caminhos distintos)</text>';
      var yBase = 160;
      var yFim = 345;
      var dx = (380) / Math.max(1, total);
      var xsFolhas = [];
      for (var lf = 0; lf < total; lf++) {
        xsFolhas.push(40 + (lf + 0.5) * dx);
      }
      // Constrói nós de trás para frente
      var niveis = [xsFolhas];
      for (var niv = nEt - 1; niv >= 0; niv--) {
        var fAtual = fatores[niv];
        var filhos = niveis[0];
        var pais = [];
        for (var p = 0; p < filhos.length; p += fAtual) {
          var soma = 0;
          for (var c = 0; c < fAtual; c++) soma += filhos[p + c];
          pais.push(soma / fAtual);
        }
        niveis.unshift(pais);
      }

      var cores = ['#2563eb', '#7c3aed', '#16a34a'];
      for (var l = 0; l < nEt; l++) {
        var yP = yBase + (l / nEt) * (yFim - yBase);
        var yF = yBase + ((l + 1) / nEt) * (yFim - yBase);
        var fDiv = fatores[l];
        niveis[l].forEach(function (xp, idxP) {
          for (var c2 = 0; c2 < fDiv; c2++) {
            var xf = niveis[l + 1][idxP * fDiv + c2];
            html += '<line x1="' + xp.toFixed(1) + '" y1="' + yP.toFixed(1) + '" x2="' + xf.toFixed(1) + '" y2="' + yF.toFixed(1) + '" stroke="' + cores[l] + '" stroke-width="1.3" opacity="0.72"></line>';
            html += '<circle cx="' + xf.toFixed(1) + '" cy="' + yF.toFixed(1) + '" r="3.2" fill="' + cores[l] + '"></circle>';
          }
        });
      }
      html += '<circle cx="' + niveis[0][0].toFixed(1) + '" cy="' + yBase + '" r="4.5" fill="#0f172a"></circle>';
    } else {
      // Cartão resumo grande para árvores maiores
      html += '<rect x="52" y="162" width="356" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"></rect>';
      html += '<text x="230" y="205" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="700" fill="#475569">Total de combinações possíveis</text>';
      html += '<text x="230" y="248" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="30" font-weight="800" fill="#2563eb">' + fmtInt(total) + '</text>';
      html += '<text x="230" y="282" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="600" fill="#64748b">' + (total === 0 ? 'Sem possibilidades (opções insuficientes sem repetição)' : 'Cada ramo completo representa 1 combinação distinta.') + '</text>';
    }

    g.innerHTML = html;
  }

  function desenharPlacas(modeloKey) {
    var mod = PLACAS[modeloKey];
    var g = byId('pfc-desenho');
    var total = mod.slots.reduce(function (a, s) { return a * s.qtd; }, 1);
    var html = '<text x="230" y="42" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#0f172a">' + mod.titulo + '</text>';

    // Desenho estilizado da placa / senha
    var n = mod.slots.length;
    var pw = n * 42 + 44;
    var px = 230 - pw / 2;
    html += '<rect x="' + px.toFixed(1) + '" y="68" width="' + pw + '" height="106" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"></rect>';
    html += '<rect x="' + px.toFixed(1) + '" y="68" width="' + pw + '" height="24" rx="8" fill="#1d4ed8"></rect>';
    html += '<text x="230" y="84" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#ffffff">' + (n === 7 ? 'BRASIL • MODELO DE IDENTIFICAÇÃO' : 'SENHA NUMÉRICA') + '</text>';

    mod.slots.forEach(function (sl, idx) {
      var sx = px + 22 + idx * 42;
      var corBg = sl.tipo === 'L' ? '#eff6ff' : '#ecfdf5';
      var corTxt = sl.tipo === 'L' ? '#1d4ed8' : '#15803d';
      html += '<rect x="' + sx.toFixed(1) + '" y="102" width="36" height="44" rx="5" fill="' + corBg + '" stroke="' + corTxt + '" stroke-width="1.3"></rect>';
      html += '<text x="' + (sx + 18).toFixed(1) + '" y="131" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="20" font-weight="800" fill="' + corTxt + '">' + sl.ex + '</text>';
      html += '<text x="' + (sx + 18).toFixed(1) + '" y="164" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">×' + sl.qtd + '</text>';
    });

    html += '<rect x="52" y="200" width="356" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"></rect>';
    html += '<text x="230" y="232" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="700" fill="#475569">Produto das opções por posição</text>';
    html += '<text x="230" y="268" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="25" font-weight="800" fill="#2563eb">' + fmtInt(total) + '</text>';
    html += '<text x="230" y="298" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#334155">' + mod.slots.map(function (s) { return s.qtd; }).join(' × ') + '</text>';

    g.innerHTML = html;
  }

  function atualizar() {
    if (estado.modo === 'pfc') {
      var nEt = parseInt(byId('rng-pfc-etapas').value, 10) || 3;
      var rep = byId('chk-pfc-rep').checked;
      var op1 = parseInt(byId('rng-pfc-1').value, 10);
      var op2 = parseInt(byId('rng-pfc-2').value, 10);
      var op3 = parseInt(byId('rng-pfc-3').value, 10);
      var op4 = parseInt(byId('rng-pfc-4').value, 10);

      byId('val-pfc-etapas').textContent = nEt + ' etapas';
      byId('val-pfc-1').textContent = String(op1);
      byId('val-pfc-2').textContent = rep ? String(op2) : (op2 + ' → ' + Math.max(0, op2 - 1));
      byId('val-pfc-3').textContent = rep ? String(op3) : (op3 + ' → ' + Math.max(0, op3 - 2));
      byId('val-pfc-4').textContent = rep ? String(op4) : (op4 + ' → ' + Math.max(0, op4 - 3));

      byId('wrap-pfc-3').style.display = nEt >= 3 ? 'block' : 'none';
      byId('wrap-pfc-4').style.display = nEt >= 4 ? 'block' : 'none';

      var brutos = [op1, op2, op3, op4].slice(0, nEt);
      var fatores = brutos.map(function (v, idx) {
        return rep ? v : Math.max(0, v - idx);
      });
      var rotulos = fatores.map(function (_, i) { return (i + 1) + 'ª escolha'; });
      var total = fatores.reduce(function (a, b) { return a * b; }, 1);

      byId('pfc-resultado').innerHTML =
        '<strong>Expressão:</strong> ' + fatores.join(' × ') + ' = <strong>' + fmtInt(total) + ' possibilidades</strong><br/>' +
        '<span style="font-size:0.8rem; color:var(--text-sec);">' + (rep ? 'Com repetição permitida, o número de opções não diminui de uma etapa para a seguinte.' : 'Sem repetição, cada escolha anterior reduz em 1 as opções disponíveis na próxima etapa.') + '</span>';

      desenharPFC(fatores, rotulos, rep);
    } else {
      var mod = PLACAS[estado.placaSel];
      var totalP = mod.slots.reduce(function (a, s) { return a * s.qtd; }, 1);
      byId('pfc-resultado').innerHTML =
        '<strong>' + mod.titulo + ':</strong> ' + fmtInt(totalP) + '<br/>' +
        '<span style="font-size:0.8rem; color:var(--text-sec);">' + mod.nota + '</span>';
      desenharPlacas(estado.placaSel);
    }
  }

  function alternarModo(modo) {
    estado.modo = modo;
    byId('painel-pfc-livre').style.display = (modo === 'pfc') ? 'block' : 'none';
    byId('painel-pfc-placas').style.display = (modo === 'placas') ? 'block' : 'none';
    document.querySelectorAll('.btn-pfc-modo').forEach(function (b) {
      b.className = 'btn btn-sm ' + (b.getAttribute('data-modo') === modo ? 'btn-blue' : 'btn-outline') + ' btn-pfc-modo';
    });
    atualizar();
  }

  function iniciar() {
    if (!byId('svg-contagem-pfc')) return;

    ['rng-pfc-etapas', 'rng-pfc-1', 'rng-pfc-2', 'rng-pfc-3', 'rng-pfc-4'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', atualizar);
    });
    byId('chk-pfc-rep').addEventListener('change', atualizar);

    document.querySelectorAll('.btn-pfc-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        alternarModo(btn.getAttribute('data-modo'));
      });
    });

    document.querySelectorAll('.btn-pfc-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var c = CENARIOS_PFC[btn.getAttribute('data-cenario')];
        if (!c) return;
        alternarModo('pfc');
        byId('rng-pfc-etapas').value = c.etapas;
        byId('rng-pfc-1').value = c.n1;
        byId('rng-pfc-2').value = c.n2;
        byId('rng-pfc-3').value = c.n3;
        byId('rng-pfc-4').value = c.n4;
        byId('chk-pfc-rep').checked = c.rep;
        atualizar();
      });
    });

    document.querySelectorAll('.btn-pfc-placa').forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.placaSel = btn.getAttribute('data-placa');
        document.querySelectorAll('.btn-pfc-placa').forEach(function (b) {
          b.className = 'btn btn-sm ' + (b === btn ? 'btn-blue' : 'btn-outline') + ' btn-pfc-placa';
        });
        alternarModo('placas');
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
