/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Triângulos (Existência e Soma 180°) & Base 60
   Modos: op_ang • existencia • soma180 (Livro 5 • Geometria Caps. 5 e 6)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  var BANCOS_POR_MODO = {
    op_ang: {
      nivel1: [
        { enunciado: 'Calcule <strong>20° 40\' + 15° 35\'</strong> na forma simplificada:', opcoes: ['36° 15\'', '35° 75\'', '36° 25\'', '35° 15\''], correta: 0, explicacao: 'Somando graus e minutos: 35° 75\'. Como 75\' = 1° 15\', simplificamos para 36° 15\'.' },
        { enunciado: 'Um filme dura <strong>2 h 15 min</strong>. Quantos minutos ele dura ao todo?', opcoes: ['135 min', '215 min', '125 min', '145 min'], correta: 0, explicacao: 'Cada hora tem 60 min: 2 · 60 + 15 = 120 + 15 = 135 min.' },
        { enunciado: 'Calcule <strong>12° 25\' + 18° 20\'</strong>:', opcoes: ['30° 45\'', '30° 55\'', '31° 05\'', '29° 45\''], correta: 0, explicacao: 'Somando separadamente: 12° + 18° = 30° e 25\' + 20\' = 45\' ⇒ 30° 45\'.' },
        { enunciado: 'Quantos <strong>segundos</strong> há em <strong>4 minutos</strong>?', opcoes: ['240 s', '400 s', '120 s', '180 s'], correta: 0, explicacao: 'Como 1 min = 60 s, temos 4 · 60 = 240 s.' },
        { enunciado: 'Calcule <strong>45° 50\' − 20° 15\'</strong>:', opcoes: ['25° 35\'', '25° 25\'', '24° 35\'', '65° 35\''], correta: 0, explicacao: 'Subtraindo separadamente: 45° − 20° = 25° e 50\' − 15\' = 35\' ⇒ 25° 35\'.' }
      ],
      nivel2: [
        { enunciado: 'Calcule <strong>3 · (14° 25\')</strong> simplificado:', opcoes: ['43° 15\'', '42° 75\'', '43° 25\'', '42° 15\''], correta: 0, explicacao: '3 · 14° = 42° e 3 · 25\' = 75\'. Como 75\' = 1° 15\', o resultado é 43° 15\'.' },
        { enunciado: 'Calcule <strong>52° 20\' − 18° 45\'</strong> na forma simplificada:', opcoes: ['33° 35\'', '34° 35\'', '33° 25\'', '34° 25\''], correta: 0, explicacao: 'Emprestando 1° (= 60\'): 51° 80\' − 18° 45\' = 33° 35\'.' },
        { enunciado: 'Calcule <strong>(35° 40\') ÷ 2</strong>:', opcoes: ['17° 50\'', '17° 20\'', '18° 10\'', '17° 40\''], correta: 0, explicacao: '35° ÷ 2 = 17° e resta 1° (= 60\'). Somando aos minutos: 60\' + 40\' = 100\'. Dividindo por 2: 50\' ⇒ 17° 50\'.' },
        { enunciado: 'Uma viagem começou às <strong>9 h 40 min</strong> e durou <strong>2 h 35 min</strong>. A que horas terminou?', opcoes: ['12 h 15 min', '11 h 75 min', '12 h 05 min', '11 h 15 min'], correta: 0, explicacao: '9 h 40 min + 2 h 35 min = 11 h 75 min. Como 75 min = 1 h 15 min, terminou às 12 h 15 min.' },
        { enunciado: 'Calcule <strong>4 · (8° 20\')</strong> na forma simplificada:', opcoes: ['33° 20\'', '32° 80\'', '33° 40\'', '32° 20\''], correta: 0, explicacao: '4 · 8° = 32° e 4 · 20\' = 80\'. Como 80\' = 1° 20\', temos 33° 20\'.' }
      ],
      nivel3: [
        { enunciado: 'Calcule <strong>(47° 18\') ÷ 3</strong>:', opcoes: ['15° 46\'', '15° 06\'', '16° 16\'', '15° 26\''], correta: 0, explicacao: '47° ÷ 3 = 15° com resto 2° (= 120\'). Somando: 120\' + 18\' = 138\'. Dividindo: 138\' ÷ 3 = 46\' ⇒ 15° 46\'.' },
        { enunciado: 'Calcule <strong>2 · (18° 35\' 40")</strong> na forma simplificada:', opcoes: ['37° 11\' 20"', '36° 71\' 20"', '37° 10\' 20"', '37° 11\' 40"'], correta: 0, explicacao: '2 · (18° 35\' 40") = 36° 70\' 80". Convertendo 80" = 1\' 20": 36° 71\' 20". Convertendo 71\' = 1° 11\': 37° 11\' 20".' },
        { enunciado: 'Um ângulo reto (<strong>90°</strong>) é dividido em <strong>4 partes iguais</strong>. Quanto mede cada parte?', opcoes: ['22° 30\'', '22° 50\'', '22° 15\'', '23° 30\''], correta: 0, explicacao: '90° ÷ 4 = 22° com resto 2° (= 120\'). Dividindo: 120\' ÷ 4 = 30\' ⇒ 22° 30\'.' },
        { enunciado: 'Um corredor completou uma prova em <strong>1 h 18 min 40 s</strong> e o segundo colocado em <strong>1 h 25 min 15 s</strong>. Qual foi a diferença de tempo entre eles?', opcoes: ['6 min 35 s', '7 min 25 s', '6 min 25 s', '7 min 35 s'], correta: 0, explicacao: 'Emprestando 1 min (= 60 s): 1 h 24 min 75 s − 1 h 18 min 40 s = 6 min 35 s.' }
      ]
    },
    existencia: {
      nivel1: [
        { enunciado: 'A soma dos ângulos internos de <strong>qualquer triângulo</strong> vale sempre:', opcoes: ['180°', '90°', '360°', '270°'], correta: 0, explicacao: 'Em todo triângulo euclidiano, α + β + γ = 180°.' },
        { enunciado: 'Qual trio de segmentos <strong>FORMA</strong> um triângulo (condição de existência)?', opcoes: ['5 cm, 6 cm e 9 cm', '2 cm, 3 cm e 6 cm', '4 cm, 4 cm e 8 cm', '1 cm, 2 cm e 5 cm'], correta: 0, explicacao: 'Cada lado deve ser estritamente menor que a soma dos outros dois: 9 &lt; 5 + 6 (= 11).' },
        { enunciado: 'Um triângulo com os <strong>três lados congruentes</strong> é chamado de:', opcoes: ['Equilátero', 'Isósceles', 'Escaleno', 'Retângulo'], correta: 0, explicacao: 'O triângulo equilátero possui os 3 lados iguais e os 3 ângulos internos de 60°.' },
        { enunciado: 'Um triângulo que possui <strong>exatamente dois lados congruentes</strong> é classificado como:', opcoes: ['Isósceles', 'Equilátero', 'Escaleno', 'Retângulo'], correta: 0, explicacao: 'No triângulo isósceles há dois lados de mesma medida e os ângulos da base são congruentes.' },
        { enunciado: 'Quanto mede cada ângulo interno de um triângulo <strong>equilátero</strong>?', opcoes: ['60°', '45°', '90°', '120°'], correta: 0, explicacao: 'Como os três ângulos são iguais e somam 180°: 180° ÷ 3 = 60°.' }
      ],
      nivel2: [
        { enunciado: 'Dois ângulos internos de um triângulo medem <strong>55°</strong> e <strong>75°</strong>. Quanto mede o terceiro?', opcoes: ['50°', '60°', '40°', '130°'], correta: 0, explicacao: '180° − (55° + 75°) = 180° − 130° = 50°.' },
        { enunciado: 'Em um triângulo retângulo, um dos ângulos agudos mede <strong>32°</strong>. O outro ângulo agudo mede:', opcoes: ['58°', '68°', '48°', '148°'], correta: 0, explicacao: 'Como um ângulo mede 90°, os dois agudos somam 90°: 90° − 32° = 58°.' },
        { enunciado: 'Um triângulo cujos ângulos internos medem <strong>40°</strong>, <strong>50°</strong> e <strong>90°</strong> é classificado como:', opcoes: ['Retângulo', 'Acutângulo', 'Obtusângulo', 'Equilátero'], correta: 0, explicacao: 'Por possuir um ângulo interno reto (90°), ele é um triângulo retângulo.' },
        { enunciado: 'Qual trio de medidas <strong>NÃO</strong> pode formar um triângulo?', opcoes: ['3 cm, 5 cm e 9 cm', '4 cm, 5 cm e 6 cm', '6 cm, 6 cm e 10 cm', '7 cm, 8 cm e 12 cm'], correta: 0, explicacao: 'Para 3, 5 e 9, temos 3 + 5 = 8 &lt; 9, violando a desigualdade triangular (o maior lado deve ser menor que a soma dos outros dois).' },
        { enunciado: 'Um triângulo com lados medindo <strong>6 cm</strong>, <strong>8 cm</strong> e <strong>10 cm</strong> é classificado quanto aos lados como:', opcoes: ['Escaleno', 'Isósceles', 'Equilátero', 'Obtusângulo'], correta: 0, explicacao: 'Os três lados têm medidas distintas (6, 8 e 10), logo é um triângulo escaleno.' }
      ],
      nivel3: [
        { enunciado: 'Dois lados de um triângulo medem <strong>5 cm</strong> e <strong>8 cm</strong>. Qual medida inteira <strong>NÃO</strong> pode ser o 3º lado?', opcoes: ['13 cm', '12 cm', '4 cm', '9 cm'], correta: 0, explicacao: 'O 3º lado deve ser estritamente menor que 5 + 8 = 13 cm (e maior que 8 − 5 = 3 cm).' },
        { enunciado: 'Os ângulos de um triângulo medem <strong>x, 2x e 3x</strong>. O maior ângulo mede:', opcoes: ['90°', '60°', '30°', '120°'], correta: 0, explicacao: 'x + 2x + 3x = 180° ⇒ 6x = 180° ⇒ x = 30°. O maior ângulo mede 3 · 30° = 90°.' },
        { enunciado: 'Em um triângulo <strong>isósceles</strong>, o ângulo do vértice (diferente) mede <strong>44°</strong>. Quanto mede cada ângulo da base?', opcoes: ['68°', '72°', '44°', '136°'], correta: 0, explicacao: '44° + 2x = 180° ⇒ 2x = 136° ⇒ x = 68°.' },
        { enunciado: 'Um triângulo tem lados inteiros medindo <strong>4 cm, 7 cm e x cm</strong>. Quantos valores inteiros possíveis existem para <strong>x</strong>?', opcoes: ['7', '6', '8', '5'], correta: 0, explicacao: 'Pela condição de existência: 7 − 4 &lt; x &lt; 7 + 4 ⇒ 3 &lt; x &lt; 11. Valores inteiros: 4, 5, 6, 7, 8, 9 e 10 (7 valores).' }
      ]
    }
  };

  var TITULOS_POR_MODO = {
    op_ang: 'Desafio: Operações com Ângulos e Tempo (Base 60)',
    existencia: 'Desafio: Triângulos — Existência e Ângulos'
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
          var bancoAtivo = BANCOS_POR_MODO[modo] || BANCOS_POR_MODO['existencia'];
          var tituloAtivo = TITULOS_POR_MODO[modo] || TITULOS_POR_MODO['existencia'];
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-geo-tri-' + modo, titulo: tituloAtivo, banco: bancoAtivo });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
