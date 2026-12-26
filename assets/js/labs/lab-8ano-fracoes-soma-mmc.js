/* =========================================================================
   CMAT 8º Ano — Laboratório: MMC e Soma de Frações Algébricas (Mód. 86–88)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é o MMC dos monômios <strong>4x²</strong> e <strong>6xy</strong>?', opcoes: ['12x²y', '2x', '24x²y', '12xy'], correta: 0, explicacao: 'MMC(4,6)=12, maior potência x² e y ⇒ 12x²y.' },
      { enunciado: 'Calcule <strong>3/x + 4/x</strong> (x ≠ 0):', opcoes: ['7/x', '7/(2x)', '12/x²', '7/x²'], correta: 0, explicacao: 'Denominadores iguais: soma-se os numeradores.' },
      { enunciado: 'Qual é o MMC dos monômios <strong>3a</strong> e <strong>5b</strong>?', opcoes: ['8ab', '15ab', '15a', 'ab'], correta: 1, explicacao: 'MMC(3, 5) = 15; fatores literais distintos a e b ⇒ 15ab.' },
      { enunciado: 'Calcule <strong>5/y − 2/y</strong> (y ≠ 0):', opcoes: ['3/(2y)', '7/y', '3/y', '3/y²'], correta: 2, explicacao: 'Denominadores iguais: subtrai-se os numeradores (5 − 2)/y = 3/y.' },
      { enunciado: 'Calcule <strong>1/(2x) + 1/(2x)</strong> (x ≠ 0):', opcoes: ['2/(4x)', '1/(4x)', '2/x', '1/x'], correta: 3, explicacao: '(1 + 1)/(2x) = 2/(2x) = 1/x.' }
    ],
    nivel2: [
      { enunciado: 'Calcule <strong>2/x + 3/(2x)</strong> (x ≠ 0):', opcoes: ['7/(2x)', '5/(3x)', '5/(2x)', '7/x'], correta: 0, explicacao: 'MMC = 2x ⇒ (4 + 3)/(2x) = 7/(2x).' },
      { enunciado: 'Qual é o MMC entre <strong>x² − 9</strong> e <strong>x + 3</strong>?', opcoes: ['x² − 9', 'x + 3', 'x − 3', '(x + 3)²'], correta: 0, explicacao: 'x² − 9 = (x + 3)(x − 3) já contém (x + 3)!' },
      { enunciado: 'Calcule <strong>3/x − 1/(2x)</strong> (x ≠ 0):', opcoes: ['2/(2x)', '5/(2x)', '2/x', '7/(2x)'], correta: 1, explicacao: 'MMC = 2x ⇒ (6 − 1)/(2x) = 5/(2x).' },
      { enunciado: 'Calcule <strong>1/x + 1/y</strong> (x, y ≠ 0):', opcoes: ['2/(x + y)', '1/(xy)', '(x + y)/(xy)', '(xy)/(x + y)'], correta: 2, explicacao: 'MMC = xy ⇒ (y + x)/(xy) = (x + y)/(xy).' },
      { enunciado: 'Qual é o MMC entre <strong>6x³y</strong> e <strong>9xy²</strong>?', opcoes: ['3xy', '54x³y²', '18xy²', '18x³y²'], correta: 3, explicacao: 'MMC(6, 9) = 18; maiores potências: x³ e y² ⇒ 18x³y².' }
    ],
    nivel3: [
      { enunciado: 'Calcule <strong>2/x + 3/(x + 1)</strong> (x ≠ 0, −1):', opcoes: ['(5x + 2)/[x(x + 1)]', '5/(2x + 1)', '(5x + 3)/[x(x + 1)]', '6/[x(x + 1)]'], correta: 0, explicacao: '[2(x+1) + 3x]/[x(x+1)] = (5x + 2)/[x(x+1)].' },
      { enunciado: 'Calcule <strong>3/(x − 1) − 2/(x + 1)</strong> (x ≠ ±1):', opcoes: ['(x + 1)/(x² − 1)', '(x + 5)/(x² − 1)', '1/(x² − 1)', '(5x + 1)/(x² − 1)'], correta: 1, explicacao: '[3(x + 1) − 2(x − 1)]/[(x − 1)(x + 1)] = (3x + 3 − 2x + 2)/(x² − 1) = (x + 5)/(x² − 1).' },
      { enunciado: 'Calcule <strong>2/(x − 2) + 4/(x² − 4)</strong> (x ≠ ±2):', opcoes: ['(2x + 4)/(x² − 4)', '(2x + 8)/(x² − 4)', '6/(x² − 4)', '2/(x − 2)'], correta: 1, explicacao: 'MMC = x² − 4 = (x + 2)(x − 2). Logo [2(x + 2) + 4]/(x² − 4) = (2x + 8)/(x² − 4).' },
      { enunciado: 'Simplifique a soma <strong>1/(x + 2) + 1/(x − 2)</strong> (x ≠ ±2):', opcoes: ['2/(x² − 4)', '4/(x² − 4)', '2x/(x² − 4)', 'x/(x² − 4)'], correta: 2, explicacao: '[(x − 2) + (x + 2)] / [(x + 2)(x − 2)] = 2x/(x² − 4).' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-fm');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-fm-a'), rngB = document.getElementById('rng-fm-b');
    var valA = document.getElementById('val-fm-a'), valB = document.getElementById('val-fm-b');
    var elRes = document.getElementById('fm-res'), camada = document.getElementById('camada-fm-dinamica');
    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10);
      valA.textContent = a; valB.textContent = (b >= 0 ? '+' : '') + b;
      var coefX = a + b, numTxt = (coefX === 0 ? '' : coefX + 'x + ') + a;
      if (coefX === 0) numTxt = String(a);
      var op = b >= 0 ? '+' : '−';
      elRes.innerHTML = a + '/x ' + op + ' ' + Math.abs(b) + '/(x + 1) = <strong>(' + numTxt + ') / [x(x + 1)]</strong>';
      var h = '';
      [[26,'#f8fafc','#64748b','MMC(x, x + 1) = x(x + 1)   •   C.E.: x ≠ 0 e x ≠ −1'],
       [98,'#dbeafe','#2563eb','Numerador: ' + a + '(x + 1) ' + op + ' ' + Math.abs(b) + 'x = ' + a + 'x + ' + a + ' ' + op + ' ' + Math.abs(b) + 'x'],
       [170,'#dcfce7','#16a34a','Resultado: (' + numTxt + ') / [x(x + 1)]']].forEach(function (box) {
        h += '<rect x="18" y="' + box[0] + '" width="404" height="54" rx="10" fill="' + box[1] + '" stroke="' + box[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (box[0] + 32) + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">' + box[3] + '</text>';
      });
      camada.innerHTML = h;
    }
    [rngA, rngB].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l05-mod-86-88',
            titulo: 'Desafio: MMC e Soma de Frações',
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
