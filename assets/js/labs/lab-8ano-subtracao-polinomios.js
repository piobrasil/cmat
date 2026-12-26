/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Inversor de Sinais na Subtração
   Livro 2 • Grupo 2 • Capítulo 6 • Módulos 27 e 28 (Subtração de polinômios)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  function fmtTermo(coef, lit, primeiro) {
    if (coef === 0) return '';
    var sinal = coef > 0 ? (primeiro ? '' : ' + ') : (primeiro ? '−' : ' − ');
    var abs = Math.abs(coef);
    var num = (abs === 1 && lit) ? '' : String(abs);
    return sinal + num + lit;
  }

  function fmtPoli(a, b, c) {
    var partes = [];
    var t1 = fmtTermo(a, 'x²', true);
    if (t1) partes.push(t1);
    var t2 = fmtTermo(b, 'x', partes.length === 0);
    if (t2) partes.push(t2);
    var t3 = fmtTermo(c, '', partes.length === 0);
    if (t3) partes.push(t3);
    return partes.length ? partes.join('') : '0';
  }

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Qual é o polinômio <strong>oposto</strong> de <strong>3x² − 4x + 5</strong>?',
        opcoes: ['−3x² + 4x − 5', '−3x² − 4x + 5', '3x² + 4x − 5', '−3x² + 4x + 5'],
        correta: 0,
        explicacao: 'Para obter o oposto −Q(x), invertemos o sinal de TODOS os termos.'
      },
      {
        enunciado: 'Calcule <strong>(5x + 7) − (2x + 3)</strong>:',
        opcoes: ['3x + 4', '3x + 10', '7x + 4', '3x − 4'],
        correta: 0,
        explicacao: '5x + 7 − 2x − 3 = 3x + 4.'
      },
      {
        enunciado: 'Quanto vale <strong>(4x² − x) − (x² − 3x)</strong>?',
        opcoes: ['3x² + 2x', '3x² − 4x', '5x² + 2x', '3x² − 2x'],
        correta: 0,
        explicacao: '4x² − x − x² + 3x = 3x² + 2x (atenção: −(−3x) = +3x!).'
      },
      {
        enunciado: 'Ao eliminar parênteses precedidos pelo sinal de <strong>menos (−)</strong>, devemos:',
        opcoes: ['Trocar o sinal de todos os termos internos', 'Trocar apenas o sinal do primeiro termo', 'Manter todos os sinais iguais', 'Multiplicar os expoentes por −1'],
        correta: 0,
        explicacao: 'O sinal negativo antes dos parênteses multiplica cada termo interno por −1.'
      },
      {
        enunciado: 'Calcule <strong>(7y − 3) − (4y − 5)</strong>:',
        opcoes: ['3y − 8', '3y + 2', '11y − 8', '3y − 2'],
        correta: 1,
        explicacao: '7y − 3 − 4y + 5 = (7 − 4)y + (−3 + 5) = 3y + 2.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Se <strong>P = 2x² − 5x + 1</strong> e <strong>Q = 4x² − 2x − 6</strong>, quanto vale <strong>P − Q</strong>?',
        opcoes: ['−2x² − 3x + 7', '−2x² − 7x − 5', '2x² − 3x + 7', '−2x² − 3x − 5'],
        correta: 0,
        explicacao: '(2−4)x² + (−5+2)x + (1+6) = −2x² − 3x + 7.'
      },
      {
        enunciado: 'A diferença <strong>(3a − 2b) − (3a + 5b)</strong> resulta em:',
        opcoes: ['−7b', '+3b', '6a − 7b', '−3b'],
        correta: 0,
        explicacao: '3a − 2b − 3a − 5b = −7b.'
      },
      {
        enunciado: 'Calcule <strong>(x² + 1) − (x² − 1)</strong>:',
        opcoes: ['2', '0', '2x²', '−2'],
        correta: 0,
        explicacao: 'x² + 1 − x² + 1 = 2.'
      },
      {
        enunciado: 'Subtraindo <strong>(−2x + 4)</strong> de <strong>(5x − 3)</strong>, obtemos:',
        opcoes: ['7x − 7', '3x + 1', '7x + 1', '−7x + 7'],
        correta: 0,
        explicacao: '(5x − 3) − (−2x + 4) = 5x − 3 + 2x − 4 = 7x − 7.'
      },
      {
        enunciado: 'Se <strong>A = 3x² − 2x + 4</strong> e <strong>B = x² + 5x − 2</strong>, quanto vale <strong>B − A</strong>?',
        opcoes: ['2x² − 7x + 6', '−2x² + 3x + 2', '−2x² + 7x − 6', '−2x² − 7x − 6'],
        correta: 2,
        explicacao: '(x² + 5x − 2) − (3x² − 2x + 4) = x² + 5x − 2 − 3x² + 2x − 4 = −2x² + 7x − 6.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Se <strong>P(x) − Q(x) = 3x − 5</strong>, então quanto vale <strong>Q(x) − P(x)</strong>?',
        opcoes: ['−3x + 5', '3x + 5', '−3x − 5', '5x − 3'],
        correta: 0,
        explicacao: 'Inverter a ordem da subtração gera exatamente o polinômio oposto: −(3x − 5) = −3x + 5.'
      },
      {
        enunciado: 'Simplifique <strong>2x − [3x − (x − 4)]</strong>:',
        opcoes: ['−4', '4', '4x − 4', '0'],
        correta: 0,
        explicacao: '3x − x + 4 = 2x + 4; logo 2x − (2x + 4) = −4.'
      },
      {
        enunciado: 'Qual polinômio <strong>P(x)</strong> deve ser subtraído de <strong>5x² − 3x + 2</strong> para se obter <strong>2x² + x − 4</strong>?',
        opcoes: ['3x² − 2x − 2', '3x² − 4x + 6', '7x² − 2x − 2', '−3x² + 4x − 6'],
        correta: 1,
        explicacao: 'Se A − P = B, então P = A − B = (5x² − 3x + 2) − (2x² + x − 4) = 3x² − 4x + 6.'
      },
      {
        enunciado: 'Simplifique <strong>5a − { 2a − [4a − (a − 3)] }</strong>:',
        opcoes: ['6a + 3', '6a − 3', '4a − 3', '4a + 3'],
        correta: 0,
        explicacao: 'Parênteses: 4a − a + 3 = 3a + 3. Colchetes: 2a − (3a + 3) = −a − 3. Chaves: 5a − (−a − 3) = 6a + 3.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-sub');
    if (!svg) return;
    iniciado = true;

    var ids = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'];
    var els = {};
    ids.forEach(function (k) { els[k] = document.getElementById('rng-sub-' + k); });
    var elOpo = document.getElementById('sub-oposto');
    var elRes = document.getElementById('sub-resultado');
    var camada = document.getElementById('camada-sub-dinamica');

    function desenhar() {
      var v = {};
      ids.forEach(function (k) { v[k] = parseInt(els[k].value, 10); });
      var oa = -v.a2, ob = -v.b2, oc = -v.c2;
      var ra = v.a1 + oa, rb = v.b1 + ob, rc = v.c1 + oc;

      var pStr = fmtPoli(v.a1, v.b1, v.c1);
      var qStr = fmtPoli(v.a2, v.b2, v.c2);
      var oStr = fmtPoli(oa, ob, oc);
      var rStr = fmtPoli(ra, rb, rc);

      elOpo.innerHTML = '<strong>Oposto −Q(x):</strong> <span style="color:#dc2626;">' + oStr + '</span>';
      elRes.innerHTML = '<strong>P(x) − Q(x) =</strong> <span style="color:#16a34a;">' + rStr + '</span>';

      var h = '';
      h += '<rect x="18" y="16" width="404" height="266" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>';
      h += '<text x="220" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">ETAPA 1 — TROCA DE SINAIS EM −Q(x)</text>';

      h += '<rect x="34" y="54" width="372" height="36" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>';
      h += '<text x="220" y="77" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">(' + pStr + ')  −  (' + qStr + ')</text>';

      h += '<rect x="34" y="102" width="372" height="44" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>';
      h += '<text x="220" y="120" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">INVERTENDO TODOS OS SINAIS DE Q(x)</text>';
      h += '<text x="220" y="138" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">' + pStr + '  +  (' + oStr + ')</text>';

      h += '<text x="220" y="176" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">ETAPA 2 — REDUZIR TERMOS SEMELHANTES</text>';
      h += '<text x="112" y="204" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">(' + v.a1 + (oa >= 0 ? '+' : '−') + Math.abs(oa) + ')x²</text>';
      h += '<text x="220" y="204" text-anchor="middle" font-size="14" font-weight="800" fill="#6d28d9">(' + v.b1 + (ob >= 0 ? '+' : '−') + Math.abs(ob) + ')x</text>';
      h += '<text x="328" y="204" text-anchor="middle" font-size="14" font-weight="800" fill="#15803d">(' + v.c1 + (oc >= 0 ? '+' : '−') + Math.abs(oc) + ')</text>';

      h += '<rect x="52" y="224" width="336" height="42" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
      h += '<text x="220" y="250" text-anchor="middle" font-size="16" font-weight="800" fill="#14532d">P − Q = ' + rStr + '</text>';

      camada.innerHTML = h;
    }

    ids.forEach(function (k) { els[k].addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l02-mod-27-28',
            titulo: 'Desafio: Subtração de Polinômios',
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
