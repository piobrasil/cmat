/* =========================================================================
   CMAT 8º Ano — Laboratório: Quadriláteros Inscritíveis (Mód. 168)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Em um quadrilátero inscrito em uma circunferência, os ângulos opostos somam:', opcoes: ['180°', '360°', '90°', '270°'], correta: 0, explicacao: 'Â + Ĉ = 180° e B̂ + D̂ = 180°.' },
      { enunciado: 'Se Â = 75° num quadrilátero inscrito, quanto mede o ângulo oposto Ĉ?', opcoes: ['105°', '75°', '115°', '90°'], correta: 0, explicacao: '180° − 75° = 105°.' },
      { enunciado: 'Em um quadrilátero inscrito ABCD, se <strong>B̂ = 112°</strong>, quanto mede o ângulo oposto <strong>D̂</strong>?', opcoes: ['112°', '68°', '78°', '56°'], correta: 1, explicacao: 'B̂ + D̂ = 180° ⇒ D̂ = 180° − 112° = 68°.' },
      { enunciado: 'Um <strong>quadrado</strong> pode ser inscrito em uma circunferência?', opcoes: ['Não, nunca', 'Apenas se tiver lado par', 'Sim, pois 90° + 90° = 180°', 'Apenas se for retângulo não quadrado'], correta: 2, explicacao: 'Sim! Os ângulos opostos medem 90° cada e somam 180°.' },
      { enunciado: 'Em um quadrilátero inscrito, se um ângulo interno mede <strong>90°</strong>, seu oposto mede:', opcoes: ['45°', '180°', '60°', '90°'], correta: 3, explicacao: '180° − 90° = 90°.' }
    ],
    nivel2: [
      { enunciado: 'Qual destes quadriláteros é <strong>SEMPRE</strong> inscritível?', opcoes: ['Retângulo', 'Losango não quadrado', 'Paralelogramo qualquer', 'Trapézio escaleno'], correta: 0, explicacao: 'No retângulo, 90° + 90° = 180°!' },
      { enunciado: 'Qual destes trapézios é <strong>SEMPRE</strong> inscritível em uma circunferência?', opcoes: ['Trapézio isósceles', 'Trapézio retângulo não isósceles', 'Trapézio escaleno', 'Nenhum trapézio'], correta: 0, explicacao: 'No trapézio isósceles, os ângulos opostos são suplementares (somam 180°).' },
      { enunciado: 'Num quadrilátero inscrito, <strong>B̂ = 3x</strong> e <strong>D̂ = x + 20°</strong>. Quanto vale x?', opcoes: ['35°', '40°', '45°', '50°'], correta: 1, explicacao: '3x + x + 20° = 180° ⇒ 4x = 160° ⇒ x = 40°.' },
      { enunciado: 'Um paralelogramo é inscritível em uma circunferência <strong>se, e somente se</strong>, ele for um:', opcoes: ['Losango', 'Trapézio', 'Retângulo', 'Paralelogramo qualquer'], correta: 2, explicacao: 'Como ângulos opostos são congruentes e devem somar 180°, cada um mede 90° (retângulo).' },
      { enunciado: 'Em um quadrilátero inscrito ABCD, sabe-se que <strong>Â = 64°</strong> e <strong>B̂ = 95°</strong>. Quais são as medidas de <strong>Ĉ</strong> e <strong>D̂</strong>, respectivamente?', opcoes: ['116° e 85°', '95° e 64°', '116° e 95°', '106° e 85°'], correta: 0, explicacao: 'Ĉ = 180° − 64° = 116° e D̂ = 180° − 95° = 85°.' }
    ],
    nivel3: [
      { enunciado: 'Num quadrilátero inscrito, Â = 2x + 10° e Ĉ = x + 20°. Quanto vale x?', opcoes: ['50°', '60°', '40°', '70°'], correta: 0, explicacao: '3x + 30° = 180° ⇒ x = 50°.' },
      { enunciado: 'Num quadrilátero inscrito ABCD, o ângulo externo em <strong>C</strong> mede <strong>78°</strong>. Quanto mede o ângulo interno oposto <strong>Â</strong>?', opcoes: ['102°', '78°', '112°', '90°'], correta: 1, explicacao: 'Ĉ = 180° − 78° = 102°. Como Â + Ĉ = 180°, temos Â = 78°.' },
      { enunciado: 'Em um quadrilátero inscrito ABCD, sabe-se que <strong>B̂ = 3x + 10°</strong> e <strong>D̂ = 2x + 20°</strong>. Quanto mede o ângulo <strong>B̂</strong>?', opcoes: ['30°', '80°', '100°', '110°'], correta: 2, explicacao: '(3x + 10°) + (2x + 20°) = 180° ⇒ 5x + 30° = 180° ⇒ x = 30°. Logo B̂ = 3 · 30° + 10° = 100°.' },
      { enunciado: 'No quadrilátero inscrito ABCD, a diagonal AC é um <strong>diâmetro</strong> da circunferência. Sabendo que <strong>BÂC = 32°</strong>, quanto mede o ângulo <strong>AĈB</strong>?', opcoes: ['32°', '58°', '64°', '90°'], correta: 1, explicacao: 'Todo ângulo inscrito em semicircunferência é reto (AB̂C = 90°). No ΔABC: AĈB = 180° − 90° − 32° = 58°.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-qi');
    if (!svg) return;
    iniciado = true;
    var rA = document.getElementById('rng-qi-a'), rB = document.getElementById('rng-qi-b');
    var vA = document.getElementById('val-qi-a'), vB = document.getElementById('val-qi-b');
    var elRes = document.getElementById('qi-res'), camada = document.getElementById('camada-qi-dinamica');
    function desenhar() {
      var a = parseInt(rA.value, 10), b = parseInt(rB.value, 10), c = 180 - a, d = 180 - b;
      vA.textContent = a + '°'; vB.textContent = b + '°';
      elRes.innerHTML = 'Â(' + a + '°) + Ĉ(' + c + '°) = <strong>180°</strong> &nbsp;•&nbsp; B̂(' + b + '°) + D̂(' + d + '°) = <strong>180°</strong>';
      var h = '<circle cx="220" cy="140" r="96" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>';
      h += '<polygon points="152,72 288,72 308,180 140,192" fill="#dbeafe" fill-opacity="0.65" stroke="#1e40af" stroke-width="2.5"/>';
      h += '<text x="132" y="68" font-size="12.5" font-weight="800" fill="#1e40af">A: ' + a + '°</text>';
      h += '<text x="294" y="68" font-size="12.5" font-weight="800" fill="#6d28d9">B: ' + b + '°</text>';
      h += '<text x="314" y="190" font-size="12.5" font-weight="800" fill="#1e40af">C: ' + c + '°</text>';
      h += '<text x="128" y="206" text-anchor="end" font-size="12.5" font-weight="800" fill="#6d28d9">D: ' + d + '°</text>';
      camada.innerHTML = h;
    }
    [rA, rB].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-168', titulo: 'Desafio: Quadriláteros Inscritíveis', banco: BANCO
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
