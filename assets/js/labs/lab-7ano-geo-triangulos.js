/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Triângulos (Existência e Soma 180°) & Base 60
   Modos: op_ang • existencia • soma180 (Livro 5 • Geometria Caps. 5 e 6)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'A soma dos ângulos internos de <strong>qualquer triângulo</strong> vale sempre:', opcoes: ['180°', '90°', '360°', '270°'], correta: 0, explicacao: 'Em todo triângulo euclidiano, α + β + γ = 180°.' },
      { enunciado: 'Qual trio de segmentos <strong>FORMA</strong> um triângulo (condição de existência)?', opcoes: ['5 cm, 6 cm e 9 cm', '2 cm, 3 cm e 6 cm', '4 cm, 4 cm e 8 cm', '1 cm, 2 cm e 5 cm'], correta: 0, explicacao: 'Cada lado deve ser estritamente menor que a soma dos outros dois: 9 < 5 + 6.' },
      { enunciado: 'Um triângulo com os <strong>três lados congruentes</strong> é chamado de:', opcoes: ['Equilátero', 'Isósceles', 'Escaleno', 'Retângulo'], correta: 0, explicacao: 'Equilátero tem 3 lados iguais e 3 ângulos de 60°.' },
      { enunciado: 'Calcule <strong>20° 40\' + 15° 35\'</strong> na forma simplificada:', opcoes: ['36° 15\'', '35° 75\'', '36° 25\'', '35° 15\''], correta: 0, explicacao: '35° 75\' = 36° 15\'.' }
    ],
    nivel2: [
      { enunciado: 'Dois ângulos internos de um triângulo medem <strong>55°</strong> e <strong>75°</strong>. Quanto mede o terceiro?', opcoes: ['50°', '60°', '40°', '130°'], correta: 0, explicacao: '180° − (55° + 75°) = 180° − 130° = 50°.' },
      { enunciado: 'Calcule <strong>3 · (14° 25\')</strong> simplificado:', opcoes: ['43° 15\'', '42° 75\'', '43° 25\'', '42° 15\''], correta: 0, explicacao: '42° 75\' = 43° 15\'.' },
      { enunciado: 'Em um triângulo retângulo, um dos ângulos agudos mede <strong>32°</strong>. O outro ângulo agudo mede:', opcoes: ['58°', '68°', '48°', '148°'], correta: 0, explicacao: '90° − 32° = 58°.' },
      { enunciado: 'Um filme dura <strong>2 h 15 min</strong>. Quantos minutos ele dura ao todo?', opcoes: ['135 min', '215 min', '125 min', '145 min'], correta: 0, explicacao: '2 · 60 + 15 = 135 min.' }
    ],
    nivel3: [
      { enunciado: 'Dois lados de um triângulo medem <strong>5 cm</strong> e <strong>8 cm</strong>. Qual medida inteira <strong>NÃO</strong> pode ser o 3º lado?', opcoes: ['13 cm', '12 cm', '4 cm', '9 cm'], correta: 0, explicacao: 'O 3º lado deve ser menor que 5 + 8 = 13 cm (e maior que 8 − 5 = 3 cm).' },
      { enunciado: 'Os ângulos de um triângulo medem <strong>x, 2x e 3x</strong>. O maior ângulo mede:', opcoes: ['90°', '60°', '30°', '120°'], correta: 0, explicacao: '6x = 180° ⇒ x = 30° ⇒ maior = 3·30° = 90°.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'existencia';
    var rngA = document.getElementById('rng-tr-a'), rngB = document.getElementById('rng-tr-b'), rngC = document.getElementById('rng-tr-c');
    var valA = document.getElementById('val-tr-a'), valB = document.getElementById('val-tr-b'), valC = document.getElementById('val-tr-c');
    var elTel1 = document.getElementById('tel-1'), elTel2 = document.getElementById('tel-2'), elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10), c = parseInt(rngC.value, 10);
      valA.textContent = String(a); valB.textContent = String(b); valC.textContent = String(c);
      var h = '';

      if (modo === 'op_ang') {
        var m1 = a * 5, m2 = b * 5;
        var gTot = 20 + 15 + Math.floor((m1 + m2) / 60), mTot = (m1 + m2) % 60;
        elTel1.innerHTML = '<strong>Operação:</strong> 20° ' + m1 + '\' + 15° ' + m2 + '\'';
        elTel2.innerHTML = '<strong>Forma reduzida:</strong> <strong style="color:#16a34a;">' + gTot + '° ' + mTot + '\'</strong>';
        elTel3.innerHTML = '<strong>Regra:</strong> A cada 60\' acumulados, trocamos por +1°!';

        h += '<rect x="34" y="42" width="372" height="196" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#475569">OPERAÇÃO EM BASE 60 (GRAUS E MINUTOS)</text>';
        h += '<text x="220" y="132" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">20° ' + m1 + '\'  +  15° ' + m2 + '\'</text>';
        h += '<text x="220" y="182" text-anchor="middle" font-size="26" font-weight="800" fill="#15803d">= ' + gTot + '° ' + mTot + '\'</text>';
      } else {
        // Condição de existência a < b + c, b < a + c, c < a + b
        var ok = (a < b + c) && (b < a + c) && (c < a + b);
        var tipo = !ok ? 'IMPOSSÍVEL formar triângulo!' : (a === b && b === c ? 'Equilátero' : (a === b || b === c || a === c ? 'Isósceles' : 'Escaleno'));
        elTel1.innerHTML = '<strong>Varetas:</strong> a=' + a + ', b=' + b + ', c=' + c;
        elTel2.innerHTML = '<strong>Condição de existência:</strong> ' + (ok ? '<strong style="color:#16a34a;">✓ FORMA TRIÂNGULO (' + tipo + ')</strong>' : '<strong style="color:#dc2626;">✕ NÃO FECHA (maior lado ≥ soma dos outros dois!)</strong>');
        elTel3.innerHTML = '<strong>Soma dos ângulos internos:</strong> ' + (ok ? 'sempre exatamente 180°.' : 'ajuste os lados para fechar o triângulo.');

        if (ok) {
          var sc = 22, xA = 220 - (a * sc) / 2, yA = 228, xB = xA + a * sc, yB = yA;
          var cosA = (a * a + b * b - c * c) / (2 * a * b);
          var angA = Math.acos(Math.max(-1, Math.min(1, cosA)));
          var xC = xA + b * sc * Math.cos(angA), yC = yA - b * sc * Math.sin(angA);
          h += '<polygon points="' + xA + ',' + yA + ' ' + xB + ',' + yB + ' ' + xC + ',' + yC + '" fill="#dcfce7" stroke="#16a34a" stroke-width="2.6"/>';
          h += '<text x="220" y="252" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">a = ' + a + ' • b = ' + b + ' • c = ' + c + ' (' + tipo + ' • Soma = 180°)</text>';
        } else {
          h += '<rect x="44" y="64" width="352" height="148" rx="14" fill="#fef2f2" stroke="#ef4444" stroke-width="2"/>';
          h += '<text x="220" y="120" text-anchor="middle" font-size="18" font-weight="800" fill="#b91c1c">✕ AS VARETAS NÃO SE ENCONTRAM!</text>';
          h += '<text x="220" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="#7f1d1d">Para fechar, cada lado precisa ser MENOR que a soma dos outros dois.</text>';
        }
      }
      camada.innerHTML = h;
    }

    [rngA, rngB, rngC].forEach(function (el) { el.addEventListener('input', desenhar); });
    desenhar();
    document.querySelectorAll('.btn-lab-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-lab-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        document.getElementById('painel-lab-explorar').style.display = m === 'explorar' ? '' : 'none';
        document.getElementById('painel-lab-desafio').style.display = m === 'desafio' ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-geo-tri-' + modo, titulo: 'Desafio: Triângulos e Base 60', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
