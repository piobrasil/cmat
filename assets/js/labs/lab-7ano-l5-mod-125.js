/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Área do triângulo e do losango
   Módulo dedicado (livro-5/mod-125.html) • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  function f(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é a área de um triângulo de <strong>base 10 cm</strong> e <strong>altura 6 cm</strong>?', opcoes: ['30 cm²', '60 cm²', '16 cm²', '20 cm²'], correta: 0, explicacao: 'A = ' + f('b · h', 2) + ' = ' + f('10 · 6', 2) + ' = 30 cm².' },
      { enunciado: 'Qual é o volume de um paralelepípedo de dimensões <strong>5 cm × 4 cm × 3 cm</strong>?', opcoes: ['60 cm³', '12 cm³', '35 cm³', '120 cm³'], correta: 0, explicacao: 'V = 5 · 4 · 3 = 60 cm³.' },
      { enunciado: '<strong>1 dm³</strong> equivale exatamente a quantos litros?', opcoes: ['1 litro', '10 litros', '100 litros', '1 000 litros'], correta: 0, explicacao: 'Relação fundamental: 1 dm³ = 1 L e 1 m³ = 1 000 L.' },
      { enunciado: 'Qual é a área de um losango com diagonais de <strong>12 cm</strong> e <strong>8 cm</strong>?', opcoes: ['48 cm²', '96 cm²', '20 cm²', '40 cm²'], correta: 0, explicacao: 'A = ' + f('D · d', 2) + ' = ' + f('12 · 8', 2) + ' = 48 cm².' },
      { enunciado: 'Um triângulo tem <strong>base 9 cm</strong> e <strong>altura 8 cm</strong>. Qual é sua área?', opcoes: ['36 cm²', '72 cm²', '17 cm²', '18 cm²'], correta: 0, explicacao: 'A = ' + f('9 · 8', 2) + ' = ' + f(72, 2) + ' = 36 cm².' }
    ],
    nivel2: [
      { enunciado: 'Calcule a área de um trapézio de bases <strong>10 cm e 6 cm</strong> e altura <strong>5 cm</strong>:', opcoes: ['40 cm²', '80 cm²', '30 cm²', '50 cm²'], correta: 0, explicacao: 'A = ' + f('(10 + 6) · 5', 2) + ' = ' + f(80, 2) + ' = 40 cm².' },
      { enunciado: 'Uma caixa d\'água cúbica de aresta <strong>2 m</strong> comporta quantos litros de água?', opcoes: ['8 000 litros', '800 litros', '4 000 litros', '2 000 litros'], correta: 0, explicacao: 'V = 2³ = 8 m³ = 8 000 L.' },
      { enunciado: 'Um retângulo tem perímetro <strong>30 cm</strong> e base <strong>9 cm</strong>. Qual é sua área?', opcoes: ['54 cm²', '63 cm²', '45 cm²', '90 cm²'], correta: 0, explicacao: '2(9 + h) = 30 ⇒ h = 6 cm ⇒ A = 9 · 6 = 54 cm².' },
      { enunciado: 'Quantos mililitros (mL) cabem em <strong>2,5 litros</strong>?', opcoes: ['2 500 mL', '250 mL', '25 000 mL', '25 mL'], correta: 0, explicacao: '1 L = 1 000 mL ⇒ 2,5 L = 2 500 mL.' },
      { enunciado: 'Um losango tem área <strong>42 cm²</strong> e uma diagonal medindo <strong>12 cm</strong>. Quanto mede a outra diagonal?', opcoes: ['7 cm', '3,5 cm', '14 cm', '6 cm'], correta: 0, explicacao: f('12 · d', 2) + ' = 42 ⇒ 6d = 42 ⇒ d = 7 cm.' }
    ],
    nivel3: [
      { enunciado: 'Se dobrarmos todas as arestas de um cubo, seu volume fica multiplicado por:', opcoes: ['8 (pois 2³ = 8)', '2', '4', '6'], correta: 0, explicacao: '(2a)³ = 8a³.' },
      { enunciado: 'Um aquário de <strong>50 cm × 40 cm × 30 cm</strong> tem capacidade máxima de:', opcoes: ['60 litros', '6 litros', '600 litros', '120 litros'], correta: 0, explicacao: '60 000 cm³ = 60 dm³ = 60 litros.' },
      { enunciado: 'Um triângulo retângulo tem catetos medindo <strong>9 cm e 12 cm</strong> e hipotenusa <strong>15 cm</strong>. Qual é sua área?', opcoes: ['54 cm²', '108 cm²', '67,5 cm²', '90 cm²'], correta: 0, explicacao: 'No triângulo retângulo, os catetos são base e altura: A = ' + f('9 · 12', 2) + ' = 54 cm².' },
      { enunciado: 'Uma bandeira retangular de <strong>20 cm × 12 cm</strong> contém um losango cujos vértices são os pontos médios dos lados. Qual é a área desse losango?', opcoes: ['120 cm²', '240 cm²', '60 cm²', '160 cm²'], correta: 0, explicacao: 'As diagonais do losango coincidem com os lados do retângulo (20 cm e 12 cm): A = ' + f('20 · 12', 2) + ' = 120 cm².' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'ret';
    var rngB = document.getElementById('rng-av-b'), rngH = document.getElementById('rng-av-h');
    var valB = document.getElementById('val-av-b'), valH = document.getElementById('val-av-h');
    var elTel1 = document.getElementById('tel-1'), elTel2 = document.getElementById('tel-2'), elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var b = parseInt(rngB.value, 10), hVal = parseInt(rngH.value, 10);
      valB.textContent = b + ' dm'; valH.textContent = hVal + ' dm';
      var h = '';

      if (modo === 'vol' || modo === 'cap') {
        var prof = 4, vol = b * hVal * prof;
        elTel1.innerHTML = '<strong>Dimensões do bloco:</strong> ' + b + ' dm × ' + hVal + ' dm × ' + prof + ' dm';
        elTel2.innerHTML = '<strong>Volume:</strong> <strong style="color:#2563eb;">' + vol + ' dm³</strong>';
        elTel3.innerHTML = '<strong>Capacidade em litros (1 dm³ = 1 L):</strong> <strong style="color:#16a34a;">' + vol + ' litros</strong> (' + (vol * 1000).toLocaleString('pt-BR') + ' mL)';

        // Desenho isométrico do bloco 3D
        var w = b * 18, hh = hVal * 16, dx = 42, dy = -28;
        var x0 = 125, y0 = 230 - hh;
        h += '<polygon points="' + x0 + ',' + y0 + ' ' + (x0 + dx) + ',' + (y0 + dy) + ' ' + (x0 + w + dx) + ',' + (y0 + dy) + ' ' + (x0 + w) + ',' + y0 + '" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/>';
        h += '<polygon points="' + (x0 + w) + ',' + y0 + ' ' + (x0 + w + dx) + ',' + (y0 + dy) + ' ' + (x0 + w + dx) + ',' + (y0 + hh + dy) + ' ' + (x0 + w) + ',' + (y0 + hh) + '" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.8"/>';
        h += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + hh + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>';
        h += '<text x="' + (x0 + w / 2) + '" y="' + (y0 + hh / 2 + 5) + '" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">V = ' + vol + ' L</text>';
        h += '<text x="220" y="264" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">' + b + ' × ' + hVal + ' × ' + prof + ' = ' + vol + ' dm³ = ' + vol + ' litros</text>';
      } else if (modo === 'tri') {
        var areaT = (b * hVal) / 2;
        elTel1.innerHTML = '<strong>Triângulo:</strong> base = ' + b + ' • altura = ' + hVal;
        elTel2.innerHTML = '<strong>Área = ' + f('b · h', 2) + ' =</strong> <strong style="color:#16a34a;">' + areaT.toFixed(1).replace('.0', '').replace('.', ',') + ' u²</strong>';
        elTel3.innerHTML = '<strong>Metade do retângulo:</strong> ' + b + ' · ' + hVal + ' = ' + (b * hVal) + ' ÷ 2';

        var tw = b * 22, th = hVal * 20, sx = 220 - tw / 2, sy = 235;
        h += '<polygon points="' + sx + ',' + sy + ' ' + (sx + tw) + ',' + sy + ' ' + (sx + tw * 0.4) + ',' + (sy - th) + '" fill="#dcfce7" stroke="#16a34a" stroke-width="2.4"/>';
        h += '<line x1="' + (sx + tw * 0.4) + '" y1="' + (sy - th) + '" x2="' + (sx + tw * 0.4) + '" y2="' + sy + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>';
        h += '<text x="220" y="260" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">Área = (' + b + ' · ' + hVal + ') ÷ 2 = ' + areaT.toFixed(1).replace('.0', '') + ' u²</text>';
      } else if (modo === 'paral') {
        var areaP = b * hVal;
        elTel1.innerHTML = '<strong>Paralelogramo:</strong> base = ' + b + ' • altura = ' + hVal;
        elTel2.innerHTML = '<strong>Área = b · h =</strong> <strong style="color:#7c3aed;">' + areaP + ' u²</strong>';
        elTel3.innerHTML = '<strong>Equivalência:</strong> Cortando o triângulo da ponta, forma um retângulo b × h!';

        var pw = b * 20, ph = hVal * 18, shift = 36, sx2 = 220 - pw / 2 - shift / 2, sy2 = 230;
        h += '<polygon points="' + sx2 + ',' + sy2 + ' ' + (sx2 + pw) + ',' + sy2 + ' ' + (sx2 + pw + shift) + ',' + (sy2 - ph) + ' ' + (sx2 + shift) + ',' + (sy2 - ph) + '" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2.4"/>';
        h += '<line x1="' + (sx2 + shift) + '" y1="' + (sy2 - ph) + '" x2="' + (sx2 + shift) + '" y2="' + sy2 + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>';
        h += '<text x="220" y="258" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">Área = ' + b + ' · ' + hVal + ' = ' + areaP + ' u²</text>';
      } else {
        var areaR = b * hVal, perR = 2 * (b + hVal);
        elTel1.innerHTML = '<strong>Retângulo:</strong> base = ' + b + ' • altura = ' + hVal;
        elTel2.innerHTML = '<strong>Área = b · h =</strong> <strong style="color:#16a34a;">' + areaR + ' u²</strong>';
        elTel3.innerHTML = '<strong>Perímetro = 2(b + h) =</strong> <strong style="color:#2563eb;">' + perR + ' u</strong>';

        var rw = b * 22, rh = hVal * 20, rx = 220 - rw / 2, ry = 148 - rh / 2;
        h += '<rect x="' + rx + '" y="' + ry + '" width="' + rw + '" height="' + rh + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>';
        h += '<text x="220" y="154" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">A = ' + areaR + ' u²</text>';
        h += '<text x="220" y="' + (ry + rh + 24) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">Perímetro = ' + perR + ' u</text>';
      }
      camada.innerHTML = h;
    }

    rngB.addEventListener('input', desenhar); rngH.addEventListener('input', desenhar);
    desenhar();
    document.querySelectorAll('.btn-lab-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-lab-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        document.getElementById('painel-lab-explorar').style.display = m === 'explorar' ? '' : 'none';
        document.getElementById('painel-lab-desafio').style.display = m === 'desafio' ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-l5-mod-125' + modo, titulo: 'Desafio: Área do triângulo e do losango', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
