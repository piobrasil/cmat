/* =========================================================================
   CMAT 8º Ano — Laboratório: Problemas com Equações Fracionárias (Mód. 105–106)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'A torneira A enche um tanque em <strong>3 h</strong> e a B em <strong>6 h</strong>. Juntas, enchem em:', opcoes: ['2 horas', '4,5 horas', '9 horas', '1,5 hora'], correta: 0, explicacao: '1/3 + 1/6 = 3/6 = 1/2 ⇒ t = 2 h.' },
      { enunciado: 'A bomba A enche uma piscina em <strong>4 h</strong> e a B em <strong>12 h</strong>. Juntas, enchem em:', opcoes: ['3 horas', '8 horas', '6 horas', '16 horas'], correta: 0, explicacao: '1/4 + 1/12 = 4/12 = 1/3 ⇒ t = 3 h.' }
    ],
    nivel2: [
      { enunciado: 'Duas torneiras iguais enchem um tanque juntas em <strong>5 horas</strong>. Quanto tempo leva uma sozinha?', opcoes: ['10 horas', '2,5 horas', '5 horas', '15 horas'], correta: 0, explicacao: '1/a + 1/a = 1/5 ⇒ 2/a = 1/5 ⇒ a = 10 h.' },
      { enunciado: 'Uma torneira enche um tanque em <strong>2 h</strong> e um ralo esvazia em <strong>6 h</strong>. Abertos juntos, o tanque enche em:', opcoes: ['3 horas', '4 horas', '1,5 hora', '8 horas'], correta: 0, explicacao: '1/2 − 1/6 = 2/6 = 1/3 ⇒ t = 3 h.' }
    ],
    nivel3: [
      { enunciado: 'Qual fórmula dá o tempo <strong>t</strong> de duas torneiras de tempos a e b trabalhando juntas?', opcoes: ['t = (a · b)/(a + b)', 't = (a + b)/2', 't = a + b', 't = a · b'], correta: 0, explicacao: '1/t = (a + b)/(ab) ⇒ t = ab/(a + b).' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pf');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-pf-a'), rngB = document.getElementById('rng-pf-b');
    var valA = document.getElementById('val-pf-a'), valB = document.getElementById('val-pf-b');
    var elRes = document.getElementById('pf-res'), camada = document.getElementById('camada-pf-dinamica');
    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10);
      valA.textContent = a + ' h'; valB.textContent = b + ' h';
      var t = (a * b) / (a + b);
      var fmt = function (v) { return Number.isInteger(v) ? String(v) : v.toFixed(2).replace('.', ','); };
      elRes.innerHTML = '1/' + a + ' + 1/' + b + ' = 1/t &nbsp;⇒&nbsp; <strong>t = ' + fmt(t) + ' h</strong>';
      var pA = Math.min(1, 1 / a), pB = Math.min(1, 1 / b);
      var h = '<rect x="30" y="24" width="380" height="222" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>';
      h += '<text x="220" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Fração do tanque enchida em 1 hora</text>';
      var wMax = 280;
      h += '<text x="48" y="88" font-size="12" font-weight="700" fill="#1d4ed8">Torneira A (1/' + a + ')</text>';
      h += '<rect x="150" y="72" width="' + Math.round(wMax * pA) + '" height="24" rx="6" fill="#3b82f6"/>';
      h += '<text x="48" y="132" font-size="12" font-weight="700" fill="#6d28d9">Torneira B (1/' + b + ')</text>';
      h += '<rect x="150" y="116" width="' + Math.round(wMax * pB) + '" height="24" rx="6" fill="#8b5cf6"/>';
      h += '<rect x="48" y="166" width="344" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
      h += '<text x="220" y="191" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">Juntas: t = (' + a + ' · ' + b + ') ÷ (' + a + ' + ' + b + ')</text>';
      h += '<text x="220" y="213" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">Tempo total = ' + fmt(t) + ' horas</text>';
      camada.innerHTML = h;
    }
    [rngA, rngB].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l06-mod-105-106',
            titulo: 'Desafio: Problemas Fracionários',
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
