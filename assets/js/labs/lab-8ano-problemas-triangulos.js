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
      { enunciado: 'Para instalar um chafariz à mesma distância de <strong>3 ruas (lados)</strong>, usamos o:', opcoes: ['Incentro', 'Circuncentro', 'Baricentro', 'Ortocentro'], correta: 0, explicacao: 'Incentro é equidistante dos 3 lados.' },
      { enunciado: 'O <strong>baricentro (G)</strong> de um triângulo é o ponto de encontro das três:', opcoes: ['Alturas', 'Medianas', 'Bissetrizes', 'Mediatrizes'], correta: 1, explicacao: 'O baricentro (centro de gravidade) é o encontro das 3 medianas.' },
      { enunciado: 'O <strong>ortocentro (H)</strong> de um triângulo é o ponto de encontro das três:', opcoes: ['Medianas', 'Mediatrizes', 'Alturas', 'Bissetrizes'], correta: 2, explicacao: 'O ortocentro é o encontro das 3 alturas (ou seus prolongamentos).' },
      { enunciado: 'Qual ponto notável é o centro da <strong>circunferência inscrita</strong> em um triângulo?', opcoes: ['Incentro', 'Circuncentro', 'Baricentro', 'Ortocentro'], correta: 0, explicacao: 'O incentro é equidistante dos 3 lados, sendo o centro da circunferência inscrita.' }
    ],
    nivel2: [
      { enunciado: 'No ΔABC, Â = 60° e I é o incentro. Quanto mede o ângulo BÎC?', opcoes: ['120°', '60°', '90°', '150°'], correta: 0, explicacao: 'BÎC = 90° + Â/2 = 90° + 30° = 120°.' },
      { enunciado: 'O baricentro G divide a mediana AM na razão <strong>AG : GM = 2 : 1</strong>. Se <strong>AM = 15 cm</strong>, quanto mede AG?', opcoes: ['5 cm', '7,5 cm', '12 cm', '10 cm'], correta: 3, explicacao: 'AG = (2/3) · 15 = 10 cm (e GM = 5 cm).' },
      { enunciado: 'Em qual tipo de triângulo o <strong>ortocentro</strong> coincide exatamente com o vértice do ângulo reto?', opcoes: ['Retângulo', 'Acutângulo', 'Obtusângulo', 'Equilátero'], correta: 0, explicacao: 'No triângulo retângulo, os catetos já são alturas e se cruzam no vértice de 90°.' },
      { enunciado: 'No ΔABC, Â = <strong>80°</strong> e I é o incentro. Quanto mede o ângulo <strong>BÎC</strong>?', opcoes: ['110°', '130°', '120°', '140°'], correta: 1, explicacao: 'BÎC = 90° + Â/2 = 90° + 40° = 130°.' },
      { enunciado: 'Se O é o circuncentro do ΔABC e <strong>OA = 7 cm</strong>, quanto mede <strong>OB</strong>?', opcoes: ['3,5 cm', '14 cm', '7 cm', '10,5 cm'], correta: 2, explicacao: 'O circuncentro é equidistante dos 3 vértices: OA = OB = OC = 7 cm.' }
    ],
    nivel3: [
      { enunciado: 'Em qual triângulo todos os 4 pontos notáveis (B, I, C, O) coincidem num único ponto?', opcoes: ['Equilátero', 'Retângulo', 'Isósceles qualquer', 'Escaleno'], correta: 0, explicacao: 'Apenas no triângulo equilátero G = I = O = H!' },
      { enunciado: 'Em um triângulo <strong>retângulo</strong> de hipotenusa <strong>10 cm</strong>, onde está o circuncentro e qual é o raio da circunferência circunscrita?', opcoes: ['No vértice reto; raio 10 cm', 'No ponto médio da hipotenusa; raio 5 cm', 'Fora do triângulo; raio 5 cm', 'No baricentro; raio 5 cm'], correta: 1, explicacao: 'No triângulo retângulo, o circuncentro fica no ponto médio da hipotenusa e o raio vale metade dela: 10 ÷ 2 = 5 cm.' },
      { enunciado: 'Em um triângulo ABC, o ponto G é o <strong>baricentro</strong> e AM é uma mediana. Se <strong>AG = 14 cm</strong>, qual é o comprimento total da mediana <strong>AM</strong>?', opcoes: ['21 cm', '28 cm', '18 cm', '7 cm'], correta: 0, explicacao: 'Como AG : GM = 2 : 1, temos GM = 14 ÷ 2 = 7 cm ⇒ AM = 14 + 7 = 21 cm.' },
      { enunciado: 'No ΔABC, o ponto I é o <strong>incentro</strong> e sabe-se que <strong>BÎC = 125°</strong>. Qual é a medida do ângulo <strong>Â</strong>?', opcoes: ['35°', '60°', '70°', '80°'], correta: 2, explicacao: 'BÎC = 90° + Â/2 ⇒ 125° = 90° + Â/2 ⇒ Â/2 = 35° ⇒ Â = 70°.' }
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
