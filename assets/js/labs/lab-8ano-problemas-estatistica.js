/* =========================================================================
   CMAT 8º Ano — Laboratório: Problemas de Estatística (Mód. 143–144)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Para ter média <strong>8,0</strong> em 4 provas, a soma total das notas precisa ser:', opcoes: ['32 pontos', '24 pontos', '16 pontos', '40 pontos'], correta: 0, explicacao: 'Soma = 8 · 4 = 32 pontos.' },
      { enunciado: 'Se a soma das 3 primeiras provas é 23, quanto falta na 4ª para atingir média 8?', opcoes: ['9,0', '8,0', '7,0', '10,0'], correta: 0, explicacao: '32 − 23 = 9,0.' }
    ],
    nivel2: [
      { enunciado: 'A média de 5 números é 10. Adicionando o número 16, a nova média dos 6 números é:', opcoes: ['11', '12', '13', '10,5'], correta: 0, explicacao: '(50 + 16) ÷ 6 = 66 ÷ 6 = 11.' }
    ],
    nivel3: [
      { enunciado: 'Se 3 provas somam 20 pontos, é possível atingir média 8,0 em 4 provas (nota máx. 10)?', opcoes: ['Não, pois precisaria tirar 12', 'Sim, tirando 10', 'Sim, tirando 9', 'Sim, tirando 8'], correta: 0, explicacao: '32 − 20 = 12 > 10 (impossível!).' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pe');
    if (!svg) return;
    iniciado = true;
    var rS = document.getElementById('rng-pe-s3'), rM = document.getElementById('rng-pe-m');
    var vS = document.getElementById('val-pe-s3'), vM = document.getElementById('val-pe-m');
    var elRes = document.getElementById('pe-res'), camada = document.getElementById('camada-pe-dinamica');
    function desenhar() {
      var s3 = parseInt(rS.value, 10), m = parseInt(rM.value, 10), alvo = 4 * m, falta = alvo - s3;
      vS.textContent = s3 + ' pts'; vM.textContent = m + ',0';
      var possivel = (falta >= 0 && falta <= 10);
      elRes.innerHTML = possivel
        ? '<span style="color:#16a34a;">✓ Precisa tirar <strong>' + falta + ',0</strong> na 4ª prova!</span>'
        : (falta > 10 ? '<span style="color:#dc2626;">✕ Precisaria de ' + falta + ',0 (acima da nota máxima 10!)</span>' : '<span style="color:#2563eb;">✓ Meta já superada!</span>');
      var h = '';
      [[26,'#dbeafe','#2563eb','Meta para 4 provas (média ' + m + '): Soma = 4 × ' + m + ' = ' + alvo + ' pontos'],
       [98,'#ede9fe','#7c3aed','Já conquistado em 3 provas: ' + s3 + ' pontos'],
       [170, possivel ? '#dcfce7' : '#fee2e2', possivel ? '#16a34a' : '#dc2626', '4ª prova = ' + alvo + ' − ' + s3 + ' = ' + falta + ' pontos']].forEach(function (b) {
        h += '<rect x="20" y="' + b[0] + '" width="400" height="54" rx="10" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (b[0] + 32) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">' + b[3] + '</text>';
      });
      camada.innerHTML = h;
    }
    [rS, rM].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l07-mod-143-144', titulo: 'Desafio: Problemas de Estatística', banco: BANCO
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
