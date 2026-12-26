/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Exercícios sobre razão
   Módulo dedicado (livro-5/mod-95.html) • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  function f(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function svgFrac(cx, cy, num, den, fs, cor) {
    var w = Math.max(String(num).length, String(den).length) * (fs * 0.65) + 10;
    return '<text x="' + cx + '" y="' + (cy - 3) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + num + '</text>' +
      '<line x1="' + (cx - w / 2) + '" y1="' + cy + '" x2="' + (cx + w / 2) + '" y2="' + cy + '" stroke="' + cor + '" stroke-width="1.6"/>' +
      '<text x="' + cx + '" y="' + (cy + fs * 0.92) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + den + '</text>';
  }
  var BANCO = {
    nivel1: [
      { enunciado: 'Em uma turma há <strong>12 meninos e 18 meninas</strong>. Qual é a razão irredutível entre meninos e meninas?', opcoes: [f(2, 3), f(3, 2), f(12, 30), f(1, 2)], correta: 0, explicacao: f(12, 18) + ' = ' + f(2, 3) + '.' },
      { enunciado: 'Um carro percorre <strong>240 km em 3 horas</strong>. Qual é sua velocidade média?', opcoes: ['80 km/h', '60 km/h', '720 km/h', '90 km/h'], correta: 0, explicacao: 'v = 240 ÷ 3 = 80 km/h.' },
      { enunciado: 'A fração <strong>' + f(3, 4) + '</strong> escrita na forma percentual equivale a:', opcoes: ['75%', '34%', '60%', '80%'], correta: 0, explicacao: f(3, 4) + ' = 0,75 = 75%.' },
      { enunciado: 'Quanto é <strong>20% de 150</strong>?', opcoes: ['30', '20', '15', '45'], correta: 0, explicacao: '0,20 · 150 = 30.' },
      { enunciado: 'Em uma caixa há <strong>8 canetas azuis</strong> e <strong>12 canetas pretas</strong>. Qual é a razão irredutível entre o número de canetas azuis e o <strong>total</strong> de canetas?', opcoes: [f(2, 5), f(2, 3), f(3, 5), f(1, 2)], correta: 0, explicacao: 'Total = 8 + 12 = 20 ⇒ razão = ' + f(8, 20) + ' = ' + f(2, 5) + '.' }
    ],
    nivel2: [
      { enunciado: 'Em um mapa de escala <strong>1 : 100 000</strong>, uma distância de <strong>4 cm</strong> no desenho representa quantos km reais?', opcoes: ['4 km', '40 km', '0,4 km', '400 km'], correta: 0, explicacao: '4 · 100 000 cm = 400 000 cm = 4 000 m = 4 km.' },
      { enunciado: 'Um produto de <strong>R$ 200,00</strong> teve <strong>15% de desconto</strong>. Qual é o novo preço?', opcoes: ['R$ 170,00', 'R$ 185,00', 'R$ 160,00', 'R$ 30,00'], correta: 0, explicacao: '15% de 200 = 30 ⇒ 200 − 30 = R$ 170,00.' },
      { enunciado: 'A densidade demográfica de uma cidade de <strong>50 000 habitantes</strong> em <strong>250 km²</strong> é:', opcoes: ['200 hab/km²', '500 hab/km²', '20 hab/km²', '2 000 hab/km²'], correta: 0, explicacao: '50 000 ÷ 250 = 200 hab/km².' },
      { enunciado: 'A razão <strong>' + f(7, 20) + '</strong> em porcentagem vale:', opcoes: ['35%', '70%', '27%', '14%'], correta: 0, explicacao: f('7 · 5', '20 · 5') + ' = ' + f(35, 100) + ' = 35%.' },
      { enunciado: 'Um ciclista percorre <strong>45 km</strong> em <strong>1 hora e 30 minutos</strong>. Qual é sua velocidade média?', opcoes: ['30 km/h', '45 km/h', '25 km/h', '35 km/h'], correta: 0, explicacao: '1 h 30 min = 1,5 h ⇒ v = 45 ÷ 1,5 = 30 km/h.' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>18 alunos</strong> representam <strong>45%</strong> da turma, quantos alunos há na turma toda?', opcoes: ['40 alunos', '36 alunos', '45 alunos', '50 alunos'], correta: 0, explicacao: '0,45 · T = 18 ⇒ T = 18 ÷ 0,45 = 40.' },
      { enunciado: 'Uma razão de <strong>3 : 5</strong> tem soma dos termos igual a <strong>64</strong>. Quais são os dois números?', opcoes: ['24 e 40', '20 e 44', '30 e 34', '18 e 46'], correta: 0, explicacao: '3k + 5k = 64 ⇒ k = 8 ⇒ 24 e 40.' },
      { enunciado: 'A razão entre dois números é <strong>4 : 7</strong> e a <strong>diferença</strong> entre eles é <strong>18</strong>. Qual é o maior número?', opcoes: ['42', '24', '36', '48'], correta: 0, explicacao: '7k − 4k = 18 ⇒ 3k = 18 ⇒ k = 6 ⇒ maior = 7 · 6 = 42.' },
      { enunciado: 'A população de uma região passou de <strong>80 000</strong> para <strong>92 000</strong> habitantes. Qual foi o aumento percentual?', opcoes: ['15%', '12%', '18%', '20%'], correta: 0, explicacao: 'Aumento = 12 000 ⇒ ' + f('12 000', '80 000') + ' = ' + f(12, 80) + ' = 0,15 = 15%.' }
    ]
  };

  function mdc(a, b) { return b === 0 ? a : mdc(b, a % b); }

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'porcentagem';
    var rngA = document.getElementById('rng-rz-a'), rngB = document.getElementById('rng-rz-b');
    var valA = document.getElementById('val-rz-a'), valB = document.getElementById('val-rz-b');
    var elTel1 = document.getElementById('tel-1'), elTel2 = document.getElementById('tel-2'), elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10);
      valA.textContent = String(a); valB.textContent = String(b);
      var h = '';

      if (modo === 'velocidade') {
        var dist = a * 20, tempo = Math.max(1, Math.round(b / 5));
        var vel = dist / tempo;
        elTel1.innerHTML = '<strong>Distância:</strong> ' + dist + ' km • <strong>Tempo:</strong> ' + tempo + ' h';
        elTel2.innerHTML = '<strong>Velocidade média:</strong> <strong style="color:#16a34a;">' + vel.toFixed(1).replace('.0', '').replace('.', ',') + ' km/h</strong>';
        elTel3.innerHTML = '<strong>Razão entre grandezas diferentes:</strong> v = Δd ÷ Δt';

        h += '<rect x="26" y="34" width="388" height="226" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">VELOCIDADE MÉDIA (GRANDEZAS DE ESPÉCIES DIFERENTES)</text>';
        h += '<line x1="56" y1="142" x2="384" y2="142" stroke="#334155" stroke-width="6" stroke-linecap="round"/>';
        h += '<circle cx="56" cy="142" r="8" fill="#2563eb"/><circle cx="384" cy="142" r="8" fill="#16a34a"/>';
        h += '<text x="220" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="#2563eb">' + dist + ' km em ' + tempo + ' h</text>';
        h += '<rect x="115" y="176" width="210" height="58" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
        h += '<text x="220" y="212" text-anchor="middle" font-size="22" font-weight="800" fill="#15803d">' + vel.toFixed(1).replace('.0', '').replace('.', ',') + ' km/h</text>';
      } else if (modo === 'razao') {
        var g = mdc(a, b);
        var sa = a / g, sb = b / g;
        var pct = (a / (a + b) * 100).toFixed(1).replace('.', ',');
        elTel1.innerHTML = '<strong>Razão a : b =</strong> ' + f(a, b) + ' = <strong style="color:#2563eb;">' + f(sa, sb) + '</strong>';
        elTel2.innerHTML = '<strong>Forma decimal:</strong> ' + (a / b).toFixed(2).replace('.', ',');
        elTel3.innerHTML = '<strong>Participação de A no total:</strong> ' + pct + '%';

        var tot = a + b, wA = (a / tot) * 340, wB = (b / tot) * 340;
        h += '<text x="220" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">RAZÃO ENTRE DUAS QUANTIDADES (' + sa + ' : ' + sb + ')</text>';
        h += '<rect x="50" y="84" width="' + wA + '" height="64" rx="6" fill="#2563eb"/>';
        h += '<rect x="' + (50 + wA) + '" y="84" width="' + wB + '" height="64" rx="6" fill="#7c3aed"/>';
        h += '<text x="' + (50 + wA / 2) + '" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">A = ' + a + '</text>';
        h += '<text x="' + (50 + wA + wB / 2) + '" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">B = ' + b + '</text>';
        h += '<rect x="85" y="176" width="270" height="68" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>';
        h += '<text x="200" y="216" text-anchor="end" font-size="16" font-weight="800" fill="#1d4ed8">Razão irredutível:</text>';
        h += svgFrac(250, 210, sa, sb, 17, '#1d4ed8');
      } else {
        var pctVal = Math.min(100, a * 5), baseVal = b * 10;
        var res = (pctVal / 100) * baseVal;
        var resStr = res.toFixed(1).replace('.0', '').replace('.', ',');
        var acresStr = (baseVal + res).toFixed(1).replace('.0', '').replace('.', ',');
        var descStr = (baseVal - res).toFixed(1).replace('.0', '').replace('.', ',');
        elTel1.innerHTML = '<strong>Porcentagem:</strong> ' + pctVal + '% de ' + baseVal + ' = <strong style="color:#16a34a;">' + resStr + '</strong>';
        elTel2.innerHTML = '<strong>Fração centesimal:</strong> ' + f(pctVal, 100) + ' = ' + (pctVal / 100).toFixed(2).replace('.', ',');
        elTel3.innerHTML = '<strong>Com desconto de ' + pctVal + '%:</strong> ' + descStr;

        h += '<text x="220" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">BARRA PERCENTUAL: ' + pctVal + '% DE ' + baseVal + ' = ' + resStr + '</text>';
        h += '<rect x="40" y="86" width="360" height="58" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>';
        h += '<rect x="40" y="86" width="' + (3.6 * pctVal) + '" height="58" rx="10" fill="#16a34a"/>';
        h += '<text x="220" y="121" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">' + pctVal + '% (' + resStr + ' de ' + baseVal + ')</text>';
        h += '<rect x="65" y="176" width="310" height="66" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>';
        h += '<text x="220" y="204" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Com acréscimo (+' + pctVal + '%): ' + acresStr + '</text>';
        h += '<text x="220" y="228" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">Com desconto (−' + pctVal + '%): ' + descStr + '</text>';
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-l5-mod-95' + modo, titulo: 'Desafio: Exercícios sobre razão', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
