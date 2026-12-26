/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Operações em ℤ (Adição, Subtração, Multiplicação)
   Livro 1 • O ser humano e o mundo • Matemática • Cap. 2 (Mód. 6–10)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Calcule <strong>(−8) + (+5)</strong>:', opcoes: ['−3', '+3', '−13', '+13'], correta: 0, explicacao: 'Sinais diferentes: subtraímos os módulos (8 − 5 = 3) e mantemos o sinal do maior módulo (−3).' },
      { enunciado: 'Calcule <strong>(−6) + (−9)</strong>:', opcoes: ['−15', '+15', '−3', '+3'], correta: 0, explicacao: 'Sinais iguais: somamos os módulos (6 + 9 = 15) e conservamos o sinal negativo: −15.' },
      { enunciado: 'Quanto vale <strong>(+7) − (−4)</strong>?', opcoes: ['+11', '+3', '−11', '−3'], correta: 0, explicacao: 'Subtrair −4 equivale a somar o oposto (+4): 7 + 4 = +11.' },
      { enunciado: 'Qual é o resultado de <strong>(−5) · (−6)</strong>?', opcoes: ['+30', '−30', '−11', '+11'], correta: 0, explicacao: 'Na multiplicação, sinais iguais resultam em produto positivo: (−5)·(−6) = +30.' },
      { enunciado: 'Calcule <strong>(+14) + (−20)</strong>:', opcoes: ['−6', '+6', '−34', '+34'], correta: 0, explicacao: 'Sinais diferentes: 20 − 14 = 6 e conserva o sinal do maior módulo (−): −6.' }
    ],
    nivel2: [
      { enunciado: 'Calcule <strong>(−12) − (+15)</strong>:', opcoes: ['−27', '+3', '−3', '+27'], correta: 0, explicacao: '−12 − 15 = −27.' },
      { enunciado: 'Qual é o produto <strong>(−2) · (+3) · (−4)</strong>?', opcoes: ['+24', '−24', '+9', '−9'], correta: 0, explicacao: '(−2)·(+3) = −6; (−6)·(−4) = +24.' },
      { enunciado: 'Um elevador parte do <strong>2º subsolo (−2)</strong>, sobe <strong>7 andares</strong> e desce <strong>3</strong>. Onde ele para?', opcoes: ['2º andar (+2)', '4º andar (+4)', 'Térreo (0)', '2º subsolo (−2)'], correta: 0, explicacao: '−2 + 7 − 3 = +2.' },
      { enunciado: 'Quanto vale <strong>(−1) · (−1) · (−1) · (+5)</strong>?', opcoes: ['−5', '+5', '−1', '+1'], correta: 0, explicacao: 'Três fatores negativos resultam em sinal negativo: −5.' },
      { enunciado: 'Calcule <strong>(−9) − (−13) + (−7)</strong>:', opcoes: ['−3', '+11', '−29', '+3'], correta: 0, explicacao: '−9 + 13 − 7 = 4 − 7 = −3.' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>a = −4</strong> e <strong>b = −7</strong>, qual é o valor de <strong>a · b − (a + b)</strong>?', opcoes: ['+39', '+17', '−39', '+28'], correta: 0, explicacao: 'a·b = +28; a + b = −11; 28 − (−11) = 28 + 11 = +39.' },
      { enunciado: 'O produto de dois inteiros é <strong>−24</strong> e sua soma é <strong>+5</strong>. Quais são esses números?', opcoes: ['+8 e −3', '−8 e +3', '+6 e −4', '+12 e −2'], correta: 0, explicacao: '(+8)·(−3) = −24 e (+8) + (−3) = +5.' },
      { enunciado: 'Se <strong>x = −5</strong> e <strong>y = +3</strong>, quanto vale <strong>2x − 3y + x · y</strong>?', opcoes: ['−34', '−16', '−4', '+34'], correta: 0, explicacao: '2·(−5) − 3·3 + (−5)·3 = −10 − 9 − 15 = −34.' },
      { enunciado: 'Um número inteiro <strong>n</strong> satisfaz <strong>(−4) · (n − 6) = +28</strong>. Qual é o valor de <strong>n</strong>?', opcoes: ['−1', '+13', '+1', '−13'], correta: 0, explicacao: 'n − 6 = 28 ÷ (−4) = −7 ⇒ n = −7 + 6 = −1.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var opAtual = svg.getAttribute('data-op-inicial') || 'add';
    var rngA = document.getElementById('rng-op-a');
    var rngB = document.getElementById('rng-op-b');
    var valA = document.getElementById('val-op-a');
    var valB = document.getElementById('val-op-b');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function fmt(n) { return n > 0 ? ('+' + n) : (n < 0 ? ('−' + Math.abs(n)) : '0'); }

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      valA.textContent = fmt(a);
      valB.textContent = fmt(b);

      var res, simb, regra;
      if (opAtual === 'add') {
        res = a + b; simb = '+';
        regra = (a * b >= 0) ? 'Sinais iguais: soma os módulos e conserva o sinal.' : 'Sinais diferentes: subtrai os módulos e fica o sinal do maior módulo.';
      } else if (opAtual === 'sub') {
        res = a - b; simb = '−';
        regra = 'Subtrair ' + fmt(b) + ' é o mesmo que somar o oposto ' + fmt(-b) + ': (' + fmt(a) + ') + (' + fmt(-b) + ').';
      } else {
        res = a * b; simb = '·';
        regra = (a === 0 || b === 0) ? 'Qualquer inteiro multiplicado por 0 resulta em 0.' : ((a * b > 0) ? 'Sinais iguais ⇒ produto positivo (+).' : 'Sinais diferentes ⇒ produto negativo (−).');
      }

      elTel1.innerHTML = '<strong>Operação:</strong> (' + fmt(a) + ') ' + simb + ' (' + fmt(b) + ') = <strong style="color:#16a34a;">' + fmt(res) + '</strong>';
      elTel2.innerHTML = '<strong>Regra aplicada:</strong> ' + regra;
      elTel3.innerHTML = '<strong>Módulo do resultado:</strong> |' + fmt(res) + '| = ' + Math.abs(res);

      var h = '';
      // Malha fina
      for (var gx = 20; gx <= 420; gx += 20) h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      for (var gy = 20; gy <= 275; gy += 25) h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';

      h += '<rect x="55" y="22" width="330" height="36" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>';
      h += '<text x="220" y="45" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">(' + fmt(a) + ') ' + simb + ' (' + fmt(b) + ') = ' + fmt(res) + '</text>';

      if (opAtual === 'mul') {
        // Quadro de sinais + retângulo de módulo
        var sigA = a > 0 ? '+' : (a < 0 ? '−' : '0');
        var sigB = b > 0 ? '+' : (b < 0 ? '−' : '0');
        var sigR = res > 0 ? '+' : (res < 0 ? '−' : '0');
        h += '<rect x="44" y="84" width="100" height="72" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
        h += '<text x="94" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">FATOR A</text>';
        h += '<text x="94" y="142" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">' + fmt(a) + '</text>';

        h += '<text x="163" y="128" text-anchor="middle" font-size="24" font-weight="800" fill="#334155">·</text>';

        h += '<rect x="182" y="84" width="100" height="72" rx="12" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>';
        h += '<text x="232" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">FATOR B</text>';
        h += '<text x="232" y="142" text-anchor="middle" font-size="22" font-weight="800" fill="#6d28d9">' + fmt(b) + '</text>';

        h += '<text x="300" y="128" text-anchor="middle" font-size="24" font-weight="800" fill="#334155">=</text>';

        h += '<rect x="318" y="84" width="96" height="72" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>';
        h += '<text x="366" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">PRODUTO</text>';
        h += '<text x="366" y="142" text-anchor="middle" font-size="22" font-weight="800" fill="#15803d">' + fmt(res) + '</text>';

        h += '<rect x="64" y="182" width="312" height="62" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="206" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">REGRA DE SINAIS: (' + sigA + ') · (' + sigB + ') = (' + sigR + ')</text>';
        h += '<text x="220" y="228" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Módulo: |' + fmt(a) + '| · |' + fmt(b) + '| = ' + Math.abs(a) + ' · ' + Math.abs(b) + ' = ' + Math.abs(res) + '</text>';
      } else {
        // Reta numérica com saltos vetoriais (-16 a +16)
        var x0 = 220, yAxis = 185, step = 11.5;
        var desloc = (opAtual === 'add') ? b : -b;
        h += '<line x1="22" y1="' + yAxis + '" x2="418" y2="' + yAxis + '" stroke="#0f172a" stroke-width="2.2"/>';
        for (var i = -16; i <= 16; i += 2) {
          var px = x0 + i * step;
          var isZ = i === 0;
          h += '<line x1="' + px + '" y1="' + (yAxis - (isZ ? 9 : 5)) + '" x2="' + px + '" y2="' + (yAxis + (isZ ? 9 : 5)) + '" stroke="' + (isZ ? '#dc2626' : '#475569') + '" stroke-width="' + (isZ ? 2.2 : 1.2) + '"/>';
          if (i % 4 === 0) {
            h += '<text x="' + px + '" y="' + (yAxis + 22) + '" text-anchor="middle" font-size="10" font-weight="' + (isZ ? '800' : '600') + '" fill="' + (isZ ? '#dc2626' : '#475569') + '">' + (i < 0 ? ('−' + Math.abs(i)) : i) + '</text>';
          }
        }
        var ax = x0 + a * step, rx = x0 + res * step;
        // Seta 1: 0 -> a
        h += '<path d="M ' + x0 + ' ' + (yAxis - 10) + ' Q ' + ((x0 + ax) / 2) + ' ' + (yAxis - 55) + ' ' + ax + ' ' + (yAxis - 10) + '" fill="none" stroke="#2563eb" stroke-width="2.4"/>';
        h += '<text x="' + ((x0 + ax) / 2) + '" y="' + (yAxis - 44) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">1º: ' + fmt(a) + '</text>';
        // Seta 2: a -> res
        h += '<path d="M ' + ax + ' ' + (yAxis - 12) + ' Q ' + ((ax + rx) / 2) + ' ' + (yAxis - 92) + ' ' + rx + ' ' + (yAxis - 12) + '" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="5 3"/>';
        h += '<text x="' + ((ax + rx) / 2) + '" y="' + (yAxis - 78) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">2º: ' + fmt(desloc) + '</text>';

        h += '<circle cx="' + ax + '" cy="' + yAxis + '" r="6" fill="#2563eb" stroke="#fff" stroke-width="1.8"/>';
        h += '<circle cx="' + rx + '" cy="' + yAxis + '" r="7.5" fill="#16a34a" stroke="#fff" stroke-width="2"/>';
        h += '<text x="' + rx + '" y="' + (yAxis + 42) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">Resultado: ' + fmt(res) + '</text>';
      }

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-cena-op').forEach(function (btn) {
      btn.addEventListener('click', function () {
        opAtual = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-cena-op').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        desenhar();
      });
    });

    rngA.addEventListener('input', desenhar);
    rngB.addEventListener('input', desenhar);
    desenhar();

    var botoesModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    botoesModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        botoesModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        if (pExp) pExp.style.display = (modo === 'explorar') ? '' : 'none';
        if (pDes) pDes.style.display = (modo === 'desafio') ? '' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'lab-desafio-box',
            top5Id: 'lab-top5-box',
            jogoId: 'lab-7ano-ops-inteiros1',
            titulo: 'Desafio: Operações com Inteiros (I)',
            banco: BANCO
          });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) {
    if (e && e.detail && e.detail.aba === 'lab') iniciar();
  });
})();
