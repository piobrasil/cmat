/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Grandezas inversamente proporcionais
   Módulo dedicado (livro-5/mod-108-109.html) • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  function f(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  var BANCO = {
    nivel1: [
      { enunciado: 'Na proporção <strong>' + f(3, 4) + ' = ' + f('x', 20) + '</strong>, qual é o valor de <strong>x</strong>?', opcoes: ['15', '12', '16', '24'], correta: 0, explicacao: '4x = 60 ⇒ x = 15.' },
      { enunciado: 'Se <strong>4 cadernos</strong> custam <strong>R$ 36,00</strong>, quanto custam <strong>7 cadernos</strong>?', opcoes: ['R$ 63,00', 'R$ 56,00', 'R$ 72,00', 'R$ 49,00'], correta: 0, explicacao: 'Cada caderno custa R$ 9,00 ⇒ 7 · 9 = R$ 63,00 (diretamente proporcionais).' },
      { enunciado: 'Velocidade e tempo gasto em uma mesma viagem são grandezas:', opcoes: ['Inversamente proporcionais', 'Diretamente proporcionais', 'Não proporcionais', 'Iguais'], correta: 0, explicacao: 'Dobrando a velocidade, o tempo cai pela metade.' },
      { enunciado: 'Se <strong>3 operários</strong> fazem um muro em <strong>12 dias</strong>, em quantos dias <strong>6 operários</strong> fariam o mesmo muro?', opcoes: ['6 dias', '24 dias', '9 dias', '4 dias'], correta: 0, explicacao: 'Inversamente proporcionais: 3·12 = 6·x ⇒ x = 6 dias.' },
      { enunciado: 'Se <strong>2 torneiras</strong> iguais enchem um tanque em <strong>10 horas</strong>, em quanto tempo <strong>5 torneiras</strong> iguais encheriam esse tanque?', opcoes: ['4 horas', '25 horas', '5 horas', '2 horas'], correta: 0, explicacao: 'Inversamente proporcionais: 2 · 10 = 5 · t ⇒ 20 = 5t ⇒ t = 4 horas.' }
    ],
    nivel2: [
      { enunciado: 'Dividindo <strong>120</strong> em partes diretamente proporcionais a <strong>2 e 3</strong>, obtemos:', opcoes: ['48 e 72', '40 e 80', '50 e 70', '30 e 90'], correta: 0, explicacao: '2k + 3k = 120 ⇒ k = 24 ⇒ 48 e 72.' },
      { enunciado: 'Na propriedade fundamental das proporções, em <strong>' + f('a', 'b') + ' = ' + f('c', 'd') + '</strong> sempre vale:', opcoes: ['a · d = b · c', 'a + d = b + c', 'a · b = c · d', 'a − c = b − d'], correta: 0, explicacao: 'O produto dos extremos é igual ao produto dos meios.' },
      { enunciado: 'Em <strong>8 horas</strong>, uma torneira enche <strong>240 litros</strong>. Quantos litros enche em <strong>5 horas</strong>?', opcoes: ['150 L', '160 L', '120 L', '180 L'], correta: 0, explicacao: '30 L/h · 5 h = 150 L.' },
      { enunciado: 'Um carro a <strong>60 km/h</strong> faz um trajeto em <strong>4 h</strong>. A <strong>80 km/h</strong>, fará em:', opcoes: ['3 h', '5,3 h', '2 h', '3,5 h'], correta: 0, explicacao: '60·4 = 80·t ⇒ t = 240 ÷ 80 = 3 h.' },
      { enunciado: 'No gráfico cartesiano de duas grandezas inversamente proporcionais (<strong>x · y = constante</strong>), os pontos pertencem a:', opcoes: ['Uma hipérbole (curva decrescente)', 'Uma reta passando pela origem', 'Uma reta crescente fora da origem', 'Um círculo centrado na origem'], correta: 0, explicacao: 'Quando o produto x · y é constante e positivo, o gráfico forma uma curva chamada hipérbole.' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>4 máquinas</strong> produzem <strong>200 peças em 5 dias</strong>, quantas peças <strong>6 máquinas</strong> produzem em <strong>10 dias</strong>?', opcoes: ['600 peças', '400 peças', '300 peças', '500 peças'], correta: 0, explicacao: '200 · ' + f(6, 4) + ' · ' + f(10, 5) + ' = 200 · 1,5 · 2 = 600 peças.' },
      { enunciado: 'Dividindo <strong>100</strong> em partes inversamente proporcionais a <strong>2 e 3</strong>, a maior parte vale:', opcoes: ['60', '40', '75', '50'], correta: 0, explicacao: f('k', 2) + ' + ' + f('k', 3) + ' = 100 ⇒ ' + f('5k', 6) + ' = 100 ⇒ k = 120 ⇒ partes 60 e 40.' },
      { enunciado: 'Um estoque de ração alimenta <strong>12 cavalos</strong> por <strong>20 dias</strong>. Se chegarem mais <strong>4 cavalos</strong>, o estoque durará:', opcoes: ['15 dias', '16 dias', '14 dias', '12 dias'], correta: 0, explicacao: 'Total de cavalos: 12 + 4 = 16. Como são inversamente proporcionais: 12 · 20 = 16 · d ⇒ d = 240 ÷ 16 = 15 dias.' },
      { enunciado: 'Uma gráfica precisa imprimir um lote usando <strong>6 impressoras</strong> em <strong>8 dias</strong>. Se quiser concluir o serviço em apenas <strong>3 dias</strong>, quantas impressoras a mais serão necessárias?', opcoes: ['10 impressoras a mais', '16 impressoras a mais', '6 impressoras a mais', '8 impressoras a mais'], correta: 0, explicacao: 'Inversamente proporcionais: 6 · 8 = 3 · n ⇒ n = 16 impressoras no total. Logo são necessárias 16 − 6 = 10 impressoras a mais.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'direta';
    var rngA = document.getElementById('rng-pr-a'), rngB = document.getElementById('rng-pr-b');
    var valA = document.getElementById('val-pr-a'), valB = document.getElementById('val-pr-b');
    var elTel1 = document.getElementById('tel-1'), elTel2 = document.getElementById('tel-2'), elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var k = parseInt(rngA.value, 10), x = parseInt(rngB.value, 10);
      valA.textContent = String(k); valB.textContent = String(x);
      var h = '';

      if (modo === 'inversa') {
        // Gráfico da hipérbole x·y = 24*k (grandezas inversamente proporcionais)
        var C = k * 12;
        var y = C / x;
        elTel1.innerHTML = '<strong>Grandezas Inversamente Proporcionais:</strong> x · y = ' + C;
        elTel2.innerHTML = '<strong>Para x = ' + x + ':</strong> y = ' + C + ' ÷ ' + x + ' = <strong style="color:#7c3aed;">' + y.toFixed(1).replace('.0', '').replace('.', ',') + '</strong>';
        elTel3.innerHTML = '<strong>Propriedade:</strong> Ao dobrar x, y cai pela metade (curva hipérbole).';

        var ox = 56, oy = 250;
        h += '<line x1="' + ox + '" y1="24" x2="' + ox + '" y2="' + oy + '" stroke="#0f172a" stroke-width="2"/>';
        h += '<line x1="' + ox + '" y1="' + oy + '" x2="408" y2="' + oy + '" stroke="#0f172a" stroke-width="2"/>';
        var pts = [];
        for (var t = 1; t <= 12; t += 0.5) {
          var yt = C / t;
          if (yt <= 60) pts.push((ox + t * 28) + ',' + (oy - yt * 3.5));
        }
        h += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#7c3aed" stroke-width="3"/>';
        var px = ox + x * 28, py = Math.max(30, oy - y * 3.5);
        h += '<circle cx="' + px + '" cy="' + py + '" r="6.5" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
        h += '<text x="' + (px + 10) + '" y="' + (py - 8) + '" font-size="11.5" font-weight="800" fill="#15803d">(' + x + ', ' + y.toFixed(1).replace('.0', '') + ')</text>';
        h += '<text x="232" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">HIPÉRBOLE: x · y = ' + C + ' (CONSTANTE)</text>';
      } else if (modo === 'regra3') {
        var y3 = k * x;
        elTel1.innerHTML = '<strong>Regra de Três Simples (Direta):</strong> 1 → ' + k + ' &nbsp;|&nbsp; ' + x + ' → ?';
        elTel2.innerHTML = '<strong>Multiplicação cruzada:</strong> 1 · ? = ' + k + ' · ' + x + ' ⇒ <strong style="color:#16a34a;">? = ' + y3 + '</strong>';
        elTel3.innerHTML = '<strong>Razão constante:</strong> ' + y3 + ' ÷ ' + x + ' = ' + k;

        h += '<rect x="34" y="32" width="372" height="228" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">QUADRO DE REGRA DE TRÊS (DIRETA)</text>';
        h += '<rect x="74" y="84" width="110" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="129" y="112" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">1</text>';
        h += '<rect x="256" y="84" width="110" height="44" rx="8" fill="#f3e8ff" stroke="#7c3aed"/><text x="311" y="112" text-anchor="middle" font-size="16" font-weight="800" fill="#6d28d9">' + k + '</text>';
        h += '<rect x="74" y="164" width="110" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="129" y="192" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8">' + x + '</text>';
        h += '<rect x="256" y="164" width="110" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="311" y="192" text-anchor="middle" font-size="18" font-weight="800" fill="#15803d">x = ' + y3 + '</text>';
        h += '<line x1="186" y1="106" x2="254" y2="186" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>';
        h += '<line x1="186" y1="186" x2="254" y2="106" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>';
      } else {
        // Gráfico linear y = k·x (diretamente proporcionais passando pela origem)
        var y2 = k * x;
        elTel1.innerHTML = '<strong>Grandezas Diretamente Proporcionais:</strong> ' + f('y', 'x') + ' = ' + k;
        elTel2.innerHTML = '<strong>Para x = ' + x + ':</strong> y = ' + k + ' · ' + x + ' = <strong style="color:#16a34a;">' + y2 + '</strong>';
        elTel3.innerHTML = '<strong>Gráfico:</strong> Reta que passa sempre pela origem (0, 0).';

        var ox2 = 56, oy2 = 250;
        h += '<line x1="' + ox2 + '" y1="24" x2="' + ox2 + '" y2="' + oy2 + '" stroke="#0f172a" stroke-width="2"/>';
        h += '<line x1="' + ox2 + '" y1="' + oy2 + '" x2="408" y2="' + oy2 + '" stroke="#0f172a" stroke-width="2"/>';
        h += '<line x1="' + ox2 + '" y1="' + oy2 + '" x2="' + (ox2 + 10 * 32) + '" y2="' + Math.max(28, oy2 - 10 * k * 4.2) + '" stroke="#2563eb" stroke-width="3"/>';
        var px2 = ox2 + x * 32, py2 = Math.max(30, oy2 - y2 * 4.2);
        h += '<circle cx="' + px2 + '" cy="' + py2 + '" r="6.5" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
        h += '<text x="' + (px2 + 10) + '" y="' + (py2 - 8) + '" font-size="11.5" font-weight="800" fill="#15803d">(' + x + ', ' + y2 + ')</text>';
        h += '<text x="232" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">RETA PELA ORIGEM: y = ' + k + 'x</text>';
      }
      camada.innerHTML = h;
    }

    rngA.addEventListener('input', desenhar); rngB.addEventListener('input', desenhar);
    desenhar();
    document.querySelectorAll('.btn-lab-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-lab-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        document.getElementById('painel-lab-explorar').style.display = m === 'explorar' ? '' : 'none';
        document.getElementById('painel-lab-desafio').style.display = m === 'desafio' ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-l5-mod-108-109' + modo, titulo: 'Desafio: Grandezas inversamente proporcionais', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
