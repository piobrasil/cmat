/* =========================================================================
   CMAT 8º Ano — Laboratório: Problemas sobre Triângulos — B.I.C.O. (Mód. 132)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Para instalar uma antena à mesma distância de <strong>3 cidades (vértices)</strong>, usamos o:', opcoes: ['Circuncentro', 'Incentro', 'Baricentro', 'Ortocentro'], correta: 0, explicacao: 'Circuncentro é equidistante dos 3 vértices.' },
      { enunciado: 'Para instalar um chafariz à mesma distância de <strong>3 ruas (lados)</strong>, usamos o:', opcoes: ['Incentro', 'Circuncentro', 'Baricentro', 'Ortocentro'], correta: 0, explicacao: 'Incentro é equidistante dos 3 lados.' }
    ],
    nivel2: [
      { enunciado: 'No ΔABC, Â = 60° e I é o incentro. Quanto mede o ângulo BÎC?', opcoes: ['120°', '60°', '90°', '150°'], correta: 0, explicacao: 'BÎC = 90° + Â/2 = 90° + 30° = 120°.' }
    ],
    nivel3: [
      { enunciado: 'Em qual triângulo todos os 4 pontos notáveis (B, I, C, O) coincidem num único ponto?', opcoes: ['Equilátero', 'Retângulo', 'Isósceles qualquer', 'Escaleno'], correta: 0, explicacao: 'Apenas no triângulo equilátero G = I = O = H!' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-bico');
    if (!svg) return;
    iniciado = true;
    var FICHAS = {
      B: ['Baricentro (G)', 'Encontro das 3 MEDIANAS', 'Divide cada mediana na razão 2 : 1 (sempre interno)', '#2563eb', '#dbeafe'],
      I: ['Incentro (I)', 'Encontro das 3 BISSETRIZES internas', 'Equidistante dos 3 LADOS (círculo inscrito • sempre interno)', '#16a34a', '#dcfce7'],
      C: ['Circuncentro (O)', 'Encontro das 3 MEDIATRIZES', 'Equidistante dos 3 VÉRTICES (círculo circunscrito)', '#7c3aed', '#ede9fe'],
      O: ['Ortocentro (H)', 'Encontro das 3 ALTURAS', 'Acutângulo: dentro • Retângulo: 90° • Obtusângulo: fora', '#dc2626', '#fee2e2']
    };
    var sel = 'B', elRes = document.getElementById('bico-res'), camada = document.getElementById('camada-bico-dinamica');
    function desenhar() {
      var f = FICHAS[sel];
      elRes.textContent = f[0] + ' → ' + f[1];
      var h = '<rect x="22" y="28" width="396" height="216" rx="14" fill="' + f[4] + '" stroke="' + f[3] + '" stroke-width="2.6"/>';
      h += '<text x="220" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="' + f[3] + '">' + f[0] + '</text>';
      h += '<text x="220" y="122" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">' + f[1] + '</text>';
      h += '<text x="220" y="168" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">' + f[2] + '</text>';
      camada.innerHTML = h;
    }
    document.querySelectorAll('.btn-bico').forEach(function (b) {
      b.addEventListener('click', function () {
        sel = b.getAttribute('data-b');
        document.querySelectorAll('.btn-bico').forEach(function (x) { x.classList.toggle('ativo', x === b); });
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
            idAtividade: 'lab-8ef-l07-mod-132', titulo: 'Desafio: Pontos Notáveis BICO', banco: BANCO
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
