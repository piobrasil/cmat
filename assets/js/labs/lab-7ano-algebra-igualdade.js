/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Linguagem Algébrica e Balança da Igualdade
   Livro 3 • Mundos conectados • Matemática • Cap. 11 (Mód. 61–64)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;
  function f(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }

  var BANCO = {
    nivel1: [
      { enunciado: 'Como escrevemos em linguagem algébrica: <strong>"o triplo de um número somado a 7"</strong>?', opcoes: ['3x + 7', 'x³ + 7', '3(x + 7)', f('x', 3) + ' + 7'], correta: 0, explicacao: 'Triplo de x é 3x; somado a 7 fica 3x + 7.' },
      { enunciado: 'Qual é o valor numérico de <strong>2x + 5</strong> quando <strong>x = 4</strong>?', opcoes: ['13', '11', '29', '18'], correta: 0, explicacao: '2·4 + 5 = 8 + 5 = 13.' },
      { enunciado: 'Na balança em equilíbrio <strong>x + 6 = 14</strong>, qual operação mantém o equilíbrio e isola x?', opcoes: ['Subtrair 6 dos dois lados (x = 8)', 'Somar 6 nos dois lados', 'Multiplicar por 6', 'Dividir apenas o 14 por 6'], correta: 0, explicacao: 'Subtraindo 6 dos dois pratos: x = 14 − 6 = 8.' },
      { enunciado: 'Como representamos <strong>"a metade de um número menos 3"</strong>?', opcoes: [f('x', 2) + ' − 3', '2x − 3', f('x − 3', 2), 'x − ' + f(3, 2)], correta: 0, explicacao: 'Metade de x é ' + f('x', 2) + '; menos 3 resulta em ' + f('x', 2) + ' − 3.' },
      { enunciado: 'Qual é o valor numérico de <strong>5x − 3</strong> quando <strong>x = 6</strong>?', opcoes: ['27', '33', '24', '8'], correta: 0, explicacao: '5·6 − 3 = 30 − 3 = 27.' }
    ],
    nivel2: [
      { enunciado: 'Na balança em equilíbrio <strong>2x + 4 = 12</strong>, qual é a massa do bloco <strong>x</strong>?', opcoes: ['4', '8', '6', '2'], correta: 0, explicacao: 'Retirando 4 de ambos os pratos: 2x = 8 ⇒ dividindo por 2: x = 4.' },
      { enunciado: 'Qual é o valor numérico de <strong>3a − 2b</strong> para <strong>a = 5</strong> e <strong>b = −2</strong>?', opcoes: ['19', '11', '1', '−19'], correta: 0, explicacao: '3·5 − 2·(−2) = 15 + 4 = 19.' },
      { enunciado: 'Se <strong>a = b</strong>, então <strong>a + 9 = b + 9</strong> exemplifica qual princípio?', opcoes: ['Princípio aditivo da igualdade', 'Propriedade distributiva', 'Regra de sinais', 'Fatoração'], correta: 0, explicacao: 'Somar ou subtrair o mesmo número em ambos os membros preserva a igualdade.' },
      { enunciado: 'O perímetro de um quadrado de lado <strong>L</strong> é expresso por:', opcoes: ['4L', 'L²', '2L', 'L + 4'], correta: 0, explicacao: 'Soma dos 4 lados iguais: L + L + L + L = 4L.' },
      { enunciado: 'Na balança em equilíbrio <strong>' + f('x', 3) + ' + 2 = 7</strong>, qual é o valor de <strong>x</strong>?', opcoes: ['15', '21', '5', '27'], correta: 0, explicacao: 'Subtraindo 2 dos dois pratos: ' + f('x', 3) + ' = 5 ⇒ multiplicando por 3: x = 15.' }
    ],
    nivel3: [
      { enunciado: 'Em uma balança equilibrada há <strong>3x + 2</strong> no prato esquerdo e <strong>x + 10</strong> no prato direito. Quanto vale <strong>x</strong>?', opcoes: ['4', '6', '8', '3'], correta: 0, explicacao: 'Retira x e 2 de ambos os pratos: 2x = 8 ⇒ x = 4.' },
      { enunciado: 'A expressão <strong>"o quadrado da soma de x e 3"</strong> é escrita como:', opcoes: ['(x + 3)²', 'x² + 3', 'x² + 3²', '2(x + 3)'], correta: 0, explicacao: 'Primeiro somamos (x + 3) e depois elevamos ao quadrado: (x + 3)².' },
      { enunciado: 'Em uma balança equilibrada há <strong>4x − 3</strong> no prato esquerdo e <strong>2x + 9</strong> no prato direito. Qual é a massa de cada prato?', opcoes: ['21', '6', '15', '18'], correta: 0, explicacao: '4x − 3 = 2x + 9 ⇒ 2x = 12 ⇒ x = 6. Substituindo em qualquer prato: 2·6 + 9 = 21.' },
      { enunciado: 'O perímetro de um retângulo é <strong>34 cm</strong>. Se a base mede <strong>x + 3</strong> e a altura mede <strong>x − 2</strong>, quanto vale <strong>x</strong>?', opcoes: ['8', '7', '9', '16'], correta: 0, explicacao: '2[(x + 3) + (x − 2)] = 34 ⇒ 2(2x + 1) = 34 ⇒ 2x + 1 = 17 ⇒ 2x = 16 ⇒ x = 8.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modoCena = svg.getAttribute('data-op-inicial') || 'balanca';
    var rngX = document.getElementById('rng-alg-x');
    var rngA = document.getElementById('rng-alg-a');
    var rngB = document.getElementById('rng-alg-b');
    var valX = document.getElementById('val-alg-x');
    var valA = document.getElementById('val-alg-a');
    var valB = document.getElementById('val-alg-b');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var x = parseInt(rngX.value, 10);
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      valX.textContent = String(x);
      valA.textContent = String(a);
      valB.textContent = String(b);

      var esq = a * x + b;
      var h = '';

      if (modoCena === 'maquina') {
        // Máquina Algébrica: Entrada x -> Regra ax + b -> Saída (Mód. 61-62)
        elTel1.innerHTML = '<strong>Expressão algébrica:</strong> <strong style="color:#1d4ed8;">' + a + 'x + ' + b + '</strong>';
        elTel2.innerHTML = '<strong>Valor numérico para x = ' + x + ':</strong> ' + a + '·' + x + ' + ' + b + ' = <strong style="color:#16a34a;">' + esq + '</strong>';
        elTel3.innerHTML = '<strong>Vizinhos:</strong> x=' + (x + 1) + ' → ' + (a * (x + 1) + b) + ' &nbsp;|&nbsp; x=' + (x + 2) + ' → ' + (a * (x + 2) + b);

        h += '<rect x="18" y="18" width="404" height="262" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">MÁQUINA ALGÉBRICA (ENTRADA → REGRA → SAÍDA)</text>';

        // Entrada
        h += '<rect x="30" y="74" width="84" height="72" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
        h += '<text x="72" y="98" text-anchor="middle" font-size="10" font-weight="800" fill="#1e40af">ENTRADA x</text>';
        h += '<text x="72" y="130" text-anchor="middle" font-size="24" font-weight="800" fill="#1d4ed8">' + x + '</text>';
        h += '<text x="132" y="116" text-anchor="middle" font-size="22" font-weight="800" fill="#334155">→</text>';

        // Máquina
        h += '<rect x="150" y="64" width="140" height="92" rx="14" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2.2"/>';
        h += '<text x="220" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#5b21b6">EXPRESSÃO</text>';
        h += '<text x="220" y="122" text-anchor="middle" font-size="22" font-weight="800" fill="#6d28d9">' + a + 'x + ' + b + '</text>';
        h += '<text x="220" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">' + a + '·' + x + ' + ' + b + '</text>';
        h += '<text x="308" y="116" text-anchor="middle" font-size="22" font-weight="800" fill="#334155">→</text>';

        // Saída
        h += '<rect x="326" y="74" width="84" height="72" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>';
        h += '<text x="368" y="98" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">SAÍDA</text>';
        h += '<text x="368" y="130" text-anchor="middle" font-size="24" font-weight="800" fill="#15803d">' + esq + '</text>';

        // Tabela rápida de valores numéricos
        h += '<rect x="44" y="180" width="352" height="78" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>';
        h += '<text x="220" y="200" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">TABELA DE VALORES NUMÉRICOS</text>';
        [0, 1, 2, 3, 4].forEach(function (vx, i) {
          var cx = 82 + i * 68;
          var hi = (vx === x);
          h += '<rect x="' + (cx - 26) + '" y="210" width="52" height="38" rx="7" fill="' + (hi ? '#dcfce7' : '#f1f5f9') + '" stroke="' + (hi ? '#16a34a' : '#cbd5e1') + '" stroke-width="1.2"/>';
          h += '<text x="' + cx + '" y="225" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">x=' + vx + '</text>';
          h += '<text x="' + cx + '" y="241" text-anchor="middle" font-size="12" font-weight="800" fill="' + (hi ? '#15803d' : '#1e293b') + '">' + (a * vx + b) + '</text>';
        });
        camada.innerHTML = h;
        return;
      }

      var dir = a * 4 + b; // Alvo fixo para x = 4
      var diff = esq - dir;
      var tilt = Math.max(-14, Math.min(14, -diff * 1.4));
      var eq = diff === 0;

      elTel1.innerHTML = '<strong>Igualdade-alvo:</strong> ' + a + 'x + ' + b + ' = ' + dir;
      elTel2.innerHTML = '<strong>Testando x = ' + x + ':</strong> ' + a + '·' + x + ' + ' + b + ' = <strong>' + esq + '</strong> (vs. ' + dir + ')';
      elTel3.innerHTML = eq
        ? '<strong style="color:#16a34a;">⚖️ BALANÇA EM EQUILÍBRIO! x = 4 torna a igualdade verdadeira!</strong>'
        : ('<strong>Desequilíbrio:</strong> ' + (esq > dir ? 'Prato esquerdo mais pesado (+' + diff + ')' : 'Prato direito mais pesado (' + diff + ')'));
      for (var gx = 20; gx <= 420; gx += 20) h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      for (var gy = 20; gy <= 275; gy += 25) h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';

      h += '<rect x="52" y="18" width="336" height="38" rx="10" fill="' + (eq ? '#dcfce7' : '#eff6ff') + '" stroke="' + (eq ? '#16a34a' : '#2563eb') + '" stroke-width="1.8"/>';
      h += '<text x="220" y="42" text-anchor="middle" font-size="16" font-weight="800" fill="' + (eq ? '#15803d' : '#1e3a8a') + '">' + a + 'x + ' + b + (eq ? ' = ' : ' ≠ ') + dir + '  (x = ' + x + ')</text>';

      // Base da balança
      h += '<polygon points="188,266 252,266 220,156" fill="#475569"/>';
      h += '<circle cx="220" cy="156" r="7" fill="#0f172a"/>';

      // Travessão inclinado
      var rad = tilt * Math.PI / 180;
      var L = 128;
      var lx = 220 - L * Math.cos(rad), ly = 156 - L * Math.sin(rad);
      var rx = 220 + L * Math.cos(rad), ry = 156 + L * Math.sin(rad);

      h += '<line x1="' + lx + '" y1="' + ly + '" x2="' + rx + '" y2="' + ry + '" stroke="' + (eq ? '#16a34a' : '#0f172a') + '" stroke-width="5" stroke-linecap="round"/>';

      // Prato esquerdo
      h += '<rect x="' + (lx - 48) + '" y="' + (ly - 12) + '" width="96" height="12" rx="4" fill="#2563eb"/>';
      h += '<rect x="' + (lx - 36) + '" y="' + (ly - 54) + '" width="72" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
      h += '<text x="' + lx + '" y="' + (ly - 30) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">' + a + 'x + ' + b + '</text>';
      h += '<text x="' + lx + '" y="' + (ly + 20) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">Massa: ' + esq + '</text>';

      // Prato direito
      h += '<rect x="' + (rx - 48) + '" y="' + (ry - 12) + '" width="96" height="12" rx="4" fill="#7c3aed"/>';
      h += '<rect x="' + (rx - 36) + '" y="' + (ry - 54) + '" width="72" height="40" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>';
      h += '<text x="' + rx + '" y="' + (ry - 30) + '" text-anchor="middle" font-size="16" font-weight="800" fill="#6d28d9">' + dir + '</text>';
      h += '<text x="' + rx + '" y="' + (ry + 20) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">Alvo: ' + dir + '</text>';

      camada.innerHTML = h;
    }

    [rngX, rngA, rngB].forEach(function (el) { el.addEventListener('input', desenhar); });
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-algebra-igualdade', titulo: 'Desafio: Linguagem Algébrica e Igualdade', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
