/* =========================================================================
   CMAT 8º Ano — Laboratório: Arcos e Circunferências (Mód. 164)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Se o ângulo central AÔB mede <strong>80°</strong>, quanto mede o arco menor AB?', opcoes: ['80°', '40°', '160°', '280°'], correta: 0, explicacao: 'A medida do arco é igual à do ângulo central!' },
      { enunciado: 'No mesmo exemplo (arco menor 80°), quanto mede o <strong>arco maior</strong> AB?', opcoes: ['280°', '100°', '180°', '160°'], correta: 0, explicacao: '360° − 80° = 280°.' },
      { enunciado: 'A soma das medidas em graus de um arco menor AB e do arco maior AB na mesma circunferência é sempre:', opcoes: ['180°', '360°', '90°', '270°'], correta: 1, explicacao: 'Juntos, os dois arcos completam uma volta inteira: 360°.' },
      { enunciado: 'Uma circunferência é dividida em <strong>6 arcos congruentes</strong>. Quanto mede cada arco?', opcoes: ['30°', '90°', '60°', '120°'], correta: 2, explicacao: '360° ÷ 6 = 60°.' },
      { enunciado: 'Qual fração da circunferência inteira corresponde a um arco de <strong>90°</strong>?', opcoes: ['1/2', '1/3', '1/6', '1/4'], correta: 3, explicacao: '90° ÷ 360° = 1/4 da circunferência.' }
    ],
    nivel2: [
      { enunciado: 'Em uma circunferência de raio 10 cm, qual é o comprimento de um arco de 72°?', opcoes: ['4π cm', '2π cm', '10π cm', '5π cm'], correta: 0, explicacao: '(72/360) · 20π = (1/5)·20π = 4π cm.' },
      { enunciado: 'Em uma circunferência de raio <strong>12 cm</strong>, qual é o comprimento de um arco de <strong>60°</strong>?', opcoes: ['4π cm', '2π cm', '6π cm', '8π cm'], correta: 0, explicacao: '(60 ÷ 360) · 2π · 12 = (1/6) · 24π = 4π cm.' },
      { enunciado: 'Em uma circunferência de raio <strong>9 cm</strong>, qual é o comprimento de um arco de <strong>120°</strong>?', opcoes: ['3π cm', '6π cm', '9π cm', '12π cm'], correta: 1, explicacao: '(120 ÷ 360) · 2π · 9 = (1/3) · 18π = 6π cm.' },
      { enunciado: 'Um arco corresponde a <strong>1/8</strong> de uma circunferência. Quanto mede seu ângulo central?', opcoes: ['30°', '60°', '45°', '72°'], correta: 2, explicacao: '360° ÷ 8 = 45°.' },
      { enunciado: 'Um relógio de ponteiros mostra <strong>4 h 00</strong>. Qual é a medida do menor arco entre os ponteiros das horas e dos minutos?', opcoes: ['90°', '150°', '100°', '120°'], correta: 3, explicacao: 'Cada hora equivale a 360° ÷ 12 = 30° ⇒ 4 · 30° = 120°.' }
    ],
    nivel3: [
      { enunciado: 'Uma semicircunferência corresponde sempre a um arco de:', opcoes: ['180°', '90°', '360°', '270°'], correta: 0, explicacao: 'Metade de 360° = 180°.' },
      { enunciado: 'Um arco de <strong>90°</strong> tem comprimento igual a <strong>5π cm</strong>. Qual é o raio dessa circunferência?', opcoes: ['10 cm', '5 cm', '20 cm', '15 cm'], correta: 0, explicacao: '(90 ÷ 360) · 2πr = 5π ⇒ (πr) ÷ 2 = 5π ⇒ r = 10 cm.' },
      { enunciado: 'Em uma circunferência de raio <strong>15 cm</strong>, qual é a medida em graus de um arco cujo comprimento é <strong>5π cm</strong>?', opcoes: ['45°', '60°', '90°', '120°'], correta: 1, explicacao: 'C = 2π · 15 = 30π cm. Como 5π ÷ 30π = 1/6, o arco mede 360° ÷ 6 = 60°.' },
      { enunciado: 'Um relógio de ponteiros marca exatamente <strong>3 h 30</strong>. Qual é a medida do menor arco entre os ponteiros das horas e dos minutos?', opcoes: ['90°', '60°', '75°', '85°'], correta: 2, explicacao: 'O ponteiro dos minutos está no 6 (180°). O das horas está na metade entre 3 e 4: 3,5 · 30° = 105°. Diferença: 180° − 105° = 75°.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ac');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-ac-a'), val = document.getElementById('val-ac-a');
    var elRes = document.getElementById('ac-res'), camada = document.getElementById('camada-ac-dinamica');
    function desenhar() {
      var a = parseInt(rng.value, 10), comp = 360 - a;
      val.textContent = a + '°';
      elRes.innerHTML = 'Arco destacado: <strong>' + a + '°</strong> • Restante: <strong>' + comp + '°</strong> (fração: ' + (a / 360 * 100).toFixed(1).replace('.', ',') + '%)';
      var cx = 220, cy = 140, R = 90, rad = (a * Math.PI) / 180;
      var x1 = cx + R, y1 = cy, x2 = cx + R * Math.cos(-rad), y2 = cy + R * Math.sin(-rad), lg = a > 180 ? 1 : 0;
      var h = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>';
      h += '<path d="M ' + x1 + ' ' + y1 + ' A ' + R + ' ' + R + ' 0 ' + lg + ' 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" fill="none" stroke="#2563eb" stroke-width="5"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x1 + '" y2="' + y1 + '" stroke="#475569" stroke-width="1.8"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#475569" stroke-width="1.8"/>';
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#0f172a"/>';
      h += '<text x="' + cx + '" y="26" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e40af">Ângulo central = Arco = ' + a + '°</text>';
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
            idAtividade: 'lab-8ef-l08-mod-164', titulo: 'Desafio: Arcos e Circunferências', banco: BANCO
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
