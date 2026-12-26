/* =========================================================================
   CMAT 8º Ano — Laboratório: Tabelas, Gráficos e Setores (Mód. 134–136)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Em um gráfico de setores, <strong>25%</strong> corresponde a um ângulo central de:', opcoes: ['90°', '25°', '45°', '180°'], correta: 0, explicacao: '0,25 · 360° = 90°.' },
      { enunciado: 'Em 40 alunos, 10 escolheram Basquete. Qual é a frequência relativa?', opcoes: ['25%', '10%', '40%', '20%'], correta: 0, explicacao: '10 / 40 = 0,25 = 25%.' },
      { enunciado: 'Em um gráfico de setores, um ângulo central de <strong>180°</strong> representa qual porcentagem?', opcoes: ['50%', '25%', '100%', '75%'], correta: 0, explicacao: '180° ÷ 360° = 0,5 = 50% (metade do círculo).' },
      { enunciado: 'Qual tipo de gráfico é mais indicado para mostrar a <strong>proporção das partes em relação ao todo</strong>?', opcoes: ['Gráfico de setores (pizza)', 'Gráfico de linhas', 'Histograma de temperaturas', 'Reta numérica'], correta: 0, explicacao: 'O gráfico de setores destaca claramente a fração/porcentagem de cada categoria no total de 100%.' },
      { enunciado: 'Uma pesquisa ouviu <strong>50 alunos</strong>, e 15 preferem Vôlei. Qual é a frequência relativa dessa resposta?', opcoes: ['30%', '15%', '25%', '35%'], correta: 0, explicacao: '15 ÷ 50 = 0,30 = 30%.' }
    ],
    nivel2: [
      { enunciado: 'Um setor de <strong>108°</strong> no gráfico de pizza representa qual porcentagem?', opcoes: ['30%', '25%', '36%', '20%'], correta: 0, explicacao: '108° ÷ 3,6° = 30%.' },
      { enunciado: 'Em uma pesquisa com <strong>200 pessoas</strong>, a categoria A corresponde a <strong>35%</strong>. Quantas pessoas escolheram A?', opcoes: ['70 pessoas', '35 pessoas', '65 pessoas', '80 pessoas'], correta: 0, explicacao: '35% de 200 = 0,35 · 200 = 70 pessoas.' },
      { enunciado: 'Um setor circular tem ângulo central de <strong>54°</strong>. Que porcentagem do total ele representa?', opcoes: ['15%', '12%', '18%', '20%'], correta: 0, explicacao: '54° ÷ 3,6° = 15% (pois 54 ÷ 360 = 0,15).' },
      { enunciado: 'Para representar <strong>45%</strong> em um gráfico de setores, qual deve ser o ângulo central?', opcoes: ['162°', '145°', '180°', '135°'], correta: 0, explicacao: '45 · 3,6° = 162° (ou 0,45 · 360° = 162°).' },
      { enunciado: 'Em uma tabela de frequências com total de <strong>80 respostas</strong>, a categoria X aparece <strong>20 vezes</strong>. Qual é o seu ângulo no gráfico de setores?', opcoes: ['90°', '72°', '45°', '120°'], correta: 0, explicacao: '20 ÷ 80 = 0,25 = 25% ⇒ 0,25 · 360° = 90°.' }
    ],
    nivel3: [
      { enunciado: 'Cada <strong>1%</strong> em um gráfico de setores equivale exatamente a:', opcoes: ['3,6°', '1°', '10°', '36°'], correta: 0, explicacao: '360° ÷ 100 = 3,6°.' },
      { enunciado: 'Em um gráfico de setores, três categorias A, B e C ocupam <strong>40%</strong>, <strong>126°</strong> e o restante. Qual é o ângulo central da categoria <strong>C</strong>?', opcoes: ['90°', '72°', '108°', '54°'], correta: 0, explicacao: 'A = 0,40 · 360° = 144°. Somando A + B = 144° + 126° = 270°. Logo C = 360° − 270° = 90° (25%).' },
      { enunciado: 'Em uma pesquisa com <strong>120 estudantes</strong>, 30 escolheram Natação, 45 Futebol e o restante Corrida. Qual é o ângulo central do setor de <strong>Corrida</strong>?', opcoes: ['90°', '108°', '135°', '144°'], correta: 2, explicacao: 'Corrida = 120 − 30 − 45 = 45 estudantes. Fração = 45 ÷ 120 = 3/8 = 0,375. Ângulo = 0,375 · 360° = 135°.' },
      { enunciado: 'Em um gráfico de setores, o ângulo da categoria B é o <strong>dobro</strong> do ângulo da categoria A, e a categoria C corresponde a <strong>25%</strong>. Qual é a porcentagem da categoria <strong>A</strong>?', opcoes: ['20%', '25%', '30%', '50%'], correta: 1, explicacao: 'Restam 100% − 25% = 75% para A + B. Como B = 2A, temos A + 2A = 75% ⇒ 3A = 75% ⇒ A = 25% (e B = 50%).' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-tg');
    if (!svg) return;
    iniciado = true;
    var rA = document.getElementById('rng-tg-a'), rB = document.getElementById('rng-tg-b'), rC = document.getElementById('rng-tg-c');
    var vA = document.getElementById('val-tg-a'), vB = document.getElementById('val-tg-b'), vC = document.getElementById('val-tg-c');
    var elRes = document.getElementById('tg-res'), camada = document.getElementById('camada-tg-dinamica');
    function arcPath(cx, cy, r, a0, a1) {
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var large = (a1 - a0) > Math.PI ? 1 : 0;
      return 'M ' + cx + ' ' + cy + ' L ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z';
    }
    function desenhar() {
      var a = parseInt(rA.value, 10), b = parseInt(rB.value, 10), c = parseInt(rC.value, 10), tot = a + b + c;
      vA.textContent = a; vB.textContent = b; vC.textContent = c;
      var vals = [[a,'A','#3b82f6'],[b,'B','#10b981'],[c,'C','#8b5cf6']];
      var ang = -Math.PI / 2, h = '', txt = [];
      vals.forEach(function (v) {
        var frac = v[0] / tot, da = frac * 2 * Math.PI;
        h += '<path d="' + arcPath(160, 140, 96, ang, ang + da) + '" fill="' + v[2] + '" stroke="#fff" stroke-width="2"/>';
        txt.push(v[1] + ': ' + (frac * 100).toFixed(1).replace('.', ',') + '% (' + Math.round(frac * 360) + '°)');
        ang += da;
      });
      h += '<text x="345" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2563eb">' + txt[0] + '</text>';
      h += '<text x="345" y="138" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">' + txt[1] + '</text>';
      h += '<text x="345" y="180" text-anchor="middle" font-size="12.5" font-weight="800" fill="#7c3aed">' + txt[2] + '</text>';
      elRes.textContent = 'Total = ' + tot + ' votos • ' + txt.join(' | ');
      camada.innerHTML = h;
    }
    [rA, rB, rC].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l07-mod-134-136', titulo: 'Desafio: Tabelas e Setores', banco: BANCO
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
