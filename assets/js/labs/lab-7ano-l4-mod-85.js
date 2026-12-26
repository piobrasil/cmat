/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Situações-problema com inequações
   Módulo dedicado (livro-4/mod-85.html) • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'O par ordenado <strong>(3, 2)</strong> é solução do sistema <strong>x + y = 5</strong> e <strong>x − y = 1</strong>?', opcoes: ['Sim, pois 3+2=5 e 3−2=1', 'Não, falha na 1ª equação', 'Não, falha na 2ª equação', 'Apenas se x = 2'], correta: 0, explicacao: 'Substituindo x=3 e y=2, ambas as equações ficam verdadeiras.' },
      { enunciado: 'Resolva a inequação <strong>2x − 4 > 6</strong>:', opcoes: ['x > 5', 'x < 5', 'x > 1', 'x ≥ 5'], correta: 0, explicacao: '2x > 10 ⇒ x > 5.' },
      { enunciado: 'O que acontece com o sinal da desigualdade ao multiplicar ambos os membros por <strong>−1</strong>?', opcoes: ['O sinal inverte (< vira >)', 'O sinal permanece igual', 'Vira igualdade (=)', 'Some o x'], correta: 0, explicacao: 'Multiplicar ou dividir uma inequação por número negativo INVERTE o sentido da desigualdade!' },
      { enunciado: 'Qual par ordenado satisfaz <strong>x + y = 8</strong>?', opcoes: ['(5, 3)', '(5, 4)', '(2, 7)', '(−1, 8)'], correta: 0, explicacao: '5 + 3 = 8.' },
      { enunciado: 'Um elevador suporta no máximo <strong>480 kg</strong>. Se já há <strong>320 kg</strong> dentro dele, qual peso adicional <strong>x</strong> ele ainda pode receber?', opcoes: ['x ≤ 160 kg', 'x < 160 kg', 'x ≥ 160 kg', 'x ≤ 800 kg'], correta: 0, explicacao: '320 + x ≤ 480 ⇒ x ≤ 480 − 320 ⇒ x ≤ 160 kg.' }
    ],
    nivel2: [
      { enunciado: 'Resolva o sistema: <strong>x + y = 10</strong> e <strong>x − y = 4</strong>:', opcoes: ['(7, 3)', '(6, 4)', '(8, 2)', '(3, 7)'], correta: 0, explicacao: 'Somando as equações: 2x = 14 ⇒ x = 7 e y = 3.' },
      { enunciado: 'Resolva a inequação <strong>−3x ≤ 12</strong>:', opcoes: ['x ≥ −4', 'x ≤ −4', 'x ≥ 4', 'x ≤ 4'], correta: 0, explicacao: 'Dividindo por −3, inverte o sinal: x ≥ −4.' },
      { enunciado: 'Em um estacionamento há <strong>12 veículos</strong> (carros e motos) totalizando <strong>34 rodas</strong>. Quantos carros há?', opcoes: ['5 carros', '7 carros', '6 carros', '4 carros'], correta: 0, explicacao: 'c+m=12 e 4c+2m=34 ⇒ 2c = 10 ⇒ c = 5 carros e 7 motos.' },
      { enunciado: 'Qual é o menor número inteiro que satisfaz <strong>2x + 1 > 9</strong>?', opcoes: ['5', '4', '3', '6'], correta: 0, explicacao: '2x > 8 ⇒ x > 4 ⇒ menor inteiro é 5.' },
      { enunciado: 'Lucas tem <strong>R$ 50,00</strong> e quer comprar ingressos de <strong>R$ 12,00</strong> cada. Qual é o número máximo de ingressos inteiros que ele pode comprar?', opcoes: ['4 ingressos', '5 ingressos', '3 ingressos', '6 ingressos'], correta: 0, explicacao: '12x ≤ 50 ⇒ x ≤ 4,16... ⇒ no máximo 4 ingressos (gastando R$ 48,00).' }
    ],
    nivel3: [
      { enunciado: 'Resolva <strong>5x − 3 < 2x + 9</strong>:', opcoes: ['x < 4', 'x > 4', 'x < 2', 'x ≤ 4'], correta: 0, explicacao: '3x < 12 ⇒ x < 4.' },
      { enunciado: 'Graficamente, a solução única de um sistema de duas equações do 1º grau corresponde ao:', opcoes: ['Ponto de interseção das duas retas', 'Ponto onde cruzam o eixo y', 'Comprimento do segmento', 'Ângulo entre os eixos'], correta: 0, explicacao: 'O ponto (x, y) onde as duas retas se cruzam satisfaz simultaneamente ambas as equações.' },
      { enunciado: 'O plano A cobra <strong>R$ 30,00</strong> fixos mais <strong>R$ 2,00</strong> por gigabyte. O plano B cobra <strong>R$ 50,00</strong> fixos mais <strong>R$ 1,00</strong> por gigabyte. A partir de quantos gigabytes inteiros o plano B fica mais barato que o A?', opcoes: ['21 gigabytes', '20 gigabytes', '19 gigabytes', '25 gigabytes'], correta: 0, explicacao: '50 + x < 30 + 2x ⇒ 20 < x ⇒ x > 20. O menor inteiro é 21 gigabytes.' },
      { enunciado: 'As notas de um aluno em duas provas foram <strong>6,0</strong> e <strong>7,5</strong>. Para ficar com média maior ou igual a <strong>7,0</strong> nas três provas, qual deve ser a nota mínima na 3ª prova?', opcoes: ['7,5', '7,0', '8,0', '6,5'], correta: 0, explicacao: '(6,0 + 7,5 + x) ÷ 3 ≥ 7,0 ⇒ 13,5 + x ≥ 21,0 ⇒ x ≥ 7,5.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'sistema';
    var rngA = document.getElementById('rng-s-a');
    var rngB = document.getElementById('rng-s-b');
    var valA = document.getElementById('val-s-a');
    var valB = document.getElementById('val-s-b');
    var elTel1 = document.getElementById('tel-1'), elTel2 = document.getElementById('tel-2'), elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var s = parseInt(rngA.value, 10), d = parseInt(rngB.value, 10);
      valA.textContent = String(s); valB.textContent = String(d);
      var h = '';

      if (modo === 'ineq') {
        // Reta real da inequação 2x + d > s -> x > (s - d)/2
        var lim = (s - d) / 2;
        elTel1.innerHTML = '<strong>Inequação:</strong> 2x + (' + d + ') &gt; ' + s;
        elTel2.innerHTML = '<strong>Solução:</strong> <strong style="color:#16a34a;">x &gt; ' + lim.toFixed(1).replace('.0', '').replace('.', ',') + '</strong>';
        elTel3.innerHTML = '<strong>Representação:</strong> bolinha aberta em ' + lim.toFixed(1).replace('.0', '').replace('.', ',') + ' e semirreta destacada para a direita.';

        var x0 = 220, yA = 165, st = 28;
        h += '<rect x="30" y="24" width="380" height="44" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>';
        h += '<text x="220" y="52" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">2x + (' + d + ') &gt; ' + s + '   ⇒   x &gt; ' + lim.toFixed(1).replace('.0', '').replace('.', ',') + '</text>';
        h += '<line x1="24" y1="' + yA + '" x2="416" y2="' + yA + '" stroke="#0f172a" stroke-width="2.2"/>';
        for (var i = -6; i <= 6; i++) {
          var px = x0 + i * st;
          h += '<line x1="' + px + '" y1="' + (yA - 6) + '" x2="' + px + '" y2="' + (yA + 6) + '" stroke="#475569" stroke-width="1.4"/>';
          h += '<text x="' + px + '" y="' + (yA + 22) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">' + (i < 0 ? '−' + Math.abs(i) : i) + '</text>';
        }
        var xl = Math.max(30, Math.min(400, x0 + lim * st));
        h += '<line x1="' + xl + '" y1="' + yA + '" x2="414" y2="' + yA + '" stroke="#16a34a" stroke-width="6" opacity="0.65"/>';
        h += '<circle cx="' + xl + '" cy="' + yA + '" r="7" fill="#ffffff" stroke="#16a34a" stroke-width="3"/>';
        h += '<text x="' + xl + '" y="' + (yA - 16) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">' + lim.toFixed(1).replace('.0', '').replace('.', ',') + ' (aberto)</text>';
      } else {
        // Sistema x + y = s e x - y = d -> interseção no plano cartesiano
        var ix = (s + d) / 2, iy = (s - d) / 2;
        elTel1.innerHTML = '<strong>Sistema:</strong> x + y = ' + s + ' &nbsp;e&nbsp; x − y = ' + d;
        elTel2.innerHTML = '<strong>Ponto de interseção:</strong> <strong style="color:#16a34a;">(' + ix.toFixed(1).replace('.0', '').replace('.', ',') + ', ' + iy.toFixed(1).replace('.0', '').replace('.', ',') + ')</strong>';
        elTel3.innerHTML = '<strong>Verificação:</strong> soma = ' + (ix + iy) + ' ✓ &nbsp;•&nbsp; diferença = ' + (ix - iy) + ' ✓';

        var cx = 220, cy = 155, sc = 22;
        for (var gx = -8; gx <= 8; gx++) {
          var xx = cx + gx * sc;
          h += '<line x1="' + xx + '" y1="18" x2="' + xx + '" y2="292" stroke="' + (gx === 0 ? '#0f172a' : '#e2e8f0') + '" stroke-width="' + (gx === 0 ? 2 : 0.9) + '"/>';
          if (gx !== 0 && gx % 2 === 0) h += '<text x="' + xx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" fill="#475569">' + gx + '</text>';
        }
        for (var gy = -6; gy <= 6; gy++) {
          var yy = cy - gy * sc;
          h += '<line x1="28" y1="' + yy + '" x2="412" y2="' + yy + '" stroke="' + (gy === 0 ? '#0f172a' : '#e2e8f0') + '" stroke-width="' + (gy === 0 ? 2 : 0.9) + '"/>';
          if (gy !== 0 && gy % 2 === 0) h += '<text x="' + (cx - 7) + '" y="' + (yy + 3) + '" text-anchor="end" font-size="9" fill="#475569">' + gy + '</text>';
        }
        // Reta 1: y = s - x
        h += '<line x1="' + (cx - 6 * sc) + '" y1="' + (cy - (s + 6) * sc) + '" x2="' + (cx + 8 * sc) + '" y2="' + (cy - (s - 8) * sc) + '" stroke="#2563eb" stroke-width="2.4"/>';
        // Reta 2: y = x - d
        h += '<line x1="' + (cx - 6 * sc) + '" y1="' + (cy - (-6 - d) * sc) + '" x2="' + (cx + 8 * sc) + '" y2="' + (cy - (8 - d) * sc) + '" stroke="#7c3aed" stroke-width="2.4"/>';
        // Interseção
        var pxI = cx + ix * sc, pyI = cy - iy * sc;
        h += '<circle cx="' + pxI + '" cy="' + pyI + '" r="6.5" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
        h += '<text x="' + (pxI + 10) + '" y="' + (pyI - 8) + '" font-size="11.5" font-weight="800" fill="#15803d">S(' + ix.toFixed(1).replace('.0', '') + ', ' + iy.toFixed(1).replace('.0', '') + ')</text>';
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-l4-mod-85' + modo, titulo: 'Desafio: Situações-problema com inequações', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
