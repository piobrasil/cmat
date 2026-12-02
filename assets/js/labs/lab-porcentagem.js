/* =========================================================================
   CMAT — Laboratório Interativo: Aumentos e Descontos Sucessivos
   Livro 1 • Grupo 1 • Módulos 8, 9 e 10 (Porcentagem e Fator Multiplicativo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var op1 = 'aumento';
  var op2 = 'desconto';
  var desafioMontado = false;

  var BANCO_PORCENTAGEM = {
    nivel1: [
      {
        enunciado: 'Quanto vale <strong>25% de R$ 240,00</strong>?',
        opcoes: ['R$ 60,00', 'R$ 48,00', 'R$ 50,00', 'R$ 72,00'],
        correta: 0,
        explicacao: '25% equivale a 1/4: 240 ÷ 4 = R$ 60,00.'
      },
      {
        enunciado: 'Qual é o <strong>fator multiplicativo</strong> correspondente a um <strong>aumento de 18%</strong>?',
        opcoes: ['1,18', '0,18', '0,82', '1,80'],
        correta: 0,
        explicacao: 'Para aumento de i%, o fator é 1 + i/100 = 1 + 0,18 = 1,18.'
      },
      {
        enunciado: 'Qual é o <strong>fator multiplicativo</strong> correspondente a um <strong>desconto de 15%</strong>?',
        opcoes: ['0,85', '0,15', '1,15', '0,75'],
        correta: 0,
        explicacao: 'Para desconto de i%, o fator é 1 − i/100 = 1 − 0,15 = 0,85.'
      },
      {
        enunciado: 'Um tênis de <strong>R$ 300,00</strong> está com <strong>20% de desconto</strong>. Qual é o preço promocional?',
        opcoes: ['R$ 240,00', 'R$ 280,00', 'R$ 260,00', 'R$ 60,00'],
        correta: 0,
        explicacao: '300 · 0,80 = R$ 240,00.'
      },
      {
        enunciado: 'Uma camiseta de <strong>R$ 80,00</strong> teve um <strong>aumento de 10%</strong>. Qual passou a ser seu preço?',
        opcoes: ['R$ 88,00', 'R$ 90,00', 'R$ 72,00', 'R$ 84,00'],
        correta: 0,
        explicacao: '80 · 1,10 = R$ 88,00.'
      },
      {
        enunciado: 'O fator multiplicativo <strong>0,72</strong> representa qual variação percentual?',
        opcoes: ['Desconto de 28%', 'Desconto de 72%', 'Aumento de 28%', 'Aumento de 72%'],
        correta: 0,
        explicacao: '0,72 = 1 − 0,28, logo corresponde a um desconto de 28%.'
      },
      {
        enunciado: 'Em uma turma de <strong>40 alunos</strong>, <strong>14</strong> preferem futebol. Que porcentagem da turma prefere futebol?',
        opcoes: ['35%', '28%', '40%', '30%'],
        correta: 0,
        explicacao: '14 ÷ 40 = 0,35 = 35%.'
      },
      {
        enunciado: 'O fator multiplicativo <strong>1,35</strong> representa:',
        opcoes: ['Aumento de 35%', 'Desconto de 35%', 'Aumento de 135%', 'Desconto de 65%'],
        correta: 0,
        explicacao: '1,35 = 1 + 0,35 ⇒ aumento de 35%.'
      },
      {
        enunciado: 'Quanto é <strong>12% de 500</strong>?',
        opcoes: ['60', '50', '72', '48'],
        correta: 0,
        explicacao: '0,12 × 500 = 60.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Um produto sofre um <strong>aumento de 20%</strong> e depois um <strong>desconto de 20%</strong>. Qual é a variação acumulada real?',
        opcoes: ['Redução de 4%', '0% (volta ao original)', 'Aumento de 4%', 'Redução de 2%'],
        correta: 0,
        explicacao: '1,20 · 0,80 = 0,96 ⇒ redução acumulada de 4%.'
      },
      {
        enunciado: 'Dois <strong>aumentos sucessivos de 10%</strong> equivalem a um único aumento de:',
        opcoes: ['21%', '20%', '22%', '19%'],
        correta: 0,
        explicacao: '1,10 · 1,10 = 1,21 ⇒ aumento total de 21%.'
      },
      {
        enunciado: 'Dois <strong>descontos sucessivos de 20% e 10%</strong> equivalem a um único desconto de:',
        opcoes: ['28%', '30%', '32%', '26%'],
        correta: 0,
        explicacao: '0,80 · 0,90 = 0,72 = 1 − 0,28 ⇒ desconto único de 28%.'
      },
      {
        enunciado: 'Uma mochila de <strong>R$ 200,00</strong> sofreu aumento de <strong>20%</strong> e depois desconto de <strong>15%</strong>. Qual é o preço final?',
        opcoes: ['R$ 204,00', 'R$ 210,00', 'R$ 200,00', 'R$ 196,00'],
        correta: 0,
        explicacao: 'Fator combinado: 1,20 · 0,85 = 1,02. Preço final: 200 · 1,02 = R$ 204,00.'
      },
      {
        enunciado: 'O preço de um livro subiu de <strong>R$ 50,00</strong> para <strong>R$ 65,00</strong>. Qual foi a taxa percentual de aumento?',
        opcoes: ['30%', '15%', '23%', '25%'],
        correta: 0,
        explicacao: 'Aumento de R$ 15,00 sobre R$ 50,00: 15 ÷ 50 = 0,30 = 30%.'
      },
      {
        enunciado: 'Após um <strong>desconto de 20%</strong>, uma jaqueta passou a custar <strong>R$ 160,00</strong>. Qual era o preço original?',
        opcoes: ['R$ 200,00', 'R$ 192,00', 'R$ 180,00', 'R$ 210,00'],
        correta: 0,
        explicacao: 'V<sub>0</sub> · 0,80 = 160 ⇒ V<sub>0</sub> = 160 ÷ 0,80 = R$ 200,00.'
      },
      {
        enunciado: 'Um produto teve <strong>aumento de 25%</strong> e passou a custar <strong>R$ 250,00</strong>. Qual era o valor antes do aumento?',
        opcoes: ['R$ 200,00', 'R$ 187,50', 'R$ 225,00', 'R$ 190,00'],
        correta: 0,
        explicacao: 'V<sub>0</sub> · 1,25 = 250 ⇒ V<sub>0</sub> = 250 ÷ 1,25 = R$ 200,00.'
      },
      {
        enunciado: 'Um item de <strong>R$ 100,00</strong> recebe desconto de <strong>30%</strong> e depois outro desconto de <strong>20%</strong>. Quanto passa a custar?',
        opcoes: ['R$ 56,00', 'R$ 50,00', 'R$ 60,00', 'R$ 54,00'],
        correta: 0,
        explicacao: '100 · 0,70 · 0,80 = 100 · 0,56 = R$ 56,00.'
      },
      {
        enunciado: 'Se invertermos a ordem de um aumento de 25% e um desconto de 10%, o valor final:',
        opcoes: ['Permanece exatamente igual (f<sub>1</sub> · f<sub>2</sub> = f<sub>2</sub> · f<sub>1</sub>)', 'Fica maior se o aumento vier primeiro', 'Fica menor se o desconto vier primeiro', 'Diminui 5%'],
        correta: 0,
        explicacao: 'A multiplicação de fatores é comutativa: 1,25 · 0,90 = 0,90 · 1,25 = 1,125.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Um produto sofreu um <strong>aumento de 25%</strong>. Qual <strong>desconto percentual</strong> deve ser aplicado sobre o novo preço para voltar exatamente ao preço inicial?',
        opcoes: ['20%', '25%', '15%', '22%'],
        correta: 0,
        explicacao: '1,25 · f = 1 ⇒ f = 1 ÷ 1,25 = 0,80 ⇒ desconto de 20%.'
      },
      {
        enunciado: 'Um produto teve <strong>desconto de 20%</strong>. Qual <strong>aumento percentual</strong> sobre o preço promocional faz retornar ao valor original?',
        opcoes: ['25%', '20%', '30%', '18%'],
        correta: 0,
        explicacao: '0,80 · f = 1 ⇒ f = 1 ÷ 0,80 = 1,25 ⇒ aumento de 25%.'
      },
      {
        enunciado: 'Um salário recebeu dois aumentos sucessivos: <strong>+20%</strong> e depois <strong>+25%</strong>. Qual foi o aumento acumulado total?',
        opcoes: ['50%', '45%', '48%', '55%'],
        correta: 0,
        explicacao: '1,20 · 1,25 = 1,50 ⇒ aumento acumulado de 50%.'
      },
      {
        enunciado: 'Um quadrado teve cada lado aumentado em <strong>10%</strong>. Em quantos por cento aumentou sua <strong>área</strong>?',
        opcoes: ['21%', '10%', '20%', '100%'],
        correta: 0,
        explicacao: 'Nova área = (1,10 · L)<sup>2</sup> = 1,21 · L<sup>2</sup> ⇒ aumento de 21%.'
      },
      {
        enunciado: 'Uma loja vende um celular com <strong>10% de desconto à vista</strong> por <strong>R$ 1 620,00</strong>. Se o cliente parcelar, paga <strong>+5%</strong> sobre o preço original. Quanto pagará parcelado?',
        opcoes: ['R$ 1 890,00', 'R$ 1 800,00', 'R$ 1 701,00', 'R$ 1 920,00'],
        correta: 0,
        explicacao: 'Preço original = 1 620 ÷ 0,90 = R$ 1 800,00. Com +5%: 1 800 · 1,05 = R$ 1 890,00.'
      },
      {
        enunciado: 'Um retângulo teve a base aumentada em <strong>20%</strong> e a altura reduzida em <strong>10%</strong>. O que ocorreu com sua <strong>área</strong>?',
        opcoes: ['Aumentou 8%', 'Aumentou 10%', 'Diminuiu 8%', 'Permaneceu igual'],
        correta: 0,
        explicacao: 'Nova área = (1,20b) · (0,90h) = 1,08 · b · h ⇒ aumento de 8%.'
      },
      {
        enunciado: 'Três <strong>aumentos sucessivos de 10%</strong> correspondem a um aumento acumulado de:',
        opcoes: ['33,1%', '30%', '31%', '36,3%'],
        correta: 0,
        explicacao: '1,10<sup>3</sup> = 1,331 ⇒ aumento acumulado de 33,1%.'
      },
      {
        enunciado: 'Um comerciante comprou uma mercadoria por <strong>R$ 80,00</strong> e vendeu por <strong>R$ 100,00</strong>. Qual foi seu lucro percentual sobre o <strong>preço de custo</strong>?',
        opcoes: ['25%', '20%', '18%', '30%'],
        correta: 0,
        explicacao: 'Lucro = R$ 20,00. Sobre o custo de R$ 80,00: 20 ÷ 80 = 0,25 = 25%.'
      },
      {
        enunciado: 'Uma fatura sofreu desconto de <strong>10%</strong> e, em seguida, novo desconto de <strong>10%</strong>, resultando em <strong>R$ 405,00</strong>. Qual era o valor inicial?',
        opcoes: ['R$ 500,00', 'R$ 486,00', 'R$ 495,00', 'R$ 520,00'],
        correta: 0,
        explicacao: 'Fator = 0,90 · 0,90 = 0,81. Valor inicial = 405 ÷ 0,81 = R$ 500,00.'
      }
    ]
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtMoeda(n) {
    return 'R$ ' + Number(n).toFixed(2).replace('.', ',');
  }

  function fmtBr(n, casas) {
    if (window.CMAT && window.CMAT.fmtBr) return window.CMAT.fmtBr(n, casas);
    if (!isFinite(n)) return '—';
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) fix = fix.replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1');
    return fix.replace('.', ',');
  }

  function atualizarBotoesOp() {
    document.querySelectorAll('.btn-op-1').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-op') === op1);
    });
    document.querySelectorAll('.btn-op-2').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-op') === op2);
    });
  }

  function atualizarLabPorcentagem() {
    var rV0 = byId('rng-pct-v0');
    var rP1 = byId('rng-pct-p1');
    var rP2 = byId('rng-pct-p2');
    if (!rV0 || !rP1 || !rP2) return;

    var v0 = parseFloat(rV0.value);
    var p1 = parseFloat(rP1.value);
    var p2 = parseFloat(rP2.value);

    var s1 = (op1 === 'aumento') ? 1 : -1;
    var s2 = (op2 === 'aumento') ? 1 : -1;

    var f1 = 1 + s1 * (p1 / 100);
    var f2 = 1 + s2 * (p2 / 100);
    var fTotal = f1 * f2;

    var v1 = v0 * f1;
    var v2 = v1 * f2;

    var varTotalPct = (fTotal - 1) * 100;
    var somaIngenua = (s1 * p1) + (s2 * p2);

    byId('val-pct-v0').textContent = fmtMoeda(v0);
    byId('val-pct-p1').textContent = (s1 > 0 ? '+' : '−') + p1 + '%';
    byId('val-pct-p2').textContent = (s2 > 0 ? '+' : '−') + p2 + '%';

    // Telemetria dos fatores multiplicativos
    byId('pct-f1').innerHTML = '1ª variação (' + (s1 > 0 ? '+' : '−') + p1 + '%): <strong><span class="m-var">f</span><sub>1</sub> = ' + fmtBr(f1, 2) + '</strong>';
    byId('pct-f2').innerHTML = '2ª variação (' + (s2 > 0 ? '+' : '−') + p2 + '%): <strong><span class="m-var">f</span><sub>2</sub> = ' + fmtBr(f2, 2) + '</strong>';
    byId('pct-ftotal').innerHTML =
      'Fator combinado: <strong>' + fmtBr(f1, 2) + ' · ' + fmtBr(f2, 2) + ' = ' + fmtBr(fTotal, 4) + '</strong>';

    var sinalVar = varTotalPct > 0.001 ? '+' : (varTotalPct < -0.001 ? '−' : '');
    var corVar = varTotalPct > 0.001 ? 'var(--blue)' : (varTotalPct < -0.001 ? 'var(--red)' : 'var(--green)');
    byId('pct-resumo-final').innerHTML =
      'Valor final: <strong style="color:' + corVar + ';">' + fmtMoeda(v2) + '</strong> ' +
      '(variação acumulada real: <strong style="color:' + corVar + ';">' + sinalVar + fmtBr(Math.abs(varTotalPct), 2) + '%</strong>)';

    var elAlerta = byId('pct-alerta-sucessivo');
    if (elAlerta) {
      var sinalIng = somaIngenua > 0 ? '+' : (somaIngenua < 0 ? '−' : '');
      var diff = Math.abs(varTotalPct - somaIngenua);
      if (diff > 0.001) {
        elAlerta.innerHTML =
          '<strong>Por que não basta somar ou subtrair as taxas?</strong> Somar diretamente daria <strong>' +
          sinalIng + fmtBr(Math.abs(somaIngenua), 1) + '%</strong>, mas a variação real é <strong>' +
          sinalVar + fmtBr(Math.abs(varTotalPct), 2) + '%</strong> porque a 2ª porcentagem incide sobre <strong>' +
          fmtMoeda(v1) + '</strong> (e não sobre o valor inicial ' + fmtMoeda(v0) + ').';
      } else {
        elAlerta.innerHTML =
          '<strong>Observação:</strong> Com uma das variações igual a 0%, o fator combinado coincide com a única variação aplicada.';
      }
    }

    // Gráfico comparativo SVG (com malha horizontal e eixo numérico permanente)
    var maxEscala = Math.max(v0, v1, v2, 100);
    // Arredonda o topo da escala para múltiplo limpo
    var passo = maxEscala <= 100 ? 25 : (maxEscala <= 250 ? 50 : (maxEscala <= 500 ? 100 : (maxEscala <= 1000 ? 200 : 250)));
    var topo = Math.ceil((maxEscala * 1.12) / passo) * passo;

    var baseY = 270;
    var topoY = 44;
    var altPlot = baseY - topoY;

    function toY(val) {
      return baseY - (val / topo) * altPlot;
    }

    var gMalha = byId('svg-pct-malha');
    if (gMalha) {
      var htmlM = '';
      for (var yv = 0; yv <= topo + 0.01; yv += passo) {
        var py = toY(yv);
        htmlM += '<line x1="68" y1="' + py.toFixed(1) + '" x2="424" y2="' + py.toFixed(1) + '" stroke="' + (yv === 0 ? '#0f172a' : '#e2e8f0') + '" stroke-width="' + (yv === 0 ? '1.8' : '1') + '"></line>';
        htmlM += '<text x="60" y="' + py.toFixed(1) + '" text-anchor="end" dominant-baseline="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="700" fill="#475569">R$ ' + Math.round(yv) + '</text>';
      }
      gMalha.innerHTML = htmlM;
    }

    function ajustarBarra(idBar, idLbl, valor) {
      var y = toY(valor);
      var h = Math.max(2, baseY - y);
      var bar = byId(idBar);
      var lbl = byId(idLbl);
      if (bar) {
        bar.setAttribute('y', y.toFixed(1));
        bar.setAttribute('height', h.toFixed(1));
      }
      if (lbl) {
        lbl.setAttribute('y', Math.max(24, y - 9).toFixed(1));
        lbl.textContent = fmtMoeda(valor);
      }
    }

    ajustarBarra('svg-bar-v0', 'svg-lbl-v0', v0);
    ajustarBarra('svg-bar-v1', 'svg-lbl-v1', v1);
    ajustarBarra('svg-bar-v2', 'svg-lbl-v2', v2);

    var yRefV0 = toY(v0);
    var yV2 = toY(v2);
    var refLine = byId('svg-ref-v0');
    var refTxt = byId('svg-ref-v0-txt');
    if (refLine) {
      refLine.setAttribute('y1', yRefV0.toFixed(1));
      refLine.setAttribute('y2', yRefV0.toFixed(1));
    }
    if (refTxt) {
      var colideV2 = Math.abs(yRefV0 - yV2) < 22;
      var yRefLbl = colideV2 ? Math.min(baseY - 4, yRefV0 + 12) : Math.max(22, yRefV0 - 5);
      refTxt.setAttribute('x', '442');
      refTxt.setAttribute('y', yRefLbl.toFixed(1));
    }

    var b1 = byId('svg-bar-v1');
    var b2 = byId('svg-bar-v2');
    if (b1) b1.setAttribute('fill', s1 > 0 ? '#7c3aed' : '#f59e0b');
    if (b2) b2.setAttribute('fill', varTotalPct >= 0 ? '#16a34a' : '#dc2626');

    byId('svg-sub-v1').textContent = 'Após 1ª (' + (s1 > 0 ? '+' : '−') + p1 + '%)';
    byId('svg-sub-v2').textContent = 'Final (' + (s2 > 0 ? '+' : '−') + p2 + '%)';
  }

  function iniciarLabPorcentagem() {
    if (!byId('rng-pct-v0')) return;

    document.querySelectorAll('.btn-pct-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-pct-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        var pExp = byId('painel-pct-explorar');
        var pDes = byId('painel-pct-desafio');
        if (pExp) pExp.style.display = (modo === 'explorar') ? 'block' : 'none';
        if (pDes) pDes.style.display = (modo === 'desafio') ? 'block' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'pct-desafio-box',
            top5ContainerId: 'pct-top5-box',
            idAtividade: 'lab-mod-08-10-porcentagem',
            titulo: 'Desafio: Porcentagem & Fatores Sucessivos',
            tituloTop5: 'Desafio de Porcentagem (Mód. 8–10)',
            banco: BANCO_PORCENTAGEM,
            tema: 'claro'
          });
        }
      });
    });

    document.querySelectorAll('.btn-op-1').forEach(function (b) {
      b.addEventListener('click', function () {
        op1 = b.getAttribute('data-op');
        atualizarBotoesOp();
        atualizarLabPorcentagem();
      });
    });

    document.querySelectorAll('.btn-op-2').forEach(function (b) {
      b.addEventListener('click', function () {
        op2 = b.getAttribute('data-op');
        atualizarBotoesOp();
        atualizarLabPorcentagem();
      });
    });

    ['rng-pct-v0', 'rng-pct-p1', 'rng-pct-p2'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', function () {
        document.querySelectorAll('.btn-atalho-pct').forEach(function (b) { b.classList.remove('ativo'); });
        atualizarLabPorcentagem();
      });
    });

    document.querySelectorAll('.btn-atalho-pct').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-atalho-pct').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        byId('rng-pct-v0').value = btn.getAttribute('data-v0');
        byId('rng-pct-p1').value = btn.getAttribute('data-p1');
        byId('rng-pct-p2').value = btn.getAttribute('data-p2');
        op1 = btn.getAttribute('data-op1');
        op2 = btn.getAttribute('data-op2');
        atualizarBotoesOp();
        atualizarLabPorcentagem();
      });
    });

    var btnTrocar = byId('btn-trocar-ordem-pct');
    if (btnTrocar) {
      btnTrocar.addEventListener('click', function () {
        var rP1 = byId('rng-pct-p1');
        var rP2 = byId('rng-pct-p2');
        var tmpP = rP1.value;
        rP1.value = rP2.value;
        rP2.value = tmpP;
        var tmpOp = op1;
        op1 = op2;
        op2 = tmpOp;
        document.querySelectorAll('.btn-atalho-pct').forEach(function (b) { b.classList.remove('ativo'); });
        atualizarBotoesOp();
        atualizarLabPorcentagem();
        if (window.CMAT) window.CMAT.mostrarAviso('Ordem invertida! Observe que V₁ muda, mas o valor final V₂ permanece idêntico (f₁ · f₂ = f₂ · f₁).');
      });
    }

    atualizarBotoesOp();
    atualizarLabPorcentagem();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabPorcentagem);

  window.CMAT_LAB_PORCENTAGEM = {
    BANCO_PORCENTAGEM: BANCO_PORCENTAGEM
  };
})();
