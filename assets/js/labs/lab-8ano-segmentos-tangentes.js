/* =========================================================================
   CMAT 8º Ano — Laboratório: Segmentos Tangentes (Mód. 162)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Se PA e PB são segmentos tangentes saindo do mesmo ponto P, então:', opcoes: ['PA = PB', 'PA = 2·PB', 'PA + PB = r', 'PA ⊥ PB sempre'], correta: 0, explicacao: 'Segmentos tangentes de um mesmo ponto externo são sempre congruentes!' },
      { enunciado: 'Se PO = 13 cm e o raio é r = 5 cm, quanto mede o segmento tangente PA?', opcoes: ['12 cm', '8 cm', '10 cm', '18 cm'], correta: 0, explicacao: 'PA = √(13² − 5²) = √144 = 12 cm.' },
      { enunciado: 'Qual é o ângulo formado entre um <strong>raio</strong> e a reta <strong>tangente</strong> no ponto de tangência?', opcoes: ['90°', '45°', '60°', '180°'], correta: 0, explicacao: 'Toda reta tangente a uma circunferência é perpendicular ao raio no ponto de tangência (90°).' },
      { enunciado: 'Se os segmentos tangentes PA e PB partem do ponto externo P e PA = <strong>9,5 cm</strong>, quanto mede PB?', opcoes: ['9,5 cm', '19 cm', '4,75 cm', '10 cm'], correta: 0, explicacao: 'Como PA = PB pelo teorema dos segmentos tangentes, PB também mede 9,5 cm.' },
      { enunciado: 'Um ponto externo P está a distância <strong>PO = 10 cm</strong> do centro de uma circunferência de raio <strong>r = 6 cm</strong>. Quanto mede o segmento tangente PA?', opcoes: ['8 cm', '4 cm', '16 cm', '7 cm'], correta: 0, explicacao: 'O triângulo OAP é retângulo em A: PA = √(10² − 6²) = √(100 − 36) = √64 = 8 cm.' }
    ],
    nivel2: [
      { enunciado: 'Se PA = 3x + 2 e PB = x + 12, quanto vale x?', opcoes: ['5', '4', '6', '7'], correta: 0, explicacao: '3x + 2 = x + 12 ⇒ 2x = 10 ⇒ x = 5.' },
      { enunciado: 'De um ponto externo P, traçam-se as tangentes PA = <strong>5x − 3</strong> e PB = <strong>2x + 12</strong>. Qual é o comprimento de cada segmento tangente?', opcoes: ['22', '5', '17', '25'], correta: 0, explicacao: 'PA = PB ⇒ 5x − 3 = 2x + 12 ⇒ 3x = 15 ⇒ x = 5. Substituindo: PA = 5 · 5 − 3 = 22.' },
      { enunciado: 'Se PO = <strong>17 cm</strong> e o raio da circunferência é <strong>r = 8 cm</strong>, quanto mede o segmento tangente PB?', opcoes: ['15 cm', '9 cm', '12 cm', '25 cm'], correta: 0, explicacao: 'PB = √(17² − 8²) = √(289 − 64) = √225 = 15 cm.' },
      { enunciado: 'De um ponto P traçam-se as tangentes PA e PB a uma circunferência de centro O. Se o ângulo <strong>∠AOB = 130°</strong>, quanto mede o ângulo <strong>∠APB</strong>?', opcoes: ['50°', '65°', '130°', '90°'], correta: 0, explicacao: 'No quadrilátero OAPB, os ângulos em A e B valem 90°; logo ∠APB + ∠AOB = 180° ⇒ ∠APB = 180° − 130° = 50°.' },
      { enunciado: 'De um ponto externo P traçam-se as tangentes PA e PB com PA = <strong>12 cm</strong> e raio OA = <strong>5 cm</strong>. Qual é o perímetro do quadrilátero <strong>OAPB</strong>?', opcoes: ['34 cm', '29 cm', '24 cm', '38 cm'], correta: 0, explicacao: 'OA = OB = 5 cm e PA = PB = 12 cm. Perímetro = 5 + 5 + 12 + 12 = 34 cm.' }
    ],
    nivel3: [
      { enunciado: 'Se PA = 8 cm e o raio r = 6 cm, qual é a distância PO?', opcoes: ['10 cm', '14 cm', '12 cm', '7 cm'], correta: 0, explicacao: 'PO = √(8² + 6²) = √100 = 10 cm.' },
      { enunciado: 'Uma circunferência está <strong>inscrita</strong> em um triângulo ABC de lados <strong>AB = 10 cm</strong>, <strong>BC = 12 cm</strong> e <strong>AC = 14 cm</strong>, tangenciando AB em M. Quanto mede o segmento <strong>AM</strong>?', opcoes: ['6 cm', '5 cm', '7 cm', '4 cm'], correta: 0, explicacao: 'Semiperímetro p = (10 + 12 + 14) ÷ 2 = 18 cm. Pelos segmentos tangentes iguais a partir de cada vértice, AM = p − BC = 18 − 12 = 6 cm.' },
      { enunciado: 'Um quadrilátero ABCD está circunscrito a uma circunferência. Se <strong>AB = 8 cm</strong>, <strong>BC = 11 cm</strong> e <strong>CD = 13 cm</strong>, quanto mede o lado <strong>AD</strong>?', opcoes: ['10 cm', '12 cm', '9 cm', '14 cm'], correta: 0, explicacao: 'Pelo Teorema de Pitot (consequência dos segmentos tangentes): AB + CD = BC + AD ⇒ 8 + 13 = 11 + AD ⇒ 21 = 11 + AD ⇒ AD = 10 cm.' },
      { enunciado: 'De um ponto externo P, traçam-se as tangentes PA e PB a uma circunferência de centro O e raio <strong>r = 6 cm</strong>. Se o ângulo <strong>∠APB = 60°</strong>, quanto mede o segmento <strong>PO</strong>?', opcoes: ['6 cm', '12 cm', '9 cm', '6√2 cm'], correta: 1, explicacao: 'PO é bissetriz de ∠APB, então ∠APO = 30°. No triângulo retângulo OAP (reto em A), o cateto oposto a 30° é metade da hipotenusa: OA = PO ÷ 2 ⇒ 6 = PO ÷ 2 ⇒ PO = 12 cm.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-st2');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-st2-d'), val = document.getElementById('val-st2-d');
    var elRes = document.getElementById('st2-res'), camada = document.getElementById('camada-st2-dinamica');
    function desenhar() {
      var d = parseInt(rng.value, 10), r = 5, t = Math.sqrt(d * d - r * r);
      val.textContent = d + ' cm';
      var fmt = Number.isInteger(t) ? String(t) : t.toFixed(2).replace('.', ',');
      elRes.innerHTML = 'PA = PB = √(' + d + '² − 5²) = <strong>' + fmt + ' cm</strong>';
      var ox = 135, oy = 140, R = 64, px = ox + (d / 15) * 230, py = oy;
      var ang = Math.acos(R / (px - ox));
      var ax = ox + R * Math.cos(ang), ay = oy - R * Math.sin(ang);
      var bx = ox + R * Math.cos(ang), by = oy + R * Math.sin(ang);
      var h = '<circle cx="' + ox + '" cy="' + oy + '" r="' + R + '" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>';
      h += '<line x1="' + px.toFixed(1) + '" y1="' + py + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="#16a34a" stroke-width="3"/>';
      h += '<line x1="' + px.toFixed(1) + '" y1="' + py + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#16a34a" stroke-width="3"/>';
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + px.toFixed(1) + '" y2="' + py + '" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>';
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="#7c3aed" stroke-width="2"/>';
      h += '<circle cx="' + px.toFixed(1) + '" cy="' + py + '" r="5.5" fill="#dc2626"/><text x="' + (px + 10).toFixed(1) + '" y="' + (py + 4) + '" font-size="13" font-weight="800" fill="#dc2626">P</text>';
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
            idAtividade: 'lab-8ef-l08-mod-162', titulo: 'Desafio: Segmentos Tangentes', banco: BANCO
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
