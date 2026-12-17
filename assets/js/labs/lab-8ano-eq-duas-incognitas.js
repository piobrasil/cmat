/* =========================================================================
   CMAT 8º Ano — Laboratório: Equações com Duas Incógnitas (Mód. 107)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Qual par ordenado (x, y) é solução de <strong>x + y = 9</strong>?', opcoes: ['(4, 5)', '(4, 4)', '(5, 5)', '(3, 7)'], correta: 0, explicacao: '4 + 5 = 9 ✓.' },
      { enunciado: 'Na equação <strong>2x + y = 10</strong>, se x = 3, quanto vale y?', opcoes: ['y = 4', 'y = 3', 'y = 5', 'y = 7'], correta: 0, explicacao: '2(3) + y = 10 ⇒ y = 4.' }
    ],
    nivel2: [
      { enunciado: 'Qual par ordenado é solução de <strong>2x − y = 5</strong>?', opcoes: ['(4, 3)', '(3, 4)', '(2, 1)', '(5, 3)'], correta: 0, explicacao: '2(4) − 3 = 8 − 3 = 5 ✓.' },
      { enunciado: 'Quantas soluções possui a equação <strong>x + y = 7</strong> nos números reais?', opcoes: ['Infinitas soluções', 'Apenas 1 solução', '7 soluções', 'Nenhuma'], correta: 0, explicacao: 'Cada valor real de x gera um y correspondente: infinitos pares!' }
    ],
    nivel3: [
      { enunciado: 'Se o par <strong>(k, 2k)</strong> é solução de <strong>x + y = 15</strong>, quanto vale k?', opcoes: ['k = 5', 'k = 3', 'k = 10', 'k = 7,5'], correta: 0, explicacao: 'k + 2k = 15 ⇒ 3k = 15 ⇒ k = 5.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-e2');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-e2-a'), rngC = document.getElementById('rng-e2-c'), rngX = document.getElementById('rng-e2-x');
    var valA = document.getElementById('val-e2-a'), valC = document.getElementById('val-e2-c'), valX = document.getElementById('val-e2-x');
    var elRes = document.getElementById('e2-res'), camada = document.getElementById('camada-e2-dinamica');
    function desenhar() {
      var a = parseInt(rngA.value, 10), c = parseInt(rngC.value, 10), x = parseInt(rngX.value, 10);
      valA.textContent = a; valC.textContent = c; valX.textContent = x;
      var y = c - a * x;
      elRes.innerHTML = a + 'x + y = ' + c + ' • Par: <strong>(' + x + ', ' + y + ')</strong>';

      var cx = 220, cy = 148, sc = 22;
      var h = '<rect x="52" y="16" width="336" height="236" fill="#ffffff" stroke="#cbd5e1"/>';
      for (var gx = -7; gx <= 7; gx++) {
        var px = cx + gx * sc;
        h += '<line x1="' + px + '" y1="16" x2="' + px + '" y2="252" stroke="#e2e8f0" stroke-width="1"/>';
        if (gx !== 0 && gx % 2 === 0) h += '<text x="' + px + '" y="' + (cy + 13) + '" text-anchor="middle" font-size="9.5" fill="#475569">' + gx + '</text>';
      }
      for (var gy = -4; gy <= 5; gy++) {
        var py = cy - gy * sc;
        h += '<line x1="52" y1="' + py + '" x2="388" y2="' + py + '" stroke="#e2e8f0" stroke-width="1"/>';
        if (gy !== 0 && gy % 2 === 0) h += '<text x="' + (cx - 6) + '" y="' + (py + 3) + '" text-anchor="end" font-size="9.5" fill="#475569">' + gy + '</text>';
      }
      h += '<line x1="52" y1="' + cy + '" x2="388" y2="' + cy + '" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<line x1="' + cx + '" y1="16" x2="' + cx + '" y2="252" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<text x="382" y="' + (cy - 5) + '" font-size="11" font-weight="800" fill="#0f172a">x</text>';
      h += '<text x="' + (cx + 6) + '" y="28" font-size="11" font-weight="800" fill="#0f172a">y</text>';

      var pts = [];
      for (var t = -7; t <= 7; t += 0.25) {
        var yt = c - a * t, px2 = cx + t * sc, py2 = cy - yt * sc;
        if (py2 >= 18 && py2 <= 250) pts.push(px2.toFixed(1) + ',' + py2.toFixed(1));
      }
      if (pts.length > 1) h += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2.6"/>';
      var ptx = cx + x * sc, pty = Math.max(22, Math.min(246, cy - y * sc));
      h += '<circle cx="' + ptx + '" cy="' + pty + '" r="6" fill="#7c3aed" stroke="#fff" stroke-width="2"/>';
      h += '<text x="' + Math.min(340, ptx + 10) + '" y="' + Math.max(34, pty - 8) + '" font-size="11.5" font-weight="800" fill="#6d28d9">(' + x + ', ' + y + ')</text>';
      camada.innerHTML = h;
    }
    [rngA, rngC, rngX].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l06-mod-107',
            titulo: 'Desafio: Equações com 2 Incógnitas',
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
