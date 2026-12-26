/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Situações-problema com decimais
   Módulo dedicado (livro-3/mod-56-57.html) • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Calcule <strong>3,45 + 1,8</strong>:', opcoes: ['5,25', '3,63', '4,25', '5,15'], correta: 0, explicacao: 'Alinhando as vírgulas: 3,45 + 1,80 = 5,25.' },
      { enunciado: 'Calcule <strong>7,2 − 2,65</strong>:', opcoes: ['4,55', '4,65', '5,45', '5,55'], correta: 0, explicacao: '7,20 − 2,65 = 4,55.' },
      { enunciado: 'Quanto vale <strong>1,2 · 0,4</strong>?', opcoes: ['0,48', '4,8', '0,048', '1,6'], correta: 0, explicacao: '12 · 4 = 48 com 1 + 1 = 2 casas decimais ⇒ 0,48.' },
      { enunciado: 'Calcule <strong>3,6 ÷ 0,9</strong>:', opcoes: ['4', '0,4', '40', '0,04'], correta: 0, explicacao: 'Igualando casas: 36 ÷ 9 = 4.' },
      { enunciado: 'Um caderno custa <strong>R$ 12,40</strong> e uma caneta custa <strong>R$ 3,85</strong>. Qual é o valor total da compra?', opcoes: ['R$ 16,25', 'R$ 15,25', 'R$ 16,15', 'R$ 15,85'], correta: 0, explicacao: 'Alinhando as vírgulas: 12,40 + 3,85 = 16,25.' }
    ],
    nivel2: [
      { enunciado: 'Quanto vale <strong>0,25 · 100</strong>?', opcoes: ['25', '2,5', '250', '0,0025'], correta: 0, explicacao: 'Multiplicar por 100 desloca a vírgula 2 casas para a direita: 25.' },
      { enunciado: 'Um produto custa <strong>R$ 18,75</strong>. Pagando com uma nota de <strong>R$ 50,00</strong>, qual é o troco?', opcoes: ['R$ 31,25', 'R$ 32,25', 'R$ 31,75', 'R$ 32,75'], correta: 0, explicacao: '50,00 − 18,75 = 31,25.' },
      { enunciado: 'Calcule <strong>4,8 ÷ 0,12</strong>:', opcoes: ['40', '4', '0,4', '400'], correta: 0, explicacao: '4,80 ÷ 0,12 = 480 ÷ 12 = 40.' },
      { enunciado: 'Qual é o valor de <strong>(−1,5) · (−0,6)</strong>?', opcoes: ['+0,9', '−0,9', '+9,0', '−0,09'], correta: 0, explicacao: '15 · 6 = 90 com 2 casas decimais ⇒ +0,90 = +0,9.' },
      { enunciado: 'Ana comprou <strong>2,4 kg</strong> de maçãs a <strong>R$ 8,50</strong> o quilograma. Quanto ela gastou?', opcoes: ['R$ 20,40', 'R$ 19,40', 'R$ 21,20', 'R$ 18,90'], correta: 0, explicacao: '2,4 · 8,5 = (2 · 8,5) + (0,4 · 8,5) = 17,0 + 3,4 = 20,40.' }
    ],
    nivel3: [
      { enunciado: 'Calcule a expressão <strong>5,2 − 1,5 · 2,4</strong>:', opcoes: ['1,6', '8,88', '2,6', '3,6'], correta: 0, explicacao: 'Primeiro a multiplicação: 1,5 · 2,4 = 3,6. Depois 5,2 − 3,6 = 1,6.' },
      { enunciado: 'Um carro percorre <strong>12,5 km</strong> com 1 litro de combustível. Quantos litros consome em <strong>150 km</strong>?', opcoes: ['12 litros', '10 litros', '15 litros', '12,5 litros'], correta: 0, explicacao: '150 ÷ 12,5 = 1500 ÷ 125 = 12 litros.' },
      { enunciado: 'Um reservatório tem <strong>18,6 L</strong> de água e recebeu mais <strong>12,9 L</strong>. Se o total for distribuído igualmente em <strong>6</strong> recipientes, quantos litros ficam em cada um?', opcoes: ['5,25 L', '5,15 L', '5,75 L', '4,95 L'], correta: 0, explicacao: 'Total: 18,6 + 12,9 = 31,5 L. Dividindo por 6: 31,5 ÷ 6 = 5,25 L por recipiente.' },
      { enunciado: 'Uma tábua de <strong>4,5 m</strong> foi cortada em pedaços de <strong>0,36 m</strong>. Quantos pedaços inteiros de 0,36 m foram obtidos?', opcoes: ['12 pedaços', '11 pedaços', '13 pedaços', '15 pedaços'], correta: 0, explicacao: 'Igualando as casas: 4,50 ÷ 0,36 = 450 ÷ 36 = 12,5 ⇒ obtêm-se 12 pedaços inteiros.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var op = svg.getAttribute('data-op-inicial') || 'add';
    var rngA = document.getElementById('rng-dec-a');
    var rngB = document.getElementById('rng-dec-b');
    var valA = document.getElementById('val-dec-a');
    var valB = document.getElementById('val-dec-b');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function f(n, d) { return n.toFixed(d).replace('.', ','); }

    function desenhar() {
      var a = parseFloat(rngA.value);
      var b = parseFloat(rngB.value);
      valA.textContent = f(a, 2);
      valB.textContent = f(b, 1);

      var res, simb, detalhe;
      if (op === 'add') {
        res = a + b; simb = '+';
        detalhe = 'Alinhamento posicional: ' + f(a, 2) + ' + ' + f(b, 2) + ' = ' + f(res, 2);
      } else if (op === 'sub') {
        res = a - b; simb = '−';
        detalhe = 'Vírgula embaixo de vírgula: ' + f(a, 2) + ' − ' + f(b, 2) + ' = ' + f(res, 2);
      } else if (op === 'mul') {
        res = a * b; simb = '·';
        detalhe = '2 casas + 1 casa = 3 casas decimais no produto: ' + f(res, 3);
      } else {
        res = a / b; simb = '÷';
        detalhe = 'Igualando casas (×100): ' + Math.round(a * 100) + ' ÷ ' + Math.round(b * 100) + ' ≈ ' + f(res, 3);
      }

      elTel1.innerHTML = '<strong>Operação:</strong> ' + f(a, 2) + ' ' + simb + ' ' + f(b, 1) + ' = <strong style="color:#16a34a;">' + f(res, op === 'add' || op === 'sub' ? 2 : 3) + '</strong>';
      elTel2.innerHTML = '<strong>Procedimento:</strong> ' + detalhe;
      elTel3.innerHTML = '<strong>Estimativa inteira:</strong> ≈ ' + Math.round(a) + ' ' + simb + ' ' + Math.round(b) + ' = ' + (op === 'add' ? Math.round(a) + Math.round(b) : (op === 'sub' ? Math.round(a) - Math.round(b) : (op === 'mul' ? Math.round(a) * Math.round(b) : (Math.round(a) / Math.max(1, Math.round(b))).toFixed(1).replace('.', ','))));

      var h = '';
      for (var gx = 20; gx <= 420; gx += 20) h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      for (var gy = 20; gy <= 275; gy += 25) h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';

      h += '<rect x="34" y="22" width="372" height="48" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>';
      h += '<text x="220" y="52" text-anchor="middle" font-size="18" font-weight="800" fill="#1e3a8a">' + f(a, 2) + ' ' + simb + ' ' + f(b, 1) + ' = ' + f(res, op === 'add' || op === 'sub' ? 2 : 3) + '</text>';

      // Quadro de ordens (Dezena, Unidade, Vírgula, Décimo, Centésimo)
      h += '<rect x="52" y="92" width="336" height="168" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
      h += '<text x="220" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">QUADRO DE ORDENS DECIMAIS</text>';
      if (op === 'add' || op === 'sub') {
        h += '<line x1="230" y1="124" x2="230" y2="246" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>';
        h += '<text x="295" y="154" text-anchor="end" font-family="monospace" font-size="22" font-weight="800" fill="#1d4ed8">' + f(a, 2) + '</text>';
        h += '<text x="148" y="186" text-anchor="middle" font-size="22" font-weight="800" fill="#16a34a">' + simb + '</text>';
        h += '<text x="295" y="186" text-anchor="end" font-family="monospace" font-size="22" font-weight="800" fill="#6d28d9">' + f(b, 2) + '</text>';
        h += '<line x1="130" y1="198" x2="310" y2="198" stroke="#0f172a" stroke-width="2.4"/>';
        h += '<text x="295" y="232" text-anchor="end" font-family="monospace" font-size="23" font-weight="800" fill="#15803d">' + f(res, 2) + '</text>';
      } else {
        h += '<text x="220" y="156" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">' + detalhe + '</text>';
        h += '<text x="220" y="198" text-anchor="middle" font-size="26" font-weight="800" fill="#15803d">' + f(res, 3) + '</text>';
        h += '<text x="220" y="236" text-anchor="middle" font-size="11.5" font-weight="600" fill="#64748b">' + (op === 'mul' ? 'Some as casas decimais dos dois fatores!' : 'Multiplique dividendo e divisor pela mesma potência de 10!') + '</text>';
      }

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-cena-dec').forEach(function (btn) {
      btn.addEventListener('click', function () {
        op = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-cena-dec').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        desenhar();
      });
    });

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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-l3-mod-56-57', titulo: 'Desafio: Situações-problema com decimais', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
