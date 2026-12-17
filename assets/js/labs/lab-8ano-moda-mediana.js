/* =========================================================================
   CMAT 8º Ano — Laboratório: Moda e Mediana (Mód. 142)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é a <strong>moda</strong> de {4, 5, 5, 6, 20}?', opcoes: ['5', '6', '4', '20'], correta: 0, explicacao: '5 é o valor mais frequente.' },
      { enunciado: 'Qual é a <strong>mediana</strong> de {4, 5, 5, 6, 20}?', opcoes: ['5', '8', '6', '20'], correta: 0, explicacao: 'É o 3º valor do rol ordenado: 5!' }
    ],
    nivel2: [
      { enunciado: 'Qual é a mediana de {2, 4, 8, 10} (lista par)?', opcoes: ['6', '4', '8', '5'], correta: 0, explicacao: 'Média dos 2 centrais: (4 + 8) ÷ 2 = 6.' }
    ],
    nivel3: [
      { enunciado: 'Na lista {4, 5, 5, 6, 50}, por que a mediana (5) representa melhor o grupo que a média (14)?', opcoes: ['Porque 50 é um valor extremo que puxa a média para cima', 'Porque 5 é maior que 14', 'Porque a média está errada', 'Não representa melhor'], correta: 0, explicacao: 'Outliers distorcem a média, mas não deslocam a mediana.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-mm');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-mm-x'), val = document.getElementById('val-mm-x');
    var elRes = document.getElementById('mm-res'), camada = document.getElementById('camada-mm-dinamica');
    function desenhar() {
      var x = parseInt(rng.value, 10), arr = [4, 5, 5, 6, x];
      val.textContent = x;
      var med = (20 + x) / 5;
      elRes.innerHTML = 'Rol: [' + arr.join(', ') + '] • Média: <strong style="color:#dc2626;">' + med.toFixed(1).replace('.', ',') + '</strong> • Mediana: <strong style="color:#16a34a;">5</strong> • Moda: <strong style="color:#2563eb;">5</strong>';
      var h = '<rect x="20" y="20" width="400" height="230" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>';
      h += '<text x="220" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Efeito do valor extremo X = ' + x + '</text>';
      var items = [['Moda', 5, '#2563eb'], ['Mediana', 5, '#16a34a'], ['Média', med, '#dc2626']];
      items.forEach(function (it, idx) {
        var y = 76 + idx * 54, bw = Math.min(260, Math.round((it[1] / 16) * 240));
        h += '<text x="36" y="' + (y + 22) + '" font-size="13" font-weight="800" fill="' + it[2] + '">' + it[0] + '</text>';
        h += '<rect x="112" y="' + y + '" width="' + bw + '" height="32" rx="8" fill="' + it[2] + '"/>';
        h += '<text x="' + (120 + bw) + '" y="' + (y + 22) + '" font-size="13.5" font-weight="800" fill="#0f172a">' + it[1].toFixed(1).replace('.', ',') + '</text>';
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
            containerId: 'lab-desafio-box', top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l07-mod-142', titulo: 'Desafio: Moda e Mediana', banco: BANCO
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
