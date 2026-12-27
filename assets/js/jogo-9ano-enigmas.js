/* =========================================================================
   CMAT 9º Ano — Arquivo 9: Enigmas Visuais de Acesso (Setores 01 a 12)
   1 enigma interativo rápido antes do duelo de cada setor.
   Ao acertar: expõe o escudo da sub-rotina (−15 HP inicial) e carrega Sintonia.
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ENIGMAS = {
    1: {
      tipo: 'slider',
      titulo: 'Calibração de Escala (Proporção)',
      desc: 'Ajuste o slider para equilibrar a solução na razão <strong>2 : 3</strong>. Se há <strong>120 mL</strong> da parte B, quantos mL de A são necessários?',
      min: 20, max: 140, step: 5, inicial: 40, alvo: 80, unidade: 'mL',
      dica: '2/3 = A/120 ⇒ A = 80 mL.'
    },
    2: {
      tipo: 'escolha-svg',
      titulo: 'Trava de Radical (Números Reais)',
      desc: 'Clique no nó da reta real que representa a melhor posição de <strong>√18</strong>:',
      svg:
        '<svg viewBox="0 0 420 120" class="a9-enigma-svg">' +
          '<line x1="30" y1="68" x2="390" y2="68" stroke="#475569" stroke-width="3"/>' +
          '<text x="60" y="96" fill="#94a3b8" font-size="13" text-anchor="middle">2</text>' +
          '<text x="150" y="96" fill="#94a3b8" font-size="13" text-anchor="middle">3</text>' +
          '<text x="240" y="96" fill="#94a3b8" font-size="13" text-anchor="middle">4</text>' +
          '<text x="330" y="96" fill="#94a3b8" font-size="13" text-anchor="middle">5</text>' +
          '<circle cx="60" cy="68" r="5" fill="#64748b"/>' +
          '<circle cx="150" cy="68" r="5" fill="#64748b"/>' +
          '<circle cx="240" cy="68" r="5" fill="#64748b"/>' +
          '<circle cx="330" cy="68" r="5" fill="#64748b"/>' +
          '<circle cx="195" cy="40" r="10" fill="#22d3ee" opacity="0.35"/>' +
          '<text x="195" y="45" fill="#e2e8f0" font-size="12" text-anchor="middle" font-weight="700">A</text>' +
          '<circle cx="262" cy="40" r="10" fill="#22d3ee" opacity="0.35"/>' +
          '<text x="262" y="45" fill="#e2e8f0" font-size="12" text-anchor="middle" font-weight="700">B</text>' +
          '<circle cx="310" cy="40" r="10" fill="#22d3ee" opacity="0.35"/>' +
          '<text x="310" y="45" fill="#e2e8f0" font-size="12" text-anchor="middle" font-weight="700">C</text>' +
          '<text x="412" y="114" fill="#64748b" font-size="9" text-anchor="end">Prof. Pedro Ivo Brasil</text>' +
        '</svg>',
      opcoes: ['Ponto A (~3,5)', 'Ponto B (~4,24)', 'Ponto C (~4,78)'],
      correta: 1,
      dica: '4² = 16 e 5² = 25, então √18 ≈ 4,24 fica logo após o 4.'
    },
    3: {
      tipo: 'slider',
      titulo: 'Triangulação de Sombra (Tales)',
      desc: 'Um poste projeta sombra de <strong>10 m</strong> enquanto uma régua de <strong>1,2 m</strong> projeta sombra de <strong>2 m</strong>. Ajuste a altura do poste:',
      min: 2, max: 12, step: 0.5, inicial: 3, alvo: 6, unidade: 'm',
      dica: 'h/10 = 1,2/2 = 0,6 ⇒ h = 6 m.'
    },
    4: {
      tipo: 'escolha-svg',
      titulo: 'Chave Geométrica (Produtos Notáveis)',
      desc: 'A área total do quadrado abaixo representa <strong>(x + 3)²</strong>. Qual peça falta no canto inferior direito?',
      svg:
        '<svg viewBox="0 0 240 200" class="a9-enigma-svg">' +
          '<rect x="40" y="20" width="100" height="100" fill="rgba(34,211,238,0.22)" stroke="#22d3ee" stroke-width="2"/>' +
          '<text x="90" y="75" fill="#e2e8f0" font-size="16" font-weight="700" text-anchor="middle">x²</text>' +
          '<rect x="140" y="20" width="60" height="100" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/>' +
          '<text x="170" y="75" fill="#fde68a" font-size="14" font-weight="700" text-anchor="middle">3x</text>' +
          '<rect x="40" y="120" width="100" height="60" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/>' +
          '<text x="90" y="155" fill="#fde68a" font-size="14" font-weight="700" text-anchor="middle">3x</text>' +
          '<rect x="140" y="120" width="60" height="60" fill="rgba(244,63,94,0.25)" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5,4"/>' +
          '<text x="170" y="156" fill="#fecdd3" font-size="18" font-weight="800" text-anchor="middle">?</text>' +
          '<text x="234" y="195" fill="#64748b" font-size="9" text-anchor="end">Prof. Pedro Ivo Brasil</text>' +
        '</svg>',
      opcoes: ['3', '6', '9', '3x'],
      correta: 2,
      dica: 'O canto é um quadrado de lado 3: área = 3² = 9.'
    },
    5: {
      tipo: 'slider',
      titulo: 'Sinal do Discriminante (Δ)',
      desc: 'Para a equação <strong>x² − 6x + c = 0</strong> ter <strong>exatamente 1 raiz real dupla</strong> (Δ = 0), ajuste o valor de <strong>c</strong>:',
      min: 0, max: 16, step: 1, inicial: 4, alvo: 9, unidade: '',
      dica: 'Δ = (−6)² − 4·1·c = 36 − 4c = 0 ⇒ c = 9.'
    },
    6: {
      tipo: 'escolha-svg',
      titulo: 'Alinhamento da Antena (Pitágoras)',
      desc: 'O cabo diagonal conecta a base (<strong>12 m</strong>) ao topo da antena (<strong>5 m</strong>). Qual é o comprimento exato do cabo?',
      svg:
        '<svg viewBox="0 0 300 160" class="a9-enigma-svg">' +
          '<polygon points="40,130 240,130 240,40" fill="rgba(251,146,60,0.16)" stroke="#fb923c" stroke-width="2.5"/>' +
          '<rect x="228" y="118" width="12" height="12" fill="none" stroke="#fb923c" stroke-width="2"/>' +
          '<text x="140" y="150" fill="#cbd5e1" font-size="13" text-anchor="middle">12 m</text>' +
          '<text x="262" y="90" fill="#cbd5e1" font-size="13" text-anchor="middle">5 m</text>' +
          '<text x="128" y="74" fill="#fde047" font-size="15" font-weight="800" text-anchor="middle">cabo = ?</text>' +
          '<text x="292" y="154" fill="#64748b" font-size="9" text-anchor="end">Prof. Pedro Ivo Brasil</text>' +
        '</svg>',
      opcoes: ['13 m', '17 m', '11 m', '15 m'],
      correta: 0,
      dica: 'Terno pitagórico clássico: 5² + 12² = 25 + 144 = 169 ⇒ √169 = 13 m.'
    },
    7: {
      tipo: 'slider',
      titulo: 'Trava do Vértice (Parábola)',
      desc: 'Na trajetória <strong>h(t) = −t² + 8t</strong>, ajuste o controle para o instante <strong>t</strong> de altura máxima:',
      min: 0, max: 8, step: 0.5, inicial: 1, alvo: 4, unidade: 's',
      dica: 'tᵥ = −b / (2a) = −8 / (−2) = 4 s.'
    },
    8: {
      tipo: 'escolha-svg',
      titulo: 'Filtro de Intervalo (Reta Real)',
      desc: 'Qual faixa representa a solução da inequação <strong>x ≥ 2</strong>?',
      svg:
        '<svg viewBox="0 0 380 90" class="a9-enigma-svg">' +
          '<line x1="30" y1="50" x2="350" y2="50" stroke="#475569" stroke-width="3"/>' +
          '<line x1="170" y1="50" x2="345" y2="50" stroke="#10b981" stroke-width="7" stroke-linecap="round"/>' +
          '<circle cx="170" cy="50" r="8" fill="#10b981" stroke="#0f172a" stroke-width="2"/>' +
          '<text x="170" y="78" fill="#e2e8f0" font-size="14" font-weight="700" text-anchor="middle">2</text>' +
          '<text x="330" y="34" fill="#6ee7b7" font-size="12" font-weight="700" text-anchor="end">→ +∞</text>' +
          '<text x="372" y="85" fill="#64748b" font-size="9" text-anchor="end">Prof. Pedro Ivo Brasil</text>' +
        '</svg>',
      opcoes: ['Bola fechada em 2 para a direita', 'Bola aberta em 2 para a esquerda', 'Bola fechada em 2 para a esquerda'],
      correta: 0,
      dica: 'Sinal "≥" inclui o 2 (bola fechada) e segue para valores maiores (direita).'
    },
    9: {
      tipo: 'slider',
      titulo: 'Sincronia Orbital (Ângulo Inscrito)',
      desc: 'No relógio circular, o ângulo central do arco mede <strong>140°</strong>. Ajuste o <strong>ângulo inscrito</strong> correspondente:',
      min: 30, max: 140, step: 5, inicial: 100, alvo: 70, unidade: '°',
      dica: 'Ângulo inscrito = metade do ângulo central ⇒ 140° / 2 = 70°.'
    },
    10: {
      tipo: 'slider',
      titulo: 'Auditoria de Desconto (Financeira)',
      desc: 'Um serviço de <strong>R$ 200</strong> ganhou <strong>15% de desconto</strong>. Ajuste o valor final correto a pagar:',
      min: 140, max: 200, step: 5, inicial: 190, alvo: 170, unidade: 'R$',
      dica: '15% de 200 = 30. Logo 200 − 30 = R$ 170.'
    },
    11: {
      tipo: 'slider',
      titulo: 'Sensor de Média (Estatística)',
      desc: 'As notas até agora são <strong>6, 8 e 10</strong>. Ajuste o controle para a <strong>média aritmética</strong> exata:',
      min: 4, max: 10, step: 0.5, inicial: 5, alvo: 8, unidade: '',
      dica: '(6 + 8 + 10) / 3 = 24 / 3 = 8.'
    },
    12: {
      tipo: 'slider',
      titulo: 'Matriz Cúbica (Volume Final)',
      desc: 'O núcleo central é um cubo de aresta <strong>3 m</strong>. Ajuste o volume exato em metros cúbicos:',
      min: 6, max: 36, step: 3, inicial: 9, alvo: 27, unidade: 'm³',
      dica: 'Volume do cubo: V = a³ = 3³ = 27 m³.'
    }
  };

  function obter(num) {
    return ENIGMAS[num] || ENIGMAS[1];
  }

  window.ARQUIVO9_ENIGMAS = { obter: obter };
})();
