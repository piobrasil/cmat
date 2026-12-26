/* =========================================================================
   CMAT 8º Ano — Laboratório: Construções Geométricas (Mód. 131)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Para traçar a mediatriz de AB com compasso, a abertura deve ser:', opcoes: ['Maior que a metade de AB', 'Menor que a metade de AB', 'Qualquer valor', 'Igual a zero'], correta: 0, explicacao: 'Sem abertura > AB/2, os dois arcos não se cruzam!' },
      { enunciado: 'A mediatriz de um segmento AB passa pelo ponto médio formando:', opcoes: ['90°', '45°', '60°', '180°'], correta: 0, explicacao: 'Mediatriz é sempre perpendicular ao segmento no ponto médio.' },
      { enunciado: 'Na construção geométrica com régua não graduada e compasso, o instrumento usado para traçar arcos e transportar medidas é o:', opcoes: ['Esquadro', 'Compasso', 'Transferidor', 'Escalímetro'], correta: 1, explicacao: 'O compasso permite traçar circunferências/arcos e copiar comprimentos.' },
      { enunciado: 'A construção da <strong>bissetriz</strong> de um ângulo AÔB divide esse ângulo em:', opcoes: ['Três partes iguais', 'Dois ângulos retos', 'Dois ângulos congruentes', 'Dois ângulos suplementares'], correta: 2, explicacao: 'A bissetriz é a semirreta que separa o ângulo em duas partes de mesma medida.' },
      { enunciado: 'Na construção da mediatriz de um segmento AB de <strong>10 cm</strong>, qual abertura abaixo serve para o compasso?', opcoes: ['2 cm', '4 cm', '5 cm', '7 cm'], correta: 3, explicacao: 'A abertura deve ser estritamente maior que metade de 10 cm (isto é, maior que 5 cm).' }
    ],
    nivel2: [
      { enunciado: 'Quantas mediatrizes precisamos traçar no mínimo para achar o circuncentro?', opcoes: ['2 mediatrizes', '1 mediatriz', '4 mediatrizes', '5 mediatrizes'], correta: 0, explicacao: 'A interseção de 2 já determina o circuncentro O.' },
      { enunciado: 'Todo ponto pertencente à <strong>bissetriz</strong> de um ângulo está à mesma distância:', opcoes: ['Dos dois lados do ângulo', 'Apenas do vértice', 'De um único lado', 'Da origem do plano'], correta: 0, explicacao: 'A bissetriz é o lugar geométrico dos pontos equidistantes dos lados do ângulo.' },
      { enunciado: 'Para construir um ângulo de <strong>60°</strong> com régua e compasso a partir de um segmento AB, qual triângulo podemos traçar?', opcoes: ['Retângulo isósceles', 'Equilátero', 'Obtusângulo', 'Escaleno qualquer'], correta: 1, explicacao: 'Arcos de raio AB centrados em A e B formam um triângulo equilátero, cujos ângulos medem 60°.' },
      { enunciado: 'Construindo a bissetriz de um ângulo de <strong>60°</strong> obtido com compasso, obtemos um ângulo de:', opcoes: ['15°', '45°', '30°', '20°'], correta: 2, explicacao: 'A bissetriz divide 60° ao meio: 60° ÷ 2 = 30°.' },
      { enunciado: 'Para encontrar o centro da circunferência <strong>inscrita</strong> em um triângulo usando régua e compasso, construímos ao menos duas:', opcoes: ['Mediatrizes', 'Alturas', 'Medianas', 'Bissetrizes internas'], correta: 3, explicacao: 'A interseção de duas bissetrizes internas determina o incentro.' }
    ],
    nivel3: [
      { enunciado: 'Todo ponto pertencente à mediatriz de AB tem a mesma distância de:', opcoes: ['A e B', 'Apenas A', 'Apenas B', 'Da origem'], correta: 0, explicacao: 'PA = PB para qualquer ponto P na mediatriz.' },
      { enunciado: 'Na mediatriz de um segmento AB, marca-se um ponto P tal que <strong>PA = 3x + 5</strong> e <strong>PB = 5x − 7</strong>. Qual é o comprimento de <strong>PA</strong>?', opcoes: ['23', '6', '18', '17'], correta: 0, explicacao: 'PA = PB ⇒ 3x + 5 = 5x − 7 ⇒ 2x = 12 ⇒ x = 6 ⇒ PA = 3 · 6 + 5 = 23.' },
      { enunciado: 'Construindo um ângulo de <strong>60°</strong> com régua e compasso e traçando <strong>duas bissetrizes sucessivas</strong> sobre uma de suas partes, qual ângulo é obtido?', opcoes: ['20°', '15°', '30°', '7,5°'], correta: 1, explicacao: '60° ÷ 2 = 30° e, na segunda bissetriz, 30° ÷ 2 = 15°.' },
      { enunciado: 'Um ponto P pertence à bissetriz de um ângulo AÔB. Suas distâncias aos lados OA e OB medem <strong>2x + 7</strong> e <strong>5x − 8</strong>, respectivamente. Qual é a distância de P a cada lado?', opcoes: ['5', '12', '17', '22'], correta: 2, explicacao: 'Pontos da bissetriz equidistam dos lados: 2x + 7 = 5x − 8 ⇒ 3x = 15 ⇒ x = 5 ⇒ distância = 2 · 5 + 7 = 17.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-cg2');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-cg2-e'), val = document.getElementById('val-cg2-e');
    var elRes = document.getElementById('cg2-res'), camada = document.getElementById('camada-cg2-dinamica');
    var tools = window.CMAT_DEMO && window.CMAT_DEMO.tools;
    var gTools = tools ? tools.camada(svg, 'cmat-tools-cg2') : null;
    var toggleTools = tools ? tools.criarToggle(document.getElementById('painel-lab-explorar'), desenhar, {
      titulo: 'Régua e compasso',
      dicaInativo: 'Dica: ative para apoiar o compasso e a régua em cada etapa da mediatriz!'
    }) : null;
    function desenhar() {
      var e = parseInt(rng.value, 10);
      val.textContent = 'Etapa ' + e + ' / 3';
      var h = '<line x1="120" y1="142" x2="320" y2="142" stroke="#0f172a" stroke-width="3"/>';
      h += '<circle cx="120" cy="142" r="5" fill="#1e40af"/><text x="106" y="146" font-size="13" font-weight="800" fill="#1e40af">A</text>';
      h += '<circle cx="320" cy="142" r="5" fill="#1e40af"/><text x="330" y="146" font-size="13" font-weight="800" fill="#1e40af">B</text>';
      if (e >= 1) {
        h += '<circle cx="120" cy="142" r="130" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="5 4"/>';
        elRes.textContent = 'Etapa 1: Ponta seca em A com abertura > AB/2; trace o arco.';
      }
      if (e >= 2) {
        h += '<circle cx="320" cy="142" r="130" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 4"/>';
        h += '<circle cx="220" cy="59" r="5" fill="#dc2626"/><circle cx="220" cy="225" r="5" fill="#dc2626"/>';
        elRes.textContent = 'Etapa 2: Mesma abertura em B; marque os cruzamentos P e Q.';
      }
      if (e >= 3) {
        h += '<line x1="220" y1="26" x2="220" y2="254" stroke="#16a34a" stroke-width="3"/>';
        h += '<rect x="220" y="128" width="14" height="14" fill="none" stroke="#16a34a" stroke-width="2"/>';
        elRes.textContent = 'Etapa 3: Ligue P e Q — mediatriz pronta (90° no ponto médio M)!';
      }
      camada.innerHTML = h;

      if (gTools) {
        while (gTools.firstChild) gTools.removeChild(gTools.firstChild);
        if (toggleTools && toggleTools.isAtivo()) {
          if (e === 0) {
            tools.regua(gTools, 120, 142, 320, 142, { side: 1, margin: 16, graduada: true, tickStep: 12, width: 20, label: 'régua', opacity: 0.88 });
            tools.lapis(gTools, 320, 142, { cor: '#0f172a', angleDeg: -42, opacity: 0.92 });
          } else if (e === 1) {
            var tc1 = tools.arcTip(120, 142, 130, 40);
            tools.compasso(gTools, 120, 142, tc1[0], tc1[1], { cor: '#2563eb', legLen: 92, opacity: 0.94 });
          } else if (e === 2) {
            tools.compasso(gTools, 320, 142, 220, 59, { cor: '#7c3aed', legLen: 92, opacity: 0.94 });
          } else {
            tools.regua(gTools, 220, 254, 220, 26, { side: -1, margin: 8, graduada: false, width: 20, label: 'régua', opacity: 0.84 });
            tools.lapis(gTools, 220, 44, { cor: '#16a34a', angleDeg: -32, opacity: 0.92 });
          }
        }
      }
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
            idAtividade: 'lab-8ef-l07-mod-131', titulo: 'Desafio: Construções Geométricas', banco: BANCO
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
