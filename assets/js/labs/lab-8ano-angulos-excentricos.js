/* =========================================================================
   CMAT 8º Ano — Laboratório: Semicircunferência e Excêntricos (Mód. 167)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Todo ângulo inscrito em uma <strong>semicircunferência</strong> mede sempre:', opcoes: ['90°', '180°', '45°', '60°'], correta: 0, explicacao: '180° ÷ 2 = 90°.' },
      { enunciado: 'Arcos de 100° e 40°: qual é o ângulo excêntrico <strong>interior</strong>?', opcoes: ['70°', '30°', '140°', '60°'], correta: 0, explicacao: '(100° + 40°) ÷ 2 = 70°.' }
    ],
    nivel2: [
      { enunciado: 'Arcos de 100° e 40°: qual é o ângulo excêntrico <strong>exterior</strong>?', opcoes: ['30°', '70°', '60°', '140°'], correta: 0, explicacao: '(100° − 40°) ÷ 2 = 30°.' }
    ],
    nivel3: [
      { enunciado: 'Num triângulo inscrito em uma semicircunferência, se um ângulo agudo mede 32°, o outro agudo mede:', opcoes: ['58°', '32°', '90°', '68°'], correta: 0, explicacao: '90° − 32° = 58°.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ae');
    if (!svg) return;
    iniciado = true;
    var rAB = document.getElementById('rng-ae-ab'), rCD = document.getElementById('rng-ae-cd');
    var vAB = document.getElementById('val-ae-ab'), vCD = document.getElementById('val-ae-cd');
    var elRes = document.getElementById('ae-res'), camada = document.getElementById('camada-ae-dinamica');
    var tipo = 'int';
    function desenhar() {
      var ab = parseInt(rAB.value, 10), cd = parseInt(rCD.value, 10);
      vAB.textContent = ab + '°'; vCD.textContent = cd + '°';
      var val = tipo === 'int' ? (ab + cd) / 2 : (ab - cd) / 2;
      elRes.innerHTML = (tipo === 'int' ? 'Interior: (' + ab + '° + ' + cd + '°) ÷ 2 = ' : 'Exterior: (' + ab + '° − ' + cd + '°) ÷ 2 = ') + '<strong>' + val + '°</strong>';
      var h = '<circle cx="190" cy="140" r="88" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>';
      if (tipo === 'int') {
        h += '<line x1="120" y1="88" x2="262" y2="192" stroke="#7c3aed" stroke-width="2.6"/>';
        h += '<line x1="120" y1="192" x2="262" y2="88" stroke="#7c3aed" stroke-width="2.6"/>';
        h += '<circle cx="191" cy="140" r="5.5" fill="#dc2626"/>';
        h += '<text x="348" y="128" text-anchor="middle" font-size="14" font-weight="800" fill="#1e40af">Semissoma</text>';
        h += '<text x="348" y="156" text-anchor="middle" font-size="20" font-weight="800" fill="#dc2626">' + val + '°</text>';
      } else {
        h += '<line x1="365" y1="140" x2="112" y2="96" stroke="#16a34a" stroke-width="2.6"/>';
        h += '<line x1="365" y1="140" x2="112" y2="184" stroke="#16a34a" stroke-width="2.6"/>';
        h += '<circle cx="365" cy="140" r="5.5" fill="#dc2626"/>';
        h += '<text x="365" y="114" text-anchor="middle" font-size="16" font-weight="800" fill="#dc2626">x = ' + val + '°</text>';
      }
      camada.innerHTML = h;
    }
    [rAB, rCD].forEach(function (e) { e.addEventListener('input', desenhar); });
    document.querySelectorAll('.btn-ae').forEach(function (b) {
      b.addEventListener('click', function () {
        tipo = b.getAttribute('data-ae');
        document.querySelectorAll('.btn-ae').forEach(function (x) { x.classList.toggle('ativo', x === b); });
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
            idAtividade: 'lab-8ef-l08-mod-167', titulo: 'Desafio: Ângulos Excêntricos', banco: BANCO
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
