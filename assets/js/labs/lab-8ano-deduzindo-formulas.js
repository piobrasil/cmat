/* =========================================================================
   CMAT 8º Ano — Laboratório: Deduzindo Fórmulas (Mód. 57–58)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Um serviço cobra R$ 10 fixos mais R$ 3 por hora (h). Qual é a fórmula do custo C?', opcoes: ['C = 10 + 3h', 'C = 10h + 3', 'C = 13h', 'C = 3h − 10'], correta: 0, explicacao: 'Parte fixa (10) + parte variável (3h).' },
      { enunciado: 'Na fórmula <strong>C = 10 + 3h</strong>, quanto se paga por <strong>h = 4 horas</strong>?', opcoes: ['R$ 22', 'R$ 17', 'R$ 43', 'R$ 12'], correta: 0, explicacao: 'C = 10 + 3 · 4 = 10 + 12 = 22.' },
      { enunciado: 'Qual é a fórmula do perímetro P de um retângulo de base b e altura h?', opcoes: ['P = 2b + 2h', 'P = b · h', 'P = b + h', 'P = b² + h²'], correta: 0, explicacao: 'Somamos os 4 lados: b + b + h + h = 2b + 2h.' },
      { enunciado: 'Um estacionamento cobra R$ 6 fixos mais R$ 4 por hora (t). Qual fórmula expressa o valor total V?', opcoes: ['V = 6t + 4', 'V = 6 + 4t', 'V = 10t', 'V = 4t − 6'], correta: 1, explicacao: 'Valor fixo (6) somado ao custo variável por hora (4t).' },
      { enunciado: 'Na fórmula do perímetro do quadrado <strong>P = 4L</strong>, quanto vale P quando <strong>L = 7,5 cm</strong>?', opcoes: ['15 cm', '28 cm', '30 cm', '56,25 cm'], correta: 2, explicacao: 'P = 4 · 7,5 = 30 cm.' }
    ],
    nivel2: [
      { enunciado: 'Uma gráfica cobra R$ 15 de arte + R$ 0,80 por folheto (x). Para <strong>50 folhetos</strong>, o total é:', opcoes: ['R$ 55,00', 'R$ 40,00', 'R$ 65,00', 'R$ 50,80'], correta: 0, explicacao: '15 + 0,80 · 50 = 15 + 40 = 55.' },
      { enunciado: 'Na fórmula <strong>V = 80 − 5t</strong>, após quantas horas t o volume V chega a <strong>30</strong>?', opcoes: ['t = 10', 't = 6', 't = 16', 't = 12'], correta: 0, explicacao: '80 − 5t = 30 ⇒ 5t = 50 ⇒ t = 10.' },
      { enunciado: 'Se a taxa fixa é F = 8 e o custo total para x = 6 unidades é 32, qual é o valor unitário c?', opcoes: ['c = 4', 'c = 5', 'c = 3', 'c = 6'], correta: 0, explicacao: '8 + 6c = 32 ⇒ 6c = 24 ⇒ c = 4.' },
      { enunciado: 'Na fórmula <strong>y = 3x − 5</strong>, qual valor de <strong>x</strong> produz <strong>y = 16</strong>?', opcoes: ['x = 5', 'x = 7', 'x = 11', 'x = 8'], correta: 1, explicacao: '3x − 5 = 16 ⇒ 3x = 21 ⇒ x = 7.' },
      { enunciado: 'Uma corrida cobra R$ 5,00 de taxa fixa mais R$ 2,50 por quilômetro (d). Quanto custa uma corrida de <strong>12 km</strong>?', opcoes: ['R$ 30,00', 'R$ 32,50', 'R$ 42,50', 'R$ 35,00'], correta: 3, explicacao: 'C = 5 + 2,50 · 12 = 5 + 30 = R$ 35,00.' }
    ],
    nivel3: [
      { enunciado: 'Na conversão de temperatura <strong>F = 1,8C + 32</strong>, quanto vale F quando <strong>C = 25°C</strong>?', opcoes: ['77°F', '68°F', '82°F', '57°F'], correta: 0, explicacao: '1,8 · 25 + 32 = 45 + 32 = 77°F.' },
      { enunciado: 'Um tanque tem 120 L e recebe 15 L/min. A fórmula V(t) para o volume após t minutos é:', opcoes: ['V = 120 + 15t', 'V = 120 − 15t', 'V = 15 + 120t', 'V = 135t'], correta: 0, explicacao: 'Volume inicial (120) somado ao acréscimo de 15 por minuto (15t).' },
      { enunciado: 'Uma piscina contém <strong>200 L</strong> e esvazia à taxa de <strong>12 L/min</strong>. Após quantos minutos t restarão exatamente <strong>80 L</strong>?', opcoes: ['t = 8 min', 't = 10 min', 't = 12 min', 't = 15 min'], correta: 1, explicacao: '200 − 12t = 80 ⇒ 12t = 120 ⇒ t = 10 min.' },
      { enunciado: 'Para <strong>x = 1, 2, 3 e 4</strong>, os valores correspondentes de <strong>y</strong> são <strong>7, 11, 15 e 19</strong>. Qual fórmula relaciona y e x?', opcoes: ['y = 7x', 'y = 3x + 4', 'y = 4x + 3', 'y = 4x + 7'], correta: 2, explicacao: 'y aumenta 4 unidades a cada +1 em x (termo 4x). Para x = 1: 4 · 1 + 3 = 7. Logo, y = 4x + 3.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-df');
    if (!svg) return;
    iniciado = true;

    var rngF = document.getElementById('rng-df-f');
    var rngC = document.getElementById('rng-df-c');
    var rngX = document.getElementById('rng-df-x');
    var valF = document.getElementById('val-df-f');
    var valC = document.getElementById('val-df-c');
    var valX = document.getElementById('val-df-x');
    var elFor = document.getElementById('df-formula');
    var elRes = document.getElementById('df-res');
    var camada = document.getElementById('camada-df-dinamica');

    function desenhar() {
      var F = parseInt(rngF.value, 10);
      var c = parseInt(rngC.value, 10);
      var x = parseInt(rngX.value, 10);
      valF.textContent = 'R$ ' + F;
      valC.textContent = 'R$ ' + c;
      valX.textContent = x;
      var total = F + c * x;
      elFor.innerHTML = 'C(x) = ' + F + ' + ' + c + 'x';
      elRes.innerHTML = 'Para x = ' + x + ': C = ' + F + ' + ' + c + '·' + x + ' = <strong>R$ ' + total + ',00</strong>';

      var ox = 56, oy = 228, w = 350, hPlot = 196;
      var maxY = 100;
      var h = '<rect x="' + ox + '" y="' + (oy - hPlot) + '" width="' + w + '" height="' + hPlot + '" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>';
      // Malha quadriculada fina + ticks + rótulos
      for (var gx = 0; gx <= 10; gx++) {
        var px = ox + gx * (w / 10);
        h += '<line x1="' + px.toFixed(1) + '" y1="' + (oy - hPlot) + '" x2="' + px.toFixed(1) + '" y2="' + oy + '" stroke="#e2e8f0" stroke-width="1"/>';
        h += '<line x1="' + px.toFixed(1) + '" y1="' + oy + '" x2="' + px.toFixed(1) + '" y2="' + (oy + 5) + '" stroke="#475569" stroke-width="1.4"/>';
        h += '<text x="' + px.toFixed(1) + '" y="' + (oy + 17) + '" text-anchor="middle" font-size="10" fill="#475569">' + gx + '</text>';
      }
      for (var gy = 0; gy <= 100; gy += 20) {
        var py = oy - (gy / maxY) * hPlot;
        h += '<line x1="' + ox + '" y1="' + py.toFixed(1) + '" x2="' + (ox + w) + '" y2="' + py.toFixed(1) + '" stroke="#e2e8f0" stroke-width="1"/>';
        h += '<line x1="' + (ox - 5) + '" y1="' + py.toFixed(1) + '" x2="' + ox + '" y2="' + py.toFixed(1) + '" stroke="#475569" stroke-width="1.4"/>';
        h += '<text x="' + (ox - 8) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="end" font-size="10" fill="#475569">' + gy + '</text>';
      }
      // Eixos principais
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + w + 8) + '" y2="' + oy + '" stroke="#0f172a" stroke-width="2"/>';
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="' + (oy - hPlot - 10) + '" stroke="#0f172a" stroke-width="2"/>';
      h += '<text x="' + (ox + w + 12) + '" y="' + (oy + 4) + '" font-size="11" font-weight="800" fill="#0f172a">x</text>';
      h += '<text x="' + (ox - 6) + '" y="' + (oy - hPlot - 14) + '" font-size="11" font-weight="800" fill="#0f172a">C</text>';

      // Reta da fórmula
      var y0 = Math.min(maxY, F);
      var y10 = Math.min(maxY, F + c * 10);
      var xEnd = (F + c * 10 > maxY) ? (maxY - F) / c : 10;
      var px0 = ox, py0 = oy - (y0 / maxY) * hPlot;
      var px1 = ox + xEnd * (w / 10), py1 = oy - (Math.min(maxY, F + c * xEnd) / maxY) * hPlot;
      h += '<line x1="' + px0.toFixed(1) + '" y1="' + py0.toFixed(1) + '" x2="' + px1.toFixed(1) + '" y2="' + py1.toFixed(1) + '" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>';

      // Ponto atual (x, total)
      var ptx = ox + x * (w / 10);
      var pty = oy - (Math.min(maxY, total) / maxY) * hPlot;
      h += '<line x1="' + ptx.toFixed(1) + '" y1="' + oy + '" x2="' + ptx.toFixed(1) + '" y2="' + pty.toFixed(1) + '" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3"/>';
      h += '<line x1="' + ox + '" y1="' + pty.toFixed(1) + '" x2="' + ptx.toFixed(1) + '" y2="' + pty.toFixed(1) + '" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3"/>';
      h += '<circle cx="' + ptx.toFixed(1) + '" cy="' + pty.toFixed(1) + '" r="5.5" fill="#7c3aed" stroke="#ffffff" stroke-width="2"/>';
      h += '<text x="' + Math.min(350, ptx + 8).toFixed(1) + '" y="' + Math.max(46, pty - 8).toFixed(1) + '" font-size="11.5" font-weight="800" fill="#6d28d9">(' + x + ', ' + total + ')</text>';
      camada.innerHTML = h;
    }
    [rngF, rngC, rngX].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            containerId: 'lab-desafio-box',
            top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l04-mod-57-58',
            titulo: 'Desafio: Deduzindo Fórmulas',
            banco: BANCO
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
