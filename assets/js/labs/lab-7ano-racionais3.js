/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Fração de Quantidade e Potências em ℚ
   Livro 2 • Diversidade em foco • Matemática • Cap. 8 (Mód. 36–40)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Quanto vale <strong>3/5 de 40</strong>?', opcoes: ['24', '15', '30', '8'], correta: 0, explicacao: '(40 ÷ 5) · 3 = 8 · 3 = 24.' },
      { enunciado: 'Calcule <strong>(−2/3)²</strong>:', opcoes: ['+4/9', '−4/9', '+4/6', '−2/9'], correta: 0, explicacao: '(−2/3)·(−2/3) = +4/9.' },
      { enunciado: 'Quanto vale <strong>2⁻³</strong>?', opcoes: ['1/8', '−8', '−6', '1/6'], correta: 0, explicacao: 'Expoente negativo inverte a base: 2⁻³ = (1/2)³ = 1/8.' },
      { enunciado: 'Qual é o valor de <strong>(3/4)⁻¹</strong>?', opcoes: ['4/3', '−3/4', '−4/3', '3/4'], correta: 0, explicacao: 'Elevar à −1 inverte a fração mantendo o sinal: 4/3.' }
    ],
    nivel2: [
      { enunciado: 'Calcule <strong>(−1/2)³</strong>:', opcoes: ['−1/8', '+1/8', '−1/6', '−3/2'], correta: 0, explicacao: 'Expoente ímpar conserva o sinal negativo: −1/8.' },
      { enunciado: 'Calcule <strong>(2/5)⁻²</strong>:', opcoes: ['25/4', '4/25', '−25/4', '10/4'], correta: 0, explicacao: '(2/5)⁻² = (5/2)² = 25/4.' },
      { enunciado: 'Se <strong>2/7</strong> de uma estrada medem <strong>14 km</strong>, qual é o comprimento total da estrada?', opcoes: ['49 km', '28 km', '4 km', '42 km'], correta: 0, explicacao: '1/7 mede 7 km ⇒ 7/7 medem 7 · 7 = 49 km.' },
      { enunciado: 'Quanto vale <strong>10⁻³</strong> escrito em forma decimal?', opcoes: ['0,001', '0,01', '−1000', '0,0001'], correta: 0, explicacao: '10⁻³ = 1/1000 = 0,001.' }
    ],
    nivel3: [
      { enunciado: 'Calcule <strong>3⁻² + 3⁻¹</strong>:', opcoes: ['4/9', '1/27', '−12', '2/9'], correta: 0, explicacao: '1/9 + 1/3 = 1/9 + 3/9 = 4/9.' },
      { enunciado: 'Calcule <strong>(−3/2)⁻² · (3/2)²</strong>:', opcoes: ['1', '81/16', '−1', '9/4'], correta: 0, explicacao: '(4/9) · (9/4) = 1.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'potneg';
    var rngA = document.getElementById('rng-r3-a');
    var rngB = document.getElementById('rng-r3-b');
    var rngE = document.getElementById('rng-r3-e');
    var valA = document.getElementById('val-r3-a');
    var valB = document.getElementById('val-r3-b');
    var valE = document.getElementById('val-r3-e');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      var e = parseInt(rngE.value, 10);
      valA.textContent = String(a);
      valB.textContent = String(b);
      valE.textContent = String(e);

      var h = '';
      for (var gx = 20; gx <= 420; gx += 20) h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      for (var gy = 20; gy <= 275; gy += 25) h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';

      if (modo === 'fracqtd') {
        var tot = b * 12;
        var num = Math.min(b, Math.max(1, a));
        var parte = (tot / b) * num;
        elTel1.innerHTML = '<strong>Fração de quantidade:</strong> (' + num + '/' + b + ') de ' + tot + ' = <strong style="color:#16a34a;">' + parte + '</strong>';
        elTel2.innerHTML = '<strong>Valor de 1 parte (1/' + b + '):</strong> ' + tot + ' ÷ ' + b + ' = ' + (tot / b);
        elTel3.innerHTML = '<strong>Restante:</strong> ' + (b - num) + '/' + b + ' de ' + tot + ' = ' + (tot - parte);

        h += '<text x="220" y="44" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">' + num + '/' + b + ' de ' + tot + ' = ' + parte + '</text>';
        var bw = 360 / b;
        for (var i = 0; i < b; i++) {
          var sel = i < num;
          h += '<rect x="' + (40 + i * bw) + '" y="86" width="' + (bw - 3) + '" height="88" rx="6" fill="' + (sel ? '#22c55e' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.4"/>';
          h += '<text x="' + (40 + i * bw + (bw - 3) / 2) + '" y="135" text-anchor="middle" font-size="13" font-weight="800" fill="' + (sel ? '#fff' : '#475569') + '">' + (tot / b) + '</text>';
        }
        h += '<text x="220" y="216" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">' + num + ' blocos selecionados × ' + (tot / b) + ' = ' + parte + '</text>';
      } else {
        var absE = Math.abs(e);
        var numF = e < 0 ? Math.pow(b, absE) : Math.pow(a, absE);
        var denF = e < 0 ? Math.pow(a, absE) : Math.pow(b, absE);
        if (e === 0) { numF = 1; denF = 1; }
        elTel1.innerHTML = '<strong>Potência:</strong> (' + a + '/' + b + ')<sup>' + e + '</sup> = <strong style="color:#16a34a;">' + numF + '/' + denF + '</strong>';
        elTel2.innerHTML = e < 0
          ? ('<strong>Inversão da base:</strong> (' + a + '/' + b + ')<sup>' + e + '</sup> = (' + b + '/' + a + ')<sup>' + absE + '</sup>')
          : (e === 0 ? '<strong>Expoente zero:</strong> qualquer base não nula elevada a 0 vale 1.' : '<strong>Expoente positivo:</strong> eleva numerador e denominador a ' + e + '.');
        elTel3.innerHTML = '<strong>Decimal equivalente:</strong> ' + (numF / denF).toFixed(4).replace('.', ',');

        h += '<rect x="34" y="34" width="372" height="56" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>';
        h += '<text x="220" y="68" text-anchor="middle" font-size="20" font-weight="800" fill="#1e3a8a">(' + a + '/' + b + ')^(' + e + ') = ' + numF + '/' + denF + '</text>';
        h += '<rect x="54" y="114" width="332" height="122" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="148" text-anchor="middle" font-size="12.5" font-weight="800" fill="#475569">' + (e < 0 ? 'PASSO DA INVERSÃO (EXPOENTE NEGATIVO)' : 'CÁLCULO DIRETO DA POTÊNCIA') + '</text>';
        h += '<text x="220" y="186" text-anchor="middle" font-size="18" font-weight="800" fill="#15803d">' + (e < 0 ? ('(' + b + '/' + a + ')^' + absE + ' = ' + numF + '/' + denF) : (e === 0 ? '1' : (a + '^' + e + ' / ' + b + '^' + e + ' = ' + numF + '/' + denF))) + '</text>';
        h += '<text x="220" y="218" text-anchor="middle" font-size="11.5" font-weight="600" fill="#64748b">Atenção: expoente negativo inverte a fração, não troca o sinal!</text>';
      }
      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-cena-r3').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-cena-r3').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        desenhar();
      });
    });

    [rngA, rngB, rngE].forEach(function (el) { el.addEventListener('input', desenhar); });
    desenhar();

    var botoesModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    botoesModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        botoesModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        if (pExp) pExp.style.display = (m === 'explorar') ? '' : 'none';
        if (pDes) pDes.style.display = (m === 'desafio') ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-racionais3', titulo: 'Desafio: Fração de Quantidade e Potências', banco: BANCO });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
