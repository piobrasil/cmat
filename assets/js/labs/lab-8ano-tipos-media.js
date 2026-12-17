/* =========================================================================
   CMAT 8º Ano — Laboratório: Média Simples e Ponderada (Mód. 137–139)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é a média aritmética simples de <strong>6, 8 e 10</strong>?', opcoes: ['8', '7', '9', '12'], correta: 0, explicacao: '(6 + 8 + 10) ÷ 3 = 8.' },
      { enunciado: 'Nota 6 (peso 2) e nota 9 (peso 3): qual é a média ponderada?', opcoes: ['7,8', '7,5', '8,0', '7,2'], correta: 0, explicacao: '(12 + 27) ÷ 5 = 39 ÷ 5 = 7,8.' }
    ],
    nivel2: [
      { enunciado: 'Na média ponderada de 5 (peso 1) e 9 (peso 3), o valor é:', opcoes: ['8', '7', '6', '8,5'], correta: 0, explicacao: '(5 + 27) ÷ 4 = 32 ÷ 4 = 8.' }
    ],
    nivel3: [
      { enunciado: 'Na fórmula da média ponderada, dividimos sempre pela:', opcoes: ['Soma dos pesos', 'Quantidade de provas', 'Maior nota', 'Menor peso'], correta: 0, explicacao: 'Denominador = Σ pᵢ.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-tm');
    if (!svg) return;
    iniciado = true;
    var r1 = document.getElementById('rng-tm-n1'), r2 = document.getElementById('rng-tm-n2'), rp = document.getElementById('rng-tm-p2');
    var v1 = document.getElementById('val-tm-n1'), v2 = document.getElementById('val-tm-n2'), vp = document.getElementById('val-tm-p2');
    var elRes = document.getElementById('tm-res'), camada = document.getElementById('camada-tm-dinamica');
    function desenhar() {
      var n1 = parseInt(r1.value, 10), n2 = parseInt(r2.value, 10), p2 = parseInt(rp.value, 10);
      v1.textContent = n1; v2.textContent = n2; vp.textContent = p2;
      var ma = (n1 + n2) / 2, mp = (n1 * 1 + n2 * p2) / (1 + p2);
      elRes.innerHTML = 'Média Simples: <strong>' + ma.toFixed(2).replace('.', ',') + '</strong> • Ponderada: <strong>' + mp.toFixed(2).replace('.', ',') + '</strong>';
      var h = '<rect x="24" y="24" width="392" height="222" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>';
      var bars = [['Nota 1', n1, '#94a3b8'], ['Nota 2 (×' + p2 + ')', n2, '#7c3aed'], ['Média Simples', ma, '#2563eb'], ['Média Ponderada', mp, '#16a34a']];
      bars.forEach(function (b, idx) {
        var y = 48 + idx * 48, bw = Math.round((b[1] / 10) * 210);
        h += '<text x="38" y="' + (y + 18) + '" font-size="11.5" font-weight="800" fill="#0f172a">' + b[0] + '</text>';
        h += '<rect x="160" y="' + y + '" width="' + Math.max(6, bw) + '" height="26" rx="6" fill="' + b[2] + '"/>';
        h += '<text x="' + (168 + Math.max(6, bw)) + '" y="' + (y + 18) + '" font-size="12" font-weight="800" fill="#0f172a">' + b[1].toFixed(1).replace('.', ',') + '</text>';
      });
      camada.innerHTML = h;
    }
    [r1, r2, rp].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l07-mod-137-139', titulo: 'Desafio: Tipos de Média', banco: BANCO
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
