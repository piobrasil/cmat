/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Juros Simples, Compostos e Acréscimos
   Modos: simples • compostos • acrescimo (Livro 5 • Cap. 17)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  var BANCOS_POR_MODO = {
    simples: {
      nivel1: [
        { enunciado: 'Um capital de <strong>R$ 1 000,00</strong> rende <strong>5% ao mês</strong> em juros simples durante <strong>4 meses</strong>. Quanto rende de juros?', opcoes: ['R$ 200,00', 'R$ 50,00', 'R$ 1 200,00', 'R$ 400,00'], correta: 0, explicacao: 'J = C·i·t = 1 000 · 0,05 · 4 = R$ 200,00.' },
        { enunciado: 'Na fórmula de juros simples <strong>J = C · i · t</strong>, o montante final <strong>M</strong> é dado por:', opcoes: ['M = C − J', 'M = C + J', 'M = C · J', 'M = J ÷ C'], correta: 1, explicacao: 'Montante é a soma do capital inicial com os juros acumulados: M = C + J.' },
        { enunciado: 'Um capital de <strong>R$ 600,00</strong> rende <strong>2% ao mês</strong> em juros simples durante <strong>5 meses</strong>. Qual é o valor dos juros?', opcoes: ['R$ 12,00', 'R$ 660,00', 'R$ 60,00', 'R$ 120,00'], correta: 2, explicacao: 'J = C·i·t = 600 · 0,02 · 5 = R$ 60,00.' },
        { enunciado: 'No regime de <strong>juros simples</strong>, a taxa de juros incide sempre sobre:', opcoes: ['O montante do mês anterior', 'Apenas os juros do último mês', 'O dobro do capital inicial', 'O capital inicial aplicado'], correta: 3, explicacao: 'Em juros simples, a taxa é calculada sempre sobre o capital inicial C.' },
        { enunciado: 'Um capital de <strong>R$ 400,00</strong> rende <strong>R$ 80,00</strong> de juros simples. Qual é o montante final?', opcoes: ['R$ 480,00', 'R$ 320,00', 'R$ 80,00', 'R$ 408,00'], correta: 0, explicacao: 'M = C + J = 400 + 80 = R$ 480,00.' }
      ],
      nivel2: [
        { enunciado: 'Qual capital, a <strong>2% ao mês</strong> em juros simples por <strong>5 meses</strong>, rende <strong>R$ 100,00</strong> de juros?', opcoes: ['R$ 500,00', 'R$ 1 000,00', 'R$ 2 000,00', 'R$ 800,00'], correta: 1, explicacao: '100 = C · 0,02 · 5 ⇒ 100 = 0,10·C ⇒ C = R$ 1 000,00.' },
        { enunciado: 'Um capital de <strong>R$ 800,00</strong> aplicado a juros simples de <strong>3% ao mês</strong> durante <strong>5 meses</strong> gera qual montante?', opcoes: ['R$ 120,00', 'R$ 824,00', 'R$ 920,00', 'R$ 950,00'], correta: 2, explicacao: 'J = 800 · 0,03 · 5 = R$ 120,00 ⇒ M = 800 + 120 = R$ 920,00.' },
        { enunciado: 'A que taxa mensal de juros simples um capital de <strong>R$ 500,00</strong> rende <strong>R$ 120,00</strong> em <strong>6 meses</strong>?', opcoes: ['2% ao mês', '6% ao mês', '5% ao mês', '4% ao mês'], correta: 3, explicacao: '120 = 500 · i · 6 ⇒ 120 = 3 000·i ⇒ i = 0,04 = 4% ao mês.' },
        { enunciado: 'Uma taxa de juros simples de <strong>12% ao ano</strong> equivale a qual taxa mensal?', opcoes: ['1% ao mês', '2% ao mês', '0,5% ao mês', '12% ao mês'], correta: 0, explicacao: 'No regime simples, as taxas são proporcionais: 12% ÷ 12 = 1% ao mês.' },
        { enunciado: 'Um empréstimo de <strong>R$ 2 000,00</strong> a juros simples de <strong>1,5% ao mês</strong> é quitado após <strong>4 meses</strong>. Qual é o total de juros?', opcoes: ['R$ 30,00', 'R$ 120,00', 'R$ 2 120,00', 'R$ 240,00'], correta: 1, explicacao: 'J = 2 000 · 0,015 · 4 = R$ 120,00.' }
      ],
      nivel3: [
        { enunciado: 'Em quanto tempo um capital de <strong>R$ 500,00</strong> rende <strong>R$ 150,00</strong> a juros simples de <strong>5% ao mês</strong>?', opcoes: ['3 meses', '5 meses', '6 meses', '10 meses'], correta: 2, explicacao: 'J = C · i · t ⇒ 150 = 500 · 0,05 · t ⇒ 150 = 25t ⇒ t = 6 meses.' },
        { enunciado: 'Um capital aplicado a juros simples de <strong>10% ao mês</strong> dobra de valor após quantos meses?', opcoes: ['5 meses', '20 meses', '12 meses', '10 meses'], correta: 3, explicacao: 'Para dobrar, J = C: C = C · 0,10 · t ⇒ 1 = 0,10t ⇒ t = 10 meses.' },
        { enunciado: 'Um capital aplicado a <strong>4% ao mês</strong> em juros simples por <strong>10 meses</strong> gera montante de <strong>R$ 1 400,00</strong>. Qual era o capital inicial?', opcoes: ['R$ 1 000,00', 'R$ 1 200,00', 'R$ 840,00', 'R$ 960,00'], correta: 0, explicacao: 'M = C · (1 + 0,04 · 10) ⇒ 1 400 = 1,4 · C ⇒ C = R$ 1 000,00.' },
        { enunciado: 'Em juros simples, um capital de <strong>R$ 1 500,00</strong> foi aplicado por <strong>1 ano</strong> a <strong>2% ao mês</strong>. Qual é o montante final?', opcoes: ['R$ 1 530,00', 'R$ 1 860,00', 'R$ 360,00', 'R$ 1 800,00'], correta: 1, explicacao: '1 ano = 12 meses. J = 1 500 · 0,02 · 12 = R$ 360,00 ⇒ M = 1 500 + 360 = R$ 1 860,00.' }
      ]
    },
    compostos: {
      nivel1: [
        { enunciado: 'Nos <strong>juros compostos</strong>, a cada período a taxa incide sobre:', opcoes: ['O montante do período anterior ("juros sobre juros")', 'Sempre apenas o capital inicial', 'Apenas o lucro final', 'Metade do capital'], correta: 0, explicacao: 'Por isso o crescimento em juros compostos é exponencial: M = C · (1 + i)<sup>t</sup>.' },
        { enunciado: 'Qual é a fórmula do montante <strong>M</strong> no regime de juros compostos?', opcoes: ['M = C · (1 + i · t)', 'M = C · (1 + i)<sup>t</sup>', 'M = C · i · t', 'M = C + i<sup>t</sup>'], correta: 1, explicacao: 'A cada período o montante é multiplicado pelo fator (1 + i), resultando em M = C · (1 + i)<sup>t</sup>.' },
        { enunciado: 'Um capital de <strong>R$ 100,00</strong> aplicado a juros compostos de <strong>10% ao mês</strong> vale quanto após <strong>1 mês</strong>?', opcoes: ['R$ 121,00', 'R$ 101,00', 'R$ 110,00', 'R$ 10,00'], correta: 2, explicacao: 'M = 100 · (1,10)<sup>1</sup> = R$ 110,00.' },
        { enunciado: 'No gráfico do montante em função do tempo (com taxa positiva), o crescimento dos juros compostos é:', opcoes: ['Linear (reta constante)', 'Constante (reta horizontal)', 'Decrescente', 'Exponencial (curva acelerada)'], correta: 3, explicacao: 'Como o tempo t está no expoente, a curva cresce cada vez mais rapidamente.' },
        { enunciado: 'Um investimento de <strong>R$ 500,00</strong> a juros compostos gera montante final de <strong>R$ 605,00</strong>. Quanto rendeu de juros?', opcoes: ['R$ 105,00', 'R$ 100,00', 'R$ 1 105,00', 'R$ 50,00'], correta: 0, explicacao: 'J = M − C = 605 − 500 = R$ 105,00.' }
      ],
      nivel2: [
        { enunciado: 'Em juros compostos, <strong>R$ 1 000,00</strong> aplicados a <strong>10% ao mês</strong> durante <strong>2 meses</strong> geram qual montante?', opcoes: ['R$ 1 200,00', 'R$ 1 210,00', 'R$ 1 100,00', 'R$ 1 220,00'], correta: 1, explicacao: 'M = 1 000 · (1,1)<sup>2</sup> = 1 000 · 1,21 = R$ 1 210,00.' },
        { enunciado: 'Um capital de <strong>R$ 500,00</strong> é aplicado a juros compostos de <strong>10% ao mês</strong> durante <strong>2 meses</strong>. Qual é o montante?', opcoes: ['R$ 600,00', 'R$ 550,00', 'R$ 605,00', 'R$ 610,00'], correta: 2, explicacao: 'M = 500 · (1,1)<sup>2</sup> = 500 · 1,21 = R$ 605,00.' },
        { enunciado: 'Em juros compostos, <strong>R$ 2 000,00</strong> a <strong>5% ao mês</strong> durante <strong>2 meses</strong> geram qual montante?', opcoes: ['R$ 2 200,00', 'R$ 2 100,00', 'R$ 2 250,00', 'R$ 2 205,00'], correta: 3, explicacao: 'M = 2 000 · (1,05)<sup>2</sup> = 2 000 · 1,1025 = R$ 2 205,00.' },
        { enunciado: 'Um capital de <strong>R$ 1 000,00</strong> aplicado a juros compostos de <strong>20% ao mês</strong> por <strong>2 meses</strong> gera quanto de juros?', opcoes: ['R$ 440,00', 'R$ 400,00', 'R$ 1 440,00', 'R$ 240,00'], correta: 0, explicacao: 'M = 1 000 · (1,2)<sup>2</sup> = R$ 1 440,00 ⇒ J = 1 440 − 1 000 = R$ 440,00.' },
        { enunciado: 'Para um mesmo capital e mesma taxa positiva, após <strong>1 único período</strong> (t = 1), os montantes de juros simples e compostos são:', opcoes: ['O composto é sempre maior', 'Iguais', 'O simples é sempre maior', 'O composto é o dobro'], correta: 1, explicacao: 'Para t = 1, C · (1 + i · 1) = C · (1 + i)<sup>1</sup>; a diferença surge a partir de t = 2.' }
      ],
      nivel3: [
        { enunciado: 'A diferença entre juros compostos e juros simples sobre <strong>R$ 1 000,00</strong> a <strong>10% a.m.</strong> em <strong>2 meses</strong> é:', opcoes: ['R$ 0,00', 'R$ 100,00', 'R$ 10,00', 'R$ 21,00'], correta: 2, explicacao: 'Compostos: R$ 210,00; Simples: R$ 200,00; diferença = 210 − 200 = R$ 10,00.' },
        { enunciado: 'Um capital de <strong>R$ 1 000,00</strong> aplicado a juros compostos de <strong>10% ao mês</strong> por <strong>3 meses</strong> gera qual montante?', opcoes: ['R$ 1 300,00', 'R$ 1 330,00', 'R$ 1 210,00', 'R$ 1 331,00'], correta: 3, explicacao: 'M = 1 000 · (1,1)<sup>3</sup> = 1 000 · 1,331 = R$ 1 331,00.' },
        { enunciado: 'Qual capital, aplicado a juros compostos de <strong>10% ao mês</strong> durante <strong>2 meses</strong>, resulta em montante de <strong>R$ 1 452,00</strong>?', opcoes: ['R$ 1 200,00', 'R$ 1 100,00', 'R$ 1 210,00', 'R$ 1 250,00'], correta: 0, explicacao: '1 452 = C · (1,1)<sup>2</sup> = 1,21 · C ⇒ C = 1 452 ÷ 1,21 = R$ 1 200,00.' },
        { enunciado: 'Em juros compostos, uma dívida de <strong>R$ 500,00</strong> com taxa de <strong>20% ao mês</strong> durante <strong>3 meses</strong> atinge qual montante?', opcoes: ['R$ 800,00', 'R$ 864,00', 'R$ 720,00', 'R$ 860,00'], correta: 1, explicacao: 'M = 500 · (1,2)<sup>3</sup> = 500 · 1,728 = R$ 864,00.' }
      ]
    },
    acrescimo: {
      nivel1: [
        { enunciado: 'Um produto de <strong>R$ 80,00</strong> sofreu <strong>acréscimo de 10%</strong>. Qual é o novo preço?', opcoes: ['R$ 88,00', 'R$ 90,00', 'R$ 72,00', 'R$ 81,00'], correta: 0, explicacao: '80 · 1,10 = R$ 88,00.' },
        { enunciado: 'Um produto de <strong>R$ 150,00</strong> teve <strong>desconto de 10%</strong>. Qual é o novo preço?', opcoes: ['R$ 140,00', 'R$ 135,00', 'R$ 165,00', 'R$ 15,00'], correta: 1, explicacao: '10% de 150 = 15 ⇒ 150 − 15 = R$ 135,00.' },
        { enunciado: 'Qual fator multiplicativo representa um <strong>acréscimo de 15%</strong>?', opcoes: ['0,15', '0,85', '1,15', '15'], correta: 2, explicacao: '100% + 15% = 115% = 1,15.' },
        { enunciado: 'Qual fator multiplicativo representa um <strong>desconto de 25%</strong>?', opcoes: ['1,25', '0,25', '2,5', '0,75'], correta: 3, explicacao: '100% − 25% = 75% = 0,75.' },
        { enunciado: 'Uma camisa de <strong>R$ 120,00</strong> teve <strong>acréscimo de 25%</strong>. Qual é o novo preço?', opcoes: ['R$ 150,00', 'R$ 145,00', 'R$ 90,00', 'R$ 155,00'], correta: 0, explicacao: '120 · 1,25 = 120 + 30 = R$ 150,00.' }
      ],
      nivel2: [
        { enunciado: 'Um tênis de <strong>R$ 200,00</strong> teve <strong>20% de desconto</strong>. Qual foi o valor pago?', opcoes: ['R$ 180,00', 'R$ 160,00', 'R$ 140,00', 'R$ 40,00'], correta: 1, explicacao: '200 · 0,80 = R$ 160,00.' },
        { enunciado: 'Um produto sobe <strong>10%</strong> e depois cai <strong>10%</strong>. Em relação ao preço inicial, o preço final fica:', opcoes: ['Exatamente igual', '1% maior', '1% menor (0,99 do inicial)', '10% menor'], correta: 2, explicacao: '1,10 · 0,90 = 0,99 ⇒ queda líquida de 1%.' },
        { enunciado: 'Uma bicicleta de <strong>R$ 500,00</strong> recebeu <strong>10% de aumento</strong> e depois <strong>20% de desconto</strong>. Qual é o preço final?', opcoes: ['R$ 450,00', 'R$ 460,00', 'R$ 420,00', 'R$ 440,00'], correta: 3, explicacao: '500 · 1,10 · 0,80 = 550 · 0,80 = R$ 440,00.' },
        { enunciado: 'Um salário de <strong>R$ 2 000,00</strong> passou para <strong>R$ 2 300,00</strong>. Qual foi o percentual de aumento?', opcoes: ['15%', '30%', '10%', '12%'], correta: 0, explicacao: 'Aumento de R$ 300,00 ⇒ 300 ÷ 2 000 = 0,15 = 15%.' },
        { enunciado: 'Uma jaqueta de <strong>R$ 250,00</strong> sofreu dois descontos sucessivos: <strong>20%</strong> e depois <strong>10%</strong>. Qual é o preço final?', opcoes: ['R$ 175,00', 'R$ 180,00', 'R$ 190,00', 'R$ 200,00'], correta: 1, explicacao: '250 · 0,80 · 0,90 = 200 · 0,90 = R$ 180,00.' }
      ],
      nivel3: [
        { enunciado: 'Dois aumentos sucessivos de <strong>10%</strong> equivalem a um único aumento de:', opcoes: ['20%', '22%', '21%', '19%'], correta: 2, explicacao: '1,10 · 1,10 = 1,21 ⇒ aumento único de 21%.' },
        { enunciado: 'Dois descontos sucessivos de <strong>20%</strong> equivalem a um único desconto de:', opcoes: ['40%', '32%', '38%', '36%'], correta: 3, explicacao: '0,80 · 0,80 = 0,64 ⇒ desconto único de 1 − 0,64 = 0,36 = 36%.' },
        { enunciado: 'Um produto aumentou <strong>20%</strong> e depois sofreu desconto de <strong>20%</strong>. Qual é a variação percentual líquida?', opcoes: ['Redução de 4%', 'Sem alteração (0%)', 'Aumento de 4%', 'Redução de 2%'], correta: 0, explicacao: '1,20 · 0,80 = 0,96 ⇒ redução líquida de 4%.' },
        { enunciado: 'Após um aumento de <strong>25%</strong>, qual desconto percentual faz o produto voltar exatamente ao preço inicial?', opcoes: ['25%', '20%', '15%', '18%'], correta: 1, explicacao: '1,25 · f = 1 ⇒ f = 0,80 ⇒ desconto necessário de 1 − 0,80 = 20%.' }
      ]
    }
  };
  var TITULOS_POR_MODO = {
    simples: 'Desafio: Juros Simples',
    compostos: 'Desafio: Juros Compostos',
    acrescimo: 'Desafio: Acréscimos e Descontos'
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'simples';
    var bancoAtivo = BANCOS_POR_MODO[modo] || BANCOS_POR_MODO['simples'];
    var tituloAtivo = TITULOS_POR_MODO[modo] || TITULOS_POR_MODO['simples'];
    var rngI = document.getElementById('rng-jr-i'), rngT = document.getElementById('rng-jr-t');
    var valI = document.getElementById('val-jr-i'), valT = document.getElementById('val-jr-t');
    var elTel1 = document.getElementById('tel-1'), elTel2 = document.getElementById('tel-2'), elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var taxa = parseInt(rngI.value, 10), meses = parseInt(rngT.value, 10);
      valI.textContent = taxa + '% a.m.'; valT.textContent = meses + ' meses';
      var C = 1000, i = taxa / 100;
      var ms = C * (1 + i * meses);
      var mc = C * Math.pow(1 + i, meses);

      elTel1.innerHTML = '<strong>Capital inicial:</strong> R$ 1 000,00 • <strong>Taxa:</strong> ' + taxa + '% a.m.';
      elTel2.innerHTML = '<strong>Juros Simples (azul):</strong> M = <strong style="color:#2563eb;">R$ ' + ms.toFixed(2).replace('.', ',') + '</strong>';
      elTel3.innerHTML = '<strong>Juros Compostos (verde):</strong> M = <strong style="color:#16a34a;">R$ ' + mc.toFixed(2).replace('.', ',') + '</strong>';

      var h = '';
      var ox = 56, oy = 250, W = 340, H = 195;
      var maxY = Math.max(mc * 1.12, 1600);
      h += '<line x1="' + ox + '" y1="32" x2="' + ox + '" y2="' + oy + '" stroke="#0f172a" stroke-width="2"/>';
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="412" y2="' + oy + '" stroke="#0f172a" stroke-width="2"/>';
      h += '<text x="232" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">SIMPLES (LINEAR) vs. COMPOSTOS (EXPONENCIAL)</text>';

      var ptsS = [], ptsC = [];
      for (var t = 0; t <= meses; t++) {
        var px = ox + (t / Math.max(1, meses)) * W;
        var ys = oy - (C * (1 + i * t) / maxY) * H;
        var yc = oy - (C * Math.pow(1 + i, t) / maxY) * H;
        ptsS.push(px + ',' + ys);
        ptsC.push(px + ',' + yc);
        h += '<circle cx="' + px + '" cy="' + ys + '" r="3.5" fill="#2563eb"/>';
        h += '<circle cx="' + px + '" cy="' + yc + '" r="3.5" fill="#16a34a"/>';
      }
      h += '<polyline points="' + ptsS.join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2.6"/>';
      h += '<polyline points="' + ptsC.join(' ') + '" fill="none" stroke="#16a34a" stroke-width="3"/>';
      h += '<text x="232" y="274" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Diferença em ' + meses + ' meses: R$ ' + (mc - ms).toFixed(2).replace('.', ',') + ' a favor dos compostos</text>';

      camada.innerHTML = h;
    }

    rngI.addEventListener('input', desenhar); rngT.addEventListener('input', desenhar);
    desenhar();
    document.querySelectorAll('.btn-lab-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-lab-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        document.getElementById('painel-lab-explorar').style.display = m === 'explorar' ? '' : 'none';
        document.getElementById('painel-lab-desafio').style.display = m === 'desafio' ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-juros-' + modo, titulo: tituloAtivo, banco: bancoAtivo });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
