/* =========================================================================
   CMAT 8º Ano — Laboratório: Fatoração e Equações (Mód. 80–81)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Quais são as soluções de <strong>(x − 4)(x + 2) = 0</strong>?', opcoes: ['x = 4 ou x = −2', 'x = −4 ou x = 2', 'x = 4 ou x = 2', 'x = 0 ou x = 4'], correta: 0, explicacao: 'x − 4 = 0 ⇒ x = 4; x + 2 = 0 ⇒ x = −2.' },
      { enunciado: 'Quais são as soluções de <strong>x(x − 9) = 0</strong>?', opcoes: ['0 e 9', '9 apenas', '0 e −9', '3 e −3'], correta: 0, explicacao: 'Produto nulo: x = 0 ou x − 9 = 0 ⇒ x = 9.' },
      { enunciado: 'Quais são as soluções de <strong>(x + 5)(x − 1) = 0</strong>?', opcoes: ['x = 5 ou x = −1', 'x = −5 ou x = 1', 'x = 5 ou x = 1', 'x = −5 ou x = −1'], correta: 1, explicacao: 'Pelo produto nulo: x + 5 = 0 ⇒ x = −5 ou x − 1 = 0 ⇒ x = 1.' },
      { enunciado: 'Quais são as raízes de <strong>x² − 16 = 0</strong>?', opcoes: ['4 apenas', '−16 e 16', '−4 e 4', '0 e 4'], correta: 2, explicacao: 'Fatorando: (x + 4)(x − 4) = 0 ⇒ x = −4 ou x = 4.' },
      { enunciado: 'Quais são as soluções de <strong>x(x + 7) = 0</strong>?', opcoes: ['−7 apenas', '0 e 7', '7 e −7', '0 e −7'], correta: 3, explicacao: 'Produto nulo: x = 0 ou x + 7 = 0 ⇒ x = −7.' }
    ],
    nivel2: [
      { enunciado: 'Resolva por fatoração: <strong>x² − 49 = 0</strong>:', opcoes: ['S = {−7, 7}', 'S = {7}', 'S = {0, 7}', 'S = {−49, 49}'], correta: 0, explicacao: '(x + 7)(x − 7) = 0 ⇒ x = −7 ou x = 7.' },
      { enunciado: 'Resolva por fatoração: <strong>x² − 5x + 6 = 0</strong>:', opcoes: ['S = {2, 3}', 'S = {−2, −3}', 'S = {1, 6}', 'S = {−1, 6}'], correta: 0, explicacao: '(x − 2)(x − 3) = 0 ⇒ x = 2 ou x = 3.' },
      { enunciado: 'Resolva por fatoração: <strong>x² + 6x + 9 = 0</strong>:', opcoes: ['S = {3}', 'S = {−3}', 'S = {−3, 3}', 'S = {0, −3}'], correta: 1, explicacao: 'Trinômio quadrado perfeito: (x + 3)² = 0 ⇒ raiz dupla x = −3.' },
      { enunciado: 'Resolva por fatoração: <strong>x² − 7x + 12 = 0</strong>:', opcoes: ['S = {−3, −4}', 'S = {2, 6}', 'S = {3, 4}', 'S = {1, 12}'], correta: 2, explicacao: '(x − 3)(x − 4) = 0 ⇒ x = 3 ou x = 4.' },
      { enunciado: 'Resolva por fatoração: <strong>3x² − 12 = 0</strong>:', opcoes: ['S = {2}', 'S = {−4, 4}', 'S = {0, 2}', 'S = {−2, 2}'], correta: 3, explicacao: '3(x² − 4) = 0 ⇒ 3(x + 2)(x − 2) = 0 ⇒ x = −2 ou x = 2.' }
    ],
    nivel3: [
      { enunciado: 'Quais são as raízes de <strong>2x² − 10x = 0</strong>?', opcoes: ['0 e 5', '5 apenas', '2 e 5', '0 e −5'], correta: 0, explicacao: '2x(x − 5) = 0 ⇒ x = 0 ou x = 5.' },
      { enunciado: 'Qual é a soma das raízes positivas da equação <strong>x³ − 5x² + 6x = 0</strong>?', opcoes: ['6', '5', '3', '2'], correta: 1, explicacao: 'Fatorando: x(x² − 5x + 6) = 0 ⇒ x(x − 2)(x − 3) = 0. As raízes são 0, 2 e 3; a soma das positivas é 2 + 3 = 5.' },
      { enunciado: 'Qual é o produto das raízes não nulas da equação <strong>x³ − 9x = 0</strong>?', opcoes: ['9', '0', '−9', '−3'], correta: 2, explicacao: 'x(x² − 9) = 0 ⇒ x(x + 3)(x − 3) = 0. As raízes são 0, −3 e 3; o produto das não nulas é (−3) · 3 = −9.' },
      { enunciado: 'Um número positivo somado ao seu quadrado resulta em <strong>42</strong> (x² + x = 42). Qual é esse número?', opcoes: ['7', '5', '8', '6'], correta: 3, explicacao: 'x² + x − 42 = 0 ⇒ (x + 7)(x − 6) = 0 ⇒ x = −7 ou x = 6. Como o número é positivo, x = 6.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-fe');
    if (!svg) return;
    iniciado = true;

    var rng1 = document.getElementById('rng-fe-r1'), rng2 = document.getElementById('rng-fe-r2');
    var val1 = document.getElementById('val-fe-r1'), val2 = document.getElementById('val-fe-r2');
    var elRes = document.getElementById('fe-res'), camada = document.getElementById('camada-fe-dinamica');
    function fmtF(r) { return r === 0 ? 'x' : (r > 0 ? '(x − ' + r + ')' : '(x + ' + Math.abs(r) + ')'); }
    function desenhar() {
      var r1 = parseInt(rng1.value, 10), r2 = parseInt(rng2.value, 10);
      val1.textContent = r1; val2.textContent = r2;
      var b = -(r1 + r2), c = r1 * r2;
      var eq = 'x²' + (b === 0 ? '' : (b > 0 ? ' + ' + b + 'x' : ' − ' + Math.abs(b) + 'x')) + (c === 0 ? '' : (c > 0 ? ' + ' + c : ' − ' + Math.abs(c))) + ' = 0';
      var sol = (r1 === r2) ? '{' + r1 + '}' : '{' + Math.min(r1, r2) + ', ' + Math.max(r1, r2) + '}';
      elRes.innerHTML = eq + ' ⇔ ' + fmtF(r1) + '·' + fmtF(r2) + ' = 0 ⇒ <strong>S = ' + sol + '</strong>';

      var cx = 220, cy = 160, sx = 30, sy = 9;
      var h = '<rect x="40" y="16" width="360" height="236" fill="#ffffff" stroke="#cbd5e1"/>';
      for (var gx = -6; gx <= 6; gx++) {
        var px = cx + gx * sx;
        h += '<line x1="' + px + '" y1="16" x2="' + px + '" y2="252" stroke="#e2e8f0" stroke-width="1"/>';
        if (gx !== 0) h += '<text x="' + px + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9.5" fill="#475569">' + gx + '</text>';
      }
      for (var gy = -10; gy <= 14; gy += 4) {
        var py = cy - gy * sy;
        if (py >= 18 && py <= 250) {
          h += '<line x1="40" y1="' + py + '" x2="400" y2="' + py + '" stroke="#e2e8f0" stroke-width="1"/>';
          if (gy !== 0) h += '<text x="' + (cx - 6) + '" y="' + (py + 3) + '" text-anchor="end" font-size="9.5" fill="#475569">' + gy + '</text>';
        }
      }
      h += '<line x1="40" y1="' + cy + '" x2="400" y2="' + cy + '" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<line x1="' + cx + '" y1="16" x2="' + cx + '" y2="252" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<text x="394" y="' + (cy - 5) + '" font-size="11" font-weight="800" fill="#0f172a">x</text>';
      h += '<text x="' + (cx + 6) + '" y="28" font-size="11" font-weight="800" fill="#0f172a">y</text>';

      var pts = [];
      for (var x = -6; x <= 6; x += 0.2) {
        var y = (x - r1) * (x - r2);
        var px2 = cx + x * sx, py2 = cy - y * sy;
        if (py2 >= 18 && py2 <= 250) pts.push(px2.toFixed(1) + ',' + py2.toFixed(1));
      }
      h += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2.6"/>';
      h += '<circle cx="' + (cx + r1 * sx) + '" cy="' + cy + '" r="5.5" fill="#dc2626" stroke="#fff" stroke-width="1.8"/>';
      h += '<circle cx="' + (cx + r2 * sx) + '" cy="' + cy + '" r="5.5" fill="#7c3aed" stroke="#fff" stroke-width="1.8"/>';
      camada.innerHTML = h;
    }
    [rng1, rng2].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l05-mod-80-81',
            titulo: 'Desafio: Fatoração e Equações',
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
