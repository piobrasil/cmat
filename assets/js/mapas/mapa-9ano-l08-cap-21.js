/* CMAT — Mapa Mental: 9º Ano • Livro 8 • Cap. 21 (Contagem e Probabilidade) */
/* Gerado por scripts/gerar_mapas_mentais.py • Prof. Pedro Ivo Brasil */
window.CMAT_MAPA_DADOS = {
  "id": "9ano-l08-cap-21",
  "serie": "9ano",
  "tituloPagina": "Mapa Mental — Capítulo 21: Contagem e Probabilidade",
  "referenciaOficial": "Livro 8 • Grupo 11 • Módulos 163 a 168",
  "layoutPadrao": "fluxo",
  "central": {
    "tag": "Cap. 21 • 9º Ano",
    "tituloHtml": "Contagem e Probabilidade",
    "expressaoHtml": "Módulos 163 a 168",
    "descricaoHtml": "Visão integrada de Contagem e Probabilidade (Módulos 163 a 168). Clique em qualquer bloco para abrir a regra completa, um exemplo e pontos de atenção.",
    "svgMini": "<svg viewBox=\"0 0 640 158\" width=\"640\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparação entre Arranjo, Permutação, Combinação e Probabilidade\"><rect x=\"2\" y=\"2\" width=\"636\" height=\"154\" rx=\"12\" fill=\"#ffffff\" stroke=\"#e2e8f0\" stroke-width=\"1.4\"/><text x=\"320.0\" y=\"22\" text-anchor=\"middle\" font-family=\"-apple-system,Segoe UI,Helvetica,Arial,sans-serif\" font-size=\"12\" font-weight=\"800\" fill=\"#1e293b\">Análise Combinatória e Probabilidade: a ordem importa?</text><rect x=\"26\" y=\"42\" width=\"184\" height=\"100\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"118\" y=\"64\" text-anchor=\"middle\" font-family=\"-apple-system,Segoe UI,Helvetica,Arial,sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#1d4ed8\">Ordem IMPORTA</text><text x=\"118\" y=\"88\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-size=\"13.5\" font-weight=\"900\" fill=\"#0f172a\">Arranjo / Permut.</text><text x=\"118\" y=\"110\" text-anchor=\"middle\" font-family=\"-apple-system,Segoe UI,Helvetica,Arial,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1e40af\">AB ≠ BA (pódio, senha)</text><text x=\"118\" y=\"128\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#475569\">Pₙ = n! • PFC: m · n</text><rect x=\"228\" y=\"42\" width=\"184\" height=\"100\" rx=\"12\" fill=\"#f5f3ff\" stroke=\"#7c3aed\" stroke-width=\"1.6\"/><text x=\"320\" y=\"64\" text-anchor=\"middle\" font-family=\"-apple-system,Segoe UI,Helvetica,Arial,sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#6d28d9\">Ordem NÃO importa</text><text x=\"320\" y=\"88\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-size=\"13.5\" font-weight=\"900\" fill=\"#0f172a\">Combinação</text><text x=\"320\" y=\"110\" text-anchor=\"middle\" font-family=\"-apple-system,Segoe UI,Helvetica,Arial,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#5b21b6\">AB = BA (equipes, duplas)</text><text x=\"320\" y=\"128\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-size=\"10.5\" font-weight=\"800\" fill=\"#475569\">Cₙ,ₚ = n! / (p!(n−p)!)</text><rect x=\"430\" y=\"42\" width=\"184\" height=\"100\" rx=\"12\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"1.6\"/><text x=\"522\" y=\"64\" text-anchor=\"middle\" font-family=\"-apple-system,Segoe UI,Helvetica,Arial,sans-serif\" font-size=\"11\" font-weight=\"900\" fill=\"#047857\">Probabilidade</text><text x=\"522\" y=\"92\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-size=\"14\" font-weight=\"900\" fill=\"#0f172a\">P(E) = n(E) / n(Ω)</text><text x=\"522\" y=\"118\" text-anchor=\"middle\" font-family=\"-apple-system,Segoe UI,Helvetica,Arial,sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#065f46\">P(A e B) = P(A) · P(B)</text><text x=\"626\" y=\"150\" text-anchor=\"end\" font-family=\"-apple-system,Segoe UI,Helvetica,Arial,sans-serif\" font-size=\"9.5\" font-weight=\"600\" fill=\"#64748b\" opacity=\"0.72\">Prof. Pedro Ivo Brasil</text></svg>"
  },
  "proximoPasso": {
    "arquivo": "9ano/livro-8/revisao-cap-21.html",
    "titulo": "Hora da Prática — Revisão & Desafios do Capítulo 21",
    "descricao": "Agora coloque tudo em prática com o Jogo do Grupo, a Arena Kahoot!, o Estudo Guiado e a Jornada COC.",
    "rotuloBotao": "Ir para Jogo, Kahoot & Revisão →"
  },
  "ramos": [
    {
      "id": "ramo-1",
      "lado": "esquerda",
      "cor": "azul",
      "rotuloCurto": "Módulos 163–165",
      "tituloHtml": "Contagem",
      "tituloTexto": "Contagem",
      "resumoCurto": "Ordem importa: arranjo/permutação (n!); ordem não importa: combinação Cn,p.",
      "descricaoHtml": "Se uma decisão ocorre em etapas independentes sucessivas com <strong><span class=\"m-var\">n</span><sub>1</sub>, <span class=\"m-var\">n</span><sub>2</sub>, …, <span class=\"m-var\">n</span><sub>k</sub></strong> opções em cada etapa, o total de possibilidades é o <strong>produto</strong>:",
      "formulaHtml": "<strong>Total</strong> = <span class=\"m-var\">n</span><sub>1</sub> · <span class=\"m-var\">n</span><sub>2</sub> · … · <span class=\"m-var\">n</span><sub>k</sub>",
      "exemploHtml": "<strong>Placas Mercosul (LLLNLNN):</strong> 26<sup>4</sup> · 10<sup>3</sup> = <strong>456.976.000</strong> combinações (contra 175.760.000 do padrão antigo LLL-NNNN).",
      "atencaoHtml": "Ex.: Cadeado de 3 dígitos (0–9): 10 · 10 · 10 = 1.000 senhas. Três letras do alfabeto: 26 · 26 · 26 = 17.576.",
      "moduloLink": {
        "arquivo": "9ano/livro-8/mod-163-165.html",
        "rotulo": "Abrir Módulos 163 a 165"
      },
      "subnos": [
        {
          "id": "r1-s1",
          "rotuloModulo": "Módulos 163–165",
          "tituloHtml": "Princípio Fundamental da Contagem (PFC)",
          "chipHtml": "<strong>Total</strong> = <span class=\"m-var\">n</span><sub>1</sub> · <span class=\"m-var\">n</span><sub>2</sub> · … · <span class=\"m-var\">n</span><sub>k</sub>",
          "resumoHtml": "Se uma decisão ocorre em etapas independentes sucessivas com <strong><span class=\"m-var\">n</span><sub>1</sub>, <span class=\"m-var\">n</span><sub>2</sub>, …, <span class=\"m-var\">n</span><sub>k</sub></strong> opções em cada etapa, o total de possibilidades é o <strong>produto</strong>:",
          "formulaHtml": "<strong>Total</strong> = <span class=\"m-var\">n</span><sub>1</sub> · <span class=\"m-var\">n</span><sub>2</sub> · … · <span class=\"m-var\">n</span><sub>k</sub>",
          "exemploHtml": "<strong>Placas Mercosul (LLLNLNN):</strong> 26<sup>4</sup> · 10<sup>3</sup> = <strong>456.976.000</strong> combinações (contra 175.760.000 do padrão antigo LLL-NNNN).",
          "atencaoHtml": "Ex.: Cadeado de 3 dígitos (0–9): 10 · 10 · 10 = 1.000 senhas. Três letras do alfabeto: 26 · 26 · 26 = 17.576.",
          "moduloLink": {
            "arquivo": "9ano/livro-8/mod-163-165.html",
            "rotulo": "Abrir Módulos 163 a 165"
          }
        },
        {
          "id": "r1-s2",
          "rotuloModulo": "Módulos 163–165",
          "tituloHtml": "Restrições e Estratégia Complementar",
          "chipHtml": "Com ou Sem Repetição",
          "resumoHtml": "Sempre verifique no enunciado se os elementos podem se repetir e se há restrições por posição:",
          "formulaHtml": "",
          "exemploHtml": "",
          "atencaoHtml": "",
          "moduloLink": {
            "arquivo": "9ano/livro-8/mod-163-165.html",
            "rotulo": "Abrir Módulos 163 a 165"
          }
        }
      ],
      "resumoCurtoHtml": "Ordem importa: arranjo/permutação (<span class=\"m-inline\"><span class=\"m-var\">n</span>!</span>); ordem não importa: combinação <span class=\"m-inline\"><span class=\"m-var\">C</span><sub><span class=\"m-var\">n</span>,<span class=\"m-var\">p</span></sub></span>."
    },
    {
      "id": "ramo-2",
      "lado": "direita",
      "cor": "verde",
      "rotuloCurto": "Módulos 166–168",
      "tituloHtml": "Probabilidade",
      "tituloTexto": "Probabilidade",
      "resumoCurto": "Probabilidade é favoráveis sobre possíveis (P(E) = n(E)/n(Ω)); eventos independentes multiplicam: P(A e B) = P(A)· P(B).",
      "descricaoHtml": "Em um experimento aleatório equiprovável (como um dado honesto), o <strong>espaço amostral <span class=\"m-var\">U</span></strong> reúne todos os resultados possíveis, e o <strong>evento <span class=\"m-var\">E</span></strong> é o subconjunto dos resultados favoráveis:",
      "formulaHtml": "<strong><span class=\"m-var\">P</span>(<span class=\"m-var\">E</span>)</strong> = <span class=\"frac\"><span class=\"num\"><span class=\"m-var\">n</span>(<span class=\"m-var\">E</span>)</span><span class=\"den\"><span class=\"m-var\">n</span>(<span class=\"m-var\">U</span>)</span></span>",
      "exemploHtml": "<strong>Conteúdo Digital (Jornada COC):</strong> ODA - Probabilidade",
      "atencaoHtml": "Sempre 0 ≤ <span class=\"m-var\">P</span>(<span class=\"m-var\">E</span>) ≤ 1 (ou 0% a 100%). Pode ser expressa como fração irredutível, decimal ou porcentagem.",
      "moduloLink": {
        "arquivo": "9ano/livro-8/mod-166-168.html",
        "rotulo": "Abrir Módulos 166 a 168"
      },
      "subnos": [
        {
          "id": "r2-s1",
          "rotuloModulo": "Módulos 166–168",
          "tituloHtml": "Espaço Amostral (<span class=\"m-var\">U</span>) e Evento (<span class=\"m-var\">E</span>)",
          "chipHtml": "<strong><span class=\"m-var\">P</span>(<span class=\"m-var\">E</span>)</strong> = <span class=\"frac\"><span class=\"num\"><span class=\"m-var\">n</span>(<span class=\"m-var\">E</span>)</span><span class=\"den\"><span class=\"m-var\">n</span>(<span class=\"m-var\">U</span>)</span></span>",
          "resumoHtml": "Em um experimento aleatório equiprovável (como um dado honesto), o <strong>espaço amostral <span class=\"m-var\">U</span></strong> reúne todos os resultados possíveis, e o <strong>evento <span class=\"m-var\">E</span></strong> é o subconjunto dos resultados favoráveis:",
          "formulaHtml": "<strong><span class=\"m-var\">P</span>(<span class=\"m-var\">E</span>)</strong> = <span class=\"frac\"><span class=\"num\"><span class=\"m-var\">n</span>(<span class=\"m-var\">E</span>)</span><span class=\"den\"><span class=\"m-var\">n</span>(<span class=\"m-var\">U</span>)</span></span>",
          "exemploHtml": "<strong>Conteúdo Digital (Jornada COC):</strong> ODA - Probabilidade",
          "atencaoHtml": "Sempre 0 ≤ <span class=\"m-var\">P</span>(<span class=\"m-var\">E</span>) ≤ 1 (ou 0% a 100%). Pode ser expressa como fração irredutível, decimal ou porcentagem.",
          "moduloLink": {
            "arquivo": "9ano/livro-8/mod-166-168.html",
            "rotulo": "Abrir Módulos 166 a 168"
          }
        },
        {
          "id": "r2-s2",
          "rotuloModulo": "Módulos 166–168",
          "tituloHtml": "Eventos Independentes × Dependentes",
          "chipHtml": "Com ou Sem Reposição",
          "resumoHtml": "Ao realizar sorteios sucessivos, o modo como o primeiro resultado é tratado altera o espaço amostral do segundo:",
          "formulaHtml": "",
          "exemploHtml": "",
          "atencaoHtml": "",
          "moduloLink": {
            "arquivo": "9ano/livro-8/mod-166-168.html",
            "rotulo": "Abrir Módulos 166 a 168"
          }
        }
      ],
      "resumoCurtoHtml": "Probabilidade é favoráveis sobre possíveis (<span class=\"m-inline\"><span class=\"m-var\">P</span>(<span class=\"m-var\">E</span>) = <span class=\"frac\"><span class=\"num\"><span class=\"m-var\">n</span>(<span class=\"m-var\">E</span>)</span><span class=\"den\"><span class=\"m-var\">n</span>(Ω)</span></span></span>); eventos independentes multiplicam: <span class=\"m-inline\"><span class=\"m-var\">P</span>(<span class=\"m-var\">A</span> <span class=\"m-text\"> e </span> <span class=\"m-var\">B</span>) = <span class=\"m-var\">P</span>(<span class=\"m-var\">A</span>)· <span class=\"m-var\">P</span>(<span class=\"m-var\">B</span>)</span>."
    }
  ]
};
