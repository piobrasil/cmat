/* =========================================================================
   CMAT 8º Ano — Laboratório: Problemas com Inequações (Mód. 148–150)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'A expressão <strong>"no máximo R$ 100"</strong> traduz-se por:', opcoes: ['≤ 100', '≥ 100', '< 100', '> 100'], correta: 0, explicacao: 'No máximo significa menor ou igual (≤).' },
      { enunciado: 'Com R$ 100 e taxa fixa R$ 20, quantos itens de R$ 12 cabem no máximo?', opcoes: ['6 itens', '7 itens', '8 itens', '5 itens'], correta: 0, explicacao: '20 + 12x ≤ 100 ⇒ 12x ≤ 80 ⇒ x ≤ 6,66 ⇒ máx. 6 itens.' },
      { enunciado: 'A expressão <strong>"pelo menos 18 anos"</strong> traduz-se matematicamente por:', opcoes: ['x ≤ 18', 'x < 18', 'x ≥ 18', 'x > 18'], correta: 2, explicacao: '"Pelo menos" significa maior ou igual (≥).' },
      { enunciado: 'Qual é o <strong>menor número inteiro</strong> que satisfaz a inequação <strong>x > 4</strong>?', opcoes: ['4', '5', '3', '6'], correta: 1, explicacao: 'Como a desigualdade é estrita (>), 4 não serve; o menor inteiro é 5.' },
      { enunciado: 'Qual é o <strong>maior número inteiro</strong> que satisfaz <strong>2x ≤ 14</strong>?', opcoes: ['6', '8', '5', '7'], correta: 3, explicacao: '2x ≤ 14 ⇒ x ≤ 7 ⇒ o maior inteiro possível é 7.' }
    ],
    nivel2: [
      { enunciado: 'Para ter lucro, um artesão precisa vender <strong>x > 7,2 peças</strong>. O mínimo inteiro de peças é:', opcoes: ['8 peças', '7 peças', '6 peças', '9 peças'], correta: 0, explicacao: '7 não basta; o primeiro inteiro maior que 7,2 é 8!' },
      { enunciado: 'Com <strong>R$ 80</strong>, Clara paga R$ 20 de frete e compra camisetas de <strong>R$ 15</strong> cada. Quantas camisetas ela pode comprar no máximo?', opcoes: ['4 camisetas', '5 camisetas', '3 camisetas', '6 camisetas'], correta: 0, explicacao: '20 + 15x ≤ 80 ⇒ 15x ≤ 60 ⇒ x ≤ 4 camisetas.' },
      { enunciado: 'Um estacionamento cobra R$ 10 fixos mais R$ 4 por hora. Por quantas horas inteiras, no máximo, um carro fica pagando <strong>até R$ 30</strong>?', opcoes: ['4 horas', '6 horas', '5 horas', '7 horas'], correta: 2, explicacao: '10 + 4x ≤ 30 ⇒ 4x ≤ 20 ⇒ x ≤ 5 horas.' },
      { enunciado: 'Para superar a meta, a soma de duas notas (8 e x) precisa ser <strong>maior que 15</strong>. Qual é o valor mínimo inteiro de x?', opcoes: ['7', '8', '6', '9'], correta: 1, explicacao: '8 + x > 15 ⇒ x > 7 ⇒ o menor inteiro é 8.' },
      { enunciado: 'Um triângulo tem lados de <strong>6 cm</strong>, <strong>9 cm</strong> e <strong>x cm</strong>. Para o perímetro ser <strong>menor que 24 cm</strong>, deve-se ter:', opcoes: ['x < 9', 'x ≤ 9', 'x > 9', 'x < 15'], correta: 0, explicacao: '6 + 9 + x < 24 ⇒ 15 + x < 24 ⇒ x < 9.' }
    ],
    nivel3: [
      { enunciado: 'Plano A: 40 + 2x • Plano B: 20 + 4x. A partir de quantas entregas A fica mais barato que B?', opcoes: ['11 entregas', '10 entregas', '9 entregas', '12 entregas'], correta: 0, explicacao: '40 + 2x < 20 + 4x ⇒ x > 10 ⇒ a partir de 11!' },
      { enunciado: 'Resolva a inequação <strong>15 − 3x < 3</strong>. O menor valor inteiro de x que satisfaz essa condição é:', opcoes: ['4', '5', '3', '6'], correta: 1, explicacao: '−3x < −12 ⇒ multiplicando por −1 e invertendo o sinal: x > 4 ⇒ menor inteiro é 5.' },
      { enunciado: 'A operadora X cobra <strong>R$ 50</strong> fixos mais <strong>R$ 2</strong> por gigabyte extra. A operadora Y cobra <strong>R$ 26</strong> fixos mais <strong>R$ 5</strong> por gigabyte extra. A partir de quantos gigabytes extras a operadora X é <strong>mais barata</strong> que a Y?', opcoes: ['8 GB extras', '9 GB extras', '7 GB extras', '10 GB extras'], correta: 1, explicacao: '50 + 2x < 26 + 5x ⇒ 24 < 3x ⇒ x > 8 ⇒ a partir de 9 GB extras.' },
      { enunciado: 'Um número inteiro <strong>n</strong> é tal que seu triplo menos 7 é <strong>maior que 14</strong> e seu dobro mais 3 é <strong>menor ou igual a 21</strong>. Quantos valores inteiros n pode assumir?', opcoes: ['1 valor', '2 valores', '3 valores', '4 valores'], correta: 1, explicacao: '3n − 7 > 14 ⇒ 3n > 21 ⇒ n > 7. E 2n + 3 ≤ 21 ⇒ 2n ≤ 18 ⇒ n ≤ 9. Logo n ∈ {8, 9}: 2 valores inteiros.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pi');
    if (!svg) return;
    iniciado = true;
    var rO = document.getElementById('rng-pi-o'), rF = document.getElementById('rng-pi-f'), rP = document.getElementById('rng-pi-p');
    var vO = document.getElementById('val-pi-o'), vF = document.getElementById('val-pi-f'), vP = document.getElementById('val-pi-p');
    var elRes = document.getElementById('pi-res'), camada = document.getElementById('camada-pi-dinamica');
    function desenhar() {
      var O = parseInt(rO.value, 10), F = parseInt(rF.value, 10), P = parseInt(rP.value, 10);
      vO.textContent = 'R$ ' + O; vF.textContent = 'R$ ' + F; vP.textContent = 'R$ ' + P;
      var maxEx = (O - F) / P, maxInt = Math.max(0, Math.floor(maxEx)), gasto = F + maxInt * P;
      elRes.innerHTML = F + ' + ' + P + 'x ≤ ' + O + ' ⇒ x ≤ ' + maxEx.toFixed(2).replace('.', ',') + ' ⇒ <strong>Máximo: ' + maxInt + ' itens</strong> (gasta R$ ' + gasto + ')';
      var h = '<rect x="24" y="28" width="392" height="218" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>';
      var pct = Math.min(1, gasto / O), bw = Math.round(330 * pct);
      h += '<text x="220" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Orçamento: R$ ' + O + ' (Taxa fixa: R$ ' + F + ')</text>';
      h += '<rect x="55" y="92" width="330" height="38" rx="8" fill="#e2e8f0"/>';
      h += '<rect x="55" y="92" width="' + bw + '" height="38" rx="8" fill="#16a34a"/>';
      h += '<text x="220" y="117" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">Usado: R$ ' + gasto + ' (' + maxInt + ' itens)</text>';
      h += '<text x="220" y="178" text-anchor="middle" font-size="15" font-weight="800" fill="#1e40af">Troco restante: R$ ' + (O - gasto) + ' (&lt; R$ ' + P + ')</text>';
      camada.innerHTML = h;
    }
    [rO, rF, rP].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-148-150', titulo: 'Desafio: Problemas de Inequações', banco: BANCO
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
