/* =========================================================================
   CMAT 8º Ano — Laboratório: Simplificação de Frações Algébricas (Mód. 84–85)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é a condição de existência de <strong>(x + 1)/(x − 6)</strong>?', opcoes: ['x ≠ 6', 'x ≠ −1', 'x ≠ 0', 'x ≠ −6'], correta: 0, explicacao: 'x − 6 ≠ 0 ⇒ x ≠ 6.' },
      { enunciado: 'Simplifique <strong>(4x + 8)/(x + 2)</strong> (para x ≠ −2):', opcoes: ['4', '4x', 'x + 4', '8'], correta: 0, explicacao: '4(x + 2)/(x + 2) = 4.' },
      { enunciado: 'Qual é a condição de existência de <strong>3/(2x − 8)</strong>?', opcoes: ['x ≠ −4', 'x ≠ 4', 'x ≠ 8', 'x ≠ 0'], correta: 1, explicacao: '2x − 8 ≠ 0 ⇒ 2x ≠ 8 ⇒ x ≠ 4.' },
      { enunciado: 'Simplifique <strong>(12a³b)/(4ab²)</strong> (a, b ≠ 0):', opcoes: ['3a²b', '3a/b²', '3a²/b', '8a²/b'], correta: 2, explicacao: '(12 ÷ 4) · a³⁻¹ · b¹⁻² = 3a²/b.' },
      { enunciado: 'Simplifique <strong>(5x − 15)/(x − 3)</strong> (para x ≠ 3):', opcoes: ['5x', 'x − 5', '15', '5'], correta: 3, explicacao: '5(x − 3)/(x − 3) = 5.' }
    ],
    nivel2: [
      { enunciado: 'Simplifique <strong>(x² − 25)/(x + 5)</strong> (para x ≠ −5):', opcoes: ['x − 5', 'x + 5', 'x − 25', '5'], correta: 0, explicacao: '(x + 5)(x − 5)/(x + 5) = x − 5.' },
      { enunciado: 'Simplifique <strong>(x² − 4x + 4)/(x² − 4)</strong> (para x ≠ ±2):', opcoes: ['(x − 2)/(x + 2)', '(x + 2)/(x − 2)', '1', 'x − 2'], correta: 0, explicacao: '(x − 2)² / [(x + 2)(x − 2)] = (x − 2)/(x + 2).' },
      { enunciado: 'Simplifique <strong>(x² − 16)/(2x + 8)</strong> (para x ≠ −4):', opcoes: ['(x + 4)/2', '(x − 4)/2', 'x − 4', '2(x − 4)'], correta: 1, explicacao: '[(x + 4)(x − 4)] ÷ [2(x + 4)] = (x − 4)/2.' },
      { enunciado: 'Simplifique <strong>(3x² − 3y²)/(x − y)</strong> (para x ≠ y):', opcoes: ['3(x − y)', 'x + y', '3(x + y)', '3x + y'], correta: 2, explicacao: '3(x + y)(x − y)/(x − y) = 3(x + y).' },
      { enunciado: 'Simplifique <strong>(x² + 6x + 9)/(x + 3)</strong> (para x ≠ −3):', opcoes: ['x − 3', '3', '(x + 3)²', 'x + 3'], correta: 3, explicacao: '(x + 3)² ÷ (x + 3) = x + 3.' }
    ],
    nivel3: [
      { enunciado: 'Simplifique <strong>(x² + 5x + 6)/(x² − 9)</strong> (para x ≠ ±3):', opcoes: ['(x + 2)/(x − 3)', '(x + 2)/(x + 3)', '(x + 3)/(x − 3)', '(x − 2)/(x − 3)'], correta: 0, explicacao: '(x + 2)(x + 3)/[(x + 3)(x − 3)] = (x + 2)/(x − 3).' },
      { enunciado: 'Simplifique <strong>(x² − 7x + 12)/(x² − 16)</strong> (para x ≠ ±4):', opcoes: ['(x − 3)/(x − 4)', '(x − 3)/(x + 4)', '(x + 3)/(x + 4)', '(x − 4)/(x + 4)'], correta: 1, explicacao: '[(x − 3)(x − 4)] ÷ [(x + 4)(x − 4)] = (x − 3)/(x + 4).' },
      { enunciado: 'Simplifique <strong>(x³ − 4x)/(x² + 4x + 4)</strong> (para x ≠ −2):', opcoes: ['x(x + 2)/(x − 2)', 'x(x − 2)', 'x(x − 2)/(x + 2)', '(x − 2)/(x + 2)'], correta: 2, explicacao: 'Fatorando: [x(x + 2)(x − 2)] ÷ (x + 2)² = x(x − 2)/(x + 2).' },
      { enunciado: 'Qual é o valor numérico de <strong>(x² − 9)/(x − 3)</strong> para <strong>x = 12</strong>?', opcoes: ['9', '12', '18', '15'], correta: 3, explicacao: 'Simplificando (x + 3)(x − 3)/(x − 3) = x + 3. Para x = 12, temos 12 + 3 = 15.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-fs');
    if (!svg) return;
    iniciado = true;

    var CASOS = [
      { orig: '(x² − 9) / (x + 3)', fat: '(x + 3)(x − 3) / (x + 3)', fim: 'x − 3', ce: 'x ≠ −3' },
      { orig: '(3x − 12) / (x − 4)', fat: '3(x − 4) / (x − 4)', fim: '3', ce: 'x ≠ 4' },
      { orig: '(x² − 4x + 4) / (x² − 4)', fat: '(x − 2)² / [(x + 2)(x − 2)]', fim: '(x − 2) / (x + 2)', ce: 'x ≠ −2 e x ≠ 2' },
      { orig: '(x² + 5x + 6) / (x + 2)', fat: '(x + 2)(x + 3) / (x + 2)', fim: 'x + 3', ce: 'x ≠ −2' },
      { orig: '(12a³b) / (4ab²)', fat: '(4ab · 3a²) / (4ab · b)', fim: '3a² / b', ce: 'a ≠ 0 e b ≠ 0' }
    ];
    var rng = document.getElementById('rng-fs-idx'), val = document.getElementById('val-fs-idx');
    var elRes = document.getElementById('fs-res'), camada = document.getElementById('camada-fs-dinamica');
    function desenhar() {
      var i = parseInt(rng.value, 10), c = CASOS[i];
      val.textContent = 'Exemplo ' + (i + 1);
      elRes.innerHTML = 'Simplificada: <strong>' + c.fim + '</strong> &nbsp;(C.E.: ' + c.ce + ')';
      var h = '';
      [[26,'#f8fafc','#64748b','1) Original: ' + c.orig],[96,'#dbeafe','#2563eb','2) Fatorar: ' + c.fat],[166,'#dcfce7','#16a34a','3) Cancelar fatores → ' + c.fim + '  (' + c.ce + ')']].forEach(function (b) {
        h += '<rect x="20" y="' + b[0] + '" width="400" height="54" rx="10" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (b[0] + 33) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">' + b[3] + '</text>';
      });
      camada.innerHTML = h;
    }
    rng.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l05-mod-84-85',
            titulo: 'Desafio: Simplificação de Frações',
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
