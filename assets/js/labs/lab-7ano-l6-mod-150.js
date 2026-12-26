/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Amplitude de dados
   Módulo dedicado (livro-6/mod-150.html) • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  function f(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function svgFrac(cx, cy, num, den, fs, cor) {
    var w = Math.max(String(num).length, String(den).length) * (fs * 0.62) + 8;
    return '<text x="' + cx + '" y="' + (cy - 3) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + num + '</text>' +
      '<line x1="' + (cx - w / 2) + '" y1="' + cy + '" x2="' + (cx + w / 2) + '" y2="' + cy + '" stroke="' + cor + '" stroke-width="1.5"/>' +
      '<text x="' + cx + '" y="' + (cy + fs * 0.92) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + den + '</text>';
  }
  var BANCO = {
    nivel1: [
      { enunciado: 'Ao lançar um dado comum de 6 faces, qual é a probabilidade de sair um número <strong>par</strong>?', opcoes: [f(1, 2) + ' (50%)', f(1, 3), f(1, 6), f(2, 3)], correta: 0, explicacao: '3 faces pares {2, 4, 6} em 6 possíveis = ' + f(3, 6) + ' = ' + f(1, 2) + ' = 50%.' },
      { enunciado: 'Qual é a <strong>média aritmética</strong> das notas <strong>6, 8 e 10</strong>?', opcoes: ['8', '7', '9', '24'], correta: 0, explicacao: '(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8.' },
      { enunciado: 'No conjunto <strong>{4, 7, 7, 9, 12}</strong>, qual é a <strong>moda</strong>?', opcoes: ['7', '9', '12', '4'], correta: 0, explicacao: 'Moda é o valor que mais se repete: 7.' },
      { enunciado: 'Qual é a <strong>amplitude</strong> do conjunto <strong>{3, 8, 12, 19}</strong>?', opcoes: ['16', '19', '10,5', '9'], correta: 0, explicacao: 'Amplitude = Máximo − Mínimo = 19 − 3 = 16.' },
      { enunciado: 'Se todos os valores de um conjunto são iguais, como em <strong>{7, 7, 7, 7}</strong>, qual é a sua <strong>amplitude</strong>?', opcoes: ['0', '7', '1', '28'], correta: 0, explicacao: 'Amplitude = Máximo − Mínimo = 7 − 7 = 0 (não há dispersão).' }
    ],
    nivel2: [
      { enunciado: 'Qual é a <strong>mediana</strong> do conjunto ordenado <strong>{2, 5, 8, 14, 20}</strong>?', opcoes: ['8', '9,8', '14', '5'], correta: 0, explicacao: 'O termo central da lista ordenada de 5 elementos é o 3º: 8.' },
      { enunciado: 'Em uma urna há <strong>3 bolas azuis e 7 vermelhas</strong>. Qual a probabilidade de sortear uma bola azul?', opcoes: ['30% (' + f(3, 10) + ')', '70%', f(3, 7), f(1, 3)], correta: 0, explicacao: '3 favoráveis em 10 totais = ' + f(3, 10) + ' = 30%.' },
      { enunciado: 'Em um gráfico de setores, um setor de <strong>25%</strong> corresponde a qual ângulo central?', opcoes: ['90°', '45°', '180°', '60°'], correta: 0, explicacao: '25% de 360° = 360° ÷ 4 = 90°.' },
      { enunciado: 'Qual é a <strong>mediana</strong> do conjunto par <strong>{4, 6, 10, 14}</strong>?', opcoes: ['8', '6', '10', '8,5'], correta: 0, explicacao: 'Média dos dois termos centrais: (6 + 10) ÷ 2 = 8.' },
      { enunciado: 'Em uma semana, a menor temperatura registrada foi <strong>−3 °C</strong> e a maior foi <strong>14 °C</strong>. Qual foi a amplitude térmica?', opcoes: ['17 °C', '11 °C', '14 °C', '13 °C'], correta: 0, explicacao: 'Amplitude = 14 − (−3) = 14 + 3 = 17 °C.' }
    ],
    nivel3: [
      { enunciado: 'A média de 4 números é <strong>7</strong>. Adicionando o número <strong>12</strong> ao conjunto, a nova média será:', opcoes: ['8', '9,5', '7,5', '8,5'], correta: 0, explicacao: 'Soma inicial = 4·7 = 28; nova soma = 40; 40 ÷ 5 = 8.' },
      { enunciado: 'Qual gráfico é mais indicado para mostrar a <strong>evolução de uma temperatura ao longo do tempo</strong>?', opcoes: ['Gráfico de linhas', 'Gráfico de setores', 'Pictograma simples', 'Histograma de cores'], correta: 0, explicacao: 'Gráficos de linhas evidenciam tendências e variações contínuas no tempo.' },
      { enunciado: 'Um conjunto tem amplitude igual a <strong>18</strong> e menor valor igual a <strong>−5</strong>. Qual é o maior valor desse conjunto?', opcoes: ['13', '23', '−23', '12'], correta: 0, explicacao: 'Máximo − Mínimo = 18 ⇒ Máximo − (−5) = 18 ⇒ Máximo = 18 − 5 = 13.' },
      { enunciado: 'Duas turmas têm a mesma média (<strong>7,0</strong>). A Turma A tem notas entre <strong>6,0 e 8,0</strong> e a Turma B tem notas entre <strong>2,0 e 10,0</strong>. Qual afirmação está correta?', opcoes: ['A Turma A é mais homogênea, pois tem menor amplitude (2,0 contra 8,0)', 'A Turma B é mais homogênea, pois tem maior amplitude', 'Ambas têm a mesma dispersão porque têm a mesma média', 'A amplitude não depende do menor nem do maior valor'], correta: 0, explicacao: 'Amplitude(A) = 8,0 − 6,0 = 2,0 e Amplitude(B) = 10,0 − 2,0 = 8,0. Menor amplitude indica notas mais próximas da média.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'medidas';
    var rng1 = document.getElementById('rng-pe-1'), rng2 = document.getElementById('rng-pe-2'), rng3 = document.getElementById('rng-pe-3');
    var val1 = document.getElementById('val-pe-1'), val2 = document.getElementById('val-pe-2'), val3 = document.getElementById('val-pe-3');
    var elTel1 = document.getElementById('tel-1'), elTel2 = document.getElementById('tel-2'), elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var v1 = parseInt(rng1.value, 10), v2 = parseInt(rng2.value, 10), v3 = parseInt(rng3.value, 10);
      val1.textContent = String(v1); val2.textContent = String(v2); val3.textContent = String(v3);
      var h = '';

      if (modo === 'prob') {
        var tot = v1 + v2 + v3;
        var p1 = (v1 / tot * 100).toFixed(1).replace('.', ',');
        elTel1.innerHTML = '<strong>Espaço amostral (total de bolas):</strong> ' + tot;
        elTel2.innerHTML = '<strong>P(Azul) =</strong> ' + f(v1, tot) + ' = <strong style="color:#2563eb;">' + p1 + '%</strong>';
        elTel3.innerHTML = '<strong>P(Verde) =</strong> ' + f(v2, tot) + ' • <strong>P(Roxa) =</strong> ' + f(v3, tot);

        var cx = 142, cy = 148, R = 90;
        var a0 = -Math.PI / 2, a1 = a0 + (v1 / tot) * 2 * Math.PI, a2 = a1 + (v2 / tot) * 2 * Math.PI, a3 = a0 + 2 * Math.PI;
        function arc(x, y, r, s, e) {
          var l = (e - s) > Math.PI ? 1 : 0;
          return 'M ' + x + ' ' + y + ' L ' + (x + r * Math.cos(s)) + ' ' + (y + r * Math.sin(s)) + ' A ' + r + ' ' + r + ' 0 ' + l + ' 1 ' + (x + r * Math.cos(e)) + ' ' + (y + r * Math.sin(e)) + ' Z';
        }
        h += '<path d="' + arc(cx, cy, R, a0, a1) + '" fill="#2563eb" stroke="#fff" stroke-width="2"/>';
        h += '<path d="' + arc(cx, cy, R, a1, a2) + '" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
        h += '<path d="' + arc(cx, cy, R, a2, a3) + '" fill="#7c3aed" stroke="#fff" stroke-width="2"/>';
        h += '<text x="294" y="102" text-anchor="end" font-size="12.5" font-weight="800" fill="#2563eb">Azul:</text>';
        h += svgFrac(320, 96, v1, tot, 12.5, '#2563eb');
        h += '<text x="342" y="102" font-size="11.5" font-weight="700" fill="#2563eb">(' + p1 + '%)</text>';
        h += '<text x="294" y="152" text-anchor="end" font-size="12.5" font-weight="800" fill="#16a34a">Verde:</text>';
        h += svgFrac(320, 146, v2, tot, 12.5, '#16a34a');
        h += '<text x="294" y="202" text-anchor="end" font-size="12.5" font-weight="800" fill="#7c3aed">Roxa:</text>';
        h += svgFrac(320, 196, v3, tot, 12.5, '#7c3aed');
      } else if (modo === 'linhas') {
        var pts = [v1, v2, v3, Math.round((v1 + v3) / 2)];
        elTel1.innerHTML = '<strong>Série temporal:</strong> ' + pts.join(' → ');
        elTel2.innerHTML = '<strong>Variação total (1º ao último):</strong> ' + (pts[3] - pts[0]);
        elTel3.innerHTML = '<strong>Amplitude da série:</strong> ' + (Math.max.apply(null, pts) - Math.min.apply(null, pts));

        h += '<line x1="48" y1="240" x2="404" y2="240" stroke="#0f172a" stroke-width="2"/>';
        h += '<line x1="48" y1="30" x2="48" y2="240" stroke="#0f172a" stroke-width="2"/>';
        var poly = pts.map(function (v, i) { return (84 + i * 96) + ',' + (235 - v * 15); }).join(' ');
        h += '<polyline points="' + poly + '" fill="none" stroke="#2563eb" stroke-width="3"/>';
        pts.forEach(function (v, i) {
          var px = 84 + i * 96, py = 235 - v * 15;
          h += '<circle cx="' + px + '" cy="' + py + '" r="6" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
          h += '<text x="' + px + '" y="' + (py - 11) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">' + v + '</text>';
          h += '<text x="' + px + '" y="258" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Mês ' + (i + 1) + '</text>';
        });
      } else {
        // Barras + Média, Mediana e Amplitude (Mód. 141-150)
        var arr = [v1, v2, v3, v2, 6];
        var ord = arr.slice().sort(function (a, b) { return a - b; });
        var media = arr.reduce(function (s, x) { return s + x; }, 0) / arr.length;
        var med = ord[2];
        var amp = ord[ord.length - 1] - ord[0];

        elTel1.innerHTML = '<strong>Dados ordenados:</strong> {' + ord.join(', ') + '}';
        elTel2.innerHTML = '<strong>Média:</strong> <strong style="color:#2563eb;">' + media.toFixed(1).replace('.', ',') + '</strong> • <strong>Mediana:</strong> <strong style="color:#16a34a;">' + med + '</strong>';
        elTel3.innerHTML = '<strong>Moda:</strong> ' + v2 + ' • <strong>Amplitude:</strong> ' + ord[4] + ' − ' + ord[0] + ' = <strong>' + amp + '</strong>';

        h += '<line x1="42" y1="242" x2="408" y2="242" stroke="#0f172a" stroke-width="2"/>';
        var yMed = 242 - media * 16;
        h += '<line x1="42" y1="' + yMed + '" x2="408" y2="' + yMed + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>';
        h += '<text x="404" y="' + (yMed - 6) + '" text-anchor="end" font-size="10.5" font-weight="800" fill="#dc2626">Média = ' + media.toFixed(1).replace('.', ',') + '</text>';
        arr.forEach(function (v, i) {
          var bx = 66 + i * 68, bh = v * 16;
          h += '<rect x="' + bx + '" y="' + (242 - bh) + '" width="42" height="' + bh + '" rx="6" fill="#3b82f6" opacity="0.86"/>';
          h += '<text x="' + (bx + 21) + '" y="' + (236 - bh) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">' + v + '</text>';
          h += '<text x="' + (bx + 21) + '" y="260" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">D' + (i + 1) + '</text>';
        });
      }
      camada.innerHTML = h;
    }

    [rng1, rng2, rng3].forEach(function (el) { el.addEventListener('input', desenhar); });
    desenhar();
    document.querySelectorAll('.btn-lab-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-lab-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        document.getElementById('painel-lab-explorar').style.display = m === 'explorar' ? '' : 'none';
        document.getElementById('painel-lab-desafio').style.display = m === 'desafio' ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-l6-mod-150' + modo, titulo: 'Desafio: Amplitude de dados', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
