/* =========================================================================
   CMAT 8º Ano — Laboratório: Média Simples e Ponderada (Mód. 137–139)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é a média aritmética simples de <strong>6, 8 e 10</strong>?', opcoes: ['8', '7', '9', '12'], correta: 0, explicacao: '(6 + 8 + 10) ÷ 3 = 8.' },
      { enunciado: 'Nota 6 (peso 2) e nota 9 (peso 3): qual é a média ponderada?', opcoes: ['7,8', '7,5', '8,0', '7,2'], correta: 0, explicacao: '(12 + 27) ÷ 5 = 39 ÷ 5 = 7,8.' },
      { enunciado: 'Qual é a média aritmética simples de <strong>4, 7, 9 e 12</strong>?', opcoes: ['8', '7,5', '9', '8,5'], correta: 0, explicacao: '(4 + 7 + 9 + 12) ÷ 4 = 32 ÷ 4 = 8.' },
      { enunciado: 'Se todos os valores de uma lista aumentam em <strong>+2 unidades</strong>, o que acontece com a média aritmética simples?', opcoes: ['Aumenta em 2', 'Permanece igual', 'Dobra', 'Aumenta em 2 vezes a quantidade de itens'], correta: 0, explicacao: 'Somar 2 a cada dado soma 2n ao total; dividindo por n, a média aumenta exatamente 2.' },
      { enunciado: 'Qual é a média aritmética simples de <strong>10 e 20</strong>?', opcoes: ['15', '12', '18', '30'], correta: 0, explicacao: '(10 + 20) ÷ 2 = 30 ÷ 2 = 15.' }
    ],
    nivel2: [
      { enunciado: 'Na média ponderada de 5 (peso 1) e 9 (peso 3), o valor é:', opcoes: ['8', '7', '6', '8,5'], correta: 0, explicacao: '(5 + 27) ÷ 4 = 32 ÷ 4 = 8.' },
      { enunciado: 'A média de <strong>4 notas</strong> de um aluno é <strong>7,5</strong>. Qual é a <strong>soma</strong> dessas 4 notas?', opcoes: ['30', '28', '32', '15'], correta: 0, explicacao: 'Soma = média · quantidade = 7,5 · 4 = 30.' },
      { enunciado: 'Um aluno tirou <strong>7,0</strong> (peso 2), <strong>8,0</strong> (peso 3) e <strong>9,0</strong> (peso 5). Qual é sua média ponderada?', opcoes: ['8,3', '8,0', '8,2', '7,9'], correta: 0, explicacao: '(7 · 2 + 8 · 3 + 9 · 5) ÷ (2 + 3 + 5) = (14 + 24 + 45) ÷ 10 = 83 ÷ 10 = 8,3.' },
      { enunciado: 'Três amigos têm média de idade <strong>14 anos</strong>. Se um quarto amigo de <strong>18 anos</strong> entrar no grupo, qual será a nova média?', opcoes: ['15 anos', '16 anos', '14,5 anos', '15,5 anos'], correta: 0, explicacao: 'Soma inicial = 3 · 14 = 42. Nova soma = 42 + 18 = 60. Nova média = 60 ÷ 4 = 15 anos.' },
      { enunciado: 'Em uma empresa, <strong>4 funcionários</strong> ganham R$ 2.000 e <strong>1 gerente</strong> ganha R$ 7.000. Qual é o salário médio da equipe?', opcoes: ['R$ 3.000', 'R$ 4.500', 'R$ 2.500', 'R$ 3.500'], correta: 0, explicacao: 'Média ponderada = (4 · 2.000 + 1 · 7.000) ÷ 5 = 15.000 ÷ 5 = R$ 3.000.' }
    ],
    nivel3: [
      { enunciado: 'Na fórmula da média ponderada, dividimos sempre pela:', opcoes: ['Soma dos pesos', 'Quantidade de provas', 'Maior nota', 'Menor peso'], correta: 0, explicacao: 'Denominador = Σ pᵢ.' },
      { enunciado: 'Em um curso, a prova 1 tem <strong>peso 2</strong> e a prova 2 tem <strong>peso 3</strong>. Um estudante tirou <strong>6,0</strong> na prova 1. Qual nota mínima precisa tirar na prova 2 para alcançar média ponderada <strong>7,8</strong>?', opcoes: ['9,0', '8,5', '9,6', '8,8'], correta: 0, explicacao: '(6 · 2 + x · 3) ÷ 5 = 7,8 ⇒ 12 + 3x = 39 ⇒ 3x = 27 ⇒ x = 9,0.' },
      { enunciado: 'A média aritmética simples de <strong>5 números</strong> é <strong>12</strong>. Se retirarmos o número <strong>20</strong>, qual será a média dos 4 números restantes?', opcoes: ['10', '11', '8', '9'], correta: 0, explicacao: 'Soma inicial = 5 · 12 = 60. Retirando 20, sobram 60 − 20 = 40. Nova média = 40 ÷ 4 = 10.' },
      { enunciado: 'Em uma avaliação com nota <strong>7</strong> (peso 1), nota <strong>8</strong> (peso p) e nota <strong>10</strong> (peso 2), a média ponderada foi <strong>8,6</strong>. Qual é o valor do peso <strong>p</strong>?', opcoes: ['1', '2', '3', '4'], correta: 1, explicacao: '(7 · 1 + 8 · p + 10 · 2) ÷ (1 + p + 2) = 8,6 ⇒ 27 + 8p = 8,6(3 + p) = 25,8 + 8,6p ⇒ 1,2 = 0,6p ⇒ p = 2.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-tm');
    if (!svg) return;
    iniciado = true;
    var r1 = document.getElementById('rng-tm-n1'), r2 = document.getElementById('rng-tm-n2'), rp = document.getElementById('rng-tm-p2');
    var v1 = document.getElementById('val-tm-n1'), v2 = document.getElementById('val-tm-n2'), vp = document.getElementById('val-tm-p2');
    var elRes = document.getElementById('tm-res'), camada = document.getElementById('camada-tm-dinamica');
    function desenhar() {
      var n1 = parseInt(r1.value, 10), n2 = parseInt(r2.value, 10), p2 = parseInt(rp.value, 10);
      v1.textContent = n1; v2.textContent = n2; vp.textContent = p2;
      var ma = (n1 + n2) / 2, mp = (n1 * 1 + n2 * p2) / (1 + p2);
      elRes.innerHTML = 'Média Simples: <strong>' + ma.toFixed(2).replace('.', ',') + '</strong> • Ponderada: <strong>' + mp.toFixed(2).replace('.', ',') + '</strong>';
      var h = '<rect x="24" y="24" width="392" height="222" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>';
      var bars = [['Nota 1', n1, '#94a3b8'], ['Nota 2 (×' + p2 + ')', n2, '#7c3aed'], ['Média Simples', ma, '#2563eb'], ['Média Ponderada', mp, '#16a34a']];
      bars.forEach(function (b, idx) {
        var y = 48 + idx * 48, bw = Math.round((b[1] / 10) * 210);
        h += '<text x="38" y="' + (y + 18) + '" font-size="11.5" font-weight="800" fill="#0f172a">' + b[0] + '</text>';
        h += '<rect x="160" y="' + y + '" width="' + Math.max(6, bw) + '" height="26" rx="6" fill="' + b[2] + '"/>';
        h += '<text x="' + (168 + Math.max(6, bw)) + '" y="' + (y + 18) + '" font-size="12" font-weight="800" fill="#0f172a">' + b[1].toFixed(1).replace('.', ',') + '</text>';
      });
      camada.innerHTML = h;
    }
    [r1, r2, rp].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l07-mod-137-139', titulo: 'Desafio: Tipos de Média', banco: BANCO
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
