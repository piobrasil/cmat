/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Juros Simples, Compostos e Acréscimos
   Modos: simples • compostos • acrescimo (Livro 5 • Cap. 17)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Um capital de <strong>R$ 1 000,00</strong> rende <strong>5% ao mês</strong> em juros simples durante <strong>4 meses</strong>. Quanto rende de juros?', opcoes: ['R$ 200,00', 'R$ 50,00', 'R$ 1 200,00', 'R$ 400,00'], correta: 0, explicacao: 'J = C·i·t = 1000 · 0,05 · 4 = R$ 200,00.' },
      { enunciado: 'Um produto de <strong>R$ 80,00</strong> sofreu <strong>acréscimo de 10%</strong>. Qual é o novo preço?', opcoes: ['R$ 88,00', 'R$ 90,00', 'R$ 72,00', 'R$ 81,00'], correta: 0, explicacao: '80 · 1,10 = R$ 88,00.' },
      { enunciado: 'Na fórmula de juros simples <strong>J = C · i · t</strong>, o montante final <strong>M</strong> é dado por:', opcoes: ['M = C + J', 'M = C − J', 'M = C · J', 'M = J ÷ C'], correta: 0, explicacao: 'Montante é a soma do capital inicial com os juros acumulados.' },
      { enunciado: 'Nos <strong>juros compostos</strong>, a cada período a taxa incide sobre:', opcoes: ['O montante do período anterior ("juros sobre juros")', 'Sempre apenas o capital inicial', 'Apenas o lucro final', 'Metade do capital'], correta: 0, explicacao: 'Por isso o crescimento em juros compostos é exponencial: M = C · (1 + i)<sup>t</sup>.' }
    ],
    nivel2: [
      { enunciado: 'Em juros compostos, <strong>R$ 1 000,00</strong> aplicados a <strong>10% ao mês</strong> durante <strong>2 meses</strong> geram qual montante?', opcoes: ['R$ 1 210,00', 'R$ 1 200,00', 'R$ 1 100,00', 'R$ 1 220,00'], correta: 0, explicacao: 'M = 1000 · (1,1)² = 1000 · 1,21 = R$ 1 210,00.' },
      { enunciado: 'Um tênis de <strong>R$ 200,00</strong> teve <strong>20% de desconto</strong>. Qual foi o valor pago?', opcoes: ['R$ 160,00', 'R$ 180,00', 'R$ 140,00', 'R$ 40,00'], correta: 0, explicacao: '200 · 0,80 = R$ 160,00.' },
      { enunciado: 'Um produto sobe <strong>10%</strong> e depois cai <strong>10%</strong>. Em relação ao preço inicial, o preço final fica:', opcoes: ['1% menor (0,99 do inicial)', 'Exatamente igual', '1% maior', '10% menor'], correta: 0, explicacao: '1,10 · 0,90 = 0,99 ⇒ queda líquida de 1%.' },
      { enunciado: 'Qual capital, a <strong>2% ao mês</strong> em juros simples por <strong>5 meses</strong>, rende <strong>R$ 100,00</strong> de juros?', opcoes: ['R$ 1 000,00', 'R$ 500,00', 'R$ 2 000,00', 'R$ 800,00'], correta: 0, explicacao: '100 = C · 0,02 · 5 ⇒ 100 = 0,10·C ⇒ C = R$ 1 000,00.' }
    ],
    nivel3: [
      { enunciado: 'Dois aumentos sucessivos de <strong>10%</strong> equivalem a um único aumento de:', opcoes: ['21%', '20%', '22%', '19%'], correta: 0, explicacao: '1,10 · 1,10 = 1,21 ⇒ aumento de 21%.' },
      { enunciado: 'A diferença entre juros compostos e juros simples sobre <strong>R$ 1 000,00</strong> a <strong>10% a.m.</strong> em <strong>2 meses</strong> é:', opcoes: ['R$ 10,00', 'R$ 0,00', 'R$ 100,00', 'R$ 21,00'], correta: 0, explicacao: 'Compostos: R$ 210,00; Simples: R$ 200,00; diferença = R$ 10,00.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'simples';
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-juros-' + modo, titulo: 'Desafio: Juros e Porcentagem', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
