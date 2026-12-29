/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (7º Ano • Coleção Infinito 2027)
   Piloto: Livro 1 • O ser humano e o mundo • Matemática • Módulos 3 e 4
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('livro_aplicacao'|'revisao_anterior'|'autoral_piloto'|'provisoria_sem_pdf'),
              origemLabel, tempo (30|60|90), q, svg (opcional), alts[4], correta, res
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var WATERMARK = '<text x="412" y="138" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';

  // Figura 1 (Abertura): Reta numérica com pontos P e Q ao redor da origem
  var SVG_RETA_ABERTURA =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta numérica com os pontos P em −4 e Q em −1">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<line x1="28" y1="78" x2="392" y2="78" stroke="#0f172a" stroke-width="2.5"/>' +
      '<polygon points="396,78 386,72 386,84" fill="#0f172a"/>' +
      '<polygon points="24,78 34,72 34,84" fill="#0f172a"/>' +
      // Ticks de -6 a +6 (passo 26, origem x=210)
      '<g stroke="#334155" stroke-width="1.5" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#334155">' +
        '<line x1="54" y1="71" x2="54" y2="85"/><text x="54" y="103" stroke="none">−6</text>' +
        '<line x1="80" y1="72" x2="80" y2="84"/>' +
        '<line x1="106" y1="71" x2="106" y2="85"/><text x="106" y="103" stroke="none">−4</text>' +
        '<line x1="132" y1="72" x2="132" y2="84"/>' +
        '<line x1="158" y1="71" x2="158" y2="85"/><text x="158" y="103" stroke="none">−2</text>' +
        '<line x1="184" y1="72" x2="184" y2="84"/>' +
        '<line x1="210" y1="68" x2="210" y2="88" stroke="#dc2626" stroke-width="2.6"/><text x="210" y="105" stroke="none" fill="#dc2626">0</text>' +
        '<line x1="236" y1="72" x2="236" y2="84"/>' +
        '<line x1="262" y1="71" x2="262" y2="85"/><text x="262" y="103" stroke="none">+2</text>' +
        '<line x1="288" y1="72" x2="288" y2="84"/>' +
        '<line x1="314" y1="71" x2="314" y2="85"/><text x="314" y="103" stroke="none">+4</text>' +
        '<line x1="340" y1="72" x2="340" y2="84"/>' +
        '<line x1="366" y1="71" x2="366" y2="85"/><text x="366" y="103" stroke="none">+6</text>' +
      '</g>' +
      '<circle cx="106" cy="78" r="8" fill="#2563eb" stroke="#fff" stroke-width="2"/>' +
      '<text x="106" y="57" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="800" fill="#1d4ed8">P</text>' +
      '<circle cx="184" cy="78" r="8" fill="#7c3aed" stroke="#fff" stroke-width="2"/>' +
      '<text x="184" y="57" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="800" fill="#6d28d9">Q</text>' +
      WATERMARK +
    '</svg>';

  // Figura 2 (Abertura): Dois termômetros de cidades diferentes (Caio e Letícia)
  var SVG_TERMOMETROS =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dois termômetros: Cidade A marca −6 °C e Cidade B marca +6 °C">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      // Termômetro A (-6°C)
      '<rect x="44" y="24" width="144" height="92" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
      '<text x="116" y="46" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">CIDADE A</text>' +
      '<rect x="64" y="60" width="104" height="38" rx="6" fill="#0f172a"/>' +
      '<text x="116" y="86" text-anchor="middle" font-family="ui-monospace,monospace" font-size="22" font-weight="800" fill="#38bdf8">−6 °C</text>' +
      // Termômetro B (+6°C)
      '<rect x="232" y="24" width="144" height="92" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.5"/>' +
      '<text x="304" y="46" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#9a3412">CIDADE B</text>' +
      '<rect x="252" y="60" width="104" height="38" rx="6" fill="#0f172a"/>' +
      '<text x="304" y="86" text-anchor="middle" font-family="ui-monospace,monospace" font-size="22" font-weight="800" fill="#fb923c">+6 °C</text>' +
      // Ícone central de simetria
      '<line x1="188" y1="70" x2="232" y2="70" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="210" cy="70" r="12" fill="#fff" stroke="#dc2626" stroke-width="2"/>' +
      '<text x="210" y="75" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#dc2626">0</text>' +
      WATERMARK +
    '</svg>';

  // Figura 3 (Fechamento): Arcos de simetria em relação à origem 0
  var SVG_SIMETRIA_OPOSTOS =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta numérica com pontos simétricos K e +5 em relação ao zero">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<path d="M 80 78 Q 145 20 210 78" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<path d="M 210 78 Q 275 20 340 78" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<text x="145" y="38" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">5 unidades</text>' +
      '<text x="275" y="38" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">5 unidades</text>' +
      '<line x1="28" y1="78" x2="392" y2="78" stroke="#0f172a" stroke-width="2.5"/>' +
      '<polygon points="396,78 386,72 386,84" fill="#0f172a"/>' +
      '<polygon points="24,78 34,72 34,84" fill="#0f172a"/>' +
      '<line x1="210" y1="67" x2="210" y2="89" stroke="#dc2626" stroke-width="2.6"/>' +
      '<text x="210" y="108" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="800" fill="#dc2626">0</text>' +
      '<circle cx="80" cy="78" r="8" fill="#7c3aed" stroke="#fff" stroke-width="2"/>' +
      '<text x="80" y="108" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="800" fill="#6d28d9">K</text>' +
      '<circle cx="340" cy="78" r="8" fill="#16a34a" stroke="#fff" stroke-width="2"/>' +
      '<text x="340" y="108" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#15803d">+5</text>' +
      WATERMARK +
    '</svg>';

  // Figura 4 (Fechamento): Bloco do caderno com | ? | = 8
  var SVG_MODULO_INTERROGACAO =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Expressão com barras de módulo: valor absoluto de um número oculto igual a 8">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="70" y="24" width="280" height="92" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="126" y1="42" x2="126" y2="100" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="142" y="46" width="52" height="50" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="168" y="80" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="28" font-weight="900" fill="#b45309">?</text>' +
      '<line x1="210" y1="42" x2="210" y2="100" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>' +
      '<text x="266" y="82" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="34" font-weight="900" fill="#1d4ed8">= 8</text>' +
      WATERMARK +
    '</svg>';

  window.CMAT_ARENA_BANCO['7ef-l01-mod-03-04'] = {
    titulo: 'Números opostos e valor absoluto',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 3 e 4',
    moduloAnterior: 'Módulos 1 e 2',

    // 8 questões para Abertura (padrão 5 = 3F + 2M; expandido 8 = 5F + 3M)
    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2',
        tempo: 30,
        q: 'Qual afirmação sobre o número <strong>0 (zero)</strong> é verdadeira no conjunto dos números inteiros?',
        alts: [
          'O zero é um número positivo.',
          'O zero é um número negativo.',
          'O zero não é positivo nem negativo.',
          'O zero não pertence ao conjunto ℤ.'
        ],
        correta: 2,
        res: 'O zero é a origem da reta numérica e não possui sinal: não é positivo nem negativo.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2',
        tempo: 30,
        q: 'Qual símbolo representa o conjunto dos <strong>números inteiros positivos</strong> (sem o zero)?',
        alts: ['ℤ<sub>+</sub>', 'ℤ*', 'ℤ*<sub>+</sub>', 'ℤ<sub>−</sub>'],
        correta: 2,
        res: 'O asterisco (*) exclui o zero e o sinal (+) mantém apenas os positivos: ℤ*₊ = {+1, +2, +3, …}.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2',
        tempo: 30,
        q: 'Observe os pontos <strong>P</strong> e <strong>Q</strong> na reta numérica. Quais números eles representam?',
        svg: SVG_RETA_ABERTURA,
        alts: ['P = −4 e Q = −1', 'P = −4 e Q = −2', 'P = −5 e Q = −1', 'P = −3 e Q = +1'],
        correta: 0,
        res: 'Contando de 1 em 1 à esquerda do zero: Q está em −1 e P está em −4.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 3–4',
        tempo: 30,
        q: 'Duas cidades registram <strong>−6 °C</strong> e <strong>+6 °C</strong>. O que essas duas temperaturas têm em comum?',
        svg: SVG_TERMOMETROS,
        alts: [
          'Ambas estão acima de zero.',
          'Ambas estão à mesma distância de 0 °C.',
          'Ambas representam o mesmo valor térmico.',
          'Não têm nenhuma relação numérica.'
        ],
        correta: 1,
        res: '−6 e +6 estão ambos a 6 unidades de distância do zero, mas em lados opostos!'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2',
        tempo: 30,
        q: 'No campeonato, um time marcou <strong>13 gols</strong> e sofreu <strong>14 gols</strong>. Seu saldo de gols é:',
        alts: ['+1', '0', '−1', '−27'],
        correta: 2,
        res: 'Quando sofre mais gols do que marca, o saldo fica negativo: 13 − 14 = −1.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2',
        tempo: 60,
        q: 'Qual é a diferença entre os conjuntos <strong>“inteiros positivos”</strong> e <strong>“inteiros não negativos”</strong>?',
        alts: [
          'Não há diferença: são exatamente iguais.',
          '“Não negativos” inclui o zero; “positivos” exclui o zero.',
          '“Positivos” inclui o zero; “não negativos” exclui o zero.',
          '“Não negativos” contém números negativos ímpares.'
        ],
        correta: 1,
        res: 'Como o zero não é negativo, ele entra em “não negativos” (ℤ₊), mas não em “positivos” (ℤ*₊).'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2',
        tempo: 60,
        q: 'Em relação ao número <strong>−7</strong> na reta numérica, seu <strong>antecessor</strong> e seu <strong>sucessor</strong> são:',
        alts: [
          'Antecessor −6 e sucessor −8',
          'Antecessor −8 e sucessor −6',
          'Antecessor +6 e sucessor +8',
          'Antecessor −8 e sucessor +7'
        ],
        correta: 1,
        res: 'Antecessor fica 1 unidade à esquerda (−8) e sucessor 1 unidade à direita (−6).'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 3–4',
        tempo: 60,
        q: 'Na reta numérica, dobrando o papel exatamente sobre o <strong>0</strong>, sobre qual ponto cai o <strong>−3</strong>?',
        alts: ['Sobre o −3', 'Sobre o 0', 'Sobre o +3', 'Sobre o −6'],
        correta: 2,
        res: 'O 0 funciona como eixo de simetria: −3 encontra exatamente seu oposto +3.'
      }
    ],

    // 12 questões para Fechamento (padrão 8 = 4F + 3M + 1D; expandido 12 = 6F + 4M + 2D)
    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 30,
        q: 'Qual é a ideia <strong>oposta</strong> à situação: <em>“Sacar R$ 350,00 de uma conta bancária”</em>?',
        alts: [
          'Gastar R$ 350,00 no cartão',
          'Depositar R$ 350,00 na conta bancária',
          'Perder R$ 350,00 na rua',
          'Pagar uma dívida de R$ 350,00'
        ],
        correta: 1,
        res: 'Sacar reduz o saldo (−350); a ação simétrica que anula essa variação é depositar (+350).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 30,
        q: 'Na reta simétrica abaixo, qual número corresponde ao ponto <strong>K</strong>?',
        svg: SVG_SIMETRIA_OPOSTOS,
        alts: ['+5', '0', '−5', '−10'],
        correta: 2,
        res: 'K está à mesma distância do zero que +5 (5 unidades), porém no lado esquerdo: K = −5.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 30,
        q: 'Qual é o valor de <strong>|−207|</strong>?',
        alts: ['−207', '207', '0', '27'],
        correta: 1,
        res: 'O módulo mede a distância até o zero na reta numérica, portanto |−207| = 207.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 30,
        q: 'Complete corretamente: <strong>“+53 é o ________ de −53.”</strong>',
        alts: ['inverso', 'dobro', 'oposto (ou simétrico)', 'antecessor'],
        correta: 2,
        res: 'Números com mesmo valor absoluto e sinais contrários são opostos ou simétricos.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 30,
        q: 'Qual afirmação sobre <strong>valor absoluto (módulo)</strong> está correta?',
        alts: [
          'O módulo de um número negativo é negativo.',
          'O módulo nunca é negativo, pois representa distância.',
          'O módulo de zero é igual a 1.',
          'Dois números opostos têm módulos diferentes.'
        ],
        correta: 1,
        res: 'Como distância até a origem, |x| ≥ 0 para qualquer inteiro x, e |+a| = |−a|.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 30,
        q: 'O simétrico de <strong>+19</strong> somado ao valor de <strong>|0|</strong> é igual a:',
        alts: ['+19', '−19', '0', '−18'],
        correta: 1,
        res: 'O simétrico de +19 é −19, e |0| = 0; logo −19 + 0 = −19.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 60,
        q: 'Atenção para não confundir! Qual alternativa compara corretamente <strong>oposto</strong> e <strong>inverso</strong> de <strong>+3</strong>?',
        alts: [
          'Oposto é +<span class="frac"><span class="num">1</span><span class="den">3</span></span> e inverso é −3.',
          'Oposto e inverso de +3 são ambos −3.',
          'Oposto é −3 e inverso é +<span class="frac"><span class="num">1</span><span class="den">3</span></span>.',
          'Oposto é −3 e inverso é −<span class="frac"><span class="num">1</span><span class="den">3</span></span>.'
        ],
        correta: 2,
        res: 'Oposto troca o sinal (+3 → −3). Inverso troca numerador e denominador (+3 → +1/3).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 60,
        q: 'Um estudante esqueceu qual número estava dentro das barras do módulo. Quantos números inteiros tornam a igualdade verdadeira?',
        svg: SVG_MODULO_INTERROGACAO,
        alts: [
          'Apenas um: o +8.',
          'Apenas um: o −8.',
          'Dois números: −8 e +8.',
          'Infinitos números.'
        ],
        correta: 2,
        res: 'Tanto −8 quanto +8 estão a 8 unidades de distância do zero: |−8| = 8 e |+8| = 8.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 60,
        q: 'Qual é o único número inteiro que é igual ao seu próprio oposto (não possui outro número distinto como simétrico)?',
        alts: ['+1', '−1', '0', 'Não existe'],
        correta: 2,
        res: 'O zero é o ponto de dobra da reta e não tem sinal: oposto(0) = 0.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 60,
        q: 'Qual é a ideia oposta a: <em>“Marcar 5 gols e sofrer 2 gols em uma partida”</em>?',
        alts: [
          'Marcar 5 gols e não sofrer gols',
          'Sofrer 5 gols e marcar 2 gols',
          'Marcar 2 gols e marcar 5 gols',
          'Empatar em 0 a 0'
        ],
        correta: 1,
        res: 'Cada ação se inverte: marcar 5 ↔ sofrer 5, e sofrer 2 ↔ marcar 2.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 90,
        q: 'Partindo de <strong>−7</strong> na reta, faça em ordem:<br/>1º) Oposto desse número • 2º) Antecessor • 3º) Simétrico • 4º) Sucessor.<br/>Em qual número você chega?',
        alts: ['−7', '−5', '+5', '−6'],
        correta: 1,
        res: 'Passo a passo: −7 → oposto (+7) → antecessor (+6) → simétrico (−6) → sucessor (−5).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4',
        tempo: 90,
        q: '<em>“Sou um número inteiro e meu simétrico é maior que +100.”</em> Qual afirmação sobre esse número é <strong>sempre verdadeira</strong>?',
        alts: [
          'Ele é maior que +100.',
          'Ele está entre 0 e +100.',
          'Ele é menor que −100 (ex.: −101, −102, …).',
          'Seu módulo é menor que 100.'
        ],
        correta: 2,
        res: 'Se oposto(x) > +100, então −x > +100, logo x < −100 (−101, −102, …).'
      }
    ]
  };
})();
