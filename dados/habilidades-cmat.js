/* =========================================================================
   CMAT — Taxonomia de Micro-Habilidades & Pré-requisitos (6º ao 9º Ano)
   100% offline • Mapeamento automático de atividadeId → habilidade + base
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var HABILIDADES = {
    'inteiros-operacoes': {
      id: 'inteiros-operacoes',
      nome: 'Números inteiros e sinais',
      eixo: 'Números',
      prerequisitos: [],
      exemplos: {
        '7ano': '7ano/livro-1/mod-01-02.html',
        '8ano': '8ano/livro-1/mod-03.html',
        '9ano': '9ano/livro-2/mod-19.html'
      }
    },
    'multiplos-mmc-mdc': {
      id: 'multiplos-mmc-mdc',
      nome: 'Múltiplos, divisores, MMC e MDC',
      eixo: 'Números',
      prerequisitos: ['inteiros-operacoes'],
      exemplos: {
        '7ano': '7ano/livro-1/mod-21-22.html',
        '8ano': '8ano/livro-1/mod-03.html',
        '9ano': '9ano/livro-1/mod-01-02.html'
      }
    },
    'racionais-fracoes': {
      id: 'racionais-fracoes',
      nome: 'Frações e números racionais',
      eixo: 'Números',
      prerequisitos: ['inteiros-operacoes', 'multiplos-mmc-mdc'],
      exemplos: {
        '7ano': '7ano/livro-2/mod-26-27.html',
        '8ano': '8ano/livro-1/mod-03.html',
        '9ano': '9ano/livro-1/mod-01-02.html'
      }
    },
    'decimais-porcentagem': {
      id: 'decimais-porcentagem',
      nome: 'Decimais, porcentagem e juros',
      eixo: 'Números',
      prerequisitos: ['racionais-fracoes'],
      exemplos: {
        '7ano': '7ano/livro-3/mod-46-47.html',
        '8ano': '8ano/livro-1/mod-03.html',
        '9ano': '9ano/livro-8/mod-151.html'
      }
    },
    'razoes-proporcoes': {
      id: 'razoes-proporcoes',
      nome: 'Razão, proporção e regra de três',
      eixo: 'Números',
      prerequisitos: ['racionais-fracoes', 'decimais-porcentagem'],
      exemplos: {
        '7ano': '7ano/livro-5/mod-86-87.html',
        '8ano': '8ano/livro-1/mod-03.html',
        '9ano': '9ano/livro-1/mod-01-02.html'
      }
    },
    'potenciacao-radiciacao': {
      id: 'potenciacao-radiciacao',
      nome: 'Potenciação, radiciação e reais',
      eixo: 'Números',
      prerequisitos: ['inteiros-operacoes', 'racionais-fracoes'],
      exemplos: {
        '7ano': '7ano/livro-1/mod-16-17.html',
        '8ano': '8ano/livro-1/mod-08-09.html',
        '9ano': '9ano/livro-2/mod-19.html'
      }
    },
    'expressoes-polinomios': {
      id: 'expressoes-polinomios',
      nome: 'Linguagem algébrica e polinômios',
      eixo: 'Álgebra',
      prerequisitos: ['inteiros-operacoes', 'racionais-fracoes'],
      exemplos: {
        '7ano': '7ano/livro-3/mod-56-57.html',
        '8ano': '8ano/livro-2/mod-23-24.html',
        '9ano': '9ano/livro-4/mod-55-56.html'
      }
    },
    'produtos-notaveis-fatoracao': {
      id: 'produtos-notaveis-fatoracao',
      nome: 'Produtos notáveis e fatoração',
      eixo: 'Álgebra',
      prerequisitos: ['expressoes-polinomios', 'potenciacao-radiciacao'],
      exemplos: {
        '7ano': '7ano/livro-3/mod-56-57.html',
        '8ano': '8ano/livro-4/mod-68.html',
        '9ano': '9ano/livro-4/mod-55-56.html'
      }
    },
    'equacoes-1grau': {
      id: 'equacoes-1grau',
      nome: 'Equações do 1º grau e fracionárias',
      eixo: 'Álgebra',
      prerequisitos: ['expressoes-polinomios', 'racionais-fracoes'],
      exemplos: {
        '7ano': '7ano/livro-4/mod-65.html',
        '8ano': '8ano/livro-6/mod-103-104.html',
        '9ano': '9ano/livro-5/mod-73-74.html'
      }
    },
    'inequacoes': {
      id: 'inequacoes',
      nome: 'Inequações do 1º e 2º graus',
      eixo: 'Álgebra',
      prerequisitos: ['equacoes-1grau'],
      exemplos: {
        '7ano': '7ano/livro-4/mod-76-77.html',
        '8ano': '8ano/livro-8/mod-145-147.html',
        '9ano': '9ano/livro-7/mod-121-123.html'
      }
    },
    'sistemas-1grau': {
      id: 'sistemas-1grau',
      nome: 'Sistemas de equações',
      eixo: 'Álgebra',
      prerequisitos: ['equacoes-1grau'],
      exemplos: {
        '7ano': '7ano/livro-4/mod-76-77.html',
        '8ano': '8ano/livro-6/mod-107.html',
        '9ano': '9ano/livro-6/mod-103-104.html'
      }
    },
    'equacoes-2grau': {
      id: 'equacoes-2grau',
      nome: 'Equações do 2º grau (Bhaskara e redutíveis)',
      eixo: 'Álgebra',
      prerequisitos: ['produtos-notaveis-fatoracao', 'potenciacao-radiciacao', 'equacoes-1grau'],
      exemplos: {
        '7ano': '7ano/livro-4/mod-65.html',
        '8ano': '8ano/livro-5/mod-73-74.html',
        '9ano': '9ano/livro-5/mod-73-74.html'
      }
    },
    'funcoes-1e2': {
      id: 'funcoes-1e2',
      nome: 'Funções afim e quadrática',
      eixo: 'Álgebra',
      prerequisitos: ['equacoes-1grau', 'equacoes-2grau'],
      exemplos: {
        '7ano': '7ano/livro-4/mod-65.html',
        '8ano': '8ano/livro-6/mod-107.html',
        '9ano': '9ano/livro-6/mod-103-104.html'
      }
    },
    'angulos-simetria': {
      id: 'angulos-simetria',
      nome: 'Ângulos, retas e simetria',
      eixo: 'Geometria',
      prerequisitos: [],
      exemplos: {
        '7ano': '7ano/livro-3/geo-mod-10.html',
        '8ano': '8ano/livro-3/mod-37-38.html',
        '9ano': '9ano/livro-3/mod-37-39.html'
      }
    },
    'poligonos-quadrilateros': {
      id: 'poligonos-quadrilateros',
      nome: 'Polígonos e quadriláteros',
      eixo: 'Geometria',
      prerequisitos: ['angulos-simetria'],
      exemplos: {
        '7ano': '7ano/livro-6/geo-mod-25.html',
        '8ano': '8ano/livro-4/mod-61-62.html',
        '9ano': '9ano/livro-9/mod-169-170.html'
      }
    },
    'triangulos-semelhanca': {
      id: 'triangulos-semelhanca',
      nome: 'Triângulos, Tales, Pitágoras e trigonometria',
      eixo: 'Geometria',
      prerequisitos: ['razoes-proporcoes', 'angulos-simetria', 'potenciacao-radiciacao'],
      exemplos: {
        '7ano': '7ano/livro-5/geo-mod-22.html',
        '8ano': '8ano/livro-3/mod-46-49.html',
        '9ano': '9ano/livro-3/mod-47-48.html'
      }
    },
    'circunferencia-circulo': {
      id: 'circunferencia-circulo',
      nome: 'Circunferência e círculo',
      eixo: 'Geometria',
      prerequisitos: ['angulos-simetria', 'perimetro-area-volume'],
      exemplos: {
        '7ano': '7ano/livro-6/geo-mod-25.html',
        '8ano': '8ano/livro-8/mod-157.html',
        '9ano': '9ano/livro-7/mod-133.html'
      }
    },
    'perimetro-area-volume': {
      id: 'perimetro-area-volume',
      nome: 'Perímetro, área, volume e capacidade',
      eixo: 'Grandezas e Medidas',
      prerequisitos: ['decimais-porcentagem', 'poligonos-quadrilateros'],
      exemplos: {
        '7ano': '7ano/livro-5/mod-121-122.html',
        '8ano': '8ano/livro-2/mod-19-20.html',
        '9ano': '9ano/livro-9/mod-169-170.html'
      }
    },
    'estatistica-probabilidade': {
      id: 'estatistica-probabilidade',
      nome: 'Estatística, contagem e probabilidade',
      eixo: 'Probabilidade e Estatística',
      prerequisitos: ['racionais-fracoes', 'decimais-porcentagem'],
      exemplos: {
        '7ano': '7ano/livro-6/mod-131-132.html',
        '8ano': '8ano/livro-7/mod-133.html',
        '9ano': '9ano/livro-8/mod-145-146.html'
      }
    }
  };

  function extrairModInicial(id) {
    var m = String(id || '').match(/mod-(\d+)/i);
    return m ? parseInt(m[1], 10) : null;
  }

  function classificarAtividade(atividadeId, serieHint) {
    var id = String(atividadeId || '').toLowerCase();
    var serie = serieHint || (id.indexOf('7ef') !== -1 || id.indexOf('7ano') !== -1 ? '7ano'
      : (id.indexOf('8ef') !== -1 || id.indexOf('8ano') !== -1 ? '8ano' : '9ano'));

    // Palavras-chave explícitas (cobre desafios do 9º ano e jogos)
    if (/bhaskara|biquadrada|soma-produto|irracional|2grau|equac.*2/.test(id)) return 'equacoes-2grau';
    if (/parabola|funcao|afim|quadratica/.test(id)) return 'funcoes-1e2';
    if (/inequac|intervalo/.test(id)) return 'inequacoes';
    if (/sistema/.test(id)) return 'sistemas-1grau';
    if (/fatorac|cubo-soma|quadrado-tres|diferenca-quadrado|trinomio|produto.*notav/.test(id)) return 'produtos-notaveis-fatoracao';
    if (/racionaliz|potenc|radici|cientific|raiz/.test(id)) return 'potenciacao-radiciacao';
    if (/semelhanc|tales|pitagor|trigon|feixe|segmentos-proporcionais|sombras/.test(id)) return 'triangulos-semelhanca';
    if (/circunf|circulo|arco|raio/.test(id)) return 'circunferencia-circulo';
    if (/probabil|estatist|roleta|contag|tendencia|media|mediana/.test(id)) return 'estatistica-probabilidade';
    if (/juros|porcent|financeir|mistura/.test(id)) return 'decimais-porcentagem';
    if (/area|volume|isometr|perimetr|capacidad/.test(id)) return 'perimetro-area-volume';
    if (/angulo|simetr/.test(id)) return 'angulos-simetria';
    if (/poligon|quadrilat/.test(id)) return 'poligonos-quadrilateros';
    if (/polinom|variave|generaliz/.test(id)) return 'expressoes-polinomios';
    if (/mmc|mdc|multiplo|divisor/.test(id)) return 'multiplos-mmc-mdc';
    if (/frac|racion/.test(id)) return 'racionais-fracoes';
    if (/proporc|razao|regra.*tres/.test(id)) return 'razoes-proporcoes';

    var mod = extrairModInicial(id);
    var isGeo = /geo-mod/.test(id);

    if (serie === '7ano' && mod !== null) {
      if (isGeo) {
        if (mod <= 9) return 'angulos-simetria';
        if (mod <= 21) return 'angulos-simetria';
        if (mod <= 24) return 'triangulos-semelhanca';
        return 'poligonos-quadrilateros';
      }
      if (mod <= 15) return 'inteiros-operacoes';
      if (mod <= 25) return 'multiplos-mmc-mdc';
      if (mod <= 45) return 'racionais-fracoes';
      if (mod <= 55) return 'decimais-porcentagem';
      if (mod <= 64) return 'expressoes-polinomios';
      if (mod <= 75) return 'equacoes-1grau';
      if (mod <= 85) return 'inequacoes';
      if (mod <= 120) return 'razoes-proporcoes';
      if (mod <= 130) return 'perimetro-area-volume';
      return 'estatistica-probabilidade';
    }

    if (serie === '8ano' && mod !== null) {
      if (mod <= 2) return 'angulos-simetria';
      if (mod <= 7) return 'racionais-fracoes';
      if (mod <= 18) return 'potenciacao-radiciacao';
      if (mod <= 22) return 'perimetro-area-volume';
      if (mod <= 36) return 'expressoes-polinomios';
      if (mod <= 45) return 'angulos-simetria';
      if (mod <= 54) return 'triangulos-semelhanca';
      if (mod <= 60) return 'expressoes-polinomios';
      if (mod <= 67) return 'poligonos-quadrilateros';
      if (mod <= 83) return 'produtos-notaveis-fatoracao';
      if (mod <= 90) return 'equacoes-1grau';
      if (mod <= 102) return 'poligonos-quadrilateros';
      if (mod <= 106) return 'equacoes-1grau';
      if (mod <= 120) return 'sistemas-1grau';
      if (mod <= 132) return 'triangulos-semelhanca';
      if (mod <= 144) return 'estatistica-probabilidade';
      if (mod <= 156) return 'inequacoes';
      if (mod <= 168) return 'circunferencia-circulo';
      return 'estatistica-probabilidade';
    }

    if (mod !== null) {
      if (mod <= 18) return 'razoes-proporcoes';
      if (mod <= 36) return 'potenciacao-radiciacao';
      if (mod <= 54) return 'triangulos-semelhanca';
      if (mod <= 72) return 'produtos-notaveis-fatoracao';
      if (mod <= 90) return 'equacoes-2grau';
      if (mod <= 102) return 'triangulos-semelhanca';
      if (mod <= 120) return 'funcoes-1e2';
      if (mod <= 126) return 'inequacoes';
      if (mod <= 132) return 'triangulos-semelhanca';
      if (mod <= 144) return 'circunferencia-circulo';
      if (mod <= 150) return 'estatistica-probabilidade';
      if (mod <= 156) return 'decimais-porcentagem';
      if (mod <= 168) return 'estatistica-probabilidade';
      return 'perimetro-area-volume';
    }

    return 'razoes-proporcoes';
  }

  function obterPrerequisitos(habId) {
    var h = HABILIDADES[habId];
    if (!h || !Array.isArray(h.prerequisitos)) return [];
    return h.prerequisitos.map(function (pid) { return HABILIDADES[pid]; }).filter(Boolean);
  }

  window.CMAT_HABILIDADES = {
    mapa: HABILIDADES,
    lista: Object.keys(HABILIDADES).map(function (k) { return HABILIDADES[k]; }),
    classificarAtividade: classificarAtividade,
    obter: function (id) { return HABILIDADES[id] || null; },
    obterPrerequisitos: obterPrerequisitos
  };
})();
