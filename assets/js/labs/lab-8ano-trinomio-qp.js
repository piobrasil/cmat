/* =========================================================================
   CMAT 8º Ano — Laboratório: Trinômio Quadrado Perfeito (Mód. 77–78)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Fatore o TQP <strong>x² + 12x + 36</strong>:', opcoes: ['(x + 6)²', '(x − 6)²', '(x + 6)(x − 6)', '(x + 12)²'], correta: 0, explicacao: '√(x²)=x, √36=6 e 2·x·6=12x ✓ ⇒ (x + 6)².' },
      { enunciado: 'Qual valor de <strong>k</strong> torna <strong>x² + kx + 25</strong> um TQP positivo?', opcoes: ['k = 10', 'k = 5', 'k = 25', 'k = 20'], correta: 0, explicacao: '2 · x · 5 = 10x ⇒ k = 10.' },
      { enunciado: 'Fatore o TQP <strong>x² − 10x + 25</strong>:', opcoes: ['(x − 5)²', '(x + 5)²', '(x − 5)(x + 5)', '(x − 10)²'], correta: 0, explicacao: '√(x²) = x, √25 = 5 e 2 · x · 5 = 10x; como o termo central é negativo ⇒ (x − 5)².' },
      { enunciado: 'Fatore o TQP <strong>x² + 16x + 64</strong>:', opcoes: ['(x + 8)²', '(x − 8)²', '(x + 16)²', '(x + 4)²'], correta: 0, explicacao: '√(x²) = x, √64 = 8 e 2 · x · 8 = 16x ⇒ (x + 8)².' },
      { enunciado: 'Qual termo constante completa <strong>x² + 14x + ___</strong> para formar um TQP?', opcoes: ['49', '14', '28', '196'], correta: 0, explicacao: '2 · x · b = 14x ⇒ b = 7; logo o termo constante é b² = 7² = 49.' }
    ],
    nivel2: [
      { enunciado: 'Fatore <strong>9x² − 30x + 25</strong>:', opcoes: ['(3x − 5)²', '(3x + 5)²', '(9x − 5)²', '(3x + 5)(3x − 5)'], correta: 0, explicacao: '√(9x²)=3x, √25=5 e 2·3x·5=30x ✓ ⇒ (3x − 5)².' },
      { enunciado: 'Qual trinômio <strong>NÃO</strong> é quadrado perfeito?', opcoes: ['x² + 8x + 9', 'x² + 6x + 9', 'x² − 14x + 49', '4x² + 4x + 1'], correta: 0, explicacao: 'Para x² e 9, o termo central deveria ser ±6x, não 8x!' },
      { enunciado: 'Fatore <strong>4x² + 20x + 25</strong>:', opcoes: ['(2x + 5)²', '(2x − 5)²', '(4x + 5)²', '(2x + 5)(2x − 5)'], correta: 0, explicacao: '√(4x²) = 2x, √25 = 5 e 2 · 2x · 5 = 20x ⇒ (2x + 5)².' },
      { enunciado: 'Qual valor <strong>positivo</strong> de k torna <strong>4x² − kx + 9</strong> um TQP?', opcoes: ['k = 12', 'k = 6', 'k = 36', 'k = 18'], correta: 0, explicacao: '√(4x²) = 2x e √9 = 3 ⇒ 2 · 2x · 3 = 12x ⇒ k = 12.' },
      { enunciado: 'Fatore <strong>25x² − 40x + 16</strong>:', opcoes: ['(5x − 4)²', '(5x + 4)²', '(25x − 4)²', '(5x − 8)²'], correta: 0, explicacao: '√(25x²) = 5x, √16 = 4 e 2 · 5x · 4 = 40x ⇒ (5x − 4)².' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>x = 13</strong>, qual é o valor de <strong>x² − 6x + 9</strong>?', opcoes: ['100', '169', '121', '64'], correta: 0, explicacao: 'x² − 6x + 9 = (x − 3)² = (13 − 3)² = 10² = 100.' },
      { enunciado: 'Sabendo que <strong>a + b = 11</strong> e <strong>ab = 18</strong>, calcule o valor de <strong>(a − b)²</strong>:', opcoes: ['49', '85', '121', '103'], correta: 0, explicacao: 'Como (a − b)² = (a + b)² − 4ab, temos 11² − 4 · 18 = 121 − 72 = 49.' },
      { enunciado: 'Fatore completamente <strong>3x² − 24x + 48</strong>:', opcoes: ['3(x + 4)²', '3(x − 4)²', '(3x − 4)²', '3(x − 8)²'], correta: 1, explicacao: 'Colocando o fator comum 3 em evidência: 3(x² − 8x + 16). Como √(x²) = x, √16 = 4 e 2 · x · 4 = 8x, temos 3(x − 4)².' },
      { enunciado: 'Reconhecendo um TQP, qual é o valor de <strong>97² + 2 · 97 · 3 + 3²</strong>?', opcoes: ['9 409', '9 900', '10 000', '10 009'], correta: 2, explicacao: 'Pela identidade a² + 2ab + b² = (a + b)², temos (97 + 3)² = 100² = 10 000.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-tqp');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-tqp-a'), rngB = document.getElementById('rng-tqp-b'), rngM = document.getElementById('rng-tqp-m');
    var valA = document.getElementById('val-tqp-a'), valB = document.getElementById('val-tqp-b'), valM = document.getElementById('val-tqp-m');
    var elRes = document.getElementById('tqp-res'), camada = document.getElementById('camada-tqp-dinamica');
    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10), m = parseInt(rngM.value, 10);
      valA.textContent = a; valB.textContent = b; valM.textContent = (m >= 0 ? '+' : '') + m;
      var alvo = 2 * a * b, ok = (Math.abs(m) === alvo);
      var ax = (a === 1 ? 'x' : a + 'x');
      var trinomio = (a * a === 1 ? '' : a * a) + 'x² ' + (m >= 0 ? '+ ' + m : '− ' + Math.abs(m)) + 'x + ' + (b * b);
      elRes.innerHTML = ok
        ? '<span style="color:#16a34a;">✓ É TQP! ' + trinomio + ' = (' + ax + (m >= 0 ? ' + ' : ' − ') + b + ')²</span>'
        : '<span style="color:#dc2626;">✕ Não é TQP</span> (2·' + ax + '·' + b + ' = ±' + alvo + 'x ≠ ' + m + 'x)';
      var h = '<rect x="22" y="26" width="396" height="58" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>';
      h += '<text x="220" y="62" text-anchor="middle" font-size="19" font-weight="800" fill="#0f172a">' + trinomio + '</text>';
      h += '<rect x="22" y="108" width="396" height="52" rx="10" fill="' + (ok ? '#dcfce7' : '#fef2f2') + '" stroke="' + (ok ? '#16a34a' : '#ef4444') + '" stroke-width="2"/>';
      h += '<text x="220" y="140" text-anchor="middle" font-size="14" font-weight="800" fill="' + (ok ? '#15803d' : '#b91c1c') + '">Teste 2ab: 2 · ' + ax + ' · ' + b + ' = ±' + alvo + 'x (atual: ' + m + 'x)</text>';
      h += '<rect x="22" y="180" width="396" height="54" rx="10" fill="' + (ok ? '#dbeafe' : '#f1f5f9') + '" stroke="' + (ok ? '#2563eb' : '#94a3b8') + '" stroke-width="2"/>';
      h += '<text x="220" y="214" text-anchor="middle" font-size="18" font-weight="800" fill="' + (ok ? '#1e3a8a' : '#64748b') + '">' + (ok ? 'Forma fatorada: (' + ax + (m >= 0 ? ' + ' : ' − ') + b + ')²' : 'Ajuste m para +' + alvo + ' ou −' + alvo + ' para fechar o TQP!') + '</text>';
      camada.innerHTML = h;
    }
    [rngA, rngB, rngM].forEach(function (e) { e.addEventListener('input', desenhar); });

    var btnsModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pExp.style.display = (modo === 'explorar') ? 'block' : 'none';
        pDes.style.display = (modo === 'desafio') ? 'block' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'lab-desafio-box',
            top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l05-mod-77-78',
            titulo: 'Desafio: Trinômio Quadrado Perfeito',
            banco: BANCO
          });
        }
      });
    });

    desenhar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  document.addEventListener('cmat:tabchange', function (ev) {
    if (ev.detail && ev.detail.aba === 'lab') iniciar();
  });
})();
