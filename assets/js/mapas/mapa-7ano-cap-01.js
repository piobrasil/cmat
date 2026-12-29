/* =========================================================================
   CMAT — Dados do Mapa Mental: 7º Ano • Livro 1 • Capítulo 1
   Tema: Números inteiros (Módulos 1 a 5)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_MAPA_DADOS = {
  id: '7ano-l01-cap-01',
  serie: '7ano',
  tituloPagina: 'Mapa Mental — Capítulo 1: Números inteiros',
  referenciaOficial: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 1 a 5',
  layoutPadrao: 'radial', // 'radial' | 'arvore' | 'fluxo'
  central: {
    tag: 'Capítulo 1 • 7º Ano',
    tituloHtml: 'Números Inteiros',
    expressaoHtml: 'ℤ = {…, −2, −1, 0, +1, +2, …}',
    descricaoHtml: 'Os números inteiros reúnem os naturais e seus opostos negativos, organizados na reta numérica ao redor do zero. Clique em cada ramo para revisar regras, exemplos e pegadinhas clássicas antes de jogar!',
    exemploHtml: 'Temperaturas (<strong>−8 °C</strong>), altitudes (<strong>+500 m</strong>), profundidades (<strong>−18 m</strong>) e saldos (<strong>−1</strong> gol).',
    atencaoHtml: 'O zero (<strong>0</strong>) é o ponto de equilíbrio: ele <strong>não é positivo nem negativo</strong>.',
    svgMini:
      '<svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta numérica dos inteiros de menos 5 a mais 5">' +
        '<rect x="2" y="2" width="636" height="116" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>' +
        '<text x="155" y="22" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#e11d48">← NEGATIVOS (menores)</text>' +
        '<text x="485" y="22" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#059669">POSITIVOS (maiores) →</text>' +
        '<line x1="48" y1="62" x2="592" y2="62" stroke="#0f172a" stroke-width="2.5"/>' +
        '<polygon points="602,62 589,55 589,69" fill="#0f172a"/>' +
        '<polygon points="38,62 51,55 51,69" fill="#0f172a"/>' +
        '<path d="M 180 56 Q 320 18 460 56" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<text x="320" y="34" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#6d28d9">Opostos: |−3| = |+3| = 3</text>' +
        '<g font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" text-anchor="middle" fill="#334155">' +
          '<line x1="86" y1="54" x2="86" y2="70" stroke="#334155" stroke-width="1.8"/><text x="86" y="88">−5</text>' +
          '<line x1="133" y1="54" x2="133" y2="70" stroke="#334155" stroke-width="1.8"/><text x="133" y="88">−4</text>' +
          '<circle cx="180" cy="62" r="5" fill="#7c3aed"/><text x="180" y="88" fill="#6d28d9">−3</text>' +
          '<line x1="227" y1="54" x2="227" y2="70" stroke="#334155" stroke-width="1.8"/><text x="227" y="88">−2</text>' +
          '<line x1="273" y1="54" x2="273" y2="70" stroke="#334155" stroke-width="1.8"/><text x="273" y="88">−1</text>' +
          '<circle cx="320" cy="62" r="6" fill="#dc2626"/><text x="320" y="89" fill="#dc2626">0</text><text x="320" y="105" font-size="9.5" fill="#64748b">origem</text>' +
          '<line x1="367" y1="54" x2="367" y2="70" stroke="#334155" stroke-width="1.8"/><text x="367" y="88">+1</text>' +
          '<line x1="413" y1="54" x2="413" y2="70" stroke="#334155" stroke-width="1.8"/><text x="413" y="88">+2</text>' +
          '<circle cx="460" cy="62" r="5" fill="#7c3aed"/><text x="460" y="88" fill="#6d28d9">+3</text>' +
          '<line x1="507" y1="54" x2="507" y2="70" stroke="#334155" stroke-width="1.8"/><text x="507" y="88">+4</text>' +
          '<line x1="554" y1="54" x2="554" y2="70" stroke="#334155" stroke-width="1.8"/><text x="554" y="88">+5</text>' +
        '</g>' +
        '<text x="628" y="112" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>' +
      '</svg>'
  },
  proximoPasso: {
    arquivo: '7ano/livro-1/revisao-cap-01.html',
    titulo: 'Hora da Prática — Revisão & Desafios do Capítulo 1',
    descricao: 'Agora teste tudo o que revisou no mapa mental com a Arena Kahoot!, o Caderno de Estudo Guiado e a Jornada COC.',
    rotuloBotao: 'Ir para Revisão & Desafios →'
  },
  ramos: [
    /* ===================== LADO ESQUERDO (3 RAMOS) ===================== */
    {
      id: 'conjunto-z',
      lado: 'esquerda',
      cor: 'azul',
      rotuloCurto: 'Módulos 1–2',
      tituloHtml: 'Conjunto ℤ',
      tituloTexto: 'Conjunto ℤ',
      resumoCurto: 'Ampliação de ℕ, zero e subconjuntos',
      descricaoHtml: 'Para medir dívidas, profundidades e temperaturas abaixo de zero, ampliamos o conjunto dos naturais (ℕ) incluindo os inteiros negativos.',
      formulaHtml: 'ℕ ⊂ ℤ &nbsp;•&nbsp; ℤ = {…, −3, −2, −1, 0, +1, +2, +3, …}',
      exemploHtml: 'Todo natural é também inteiro (ex.: <strong>5 ∈ ℕ</strong> e <strong>5 ∈ ℤ</strong>), mas <strong>−5 ∈ ℤ</strong> e <strong>−5 ∉ ℕ</strong>.',
      atencaoHtml: 'Frações e decimais não inteiros (como −1,5 ou ½) <strong>não pertencem</strong> a ℤ.',
      moduloLink: { arquivo: '7ano/livro-1/mod-01-02.html', rotulo: 'Abrir Módulos 1 e 2' },
      subnos: [
        {
          id: 'sub-expansao',
          rotuloModulo: 'Mód. 1–2',
          tituloHtml: 'Expansão dos naturais',
          chipHtml: 'ℕ ⊂ ℤ',
          resumoHtml: 'Os números inteiros englobam todos os números naturais e acrescentam os simétricos negativos.',
          formulaHtml: 'ℕ ⊂ ℤ',
          exemploHtml: '0, +1, +2, +3 estão em ℕ e em ℤ. Já −1, −2, −3 estão apenas em ℤ.',
          atencaoHtml: 'Não confunda: ℤ não contém números quebrados (ex.: −2,4 ∉ ℤ).'
        },
        {
          id: 'sub-zero',
          rotuloModulo: 'Mód. 1–2',
          tituloHtml: 'Papel do zero (0)',
          chipHtml: 'Sem sinal (neutro)',
          resumoHtml: 'O zero é a origem da reta numérica e separa os números positivos dos negativos.',
          formulaHtml: '0 não é positivo nem negativo',
          exemploHtml: 'No termômetro, 0 °C separa frio abaixo de zero e temperaturas positivas.',
          atencaoHtml: 'Erro comum: dizer que 0 é positivo. Ele pertence a ℤ<sub>+</sub> e a ℤ<sub>−</sub>, mas nunca a ℤ*!'
        },
        {
          id: 'sub-subconjuntos',
          rotuloModulo: 'Mód. 1–2',
          tituloHtml: 'Subconjuntos de ℤ',
          chipHtml: 'ℤ* • ℤ<sub>+</sub> • ℤ<sub>−</sub> • ℤ*<sub>+</sub>',
          resumoHtml: 'Usamos asterisco (*) para excluir o zero e sinais (+ ou −) para restringir o sinal.',
          formulaHtml: 'ℤ* (sem 0) • ℤ<sub>+</sub> (≥ 0) • ℤ<sub>−</sub> (≤ 0) • ℤ*<sub>+</sub> (> 0)',
          exemploHtml: 'ℤ<sub>+</sub> = {0, +1, +2, …} (não negativos) e ℤ*<sub>+</sub> = {+1, +2, +3, …} (positivos).',
          atencaoHtml: 'O <strong>*</strong> sempre tira o zero! Por isso 0 ∈ ℤ<sub>+</sub>, mas 0 ∉ ℤ*<sub>+</sub>.'
        }
      ]
    },
    {
      id: 'cotidiano',
      lado: 'esquerda',
      cor: 'ambar',
      rotuloCurto: 'Módulos 1–2',
      tituloHtml: 'No Cotidiano',
      tituloTexto: 'No Cotidiano',
      resumoCurto: 'Temperatura, altitude e saldos',
      descricaoHtml: 'Os sinais + e − indicam sentidos opostos em relação a um referencial combinado (o zero).',
      formulaHtml: 'Referencial = 0 &nbsp;•&nbsp; acima/crédito (+) &nbsp;•&nbsp; abaixo/débito (−)',
      exemploHtml: '2º subsolo = <strong>−2</strong> • Altitude de 500 m = <strong>+500</strong> • 13 gols marcados e 14 sofridos = saldo <strong>−1</strong>.',
      atencaoHtml: 'Em variações que cruzam o zero (ex.: de −12 °C a +3 °C), <strong>some</strong> as distâncias até o zero: 12 + 3 = 15 °C.',
      moduloLink: { arquivo: '7ano/livro-1/mod-01-02.html', rotulo: 'Ir ao Simulador (Mód. 1–2)' },
      subnos: [
        {
          id: 'sub-temperatura',
          rotuloModulo: 'Mód. 1–2 e 5',
          tituloHtml: 'Temperatura e amplitude',
          chipHtml: '± °C (0 °C = ref.)',
          resumoHtml: 'Abaixo de 0 °C usamos sinal negativo; acima de 0 °C, positivo.',
          formulaHtml: 'Amplitude: distância entre a menor e a maior',
          exemploHtml: 'De −12 °C até +3 °C: 12 graus até zero + 3 acima = <strong>15 °C</strong>.',
          atencaoHtml: 'Erro comum: subtrair 12 − 3 = 9 °C quando um valor é negativo e o outro positivo.'
        },
        {
          id: 'sub-altitude',
          rotuloModulo: 'Mód. 1–2',
          tituloHtml: 'Altitude e subsolo',
          chipHtml: 'Nível do mar = 0 m',
          resumoHtml: 'Acima do nível do mar ou térreo é positivo; abaixo (profundidade/subsolo) é negativo.',
          formulaHtml: '−18 m + 7 m (subiu) = −11 m',
          exemploHtml: 'Um mergulhador a 18 m de profundidade está em <strong>−18 m</strong>. Ao subir 7 m, vai para <strong>−11 m</strong>.',
          atencaoHtml: 'Subir aproxima da superfície (número fica <strong>maior</strong> na reta, mesmo continuando negativo).'
        },
        {
          id: 'sub-saldo',
          rotuloModulo: 'Mód. 1–2 e 5',
          tituloHtml: 'Saldos e gols',
          chipHtml: 'Crédito (+) / Débito (−)',
          resumoHtml: 'Dinheiro a mais ou gols pró são positivos; dívidas e gols contra são negativos.',
          formulaHtml: 'Saldo = ganhos − perdas',
          exemploHtml: '13 gols marcados e 14 sofridos → saldo de <strong>−1</strong> gol.',
          atencaoHtml: 'Uma dívida de −R$ 200 é <strong>menor</strong> que uma dívida de −R$ 50 (−200 < −50).'
        }
      ]
    },
    {
      id: 'comparacao',
      lado: 'esquerda',
      cor: 'rosa',
      rotuloCurto: 'Módulo 5',
      tituloHtml: 'Comparação e Vizinhos',
      tituloTexto: 'Comparação e Vizinhos',
      resumoCurto: 'Sinais <, >, antecessor e sucessor',
      descricaoHtml: 'Comparar inteiros significa checar quem está mais à direita na reta. O antecessor vem logo à esquerda e o sucessor logo à direita.',
      formulaHtml: '− < 0 < + &nbsp;•&nbsp; ant(n) = n − 1 &nbsp;•&nbsp; suc(n) = n + 1',
      exemploHtml: '<strong>−10 &lt; −3 &lt; 0 &lt; +2 &lt; +9</strong> • Vizinhos de −6: antecessor <strong>−7</strong> e sucessor <strong>−5</strong>.',
      atencaoHtml: 'Pegadinha clássica: o antecessor de −6 é <strong>−7</strong> (e não −5!).',
      moduloLink: { arquivo: '7ano/livro-1/mod-05.html', rotulo: 'Abrir Módulo 5' },
      svgMini:
        '<svg viewBox="0 0 540 100" width="540" height="100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Antecessor e sucessor de menos 6">' +
          '<rect x="2" y="2" width="536" height="96" rx="10" fill="#ffffff" stroke="#fecdd3" stroke-width="1.2"/>' +
          '<line x1="60" y1="54" x2="480" y2="54" stroke="#0f172a" stroke-width="2.4"/>' +
          '<polygon points="488,54 476,48 476,60" fill="#0f172a"/>' +
          '<path d="M 270 46 Q 210 18 150 46" fill="none" stroke="#e11d48" stroke-width="2"/>' +
          '<text x="210" y="26" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#be123c">−1 (antecessor)</text>' +
          '<path d="M 270 46 Q 330 18 390 46" fill="none" stroke="#059669" stroke-width="2"/>' +
          '<text x="330" y="26" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">+1 (sucessor)</text>' +
          '<circle cx="150" cy="54" r="6" fill="#e11d48"/><text x="150" y="76" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#be123c">−7</text>' +
          '<circle cx="270" cy="54" r="7" fill="#1e293b"/><text x="270" y="76" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#0f172a">−6</text>' +
          '<circle cx="390" cy="54" r="6" fill="#059669"/><text x="390" y="76" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#047857">−5</text>' +
          '<text x="526" y="91" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>' +
        '</svg>',
      subnos: [
        {
          id: 'sub-comp-sinais',
          rotuloModulo: 'Mód. 5',
          tituloHtml: 'Regra entre negativos',
          chipHtml: '−2 &gt; −8',
          resumoHtml: 'Entre dois números negativos, o maior é o que tem menor valor absoluto (mais perto de 0).',
          formulaHtml: 'Se a, b &lt; 0 e |a| &lt; |b| ⇒ a &gt; b',
          exemploHtml: '−2 &gt; −8, pois −2 está mais à direita na reta numérica (mais perto do zero).',
          atencaoHtml: 'Não olhe apenas para o tamanho do algarismo! Quanto mais longe do zero à esquerda, menor é o número.'
        },
        {
          id: 'sub-ant-suc',
          rotuloModulo: 'Mód. 5',
          tituloHtml: 'Antecessor e sucessor',
          chipHtml: 'n − 1 ← n → n + 1',
          resumoHtml: 'O antecessor fica imediatamente à esquerda (diminui 1); o sucessor, à direita (aumenta 1).',
          formulaHtml: '<span style="white-space:nowrap;">antecessor(−6) = −7</span> &nbsp;•&nbsp; <span style="white-space:nowrap;">sucessor(−6) = −5</span>',
          exemploHtml: 'De 0: antecessor = −1 e sucessor = +1. De −10: antecessor = −11 e sucessor = −9.',
          atencaoHtml: 'Atenção máxima com negativos: o antecessor de −6 é <strong>−7</strong> (nunca −5).'
        }
      ]
    },

    /* ===================== LADO DIREITO (3 RAMOS) ===================== */
    {
      id: 'reta-numerica',
      lado: 'direita',
      cor: 'verde',
      rotuloCurto: 'Módulos 1–2',
      tituloHtml: 'Reta Numérica',
      tituloTexto: 'Reta Numérica',
      resumoCurto: 'Origem, sentido e espaçamento igual',
      descricaoHtml: 'Representação geométrica de ℤ. Cada ponto fica separado da mesma distância (unidade) e a seta indica o sentido crescente.',
      formulaHtml: '… &lt; −3 &lt; −2 &lt; −1 &lt; 0 &lt; +1 &lt; +2 &lt; +3 &lt; …',
      exemploHtml: 'Marcando 0 como origem, +2 fica duas unidades à direita e −2 duas unidades à esquerda.',
      atencaoHtml: 'Os números sempre crescem da esquerda para a direita — em toda a reta.',
      moduloLink: { arquivo: '7ano/livro-1/mod-01-02.html', rotulo: 'Abrir Módulos 1 e 2' },
      subnos: [
        {
          id: 'sub-origem',
          rotuloModulo: 'Mód. 1–2',
          tituloHtml: 'Origem e sentidos',
          chipHtml: '← (−) | 0 | (+) →',
          resumoHtml: 'O zero divide a reta em duas semirretas: negativos à esquerda e positivos à direita.',
          formulaHtml: 'Espaçamento constante entre vizinhos',
          exemploHtml: 'A distância entre −3 e −2 é exatamente a mesma que entre +4 e +5 (1 unidade).',
          atencaoHtml: 'Atenção ao desenhar: os negativos seguem em ordem espelhada a partir do 0 (−1, −2, −3… para a esquerda).'
        },
        {
          id: 'sub-direita-maior',
          rotuloModulo: 'Mód. 1–2 e 5',
          tituloHtml: 'Mais à direita = maior',
          chipHtml: '−4 &lt; −1 &lt; +2',
          resumoHtml: 'Sempre que um número está à direita de outro na reta, ele é maior.',
          formulaHtml: 'esquerda &lt; direita',
          exemploHtml: '−1 está à direita de −4, portanto −1 &gt; −4.',
          atencaoHtml: 'Essa regra vale para qualquer par em ℤ: positivo/negativo, com zero ou dois negativos.'
        }
      ]
    },
    {
      id: 'opostos',
      lado: 'direita',
      cor: 'roxo',
      rotuloCurto: 'Módulos 3–4',
      tituloHtml: 'Opostos (Simétricos)',
      tituloTexto: 'Opostos (Simétricos)',
      resumoCurto: 'Mesma distância, lados contrários',
      descricaoHtml: 'Dois inteiros são opostos ou simétricos quando estão exatamente à mesma distância do zero, em lados opostos da reta.',
      formulaHtml: 'oposto(+a) = −a &nbsp;•&nbsp; oposto(−a) = +a',
      exemploHtml: 'O oposto de <strong>−9</strong> é <strong>+9</strong>; o oposto de <strong>+14</strong> é <strong>−14</strong>.',
      atencaoHtml: 'O oposto de <strong>0</strong> é o próprio <strong>0</strong>!',
      moduloLink: { arquivo: '7ano/livro-1/mod-03-04.html', rotulo: 'Abrir Módulos 3 e 4' },
      svgMini:
        '<svg viewBox="0 0 540 104" width="540" height="104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simetria dos opostos menos 4 e mais 4 na reta">' +
          '<rect x="2" y="2" width="536" height="100" rx="10" fill="#ffffff" stroke="#ddd6fe" stroke-width="1.2"/>' +
          '<line x1="56" y1="62" x2="484" y2="62" stroke="#0f172a" stroke-width="2.4"/>' +
          '<polygon points="492,62 480,56 480,68" fill="#0f172a"/>' +
          '<polygon points="48,62 60,56 60,68" fill="#0f172a"/>' +
          '<path d="M 140 54 Q 205 22 270 54" fill="none" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5 3"/>' +
          '<text x="205" y="28" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#6d28d9">distância = 4</text>' +
          '<path d="M 270 54 Q 335 22 400 54" fill="none" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5 3"/>' +
          '<text x="335" y="28" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#6d28d9">distância = 4</text>' +
          '<circle cx="140" cy="62" r="6" fill="#7c3aed"/><text x="140" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#6d28d9">−4</text>' +
          '<circle cx="270" cy="62" r="6" fill="#dc2626"/><text x="270" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#dc2626">0</text>' +
          '<circle cx="400" cy="62" r="6" fill="#7c3aed"/><text x="400" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#6d28d9">+4</text>' +
          '<text x="526" y="95" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>' +
        '</svg>',
      subnos: [
        {
          id: 'sub-simetria',
          rotuloModulo: 'Mód. 3–4',
          tituloHtml: 'Definição simétrica',
          chipHtml: 'oposto(−9) = +9',
          resumoHtml: 'Trocar o sinal de um inteiro leva você ao seu ponto espelhado em relação ao zero.',
          formulaHtml: '−(−a) = +a &nbsp;•&nbsp; −(+a) = −a',
          exemploHtml: '−(−12) = +12 (lê-se “o oposto de menos doze é mais doze”).',
          atencaoHtml: 'O zero é exceção neutra: oposto(0) = 0.'
        },
        {
          id: 'sub-soma-nula',
          rotuloModulo: 'Mód. 3–4',
          tituloHtml: 'Soma nula',
          chipHtml: 'a + (−a) = 0',
          resumoHtml: 'Todo número inteiro somado ao seu oposto resulta sempre em zero.',
          formulaHtml: 'a + (−a) = 0',
          exemploHtml: '(+7) + (−7) = 0 • Subir 5 andares e descer 5 andares volta ao térreo (0).',
          atencaoHtml: 'Essa ideia será a base para resolver adições e equações nos próximos capítulos!'
        }
      ]
    },
    {
      id: 'modulo',
      lado: 'direita',
      cor: 'ciano',
      rotuloCurto: 'Módulos 3–4',
      tituloHtml: 'Valor Absoluto |x|',
      tituloTexto: 'Valor Absoluto |x|',
      resumoCurto: 'Distância ao zero (sempre ≥ 0)',
      descricaoHtml: 'O módulo de x, escrito |x|, mede a distância do ponto x até a origem 0 na reta numérica.',
      formulaHtml: '|−7| = 7 &nbsp;•&nbsp; |+7| = 7 &nbsp;•&nbsp; |0| = 0',
      exemploHtml: '<strong>A = |−15| + |+8| − |−10|</strong> = 15 + 8 − 10 = <strong>+13</strong>.',
      atencaoHtml: 'Sinal fora das barras continua valendo: <strong>−|−5| = −5</strong>!',
      moduloLink: { arquivo: '7ano/livro-1/mod-03-04.html', rotulo: 'Ir à Reta dos Opostos (Mód. 3–4)' },
      subnos: [
        {
          id: 'sub-distancia',
          rotuloModulo: 'Mód. 3–4',
          tituloHtml: 'Distância até a origem',
          chipHtml: '|x| ≥ 0 sempre',
          resumoHtml: 'Como distâncias não podem ser negativas, o valor absoluto de qualquer inteiro é positivo ou zero.',
          formulaHtml: '|−a| = |+a| = a',
          exemploHtml: 'Tanto −7 quanto +7 estão a 7 unidades do zero, então |−7| = |+7| = 7.',
          atencaoHtml: 'Não confunda <strong>valor absoluto</strong> (|−7| = 7) com <strong>oposto</strong> (oposto de −7 é +7; oposto de +7 é −7).'
        },
        {
          id: 'sub-sinal-fora',
          rotuloModulo: 'Mód. 3–4',
          tituloHtml: 'Sinal fora das barras',
          chipHtml: '−|−5| = −5',
          resumoHtml: 'Primeiro calcule o que está dentro das barras | | e só depois aplique o sinal de fora.',
          formulaHtml: '−|−5| = −(5) = −5',
          exemploHtml: '−|−5| = −5 &nbsp;•&nbsp; −|+8| = −8 &nbsp;•&nbsp; |−15| − |−10| = 15 − 10 = 5.',
          atencaoHtml: 'Pegadinha favorita de prova: −|−5| <strong>não</strong> vira +5! As barras já transformam −5 em 5, e o menos externo deixa −5.'
        }
      ]
    }
  ]
};
