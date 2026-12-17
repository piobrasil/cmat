/* =========================================================================
   CMAT 8º Ano — Laboratório: Simetria e Isometrias (Mód. 121–122)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'A reflexão do ponto <strong>A(3, 2)</strong> em relação ao eixo y resulta em:', opcoes: ['(−3, 2)', '(3, −2)', '(−3, −2)', '(2, 3)'], correta: 0, explicacao: 'Reflexão no eixo y inverte apenas o sinal de x.' },
      { enunciado: 'Uma translação de (+4, −1) aplicada em <strong>(2, 5)</strong> gera:', opcoes: ['(6, 4)', '(−2, 6)', '(6, 6)', '(4, −1)'], correta: 0, explicacao: '(2 + 4, 5 − 1) = (6, 4).' }
    ],
    nivel2: [
      { enunciado: 'Uma rotação de <strong>180°</strong> em torno da origem leva (4, −3) para:', opcoes: ['(−4, 3)', '(4, 3)', '(−4, −3)', '(−3, 4)'], correta: 0, explicacao: 'Rotação de 180° na origem troca os dois sinais: (−x, −y).' }
    ],
    nivel3: [
      { enunciado: 'Qual isometria altera a orientação (sentido horário/anti-horário) da figura?', opcoes: ['Reflexão', 'Translação', 'Rotação', 'Nenhuma'], correta: 0, explicacao: 'Apenas a reflexão inverte a orientação como num espelho.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-iso');
    if (!svg) return;
    iniciado = true;
    var modo = 'ref', elRes = document.getElementById('iso-res'), camada = document.getElementById('camada-iso-dinamica');
    function desenhar() {
      var cx = 220, cy = 140, sc = 24;
      var h = '<rect x="44" y="14" width="352" height="238" fill="#fff" stroke="#cbd5e1"/>';
      for (var gx = -6; gx <= 6; gx++) {
        var px = cx + gx * sc;
        h += '<line x1="' + px + '" y1="14" x2="' + px + '" y2="252" stroke="#e2e8f0" stroke-width="1"/>';
        if (gx !== 0 && gx % 2 === 0) h += '<text x="' + px + '" y="' + (cy + 13) + '" text-anchor="middle" font-size="9.5" fill="#475569">' + gx + '</text>';
      }
      for (var gy = -4; gy <= 4; gy++) {
        var py = cy - gy * sc;
        h += '<line x1="44" y1="' + py + '" x2="396" y2="' + py + '" stroke="#e2e8f0" stroke-width="1"/>';
        if (gy !== 0 && gy % 2 === 0) h += '<text x="' + (cx - 6) + '" y="' + (py + 3) + '" text-anchor="end" font-size="9.5" fill="#475569">' + gy + '</text>';
      }
      h += '<line x1="44" y1="' + cy + '" x2="396" y2="' + cy + '" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<line x1="' + cx + '" y1="14" x2="' + cx + '" y2="252" stroke="#0f172a" stroke-width="1.8"/>';
      var orig = [[1, 1], [4, 1], [2, 4]];
      var img = orig.map(function (p) {
        if (modo === 'ref') return [-p[0], p[1]];
        if (modo === 'trans') return [p[0] - 5, p[1] - 3];
        return [-p[0], -p[1]];
      });
      var toPts = function (arr) { return arr.map(function (p) { return (cx + p[0] * sc) + ',' + (cy - p[1] * sc); }).join(' '); };
      h += '<polygon points="' + toPts(orig) + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>';
      h += '<polygon points="' + toPts(img) + '" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.4"/>';
      if (modo === 'ref') elRes.textContent = 'Reflexão no eixo y: (x, y) → (−x, y) • Mesma forma e tamanho!';
      else if (modo === 'trans') elRes.textContent = 'Translação (−5, −3): (x, y) → (x − 5, y − 3) • Deslizamento rígido!';
      else elRes.textContent = 'Rotação 180° na origem: (x, y) → (−x, −y) • Giro de meia volta!';
      camada.innerHTML = h;
    }
    document.querySelectorAll('.btn-iso').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-iso');
        document.querySelectorAll('.btn-iso').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desenhar();
      });
    });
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
            containerId: 'lab-desafio-box', top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l07-mod-121-122', titulo: 'Desafio: Simetria e Isometrias', banco: BANCO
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
