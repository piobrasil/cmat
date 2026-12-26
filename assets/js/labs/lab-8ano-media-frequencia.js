/* =========================================================================
   CMAT 8º Ano — Laboratório: Média em Tabela de Frequência (Mód. 140–141)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: '2 alunos tiraram 6, 3 tiraram 8 e 5 tiraram 10. Qual é o total de alunos (Σ fᵢ)?', opcoes: ['10 alunos', '3 alunos', '24 alunos', '8 alunos'], correta: 0, explicacao: '2 + 3 + 5 = 10 alunos.' },
      { enunciado: 'Na tabela acima, qual é a média da turma?', opcoes: ['8,6', '8,0', '9,0', '7,8'], correta: 0, explicacao: '(12 + 24 + 50) ÷ 10 = 86 ÷ 10 = 8,6.' },
      { enunciado: 'A fórmula da média em uma tabela de frequência é:', opcoes: ['Σ xᵢ ÷ Σ fᵢ', 'Σ(xᵢ · fᵢ) ÷ Σ fᵢ', 'Σ fᵢ ÷ Σ xᵢ', 'Σ(xᵢ + fᵢ) ÷ 2'], correta: 1, explicacao: 'Multiplica-se cada valor xᵢ pela sua frequência fᵢ, soma-se tudo e divide-se pela soma das frequências.' },
      { enunciado: 'Se <strong>4 alunos</strong> têm 13 anos e <strong>6 alunos</strong> têm 14 anos, qual é o total de produtos Σ(xᵢ · fᵢ)?', opcoes: ['27', '135', '136', '10'], correta: 2, explicacao: '4 · 13 + 6 · 14 = 52 + 84 = 136.' },
      { enunciado: 'Se Σ(xᵢ · fᵢ) = <strong>150</strong> e Σ fᵢ = <strong>20</strong>, qual é a média?', opcoes: ['7,0', '8,5', '6,5', '7,5'], correta: 3, explicacao: '150 ÷ 20 = 7,5.' }
    ],
    nivel2: [
      { enunciado: 'Em 10 jogos: 0 gols (2×), 1 gol (5×), 2 gols (3×). A média de gols/jogo é:', opcoes: ['1,1', '1,0', '1,5', '2,0'], correta: 0, explicacao: '(0 + 5 + 6) ÷ 10 = 1,1.' },
      { enunciado: 'Número de filhos em 10 famílias: 0 filhos (3×), 1 filho (4×), 2 filhos (3×). Qual é a média?', opcoes: ['0,7', '1,0', '1,2', '1,5'], correta: 1, explicacao: '(0 · 3 + 1 · 4 + 2 · 3) ÷ (3 + 4 + 3) = 10 ÷ 10 = 1,0.' },
      { enunciado: 'Em 5 provas: nota 6 (2×), nota 8 (2×) e nota 10 (1×). Qual é a média?', opcoes: ['8,0', '7,2', '7,6', '8,4'], correta: 2, explicacao: '(12 + 16 + 10) ÷ 5 = 38 ÷ 5 = 7,6.' },
      { enunciado: '4 alunos tiraram nota <strong>5</strong> e 1 aluno tirou nota <strong>10</strong>. Qual é a média desse grupo?', opcoes: ['7,5', '7,0', '5,5', '6,0'], correta: 3, explicacao: '(4 · 5 + 1 · 10) ÷ 5 = 30 ÷ 5 = 6,0.' },
      { enunciado: 'Num campeonato: 1 ponto (2 jogos), 3 pontos (5 jogos) e 0 pontos (3 jogos). Qual é a média de pontos por jogo?', opcoes: ['1,3', '1,7', '2,0', '1,5'], correta: 1, explicacao: '(2 · 1 + 5 · 3 + 3 · 0) ÷ 10 = 17 ÷ 10 = 1,7.' }
    ],
    nivel3: [
      { enunciado: 'Por que NÃO dividimos pelo número de linhas da tabela ao calcular a média?', opcoes: ['Porque cada linha tem peso igual à sua frequência fᵢ', 'Porque não existe divisão', 'Porque a soma dá zero', 'Apenas por convenção'], correta: 0, explicacao: 'O total de dados é Σ fᵢ.' },
      { enunciado: 'Em uma tabela, 3 alunos tiraram nota 6, 5 tiraram nota 8 e <strong>k</strong> alunos tiraram nota 10. Se a média foi <strong>7,8</strong>, quanto vale k?', opcoes: ['1', '2', '3', '4'], correta: 1, explicacao: '(18 + 40 + 10k) ÷ (8 + k) = 7,8 ⇒ 58 + 10k = 62,4 + 7,8k ⇒ 2,2k = 4,4 ⇒ k = 2.' },
      { enunciado: 'Numa pesquisa com 20 alunos, as idades foram: 12 anos (5 alunos), 13 anos (10 alunos) e 14 anos (5 alunos). Qual é a idade média?', opcoes: ['12,5 anos', '13,5 anos', '13,0 anos', '12,8 anos'], correta: 2, explicacao: '(5 · 12 + 10 · 13 + 5 · 14) ÷ 20 = (60 + 130 + 70) ÷ 20 = 260 ÷ 20 = 13,0 anos.' },
      { enunciado: 'As notas de uma prova tiveram a seguinte distribuição: nota 5 (2 alunos), nota 7 (4 alunos) e nota <strong>x</strong> (4 alunos). Se a média da turma foi <strong>7,4</strong>, quanto vale x?', opcoes: ['8', '8,5', '9,5', '9'], correta: 3, explicacao: 'Total de alunos = 10. Logo (2 · 5 + 4 · 7 + 4x) ÷ 10 = 7,4 ⇒ 38 + 4x = 74 ⇒ 4x = 36 ⇒ x = 9.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-mf');
    if (!svg) return;
    iniciado = true;
    var r1 = document.getElementById('rng-mf-f1'), r2 = document.getElementById('rng-mf-f2'), r3 = document.getElementById('rng-mf-f3');
    var v1 = document.getElementById('val-mf-f1'), v2 = document.getElementById('val-mf-f2'), v3 = document.getElementById('val-mf-f3');
    var elRes = document.getElementById('mf-res'), camada = document.getElementById('camada-mf-dinamica');
    function desenhar() {
      var f1 = parseInt(r1.value, 10), f2 = parseInt(r2.value, 10), f3 = parseInt(r3.value, 10);
      v1.textContent = f1; v2.textContent = f2; v3.textContent = f3;
      var N = Math.max(1, f1 + f2 + f3), soma = 6 * f1 + 8 * f2 + 10 * f3, med = soma / N;
      elRes.innerHTML = 'Σ(xᵢ·fᵢ) = ' + soma + ' ÷ ' + N + ' alunos = <strong>' + med.toFixed(2).replace('.', ',') + '</strong>';
      var h = '<rect x="24" y="20" width="392" height="230" rx="10" fill="#fff" stroke="#cbd5e1"/>';
      var rows = [['Nota 6', f1, 6 * f1, '#3b82f6'], ['Nota 8', f2, 8 * f2, '#10b981'], ['Nota 10', f3, 10 * f3, '#8b5cf6']];
      h += '<text x="72" y="48" font-size="12" font-weight="800" fill="#475569">Nota (xᵢ)</text>';
      h += '<text x="190" y="48" font-size="12" font-weight="800" fill="#475569">Freq. (fᵢ)</text>';
      h += '<text x="310" y="48" font-size="12" font-weight="800" fill="#475569">Produto (xᵢ·fᵢ)</text>';
      rows.forEach(function (r, idx) {
        var y = 84 + idx * 44;
        h += '<line x1="36" y1="' + (y - 24) + '" x2="404" y2="' + (y - 24) + '" stroke="#e2e8f0"/>';
        h += '<text x="72" y="' + y + '" font-size="14" font-weight="800" fill="' + r[3] + '">' + r[0] + '</text>';
        h += '<text x="190" y="' + y + '" font-size="14" font-weight="800" fill="#0f172a">' + r[1] + '</text>';
        h += '<text x="310" y="' + y + '" font-size="14" font-weight="800" fill="#0f172a">' + r[2] + '</text>';
      });
      h += '<rect x="36" y="198" width="368" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>';
      h += '<text x="220" y="223" text-anchor="middle" font-size="14" font-weight="800" fill="#15803d">Média = ' + soma + ' ÷ ' + N + ' = ' + med.toFixed(2).replace('.', ',') + '</text>';
      camada.innerHTML = h;
    }
    [r1, r2, r3].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l07-mod-140-141', titulo: 'Desafio: Média em Tabela', banco: BANCO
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
