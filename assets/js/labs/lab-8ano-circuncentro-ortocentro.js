/* =========================================================================
   CMAT 8º Ano — Laboratório: Circuncentro e Ortocentro (Mód. 129–130)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Em um triângulo <strong>retângulo</strong>, onde fica o circuncentro (O)?', opcoes: ['No ponto médio da hipotenusa', 'No vértice de 90°', 'Fora do triângulo', 'No baricentro'], correta: 0, explicacao: 'A hipotenusa é o diâmetro da circunferência circunscrita!' },
      { enunciado: 'Em um triângulo <strong>retângulo</strong>, onde fica o ortocentro (H)?', opcoes: ['No vértice do ângulo reto', 'No meio da hipotenusa', 'Fora do triângulo', 'No incentro'], correta: 0, explicacao: 'Os catetos são perpendiculares no vértice de 90°.' }
    ],
    nivel2: [
      { enunciado: 'Em um triângulo <strong>obtusângulo</strong>, onde ficam O e H?', opcoes: ['Ambos no exterior do triângulo', 'Ambos no interior', 'Sobre a base', 'No vértice obtuso'], correta: 0, explicacao: 'No obtusângulo, tanto o circuncentro quanto o ortocentro são externos.' }
    ],
    nivel3: [
      { enunciado: 'Um triângulo retângulo tem hipotenusa 14 cm. O raio da circunferência circunscrita é:', opcoes: ['7 cm', '14 cm', '3,5 cm', '28 cm'], correta: 0, explicacao: 'R = hipotenusa ÷ 2 = 7 cm.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-co');
    if (!svg) return;
    iniciado = true;
    var tp = 'acut', elRes = document.getElementById('co-res'), camada = document.getElementById('camada-co-dinamica');
    function desenhar() {
      var h = '';
      if (tp === 'acut') {
        h += '<polygon points="220,44 115,216 325,216" fill="#eff6ff" stroke="#1e40af" stroke-width="2.5"/>';
        h += '<circle cx="220" cy="146" r="102" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 3"/>';
        h += '<circle cx="220" cy="146" r="5.5" fill="#7c3aed"/><text x="230" y="142" font-size="12" font-weight="800" fill="#6d28d9">O</text>';
        h += '<circle cx="220" cy="176" r="5.5" fill="#dc2626"/><text x="230" y="180" font-size="12" font-weight="800" fill="#dc2626">H</text>';
        elRes.textContent = 'Acutângulo: Circuncentro (O) e Ortocentro (H) ficam DENTRO do triângulo.';
      } else if (tp === 'ret') {
        h += '<polygon points="120,76 120,216 320,216" fill="#eff6ff" stroke="#1e40af" stroke-width="2.5"/>';
        h += '<rect x="120" y="202" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="2"/>';
        h += '<circle cx="220" cy="146" r="122" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 3"/>';
        h += '<circle cx="220" cy="146" r="6" fill="#7c3aed"/><text x="232" y="142" font-size="12" font-weight="800" fill="#6d28d9">O (meio da hipotenusa)</text>';
        h += '<circle cx="120" cy="216" r="6" fill="#dc2626"/><text x="132" y="236" font-size="12" font-weight="800" fill="#dc2626">H (vértice 90°)</text>';
        elRes.textContent = 'Retângulo: H fica no vértice de 90° e O no ponto médio da hipotenusa!';
      } else {
        h += '<polygon points="160,110 110,206 310,206" fill="#eff6ff" stroke="#1e40af" stroke-width="2.5"/>';
        h += '<circle cx="210" cy="240" r="6" fill="#7c3aed"/><text x="220" y="244" font-size="12" font-weight="800" fill="#6d28d9">O (externo)</text>';
        h += '<circle cx="160" cy="54" r="6" fill="#dc2626"/><text x="170" y="58" font-size="12" font-weight="800" fill="#dc2626">H (externo)</text>';
        elRes.textContent = 'Obtusângulo: tanto O quanto H ficam FORA do triângulo!';
      }
      camada.innerHTML = h;
    }
    document.querySelectorAll('.btn-co').forEach(function (b) {
      b.addEventListener('click', function () {
        tp = b.getAttribute('data-tp');
        document.querySelectorAll('.btn-co').forEach(function (x) { x.classList.toggle('ativo', x === b); });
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
            idAtividade: 'lab-8ef-l07-mod-129-130', titulo: 'Desafio: Circuncentro e Ortocentro', banco: BANCO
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
