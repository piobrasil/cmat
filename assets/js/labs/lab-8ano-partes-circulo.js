/* =========================================================================
   CMAT 8º Ano — Laboratório: Partes do Círculo (Mód. 159)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'A região limitada por dois raios e um arco (fatia de pizza) chama-se:', opcoes: ['Setor circular', 'Segmento circular', 'Coroa circular', 'Corda'], correta: 0, explicacao: 'Setor circular = 2 raios + arco.' },
      { enunciado: 'A região em anel entre dois círculos concêntricos chama-se:', opcoes: ['Coroa circular', 'Setor circular', 'Segmento circular', 'Diâmetro'], correta: 0, explicacao: 'Coroa circular tem área π(R² − r²).' },
      { enunciado: 'A região limitada por uma <strong>corda</strong> e o arco correspondente chama-se:', opcoes: ['Setor circular', 'Coroa circular', 'Segmento circular', 'Raio'], correta: 2, explicacao: 'Segmento circular = corda + arco correspondente.' },
      { enunciado: 'Um setor circular de ângulo central <strong>180°</strong> corresponde a qual fração do círculo?', opcoes: ['1/4', '1/2', '1/3', '2/3'], correta: 1, explicacao: '180° ÷ 360° = 1/2 (um semicírculo).' },
      { enunciado: 'Em um círculo de raio <strong>5 cm</strong>, qual é a área total em função de π?', opcoes: ['10π cm²', '5π cm²', '50π cm²', '25π cm²'], correta: 3, explicacao: 'A = π · r² = π · 5² = 25π cm².' }
    ],
    nivel2: [
      { enunciado: 'Qual é a área de um setor de 90° e raio 6 cm (em função de π)?', opcoes: ['9π cm²', '36π cm²', '18π cm²', '6π cm²'], correta: 0, explicacao: '(90/360) · π · 36 = 9π cm².' },
      { enunciado: 'Qual é a área de um setor circular de <strong>60°</strong> em um círculo de raio <strong>6 cm</strong> (em função de π)?', opcoes: ['3π cm²', '6π cm²', '12π cm²', '9π cm²'], correta: 1, explicacao: '(60/360) · π · 6² = (1/6) · 36π = 6π cm².' },
      { enunciado: 'Uma coroa circular tem raio maior <strong>R = 6 cm</strong> e raio menor <strong>r = 4 cm</strong>. Qual é a sua área?', opcoes: ['4π cm²', '10π cm²', '20π cm²', '36π cm²'], correta: 2, explicacao: 'π(6² − 4²) = π(36 − 16) = 20π cm².' },
      { enunciado: 'Qual é a área de um setor circular de <strong>120°</strong> e raio <strong>3 cm</strong> (em função de π)?', opcoes: ['3π cm²', '6π cm²', '9π cm²', '1,5π cm²'], correta: 0, explicacao: '(120/360) · π · 3² = (1/3) · 9π = 3π cm².' },
      { enunciado: 'Um setor circular tem área <strong>8π cm²</strong> em um círculo de raio <strong>8 cm</strong>. Qual é o seu ângulo central?', opcoes: ['30°', '60°', '90°', '45°'], correta: 3, explicacao: 'Área total = 64π cm². Fração = 8π ÷ 64π = 1/8 ⇒ ângulo = 360° ÷ 8 = 45°.' }
    ],
    nivel3: [
      { enunciado: 'Uma coroa circular tem R = 5 cm e r = 3 cm. Sua área é:', opcoes: ['16π cm²', '4π cm²', '8π cm²', '25π cm²'], correta: 0, explicacao: 'π(25 − 9) = 16π cm².' },
      { enunciado: 'Um segmento circular é obtido de um setor de <strong>90°</strong> e raio <strong>6 cm</strong>. Qual é a sua área exata?', opcoes: ['(9π − 36) cm²', '(9π − 18) cm²', '(18π − 18) cm²', '(6π − 18) cm²'], correta: 1, explicacao: 'Área do setor = (90/360) · π · 36 = 9π cm². Área do triângulo = (6 · 6) ÷ 2 = 18 cm². Segmento = (9π − 18) cm².' },
      { enunciado: 'Um setor circular de ângulo central <strong>120°</strong> tem área igual a <strong>12π cm²</strong>. Qual é o raio do círculo?', opcoes: ['4 cm', '9 cm', '6 cm', '12 cm'], correta: 2, explicacao: '(120/360) · π · r² = 12π ⇒ r² ÷ 3 = 12 ⇒ r² = 36 ⇒ r = 6 cm.' },
      { enunciado: 'Uma coroa circular tem área <strong>39π cm²</strong> e raio menor <strong>r = 5 cm</strong>. Qual é a medida do raio maior <strong>R</strong>?', opcoes: ['7 cm', '8 cm', '9 cm', '10 cm'], correta: 1, explicacao: 'π(R² − 5²) = 39π ⇒ R² − 25 = 39 ⇒ R² = 64 ⇒ R = 8 cm.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pc');
    if (!svg) return;
    iniciado = true;
    var pc = 'setor', elRes = document.getElementById('pc-res'), camada = document.getElementById('camada-pc-dinamica');
    function desenhar() {
      var cx = 220, cy = 140, R = 95, h = '';
      if (pc === 'setor') {
        h += '<circle cx="220" cy="140" r="95" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
        h += '<path d="M 220 140 L 315 140 A 95 95 0 0 0 220 45 Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.6"/>';
        elRes.textContent = 'Setor Circular: limitado por dois raios e um arco (ex.: 90° = 1/4 do círculo).';
      } else if (pc === 'segmento') {
        h += '<circle cx="220" cy="140" r="95" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
        h += '<path d="M 153 73 A 95 95 0 0 1 287 73 Z" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.6"/>';
        elRes.textContent = 'Segmento Circular: limitado por uma corda e o arco correspondente.';
      } else {
        h += '<circle cx="220" cy="140" r="95" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.6"/>';
        h += '<circle cx="220" cy="140" r="50" fill="#ffffff" stroke="#16a34a" stroke-width="2.4"/>';
        elRes.textContent = 'Coroa Circular: região entre dois círculos concêntricos — Área = π(R² − r²).';
      }
      camada.innerHTML = h;
    }
    document.querySelectorAll('.btn-pc').forEach(function (b) {
      b.addEventListener('click', function () {
        pc = b.getAttribute('data-pc');
        document.querySelectorAll('.btn-pc').forEach(function (x) { x.classList.toggle('ativo', x === b); });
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
            idAtividade: 'lab-8ef-l08-mod-159', titulo: 'Desafio: Partes do Círculo', banco: BANCO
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
