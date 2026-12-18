/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Complementares/Suplementares, Paralelas e Base 60
   Modos: compsup • paralelas • base60 (Livro 4 • Geometria Cap. 4)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é o <strong>complemento</strong> de um ângulo de <strong>34°</strong>?', opcoes: ['56°', '146°', '66°', '46°'], correta: 0, explicacao: '90° − 34° = 56°.' },
      { enunciado: 'Qual é o <strong>suplemento</strong> de um ângulo de <strong>115°</strong>?', opcoes: ['65°', '75°', '25°', '55°'], correta: 0, explicacao: '180° − 115° = 65°.' },
      { enunciado: 'Em duas retas paralelas cortadas por uma transversal, ângulos <strong>alternos internos</strong> são:', opcoes: ['Congruentes (iguais)', 'Complementares', 'Sempre retos', 'Nulos'], correta: 0, explicacao: 'Alternos internos em paralelas têm a mesma medida.' },
      { enunciado: 'Na base 60 (sexagesimal), <strong>1°</strong> equivale a quantos minutos de arco?', opcoes: ['60\'', '100\'', '360\'', '30\''], correta: 0, explicacao: '1° = 60\' e 1\' = 60".' }
    ],
    nivel2: [
      { enunciado: 'Em paralelas cortadas por transversal, dois ângulos <strong>colaterais internos</strong> somam:', opcoes: ['180° (suplementares)', '90°', '360°', 'São sempre iguais'], correta: 0, explicacao: 'Colaterais internos são suplementares: α + β = 180°.' },
      { enunciado: 'Converta <strong>2,5°</strong> para graus e minutos:', opcoes: ['2° 30\'', '2° 50\'', '2° 05\'', '2° 15\''], correta: 0, explicacao: '0,5 · 60\' = 30\' ⇒ 2° 30\'.' },
      { enunciado: 'Dois ângulos alternos internos medem <strong>3x − 10°</strong> e <strong>x + 40°</strong>. Quanto vale x?', opcoes: ['25°', '15°', '30°', '50°'], correta: 0, explicacao: '3x − 10 = x + 40 ⇒ 2x = 50 ⇒ x = 25°.' },
      { enunciado: 'Qual é o complemento de <strong>40° 25\'</strong>?', opcoes: ['49° 35\'', '50° 35\'', '49° 75\'', '139° 35\''], correta: 0, explicacao: '89° 60\' − 40° 25\' = 49° 35\'.' }
    ],
    nivel3: [
      { enunciado: 'Converta <strong>145\'</strong> para graus e minutos:', opcoes: ['2° 25\'', '1° 45\'', '2° 45\'', '2° 15\''], correta: 0, explicacao: '145 = 2 · 60 + 25 ⇒ 2° 25\'.' },
      { enunciado: 'A medida de um ângulo é o <strong>triplo</strong> do seu complemento. Quanto mede esse ângulo?', opcoes: ['67,5°', '60°', '72°', '45°'], correta: 0, explicacao: 'x = 3(90−x) ⇒ 4x = 270 ⇒ x = 67,5°.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'paralelas';
    var rngA = document.getElementById('rng-g4-a');
    var valA = document.getElementById('val-g4-a');
    var elTel1 = document.getElementById('tel-1'), elTel2 = document.getElementById('tel-2'), elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      valA.textContent = a + '°';
      var h = '';

      if (modo === 'compsup') {
        var comp = Math.max(0, 90 - a), sup = 180 - a;
        elTel1.innerHTML = '<strong>Ângulo α =</strong> ' + a + '°';
        elTel2.innerHTML = '<strong>Complemento (90° − α):</strong> ' + (a <= 90 ? (comp + '°') : 'Não existe (α > 90°)');
        elTel3.innerHTML = '<strong>Suplemento (180° − α):</strong> <strong style="color:#7c3aed;">' + sup + '°</strong>';

        var ox = 220, oy = 225, R = 140, rad = a * Math.PI / 180;
        h += '<line x1="60" y1="' + oy + '" x2="380" y2="' + oy + '" stroke="#0f172a" stroke-width="2.6"/>';
        h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="75" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 3"/>';
        h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + R * Math.cos(rad)) + '" y2="' + (oy - R * Math.sin(rad)) + '" stroke="#2563eb" stroke-width="3"/>';
        h += '<text x="' + (ox + 72) + '" y="' + (oy - 22) + '" font-size="14" font-weight="800" fill="#1d4ed8">α = ' + a + '°</text>';
        h += '<text x="' + (ox - 110) + '" y="' + (oy - 22) + '" font-size="14" font-weight="800" fill="#7c3aed">180°−α = ' + sup + '°</text>';
      } else if (modo === 'base60') {
        var mins = a * 60, segs = a * 3600;
        var dec = (a + 0.5);
        elTel1.innerHTML = '<strong>Em minutos:</strong> ' + a + '° = <strong style="color:#2563eb;">' + mins.toLocaleString('pt-BR') + '\'</strong>';
        elTel2.innerHTML = '<strong>Em segundos:</strong> ' + a + '° = <strong style="color:#7c3aed;">' + segs.toLocaleString('pt-BR') + '"</strong>';
        elTel3.innerHTML = '<strong>Exemplo decimal:</strong> ' + dec.toFixed(1).replace('.', ',') + '° = ' + a + '° 30\'';

        h += '<rect x="34" y="34" width="372" height="62" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
        h += '<text x="220" y="72" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">' + a + '°  =  ' + mins.toLocaleString('pt-BR') + '\'  =  ' + segs.toLocaleString('pt-BR') + '"</text>';
        h += '<rect x="34" y="122" width="372" height="122" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="156" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">SISTEMA SEXAGESIMAL (BASE 60)</text>';
        h += '<text x="220" y="190" text-anchor="middle" font-size="16" font-weight="800" fill="#16a34a">1° = 60\'   •   1\' = 60"   •   1° = 3 600"</text>';
        h += '<text x="220" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">Para descer: ×60  |  Para subir: ÷60</text>';
      } else {
        // Paralelas r // s cortadas por transversal t
        var sup2 = 180 - a;
        var rad2 = a * Math.PI / 180;
        var dx = 115 / Math.tan(rad2);
        h += '<line x1="36" y1="95" x2="404" y2="95" stroke="#0f172a" stroke-width="2.6"/>';
        h += '<line x1="36" y1="205" x2="404" y2="205" stroke="#0f172a" stroke-width="2.6"/>';
        h += '<line x1="' + (220 - dx) + '" y1="265" x2="' + (220 + dx) + '" y2="35" stroke="#2563eb" stroke-width="2.6"/>';
        h += '<text x="46" y="88" font-size="12" font-weight="800" fill="#0f172a">r</text>';
        h += '<text x="46" y="198" font-size="12" font-weight="800" fill="#0f172a">s (r // s)</text>';
        h += '<text x="256" y="88" font-size="13" font-weight="800" fill="#16a34a">' + a + '°</text>';
        h += '<text x="172" y="114" font-size="13" font-weight="800" fill="#16a34a">' + a + '°</text>';
        h += '<text x="218" y="198" font-size="13" font-weight="800" fill="#16a34a">' + a + '°</text>';
        h += '<text x="148" y="198" font-size="12.5" font-weight="700" fill="#7c3aed">' + sup2 + '°</text>';

        elTel1.innerHTML = '<strong>Ângulos correspondentes &amp; alternos (verdes):</strong> todos medem <strong style="color:#16a34a;">' + a + '°</strong>';
        elTel2.innerHTML = '<strong>Colaterais internos (suplementares):</strong> ' + a + '° + ' + sup2 + '° = 180°';
        elTel3.innerHTML = '<strong>Propriedade:</strong> Em r // s, existem apenas 2 medidas distintas (α e 180° − α).';
      }
      camada.innerHTML = h;
    }

    rngA.addEventListener('input', desenhar);
    desenhar();
    document.querySelectorAll('.btn-lab-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-lab-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        document.getElementById('painel-lab-explorar').style.display = m === 'explorar' ? '' : 'none';
        document.getElementById('painel-lab-desafio').style.display = m === 'desafio' ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-geo-paralelas-' + modo, titulo: 'Desafio: Ângulos, Paralelas e Base 60', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
