/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Complementares/Suplementares, Paralelas e Base 60
   Modos: compsup • paralelas • base60 (Livro 4 • Geometria Cap. 4)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  var BANCOS_POR_MODO = {
    compsup: {
      nivel1: [
        { enunciado: 'Qual é o <strong>complemento</strong> de um ângulo de <strong>34°</strong>?', opcoes: ['56°', '146°', '66°', '46°'], correta: 0, explicacao: 'Ângulos complementares somam 90°: 90° − 34° = 56°.' },
        { enunciado: 'Qual é o <strong>suplemento</strong> de um ângulo de <strong>115°</strong>?', opcoes: ['65°', '75°', '25°', '55°'], correta: 0, explicacao: 'Ângulos suplementares somam 180°: 180° − 115° = 65°.' },
        { enunciado: 'Dois ângulos são <strong>complementares</strong> quando a soma de suas medidas é igual a:', opcoes: ['90°', '180°', '360°', '45°'], correta: 0, explicacao: 'Por definição, α e β são complementares quando α + β = 90° (um ângulo reto).' },
        { enunciado: 'Qual é o <strong>complemento</strong> de um ângulo de <strong>68°</strong>?', opcoes: ['22°', '32°', '112°', '28°'], correta: 0, explicacao: '90° − 68° = 22°.' },
        { enunciado: 'Qual é o <strong>suplemento</strong> de um ângulo reto (<strong>90°</strong>)?', opcoes: ['90°', '0°', '180°', '45°'], correta: 0, explicacao: '180° − 90° = 90°.' }
      ],
      nivel2: [
        { enunciado: 'Qual é o <strong>suplemento do complemento</strong> de um ângulo de <strong>40°</strong>?', opcoes: ['130°', '50°', '140°', '40°'], correta: 0, explicacao: 'Complemento de 40°: 90° − 40° = 50°. Suplemento de 50°: 180° − 50° = 130°.' },
        { enunciado: 'Dois ângulos suplementares medem <strong>2x + 10°</strong> e <strong>x + 20°</strong>. Quanto vale <strong>x</strong>?', opcoes: ['50°', '40°', '60°', '30°'], correta: 0, explicacao: 'Somando igual a 180°: (2x + 10°) + (x + 20°) = 180° ⇒ 3x + 30° = 180° ⇒ 3x = 150° ⇒ x = 50°.' },
        { enunciado: 'Dois ângulos complementares medem <strong>x</strong> e <strong>x + 18°</strong>. Qual é a medida do <strong>menor</strong> deles?', opcoes: ['36°', '54°', '45°', '27°'], correta: 0, explicacao: 'x + (x + 18°) = 90° ⇒ 2x = 72° ⇒ x = 36° (o outro mede 54°).' },
        { enunciado: 'Qual é o <strong>complemento</strong> de <strong>40° 25\'</strong>?', opcoes: ['49° 35\'', '50° 35\'', '49° 75\'', '139° 35\''], correta: 0, explicacao: 'Reescrevendo 90° = 89° 60\': 89° 60\' − 40° 25\' = 49° 35\'.' },
        { enunciado: 'Qual é a soma do <strong>complemento de 17°</strong> com o <strong>suplemento de 125°</strong>?', opcoes: ['128°', '118°', '138°', '108°'], correta: 0, explicacao: 'Complemento de 17° = 73°; suplemento de 125° = 55°; soma: 73° + 55° = 128°.' }
      ],
      nivel3: [
        { enunciado: 'A medida de um ângulo é o <strong>triplo</strong> do seu complemento. Quanto mede esse ângulo?', opcoes: ['67,5°', '60°', '72°', '45°'], correta: 0, explicacao: 'x = 3(90° − x) ⇒ x = 270° − 3x ⇒ 4x = 270° ⇒ x = 67,5°.' },
        { enunciado: 'Um ângulo excede em <strong>24°</strong> o dobro do seu complemento. Quanto mede esse ângulo?', opcoes: ['68°', '56°', '72°', '64°'], correta: 0, explicacao: 'x = 2(90° − x) + 24° ⇒ x = 180° − 2x + 24° ⇒ 3x = 204° ⇒ x = 68°.' },
        { enunciado: 'A diferença entre o <strong>suplemento</strong> e o <strong>complemento</strong> de qualquer ângulo agudo é sempre igual a:', opcoes: ['90°', '180°', '45°', 'Depende do ângulo'], correta: 0, explicacao: '(180° − x) − (90° − x) = 180° − x − 90° + x = 90°, independentemente de x.' },
        { enunciado: 'Um ângulo mede a <strong>quinta parte</strong> do seu suplemento. Qual é a medida desse ângulo?', opcoes: ['30°', '36°', '150°', '45°'], correta: 0, explicacao: 'x = (180° − x) ÷ 5 ⇒ 5x = 180° − x ⇒ 6x = 180° ⇒ x = 30°.' }
      ]
    },
    paralelas: {
      nivel1: [
        { enunciado: 'Em duas retas paralelas cortadas por uma transversal, ângulos <strong>alternos internos</strong> são:', opcoes: ['Congruentes (iguais)', 'Complementares', 'Sempre retos', 'Nulos'], correta: 0, explicacao: 'Ângulos alternos internos em retas paralelas têm sempre a mesma medida.' },
        { enunciado: 'Em paralelas cortadas por transversal, dois ângulos <strong>colaterais internos</strong> somam:', opcoes: ['180° (suplementares)', '90°', '360°', 'São sempre iguais'], correta: 0, explicacao: 'Colaterais internos ficam do mesmo lado da transversal e são suplementares: α + β = 180°.' },
        { enunciado: 'Em duas retas paralelas cortadas por uma transversal, se um ângulo agudo mede <strong>62°</strong>, qual é a medida de seu <strong>correspondente</strong>?', opcoes: ['62°', '118°', '28°', '124°'], correta: 0, explicacao: 'Ângulos correspondentes em retas paralelas são congruentes, logo ambos medem 62°.' },
        { enunciado: 'Em duas retas paralelas cortadas por uma transversal, ângulos <strong>opostos pelo vértice</strong> são sempre:', opcoes: ['Congruentes (iguais)', 'Suplementares', 'Complementares', 'Diferentes entre si'], correta: 0, explicacao: 'Ângulos opostos pelo vértice possuem sempre a mesma medida.' },
        { enunciado: 'Quando uma transversal corta duas paralelas e forma um ângulo de <strong>130°</strong>, quanto mede o ângulo <strong>adjacente suplementar</strong> a ele?', opcoes: ['50°', '130°', '40°', '60°'], correta: 0, explicacao: 'Ângulos adjacentes suplementares somam 180°: 180° − 130° = 50°.' }
      ],
      nivel2: [
        { enunciado: 'Dois ângulos alternos internos medem <strong>3x − 10°</strong> e <strong>x + 40°</strong>. Quanto vale x?', opcoes: ['25°', '15°', '30°', '50°'], correta: 0, explicacao: 'Alternos internos são iguais: 3x − 10° = x + 40° ⇒ 2x = 50° ⇒ x = 25°.' },
        { enunciado: 'Em retas paralelas cortadas por transversal, dois ângulos <strong>colaterais internos</strong> medem <strong>2x + 20°</strong> e <strong>x + 10°</strong>. Quanto vale <strong>x</strong>?', opcoes: ['50°', '40°', '60°', '30°'], correta: 0, explicacao: 'Colaterais internos somam 180°: (2x + 20°) + (x + 10°) = 180° ⇒ 3x + 30° = 180° ⇒ 3x = 150° ⇒ x = 50°.' },
        { enunciado: 'Em paralelas cortadas por uma transversal, dois ângulos <strong>correspondentes</strong> medem <strong>5x − 15°</strong> e <strong>3x + 25°</strong>. Quanto mede cada um deles?', opcoes: ['85°', '20°', '95°', '75°'], correta: 0, explicacao: '5x − 15° = 3x + 25° ⇒ 2x = 40° ⇒ x = 20°. Substituindo: 5·20° − 15° = 85°.' },
        { enunciado: 'Em paralelas cortadas por uma transversal, dois ângulos <strong>alternos externos</strong> medem <strong>4x</strong> e <strong>2x + 36°</strong>. Quanto vale <strong>x</strong>?', opcoes: ['18°', '24°', '36°', '12°'], correta: 0, explicacao: 'Alternos externos são congruentes: 4x = 2x + 36° ⇒ 2x = 36° ⇒ x = 18°.' },
        { enunciado: 'Em paralelas cortadas por transversal, um ângulo agudo mede <strong>48°</strong>. Qual é a medida de cada um dos <strong>quatro ângulos obtusos</strong> formados?', opcoes: ['132°', '42°', '142°', '122°'], correta: 0, explicacao: 'Em paralelas existem apenas duas medidas distintas e suplementares: 180° − 48° = 132°.' }
      ],
      nivel3: [
        { enunciado: 'Em duas retas paralelas cortadas por uma transversal, dois ângulos <strong>colaterais externos</strong> medem <strong>3x + 15°</strong> e <strong>2x − 10°</strong>. Qual é a medida do <strong>maior</strong> desses ângulos?', opcoes: ['120°', '35°', '60°', '105°'], correta: 0, explicacao: 'Colaterais externos somam 180°: 5x + 5° = 180° ⇒ x = 35°. Os ângulos medem 3·35° + 15° = 120° e 2·35° − 10° = 60°.' },
        { enunciado: 'Entre duas retas paralelas, uma linha quebrada forma um vértice voltado para a direita, com ângulos agudos de <strong>38°</strong> na reta superior e <strong>47°</strong> na inferior voltados para a esquerda. Quanto mede o ângulo nesse vértice?', opcoes: ['85°', '95°', '75°', '9°'], correta: 0, explicacao: 'Traçando uma paralela auxiliar pelo vértice, dividimos o ângulo em dois alternos internos: 38° + 47° = 85°.' },
        { enunciado: 'Em paralelas cortadas por transversal, um ângulo <strong>colateral interno</strong> mede o <strong>quádruplo</strong> do outro. Qual é a medida do <strong>menor</strong> ângulo?', opcoes: ['36°', '144°', '45°', '30°'], correta: 0, explicacao: 'Colaterais internos somam 180°: x + 4x = 180° ⇒ 5x = 180° ⇒ x = 36°.' },
        { enunciado: 'Em duas paralelas cortadas por uma transversal, dois ângulos <strong>alternos internos</strong> medem <strong>6x − 40°</strong> e <strong>2x + 28°</strong>. Qual é a medida do <strong>suplemento</strong> de cada um desses ângulos?', opcoes: ['118°', '62°', '17°', '128°'], correta: 0, explicacao: '6x − 40° = 2x + 28° ⇒ 4x = 68° ⇒ x = 17°. Cada ângulo mede 2·17° + 28° = 62°; seu suplemento é 180° − 62° = 118°.' }
      ]
    },
    base60: {
      nivel1: [
        { enunciado: 'Na base 60 (sexagesimal), <strong>1°</strong> equivale a quantos minutos de arco?', opcoes: ['60\'', '100\'', '360\'', '30\''], correta: 0, explicacao: 'No sistema sexagesimal, 1° = 60\' e 1\' = 60".' },
        { enunciado: 'Na base 60 (sexagesimal), <strong>1\'</strong> equivale a quantos segundos de arco?', opcoes: ['60"', '100"', '360"', '3 600"'], correta: 0, explicacao: 'Cada minuto de arco é dividido em 60 segundos de arco: 1\' = 60".' },
        { enunciado: 'Quantos <strong>segundos</strong> de arco equivalem a <strong>1°</strong>?', opcoes: ['3 600"', '60"', '600"', '120"'], correta: 0, explicacao: '1° = 60\' e cada minuto tem 60": 60 · 60 = 3 600".' },
        { enunciado: 'Converta <strong>3°</strong> para minutos de arco:', opcoes: ['180\'', '300\'', '90\'', '120\''], correta: 0, explicacao: 'Para passar de graus para minutos, multiplicamos por 60: 3 · 60\' = 180\'.' },
        { enunciado: 'Converta <strong>120\'</strong> para graus:', opcoes: ['2°', '1,2°', '3°', '20°'], correta: 0, explicacao: 'Para passar de minutos para graus, dividimos por 60: 120 ÷ 60 = 2°.' }
      ],
      nivel2: [
        { enunciado: 'Converta <strong>2,5°</strong> para graus e minutos:', opcoes: ['2° 30\'', '2° 50\'', '2° 05\'', '2° 15\''], correta: 0, explicacao: 'A parte decimal vale 0,5°: 0,5 · 60\' = 30\' ⇒ 2° 30\'.' },
        { enunciado: 'Converta <strong>145\'</strong> para graus e minutos:', opcoes: ['2° 25\'', '1° 45\'', '2° 45\'', '2° 15\''], correta: 0, explicacao: 'Dividindo 145 por 60: quociente 2 e resto 25 ⇒ 2° 25\'.' },
        { enunciado: 'Converta <strong>1° 15\'</strong> inteiramente para <strong>minutos</strong>:', opcoes: ['75\'', '115\'', '65\'', '90\''], correta: 0, explicacao: '1° = 60\'. Somando os 15\': 60\' + 15\' = 75\'.' },
        { enunciado: 'Converta <strong>4,25°</strong> para graus e minutos:', opcoes: ['4° 15\'', '4° 25\'', '4° 05\'', '4° 30\''], correta: 0, explicacao: '0,25 · 60\' = 15\' ⇒ 4° 15\'.' },
        { enunciado: 'Converta <strong>200"</strong> para minutos e segundos:', opcoes: ['3\' 20"', '2\' 00"', '3\' 40"', '4\' 20"'], correta: 0, explicacao: 'Dividindo 200 por 60: quociente 3 e resto 20 (3 · 60 + 20 = 200) ⇒ 3\' 20".' }
      ],
      nivel3: [
        { enunciado: 'Qual é o <strong>suplemento</strong> de <strong>63° 24\' 18"</strong>?', opcoes: ['116° 35\' 42"', '117° 35\' 42"', '116° 36\' 42"', '26° 35\' 42"'], correta: 0, explicacao: 'Reescrevemos 180° = 179° 59\' 60". Subtraindo 63° 24\' 18" obtemos 116° 35\' 42".' },
        { enunciado: 'Converta <strong>3 725"</strong> para graus, minutos e segundos:', opcoes: ['1° 02\' 05"', '1° 20\' 05"', '1° 02\' 25"', '1° 12\' 05"'], correta: 0, explicacao: '3 725" = 3 600" + 125" = 1° + (2 · 60" + 5") = 1° 02\' 05".' },
        { enunciado: 'Expresse <strong>2° 12\'</strong> na forma <strong>decimal</strong> em graus:', opcoes: ['2,2°', '2,12°', '2,25°', '2,5°'], correta: 0, explicacao: 'Convertendo os minutos para graus: 12 ÷ 60 = 0,2°. Logo 2° + 0,2° = 2,2°.' },
        { enunciado: 'Calcule a diferença <strong>90° − 37° 42\' 15"</strong>:', opcoes: ['52° 17\' 45"', '53° 17\' 45"', '52° 18\' 45"', '52° 27\' 45"'], correta: 0, explicacao: 'Reescrevemos 90° = 89° 59\' 60". Subtraindo 37° 42\' 15": 89−37=52°, 59−42=17\', 60−15=45" ⇒ 52° 17\' 45".' }
      ]
    }
  };

  var TITULOS_POR_MODO = {
    compsup: 'Desafio: Ângulos Complementares e Suplementares',
    paralelas: 'Desafio: Retas Paralelas e Transversal',
    base60: 'Desafio: Base 60 (Graus, Minutos e Segundos)'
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
          var bancoAtivo = BANCOS_POR_MODO[modo] || BANCOS_POR_MODO['paralelas'];
          var tituloAtivo = TITULOS_POR_MODO[modo] || TITULOS_POR_MODO['paralelas'];
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-geo-paralelas-' + modo, titulo: tituloAtivo, banco: bancoAtivo });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
