/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Gráfico de linhas
   Módulo dedicado (livro-6/mod-143-144.html) • Prof. Pedro Ivo Brasil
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
      { enunciado: 'Em um gráfico de linhas que relaciona mês (eixo horizontal) e vendas (eixo vertical), um segmento <strong>horizontal</strong> indica que as vendas:', opcoes: ['Permaneceram constantes', 'Aumentaram rapidamente', 'Caíram a zero', 'Foram negativas'], correta: 0, explicacao: 'Sem variação vertical entre dois pontos consecutivos, o valor manteve-se estável.' }
    ],
    nivel2: [
      { enunciado: 'Qual é a <strong>mediana</strong> do conjunto ordenado <strong>{2, 5, 8, 14, 20}</strong>?', opcoes: ['8', '9,8', '14', '5'], correta: 0, explicacao: 'O termo central da lista ordenada de 5 elementos é o 3º: 8.' },
      { enunciado: 'Em uma urna há <strong>3 bolas azuis e 7 vermelhas</strong>. Qual a probabilidade de sortear uma bola azul?', opcoes: ['30% (' + f(3, 10) + ')', '70%', f(3, 7), f(1, 3)], correta: 0, explicacao: '3 favoráveis em 10 totais = ' + f(3, 10) + ' = 30%.' },
      { enunciado: 'Em um gráfico de setores, um setor de <strong>25%</strong> corresponde a qual ângulo central?', opcoes: ['90°', '45°', '180°', '60°'], correta: 0, explicacao: '25% de 360° = 360° ÷ 4 = 90°.' },
      { enunciado: 'Qual é a <strong>mediana</strong> do conjunto par <strong>{4, 6, 10, 14}</strong>?', opcoes: ['8', '6', '10', '8,5'], correta: 0, explicacao: 'Média dos dois termos centrais: (6 + 10) ÷ 2 = 8.' },
      { enunciado: 'Em um gráfico de linhas, a produção passou de <strong>40 unidades</strong> em março para <strong>55 unidades</strong> em abril e <strong>49 unidades</strong> em maio. Qual foi a variação entre março e maio?', opcoes: ['Aumento de 9 unidades', 'Aumento de 15 unidades', 'Queda de 6 unidades', 'Aumento de 21 unidades'], correta: 0, explicacao: 'Variação de março para maio = 49 − 40 = +9 (aumento de 9 unidades).' }
    ],
    nivel3: [
      { enunciado: 'A média de 4 números é <strong>7</strong>. Adicionando o número <strong>12</strong> ao conjunto, a nova média será:', opcoes: ['8', '9,5', '7,5', '8,5'], correta: 0, explicacao: 'Soma inicial = 4·7 = 28; nova soma = 40; 40 ÷ 5 = 8.' },
      { enunciado: 'Qual gráfico é mais indicado para mostrar a <strong>evolução de uma temperatura ao longo do tempo</strong>?', opcoes: ['Gráfico de linhas', 'Gráfico de setores', 'Pictograma simples', 'Histograma de cores'], correta: 0, explicacao: 'Gráficos de linhas evidenciam tendências e variações contínuas no tempo.' },
      { enunciado: 'A temperatura registrada em um gráfico de linhas foi <strong>16 °C</strong> às 6h, <strong>22 °C</strong> às 8h, <strong>26 °C</strong> às 10h e <strong>28 °C</strong> às 12h. Em qual intervalo ocorreu o <strong>maior crescimento</strong>?', opcoes: ['Das 6h às 8h (+6 °C)', 'Das 8h às 10h (+4 °C)', 'Das 10h às 12h (+2 °C)', 'Todos tiveram o mesmo crescimento'], correta: 0, explicacao: 'Variações: 22 − 16 = +6 °C (6h–8h); 26 − 22 = +4 °C (8h–10h); 28 − 26 = +2 °C (10h–12h). O trecho mais inclinado é das 6h às 8h.' },
      { enunciado: 'Um gráfico de linhas compara o saldo mensal de duas lojas: Loja A teve saldos <strong>10, 14, 18, 22</strong> e Loja B teve <strong>25, 22, 19, 16</strong> (meses 1 a 4). Entre quais meses as duas linhas <strong>se cruzam</strong>?', opcoes: ['Entre os meses 3 e 4', 'Entre os meses 1 e 2', 'Entre os meses 2 e 3', 'Elas nunca se cruzam'], correta: 0, explicacao: 'No mês 3: A = 18 &lt; 19 = B. No mês 4: A = 22 &gt; 16 = B. Como A ultrapassa B entre os meses 3 e 4, as linhas se cruzam nesse intervalo.' }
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-l6-mod-143-144' + modo, titulo: 'Desafio: Gráfico de linhas', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
