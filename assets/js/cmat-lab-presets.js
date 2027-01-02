/* =========================================================================
   CMAT — Lab Gráfico CMAT (Cenas / Presets Didáticos EF & EM)
   100% offline • Padrão IIFE (funciona em file:// e PWA)
   - Ensino Fundamental (18 cenas): 6º ao 9º ano (BNCC)
   - Ensino Médio (12 cenas): 1ª à 3ª série
   ========================================================================= */
(function (global) {
  'use strict';

  global.CMAT_LAB_PRESETS = [
    /* =====================================================================
       ENSINO FUNDAMENTAL (18 CENAS — ABA PADRÃO)
       ===================================================================== */
    {
      id: 'ef-plano-cartesiano',
      etapa: 'ef',
      grupo: '6º/7º Ano • Coordenadas',
      titulo: 'Pontos nos 4 quadrantes',
      desc: 'Localize pares ordenados em cada quadrante do plano.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'A = (3, 2)', color: '#2563eb' },
        { type: 'expr', raw: 'B = (-4, 3)', color: '#059669' },
        { type: 'expr', raw: 'C = (-2, -3)', color: '#dc2626' },
        { type: 'expr', raw: 'D = (4, -1)', color: '#7c3aed' },
        { type: 'note', text: 'Par ordenado $(x, y)$: 1º quad. $(+,+)$, 2º $(-,+)$, 3º $(-,-)$ e 4º $(+,-)$.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'ef-proporcionalidade',
      etapa: 'ef',
      grupo: '7º Ano • Grandezas',
      titulo: 'Proporcionalidade direta: y = kx',
      desc: 'Compare duas grandezas proporcionais variando k.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'y = k*x', color: '#2563eb' },
        { type: 'expr', raw: 'P = (1, k)', color: '#dc2626' },
        { type: 'note', text: 'Toda grandeza diretamente proporcional passa pela origem $(0,0)$ com razão constante $k = \\frac{y}{x}$.' }
      ],
      params: { k: 2 },
      geometry: []
    },
    {
      id: 'ef-inversa',
      etapa: 'ef',
      grupo: '7º/8º Ano • Grandezas',
      titulo: 'Proporcionalidade inversa: y = k/x',
      desc: 'Veja a hipérbole e a assíntota nos eixos.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 46, scaleY: 46 },
      expressions: [
        { type: 'expr', raw: 'y = k/x', color: '#2563eb' },
        { type: 'expr', raw: '(2, k/2)', color: '#dc2626' },
        { type: 'note', text: 'Quando $x \\cdot y = k$ (constante), dobrar $x$ reduz $y$ pela metade.' }
      ],
      params: { k: 6 },
      geometry: []
    },
    {
      id: 'ef-linear-vs-afim',
      etapa: 'ef',
      grupo: '8º/9º Ano • Funções',
      titulo: 'Função linear × afim',
      desc: 'Retas paralelas: o que muda quando somamos b?',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'f(x) = a*x', color: '#64748b' },
        { type: 'expr', raw: 'g(x) = a*x + b', color: '#2563eb' },
        { type: 'note', text: 'Somar $b$ desloca a reta $y = ax$ verticalmente, mantendo a mesma inclinação.' }
      ],
      params: { a: 1.5, b: 3 },
      geometry: []
    },
    {
      id: 'afim',
      etapa: 'ef',
      grupo: '9º Ano • Funções',
      titulo: 'Função afim: y = ax + b',
      desc: 'Explore coeficiente angular (a) e linear (b).',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 52, scaleY: 52 },
      expressions: [
        { type: 'expr', raw: 'f(x) = a*x + b', color: '#2563eb' },
        { type: 'expr', raw: '(0, b)', color: '#dc2626' },
        { type: 'note', text: 'Na função afim $f(x) = ax + b$, $a$ controla a inclinação e $b$ é o corte no eixo $y$.' }
      ],
      params: { a: 1.5, b: 1 },
      geometry: []
    },
    {
      id: 'ef-reta-constante-vertical',
      etapa: 'ef',
      grupo: '8º Ano • Retas',
      titulo: 'Reta horizontal e vertical',
      desc: 'Compare y = c (função constante) com x = k (não função).',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'expr', raw: 'y = c', color: '#2563eb' },
        { type: 'expr', raw: 'x = k', color: '#dc2626' },
        { type: 'expr', raw: 'I = (k, c)', color: '#059669' },
        { type: 'note', text: '$y = c$ é paralela ao eixo $x$; $x = k$ é paralela ao eixo $y$ (não define $y$ como função de $x$).' }
      ],
      params: { c: 2, k: 3 },
      geometry: []
    },
    {
      id: 'sistema-linear',
      etapa: 'ef',
      grupo: '8º Ano • Sistemas',
      titulo: 'Sistema linear (solução única)',
      desc: 'Clique numa reta para destacar o ponto de interseção.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'expr', raw: 'y = 2x - 1', color: '#2563eb' },
        { type: 'expr', raw: 'y = -x + 5', color: '#dc2626' },
        { type: 'note', text: 'Sistema possível e determinado (SPD): as retas se cruzam em $(2, 3)$.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'ef-sistema-impossivel',
      etapa: 'ef',
      grupo: '8º Ano • Sistemas',
      titulo: 'Sistema impossível (paralelas)',
      desc: 'Duas retas com mesmo coeficiente angular nunca se cruzam.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'y = 1.5x + 2', color: '#2563eb' },
        { type: 'expr', raw: 'y = 1.5x - 3', color: '#dc2626' },
        { type: 'note', text: 'Sistema impossível (SI): mesmas inclinações ($a_1 = a_2$) e cortes diferentes ($b_1 \\ne b_2$).' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'quadratica',
      etapa: 'ef',
      grupo: '9º Ano • Funções',
      titulo: 'Quadrática e Δ: y = ax² + bx + c',
      desc: 'Arraste os sliders para ver concavidade, raízes e vértice.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'y = a*x^2 + b*x + c', color: '#2563eb' },
        { type: 'expr', raw: '(-b/(2a), a*(-b/(2a))^2 + b*(-b/(2a)) + c)', color: '#059669' },
        { type: 'note', text: 'Vértice: $V = \\left(-\\frac{b}{2a},\\, -\\frac{\\Delta}{4a}\\right)$, onde $\\Delta = b^2 - 4ac$.' }
      ],
      params: { a: 1, b: -2, c: -3 },
      geometry: []
    },
    {
      id: 'ef-parabola-delta',
      etapa: 'ef',
      grupo: '9º Ano • Bhaskara',
      titulo: 'Discriminante Δ: 2, 1 ou 0 raízes',
      desc: 'Varie c e observe o número de cortes no eixo x.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'expr', raw: 'y = x^2 - 4x + c', color: '#2563eb' },
        { type: 'note', text: 'Para $c < 4$: $\\Delta > 0$ (2 raízes) • $c = 4$: $\\Delta = 0$ (1 raiz dupla) • $c > 4$: $\\Delta < 0$ (nenhuma raiz real).' }
      ],
      params: { c: 4 },
      geometry: []
    },
    {
      id: 'ef-sistema-2grau',
      etapa: 'ef',
      grupo: '9º Ano • Sistemas',
      titulo: 'Reta × Parábola (2º grau)',
      desc: 'Clique na parábola para ver os 2 pontos de interseção.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 46, scaleY: 46 },
      expressions: [
        { type: 'expr', raw: 'y = x^2 - 2', color: '#2563eb' },
        { type: 'expr', raw: 'y = x', color: '#dc2626' },
        { type: 'note', text: 'Resolva $x^2 - 2 = x$: soluções em $x = -1$ e $x = 2$.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'ef-triangulo-retangulo',
      etapa: 'ef',
      grupo: '8º/9º Ano • Pitágoras',
      titulo: 'Triângulo retângulo e Pitágoras',
      desc: 'Arraste B ou C e observe os lados e o ângulo de 90°.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 56, scaleY: 56 },
      expressions: [
        { type: 'note', text: 'No triângulo retângulo em $A$: $a^2 = b^2 + c^2$. Experimento clássico: $3, 4, 5$.' }
      ],
      params: {},
      geometry: [
        { id: 'pA', type: 'point', x: 0, y: 0, label: 'A', color: '#dc2626', visible: true },
        { id: 'pB', type: 'point', x: 4, y: 0, label: 'B', color: '#1d4ed8', visible: true },
        { id: 'pC', type: 'point', x: 0, y: 3, label: 'C', color: '#1d4ed8', visible: true },
        { id: 'tri', type: 'polygon', points: ['pA', 'pB', 'pC'], color: '#2563eb', visible: true },
        { id: 'sAB', type: 'segment', p1: 'pA', p2: 'pB', color: '#1d4ed8', visible: true },
        { id: 'sAC', type: 'segment', p1: 'pA', p2: 'pC', color: '#1d4ed8', visible: true },
        { id: 'sBC', type: 'segment', p1: 'pB', p2: 'pC', color: '#059669', visible: true },
        { id: 'ang', type: 'angle', p1: 'pB', vertex: 'pA', p3: 'pC', color: '#dc2626', visible: true }
      ]
    },
    {
      id: 'ef-soma-angulos',
      etapa: 'ef',
      grupo: '7º Ano • Triângulos',
      titulo: 'Soma dos ângulos internos = 180°',
      desc: 'Arraste qualquer vértice e some os 3 ângulos no painel.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 52, scaleY: 52 },
      expressions: [
        { type: 'note', text: 'Para qualquer triângulo $ABC$, $\\angle A + \\angle B + \\angle C = 180^\\circ$.' }
      ],
      params: {},
      geometry: [
        { id: 'pA', type: 'point', x: -3, y: -2, label: 'A', color: '#1d4ed8', visible: true },
        { id: 'pB', type: 'point', x: 4, y: -2, label: 'B', color: '#1d4ed8', visible: true },
        { id: 'pC', type: 'point', x: 1, y: 3, label: 'C', color: '#1d4ed8', visible: true },
        { id: 'tri', type: 'polygon', points: ['pA', 'pB', 'pC'], color: '#2563eb', visible: true },
        { id: 'aA', type: 'angle', p1: 'pB', vertex: 'pA', p3: 'pC', color: '#dc2626', visible: true },
        { id: 'aB', type: 'angle', p1: 'pC', vertex: 'pB', p3: 'pA', color: '#059669', visible: true },
        { id: 'aC', type: 'angle', p1: 'pA', vertex: 'pC', p3: 'pB', color: '#7c3aed', visible: true }
      ]
    },
    {
      id: 'ef-paralelas-transversal',
      etapa: 'ef',
      grupo: '7º/8º Ano • Ângulos',
      titulo: 'Retas paralelas e transversal',
      desc: 'Observe ângulos correspondentes e alternos internos.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'note', text: 'Quando $r \\parallel s$, uma transversal forma ângulos correspondentes e alternos **congruentes**.' }
      ],
      params: {},
      geometry: [
        { id: 'pA', type: 'point', x: -4, y: 2, label: 'A', color: '#1d4ed8', visible: true },
        { id: 'pB', type: 'point', x: 4, y: 2, label: 'B', color: '#1d4ed8', visible: true },
        { id: 'pC', type: 'point', x: -1, y: -2, label: 'C', color: '#0891b2', visible: true },
        { id: 'r1', type: 'line', p1: 'pA', p2: 'pB', color: '#2563eb', visible: true },
        { id: 'r2', type: 'parallel', ref: 'r1', through: 'pC', color: '#0891b2', visible: true },
        { id: 'pT1', type: 'point', x: 2, y: 4, label: 'T', color: '#dc2626', visible: true },
        { id: 'trans', type: 'line', p1: 'pC', p2: 'pT1', color: '#dc2626', visible: true },
        { id: 'i1', type: 'intersection', o1: 'r1', o2: 'trans', index: 0, label: 'I', color: '#0f172a', visible: true },
        { id: 'ang1', type: 'angle', p1: 'pB', vertex: 'i1', p3: 'pT1', color: '#7c3aed', visible: true }
      ]
    },
    {
      id: 'ef-quadrilatero-area',
      etapa: 'ef',
      grupo: '7º/8º Ano • Área',
      titulo: 'Trapézio: área e perímetro',
      desc: 'Arraste os vértices e compare com A = (B + b)·h / 2.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 52, scaleY: 52 },
      expressions: [
        { type: 'note', text: 'Área do trapézio: $A = \\frac{(B + b) \\cdot h}{2}$. Aqui: $B = 6$, $b = 3$, $h = 3$.' }
      ],
      params: {},
      geometry: [
        { id: 'pA', type: 'point', x: -3, y: -1, label: 'A', color: '#1d4ed8', visible: true },
        { id: 'pB', type: 'point', x: 3, y: -1, label: 'B', color: '#1d4ed8', visible: true },
        { id: 'pC', type: 'point', x: 2, y: 2, label: 'C', color: '#1d4ed8', visible: true },
        { id: 'pD', type: 'point', x: -1, y: 2, label: 'D', color: '#1d4ed8', visible: true },
        { id: 'trap', type: 'polygon', points: ['pA', 'pB', 'pC', 'pD'], color: '#059669', visible: true },
        { id: 'm1', type: 'midpoint', p1: 'pA', p2: 'pD', label: 'M', color: '#f59e0b', visible: true },
        { id: 'm2', type: 'midpoint', p1: 'pB', p2: 'pC', label: 'N', color: '#f59e0b', visible: true },
        { id: 'bm', type: 'segment', p1: 'm1', p2: 'm2', color: '#ea580c', visible: true }
      ]
    },
    {
      id: 'triangulo-circuncentro',
      etapa: 'ef',
      grupo: '8º Ano • Construções',
      titulo: 'Triângulo, mediatrizes e circuncentro',
      desc: 'Arraste os vértices A, B ou C e veja tudo recalcular!',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 52, scaleY: 52 },
      expressions: [
        { type: 'note', text: 'As mediatrizes se encontram no **circuncentro** $O$, centro da circunferência circunscrita.' }
      ],
      params: {},
      geometry: [
        { id: 'pA', type: 'point', x: -3, y: -2, label: 'A', color: '#1d4ed8', visible: true },
        { id: 'pB', type: 'point', x: 4, y: -1, label: 'B', color: '#1d4ed8', visible: true },
        { id: 'pC', type: 'point', x: 0, y: 4, label: 'C', color: '#1d4ed8', visible: true },
        { id: 'poly1', type: 'polygon', points: ['pA', 'pB', 'pC'], color: '#1d4ed8', visible: true },
        { id: 'mAB', type: 'perp_bisector', p1: 'pA', p2: 'pB', color: '#64748b', visible: true },
        { id: 'mBC', type: 'perp_bisector', p1: 'pB', p2: 'pC', color: '#64748b', visible: true },
        { id: 'pO', type: 'intersection', o1: 'mAB', o2: 'mBC', index: 0, label: 'O', color: '#0f172a', visible: true },
        { id: 'cCirc', type: 'circle', center: 'pO', rim: 'pA', color: '#059669', visible: true },
        { id: 'angA', type: 'angle', p1: 'pB', vertex: 'pA', p3: 'pC', color: '#dc2626', visible: true }
      ]
    },
    {
      id: 'bissetriz-angulo',
      etapa: 'ef',
      grupo: '8º Ano • Construções',
      titulo: 'Ângulo e bissetriz dinâmica',
      desc: 'Arraste os pontos e verifique a divisão ao meio.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 54, scaleY: 54 },
      expressions: [
        { type: 'note', text: 'A bissetriz divide $\\angle ABC$ em dois ângulos congruentes.' }
      ],
      params: {},
      geometry: [
        { id: 'pA', type: 'point', x: 4, y: 0, label: 'A', color: '#1d4ed8', visible: true },
        { id: 'pB', type: 'point', x: -2, y: -1, label: 'B', color: '#dc2626', visible: true },
        { id: 'pC', type: 'point', x: 1, y: 4, label: 'C', color: '#1d4ed8', visible: true },
        { id: 'rBA', type: 'ray', p1: 'pB', p2: 'pA', color: '#1d4ed8', visible: true },
        { id: 'rBC', type: 'ray', p1: 'pB', p2: 'pC', color: '#1d4ed8', visible: true },
        { id: 'bis', type: 'angle_bisector', p1: 'pA', vertex: 'pB', p3: 'pC', color: '#059669', visible: true },
        { id: 'ang', type: 'angle', p1: 'pA', vertex: 'pB', p3: 'pC', color: '#7c3aed', visible: true }
      ]
    },
    {
      id: 'ef-circunferencia-basica',
      etapa: 'ef',
      grupo: '8º/9º Ano • Círculo',
      titulo: 'Circunferência: raio, comprimento e área',
      desc: 'Arraste o ponto P na borda para mudar o raio em tempo real.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'note', text: 'Comprimento $C = 2\\pi r$ e área do círculo $A = \\pi r^2$.' }
      ],
      params: {},
      geometry: [
        { id: 'pO', type: 'point', x: 0, y: 0, label: 'O', color: '#dc2626', visible: true },
        { id: 'pP', type: 'point', x: 3, y: 0, label: 'P', color: '#1d4ed8', visible: true },
        { id: 'c1', type: 'circle', center: 'pO', rim: 'pP', color: '#2563eb', visible: true },
        { id: 'sR', type: 'segment', p1: 'pO', p2: 'pP', color: '#dc2626', visible: true },
        { id: 'ms1', type: 'measure', target: 'c1', color: '#059669', visible: true }
      ]
    },
    {
      id: 'ef-reflexao-axial',
      etapa: 'ef',
      grupo: '7º/8º Ano • Transformações',
      titulo: 'Reflexão axial (simetria em reta)',
      desc: 'Arraste os vértices do triângulo e observe o espelho dinâmico.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'note', text: 'A reflexão mantém distâncias e ângulos: a figura e sua imagem são **congruentes**.' }
      ],
      params: {},
      geometry: [
        { id: 'pE1', type: 'point', x: 0, y: -4, label: 'E', color: '#334155', visible: true },
        { id: 'pE2', type: 'point', x: 0, y: 4, label: 'F', color: '#334155', visible: true },
        { id: 'eixo', type: 'line', p1: 'pE1', p2: 'pE2', color: '#475569', visible: true, lineStyle: 'dashdot' },
        { id: 'pA', type: 'point', x: -4, y: -1, label: 'A', color: '#2563eb', visible: true },
        { id: 'pB', type: 'point', x: -1, y: -1, label: 'B', color: '#2563eb', visible: true },
        { id: 'pC', type: 'point', x: -2, y: 3, label: 'C', color: '#2563eb', visible: true },
        { id: 'tri', type: 'polygon', points: ['pA', 'pB', 'pC'], color: '#2563eb', visible: true },
        { id: 'img', type: 'transform', kind: 'reflect_line', source: 'tri', ref: 'eixo', color: '#dc2626', visible: true, lineStyle: 'dash' }
      ]
    },
    {
      id: 'ef-homotetia',
      etapa: 'ef',
      grupo: '8º/9º Ano • Semelhança',
      titulo: 'Homotetia (ampliação k = 2)',
      desc: 'Altere a razão k no painel para ampliar ou reduzir a figura.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 46, scaleY: 46 },
      expressions: [
        { type: 'note', text: 'Na homotetia de razão k, os lados ficam multiplicados por k e a área por k^2.' }
      ],
      params: {},
      geometry: [
        { id: 'pO', type: 'point', x: -4, y: -2, label: 'O', color: '#0f172a', visible: true },
        { id: 'pA', type: 'point', x: -2, y: -1, label: 'A', color: '#2563eb', visible: true },
        { id: 'pB', type: 'point', x: 0, y: -1, label: 'B', color: '#2563eb', visible: true },
        { id: 'pC', type: 'point', x: -1, y: 1, label: 'C', color: '#2563eb', visible: true },
        { id: 'tri', type: 'polygon', points: ['pA', 'pB', 'pC'], color: '#2563eb', visible: true },
        { id: 'amp', type: 'transform', kind: 'homothety', source: 'tri', ref: 'pO', factor: 2, color: '#059669', visible: true, lineStyle: 'dash' }
      ]
    },
    /* --- EF: GEOMETRIA 3D --- */
    {
      id: 'ef-3d-cubo',
      etapa: 'ef',
      categoria: '3d',
      mode: '3d',
      grupo: '6º/7º Ano • Sólidos 3D',
      titulo: 'Cubo com planificação animada',
      desc: 'Use o controle "Abrir" no painel para planificar as 6 faces.',
      objects3d: [
        { id: 's1', type: 'cube', a: 3, unfold: 0.25, color: '#2563eb', visible: true }
      ]
    },
    {
      id: 'ef-3d-paralelepipedo',
      etapa: 'ef',
      categoria: '3d',
      mode: '3d',
      grupo: '7º/8º Ano • Volume 3D',
      titulo: 'Paralelepípedo (volume e área)',
      desc: 'Altere comprimento, largura e altura e veja V = a·b·c.',
      objects3d: [
        { id: 's1', type: 'box', a: 4, b: 2.5, c: 2, unfold: 0, color: '#059669', visible: true }
      ]
    },
    {
      id: 'ef-3d-prisma-tri',
      etapa: 'ef',
      categoria: '3d',
      mode: '3d',
      grupo: '8º Ano • Prismas 3D',
      titulo: 'Prisma triangular',
      desc: 'Gire a câmera e abra a planificação lateral do prisma.',
      objects3d: [
        { id: 's1', type: 'prism', sides: 3, r: 2.2, h: 3.2, unfold: 0, color: '#7c3aed', visible: true }
      ]
    },
    {
      id: 'ef-3d-cilindro',
      etapa: 'ef',
      categoria: '3d',
      mode: '3d',
      grupo: '8º/9º Ano • Cilindro 3D',
      titulo: 'Cilindro reto e planificação',
      desc: 'Abra o controle para ver a lateral virar um retângulo 2πr × h.',
      objects3d: [
        { id: 's1', type: 'cylinder', r: 1.6, h: 3.2, unfold: 0, color: '#0891b2', visible: true }
      ]
    },
    /* --- EF: ÁLGEBRA (CAS) --- */
    {
      id: 'ef-alg-produto-notavel',
      etapa: 'ef',
      categoria: 'alg',
      grupo: '8º/9º Ano • Álgebra (CAS)',
      titulo: 'Quadrado da soma: (x + 3)²',
      desc: 'Expande o produto notável e plota a parábola equivalente.',
      casOp: 'expand',
      casInput: '(x + 3)^2',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 46, scaleY: 46 },
      expressions: [
        { type: 'expr', raw: 'y = (x + 3)^2', color: '#d97706' },
        { type: 'expr', raw: 'y = x^2 + 6x + 9', color: '#2563eb', lineStyle: 'dash' },
        { type: 'note', text: 'As duas curvas coincidem porque (x + 3)^2 = x^2 + 6x + 9.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'ef-alg-dif-quadrados',
      etapa: 'ef',
      categoria: 'alg',
      grupo: '8º/9º Ano • Álgebra (CAS)',
      titulo: 'Diferença de quadrados: x² − 9',
      desc: 'Fatora automaticamente em (x − 3)(x + 3) e mostra as raízes.',
      casOp: 'factor',
      casInput: 'x^2 - 9',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 46, scaleY: 46 },
      expressions: [
        { type: 'expr', raw: 'y = x^2 - 9', color: '#d97706' },
        { type: 'note', text: 'Fatoração: x^2 - 9 = (x - 3)(x + 3).' }
      ],
      params: {},
      geometry: []
    },

    /* =====================================================================
       ENSINO MÉDIO
       ===================================================================== */
    {
      id: 'em-modular',
      etapa: 'em',
      grupo: '1ª Série • Modular',
      titulo: 'Função modular: a|x − h| + k',
      desc: 'Translação horizontal (h), vertical (k) e reflexão (a).',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'expr', raw: 'y = a*|x - h| + k', color: '#2563eb' },
        { type: 'expr', raw: 'y = |x|', color: '#94a3b8' },
        { type: 'expr', raw: 'V = (h, k)', color: '#dc2626' },
        { type: 'note', text: 'O vértice do gráfico em "V" está sempre em $(h, k)$.' }
      ],
      params: { a: 1.5, h: 2, k: -1 },
      geometry: []
    },
    {
      id: 'exp-log',
      etapa: 'em',
      grupo: '1ª Série • Exponencial e Log',
      titulo: 'Exponencial × Logarítmica',
      desc: 'Funções inversas simétricas à reta y = x.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 46, scaleY: 46 },
      expressions: [
        { type: 'expr', raw: 'y = a^x', color: '#2563eb' },
        { type: 'expr', raw: 'y = log(x, a)', color: '#dc2626' },
        { type: 'expr', raw: 'y = x', color: '#64748b' },
        { type: 'note', text: '$f(x) = a^x$ e $g(x) = \\log_a(x)$ são simétricas em relação à bissetriz $y = x$.' }
      ],
      params: { a: 2 },
      geometry: []
    },
    {
      id: 'em-exponencial-natural',
      etapa: 'em',
      grupo: '1ª Série • Crescimento',
      titulo: 'Crescimento e decaimento: e^(kx)',
      desc: 'Varie k entre positivo (crescimento) e negativo (decaimento).',
      settings: { piAxis: false, lockAspect: false, angleMode: 'rad', scaleX: 52, scaleY: 36 },
      expressions: [
        { type: 'expr', raw: 'y = c*e^(k*x)', color: '#2563eb' },
        { type: 'expr', raw: '(0, c)', color: '#dc2626' },
        { type: 'note', text: 'Para $k > 0$: crescimento exponencial • Para $k < 0$: decaimento exponencial.' }
      ],
      params: { c: 2, k: 0.5 },
      geometry: []
    },
    {
      id: 'em-racional-assintotas',
      etapa: 'em',
      grupo: '1ª/2ª Série • Racionais',
      titulo: 'Hipérbole e assíntotas verticais',
      desc: 'Detecção automática de descontinuidades em x = h.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'y = a/(x - h) + k', color: '#2563eb' },
        { type: 'expr', raw: 'x = h', color: '#dc2626' },
        { type: 'expr', raw: 'y = k', color: '#059669' },
        { type: 'note', text: 'Assíntota vertical em $x = h$ e horizontal em $y = k$.' }
      ],
      params: { a: 2, h: 1, k: 1 },
      geometry: []
    },
    {
      id: 'em-polinomio-3grau',
      etapa: 'em',
      grupo: '3ª Série • Polinômios',
      titulo: 'Polinômio do 3º grau fatorado',
      desc: 'Altere as raízes p, q e r e veja os cortes no eixo x.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 34 },
      expressions: [
        { type: 'expr', raw: 'y = a*(x - p)*(x - q)*(x - r)', color: '#2563eb' },
        { type: 'note', text: 'Teorema da fatoração: $P(x) = a(x - r_1)(x - r_2)(x - r_3)$.' }
      ],
      params: { a: 0.5, p: -2, q: 1, r: 3 },
      geometry: []
    },
    {
      id: 'trigonometria',
      etapa: 'em',
      grupo: '2ª Série • Trigonometria',
      titulo: 'Senoide em múltiplos de π',
      desc: 'Amplitude (a), frequência (b) e fase (c) com eixo em π.',
      settings: { piAxis: true, lockAspect: false, angleMode: 'rad', scaleX: 58, scaleY: 66 },
      expressions: [
        { type: 'expr', raw: 'y = a*sen(b*x + c)', color: '#2563eb' },
        { type: 'expr', raw: 'y = cos(x)', color: '#7c3aed' },
        { type: 'note', text: 'Período de $y = a\\operatorname{sen}(bx + c)$: $T = \\frac{2\\pi}{|b|}.$' }
      ],
      params: { a: 1.5, b: 1, c: 0 },
      geometry: []
    },
    {
      id: 'em-tangente',
      etapa: 'em',
      grupo: '2ª Série • Trigonometria',
      titulo: 'Função tangente e assíntotas',
      desc: 'Período π com descontinuidades em π/2 + kπ.',
      settings: { piAxis: true, lockAspect: false, angleMode: 'rad', scaleX: 60, scaleY: 42 },
      expressions: [
        { type: 'expr', raw: 'y = tg(x)', color: '#2563eb' },
        { type: 'expr', raw: 'x = pi/2', color: '#dc2626' },
        { type: 'expr', raw: 'x = -pi/2', color: '#dc2626' },
        { type: 'note', text: '$\\operatorname{tg}(x) = \\frac{\\operatorname{sen}(x)}{\\cos(x)}$ não existe quando $\\cos(x) = 0$.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-circulo-trig',
      etapa: 'em',
      grupo: '2ª Série • Trigonometria',
      titulo: 'Ciclo trigonométrico unitário',
      desc: 'Varie o ângulo t e acompanhe (cos t, sen t).',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 115, scaleY: 115 },
      expressions: [
        { type: 'expr', raw: 'x^2 + y^2 = 1', color: '#334155' },
        { type: 'expr', raw: 'P = (cos(t), sen(t))', color: '#dc2626' },
        { type: 'expr', raw: '(cos(t), 0)', color: '#2563eb' },
        { type: 'expr', raw: '(0, sen(t))', color: '#059669' },
        { type: 'note', text: 'Relação fundamental: $\\operatorname{sen}^2(t) + \\cos^2(t) = 1$.' }
      ],
      params: { t: 0.8 },
      geometry: []
    },
    {
      id: 'em-inversa-composta',
      etapa: 'em',
      grupo: '1ª Série • Funções',
      titulo: 'Função cúbica e raiz cúbica',
      desc: 'Inversas simétricas em relação à reta y = x.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'expr', raw: 'y = x^3', color: '#2563eb' },
        { type: 'expr', raw: 'y = cbrt(x)', color: '#dc2626' },
        { type: 'expr', raw: 'y = x', color: '#64748b' },
        { type: 'note', text: '$f(x) = x^3$ e $f^{-1}(x) = \\sqrt[3]{x}$ são funções inversas em $\\mathbb{R}$.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'conicas',
      etapa: 'em',
      grupo: '3ª Série • Geometria Analítica',
      titulo: 'Cônicas (Elipse, Círculo e Hipérbole)',
      desc: 'Curvas implícitas desenhadas via marching squares.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 46, scaleY: 46 },
      expressions: [
        { type: 'expr', raw: 'x^2/a^2 + y^2/b^2 = 1', color: '#2563eb' },
        { type: 'expr', raw: 'x^2 + y^2 = 9', color: '#059669' },
        { type: 'expr', raw: 'x^2/4 - y^2/4 = 1', color: '#dc2626' },
        { type: 'note', text: 'Elipse: $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ • Hipérbole: $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$.' }
      ],
      params: { a: 5, b: 3 },
      geometry: []
    },
    {
      id: 'em-circ-reduzida',
      etapa: 'em',
      grupo: '3ª Série • Geometria Analítica',
      titulo: 'Equação reduzida da circunferência',
      desc: 'Mova o centro (h, k) e ajuste o raio r.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'expr', raw: '(x - h)^2 + (y - k)^2 = r^2', color: '#2563eb' },
        { type: 'expr', raw: 'C = (h, k)', color: '#dc2626' },
        { type: 'note', text: 'Centro $C(h, k)$ e raio $r$: $(x - h)^2 + (y - k)^2 = r^2$.' }
      ],
      params: { h: 1, k: -1, r: 3 },
      geometry: []
    },
    {
      id: 'inequacoes',
      etapa: 'em',
      grupo: '3ª Série • Inequações',
      titulo: 'Sistema de inequações (Região)',
      desc: 'Interseção de semiplanos e círculo.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'y >= x - 1', color: '#2563eb' },
        { type: 'expr', raw: 'x^2 + y^2 <= 16', color: '#059669' },
        { type: 'expr', raw: 'y < 3', color: '#dc2626' },
        { type: 'note', text: 'Fronteira contínua para $\\le / \\ge$ e tracejada para $< / >$.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-por-partes',
      etapa: 'em',
      grupo: '1ª Série • Funções',
      titulo: 'Função definida por partes',
      desc: 'Dois trechos diferentes conectados ou com salto em x = 0.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'y = {x < 0: -x + 1, x >= 0: 0.5*x^2 - 1}', color: '#2563eb' },
        { type: 'note', text: 'Use chaves com condição: `x < 0: -x + 1, x >= 0: 0.5x^2 - 1`.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-dominio-restrito',
      etapa: 'em',
      grupo: '1ª Série • Domínio',
      titulo: 'Restrição de domínio {a ≤ x ≤ b}',
      desc: 'Parábola apenas em [-2, 3] e senoide em [-π, π].',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'y = x^2 - 2 {-2 <= x <= 3}', color: '#2563eb' },
        { type: 'expr', raw: 'y = sen(x) {-pi <= x <= pi}', color: '#dc2626', lineStyle: 'dash' },
        { type: 'note', text: 'Adicione `{condição}` ao final de qualquer expressão.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-polar-rosa',
      etapa: 'em',
      grupo: '3ª Série • Polar',
      titulo: 'Rosa polar: r = a·cos(kθ)',
      desc: 'Altere k para gerar 3, 4, 5 ou mais pétalas!',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 60, scaleY: 60 },
      expressions: [
        { type: 'expr', raw: 'r = a*cos(k*theta)', color: '#be185d', tMin: 0, tMax: 6.2832 },
        { type: 'note', text: 'Em coordenadas polares: x = r·cos(theta) e y = r·sen(theta).' }
      ],
      params: { a: 3, k: 4 },
      geometry: []
    },
    {
      id: 'em-parametrica-lissajous',
      etapa: 'em',
      grupo: '3ª Série • Paramétrica',
      titulo: 'Curva paramétrica (Lissajous)',
      desc: 'Experimente variar as frequências p e q.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 58, scaleY: 58 },
      expressions: [
        { type: 'expr', raw: '(3*sen(p*t), 3*cos(q*t))', color: '#7c3aed', tMin: 0, tMax: 6.2832 },
        { type: 'note', text: 'Curva paramétrica em função de t em [0, 2pi].' }
      ],
      params: { p: 3, q: 2 },
      geometry: []
    },
    {
      id: 'em-derivada-tangente',
      etapa: 'em',
      grupo: 'EM Avançado • Cálculo',
      titulo: "Reta tangente e derivada f'(x₀)",
      desc: 'Deslize x₀ no painel para ver a inclinação da tangente.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'f(x) = 0.25*x^3 - x', color: '#2563eb', showTable: true, tangent: { enabled: true, x0: 1.5 } },
        { type: 'note', text: 'A inclinação da reta tangente em x₀ é dada por f\'(x₀).' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-integral-area',
      etapa: 'em',
      grupo: 'EM Avançado • Cálculo',
      titulo: 'Integral definida (área sob a curva)',
      desc: 'Azul = área positiva, vermelho = área negativa.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 52, scaleY: 52 },
      expressions: [
        { type: 'expr', raw: 'y = sen(x) + 0.5', color: '#2563eb', showTable: true, integral: { enabled: true, a: 0, b: 4.5 } },
        { type: 'note', text: 'Edite os limites a e b no cartão para recalcular a integral em tempo real.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-regressao-linear',
      etapa: 'em',
      grupo: 'EM • Estatística',
      titulo: 'Tabela editável e regressão linear',
      desc: 'Adicione pontos e alterne entre ajuste Linear e Quadrático.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 52, scaleY: 42 },
      expressions: [
        {
          type: 'table',
          color: '#7c3aed',
          rows: [
            { x: 0, y: 0.8 },
            { x: 1, y: 2.1 },
            { x: 2, y: 3.3 },
            { x: 3, y: 4.2 },
            { x: 4, y: 5.5 }
          ],
          regression: 'linear'
        },
        { type: 'note', text: 'A reta de mínimos quadrados minimiza a soma dos erros ao quadrado.' }
      ],
      params: {},
      geometry: []
    },
    /* --- EM: GEOMETRIA 3D --- */
    {
      id: 'em-3d-piramide',
      etapa: 'em',
      categoria: '3d',
      mode: '3d',
      grupo: '2ª Série • Pirâmides 3D',
      titulo: 'Pirâmide quadrangular e planificação',
      desc: 'Abra as 4 faces triangulares e confira V = A_b·h / 3.',
      objects3d: [
        { id: 's1', type: 'pyramid', sides: 4, r: 2.5, h: 3.4, unfold: 0.15, color: '#dc2626', visible: true }
      ]
    },
    {
      id: 'em-3d-cone',
      etapa: 'em',
      categoria: '3d',
      mode: '3d',
      grupo: '2ª Série • Corpos Redondos',
      titulo: 'Cone reto (geratriz e volume)',
      desc: 'Ajuste raio r e altura h; veja g = √(r² + h²).',
      objects3d: [
        { id: 's1', type: 'cone', r: 2.0, h: 3.6, color: '#ea580c', visible: true }
      ]
    },
    {
      id: 'em-3d-esfera',
      etapa: 'em',
      categoria: '3d',
      mode: '3d',
      grupo: '2ª Série • Corpos Redondos',
      titulo: 'Esfera (volume e superfície)',
      desc: 'V = 4πr³/3 e A = 4πr² em tempo real.',
      objects3d: [
        { id: 's1', type: 'sphere', r: 2.2, pz: 2.2, color: '#2563eb', visible: true }
      ]
    },
    {
      id: 'em-3d-plano-vetor',
      etapa: 'em',
      categoria: '3d',
      mode: '3d',
      grupo: '3ª Série • Espaço e Vetores',
      titulo: 'Plano 3D e vetor normal',
      desc: 'Visualize ax + by + cz = d e o vetor v = (a, b, c).',
      objects3d: [
        { id: 'pl1', type: 'plane3d', a: 1, b: 1, c: 1.5, d: 3, color: '#0891b2', visible: true },
        { id: 'v1', type: 'vector3d', x1: 0, y1: 0, z1: 0, x2: 1, y2: 1, z2: 1.5, label: 'n⃗', color: '#dc2626', visible: true },
        { id: 'pt1', type: 'point3d', x: 0, y: 0, z: 2, label: 'P', color: '#0f172a', visible: true }
      ]
    },
    /* --- EM: GEOMETRIA ANALÍTICA --- */
    {
      id: 'em-ga-elipse-focos',
      etapa: 'em',
      categoria: 'ga',
      grupo: '3ª Série • Analítica',
      titulo: 'Elipse com focos F₁ e F₂',
      desc: 'Relação fundamental: a² = b² + c².',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'x^2/25 + y^2/9 = 1', color: '#2563eb' },
        { type: 'expr', raw: 'F1 = (-4, 0)', color: '#dc2626' },
        { type: 'expr', raw: 'F2 = (4, 0)', color: '#dc2626' },
        { type: 'note', text: 'Para a = 5 e b = 3, temos c = sqrt(25 - 9) = 4.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-ga-dist-pr',
      etapa: 'em',
      categoria: 'ga',
      grupo: '3ª Série • Analítica',
      titulo: 'Distância de ponto à reta',
      desc: 'Arraste P e observe o segmento perpendicular e o valor d.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'note', text: 'A distância de P a r é o comprimento do segmento perpendicular até o pé H.' }
      ],
      params: {},
      geometry: [
        { id: 'pA', type: 'point', x: -3, y: -1, label: 'A', color: '#334155', visible: true },
        { id: 'pB', type: 'point', x: 3, y: 2, label: 'B', color: '#334155', visible: true },
        { id: 'rAB', type: 'line', p1: 'pA', p2: 'pB', color: '#2563eb', visible: true },
        { id: 'pP', type: 'point', x: -1, y: 4, label: 'P', color: '#dc2626', visible: true },
        { id: 'perp', type: 'perpendicular', ref: 'rAB', through: 'pP', color: '#64748b', visible: true, lineStyle: 'dash' },
        { id: 'pH', type: 'intersection', o1: 'rAB', o2: 'perp', index: 0, label: 'H', color: '#0f172a', visible: true },
        { id: 'sPH', type: 'segment', p1: 'pP', p2: 'pH', color: '#dc2626', visible: true, lineWidth: 3 },
        { id: 'msPH', type: 'measure', target: 'sPH', color: '#dc2626', visible: true }
      ]
    },
    {
      id: 'em-ga-circ3',
      etapa: 'em',
      categoria: 'ga',
      grupo: '3ª Série • Analítica',
      titulo: 'Circunferência por 3 pontos',
      desc: 'Arraste A, B ou C e veja a equação reduzida mudar ao vivo.',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 50 },
      expressions: [
        { type: 'note', text: 'Três pontos não colineares determinam uma única circunferência.' }
      ],
      params: {},
      geometry: [
        { id: 'pA', type: 'point', x: -2, y: 0, label: 'A', color: '#1d4ed8', visible: true },
        { id: 'pB', type: 'point', x: 3, y: 1, label: 'B', color: '#1d4ed8', visible: true },
        { id: 'pC', type: 'point', x: 0, y: 4, label: 'C', color: '#1d4ed8', visible: true },
        { id: 'c3', type: 'circle3', p1: 'pA', p2: 'pB', p3: 'pC', color: '#059669', visible: true }
      ]
    },
    /* --- EM: ÁLGEBRA (CAS) --- */
    {
      id: 'em-alg-bhaskara',
      etapa: 'em',
      categoria: 'alg',
      grupo: '1ª Série • Álgebra (CAS)',
      titulo: 'Equação do 2º grau passo a passo',
      desc: 'Calcula Δ e as raízes exatas e plota a parábola.',
      casOp: 'solve',
      casInput: '2x^2 - 4x - 6 = 0',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'y = 2x^2 - 4x - 6', color: '#d97706' },
        { type: 'note', text: 'Confira Δ = 64 e as raízes x = -1 e x = 3 no painel de Álgebra.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-alg-fatoracao-trinomio',
      etapa: 'em',
      categoria: 'alg',
      grupo: '1ª Série • Álgebra (CAS)',
      titulo: 'Fatoração de trinômio: x² − 5x + 6',
      desc: 'Transforma soma e produto na forma fatorada.',
      casOp: 'factor',
      casInput: 'x^2 - 5x + 6',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 52, scaleY: 52 },
      expressions: [
        { type: 'expr', raw: 'y = x^2 - 5x + 6', color: '#d97706' },
        { type: 'note', text: 'As raízes 2 e 3 aparecem diretamente nos fatores (x - 2)(x - 3).' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-alg-expansao-cubica',
      etapa: 'em',
      categoria: 'alg',
      grupo: '3ª Série • Polinômios (CAS)',
      titulo: 'Cubo da soma: (x + 1)³',
      desc: 'Expande binômio de Newton de grau 3 simbolicamente.',
      casOp: 'expand',
      casInput: '(x + 1)^3',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 46, scaleY: 46 },
      expressions: [
        { type: 'expr', raw: 'y = (x + 1)^3', color: '#d97706' },
        { type: 'note', text: 'Expansão: x^3 + 3x^2 + 3x + 1.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'ef-alg-sistema-2x2',
      etapa: 'ef',
      categoria: 'alg',
      grupo: '8º Ano • Sistemas (Álgebra)',
      titulo: 'Sistema linear 2×2: Adição / Substituição',
      desc: 'Resolve passo a passo pelos dois métodos e permite ver as duas retas se cruzando em (3, 1).',
      casOp: 'sys2',
      casInput: '2x + y = 7\nx - y = 2',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 52, scaleY: 52 },
      expressions: [
        { type: 'expr', raw: '2x + y = 7', color: '#2563eb' },
        { type: 'expr', raw: 'x - y = 2', color: '#dc2626' },
        { type: 'note', text: 'As duas retas se cruzam no ponto (3, 1).' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-alg-briot-ruffini',
      etapa: 'em',
      categoria: 'alg',
      grupo: '3ª Série • Polinômios (Álgebra)',
      titulo: 'Fatoração grau 3 (Briôt-Ruffini)',
      desc: 'Encontra a raiz racional r = 1, aplica Briôt-Ruffini e fatora x³ − 6x² + 11x − 6.',
      casOp: 'factor',
      casInput: 'x^3 - 6x^2 + 11x - 6',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 54, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'y = x^3 - 6x^2 + 11x - 6', color: '#d97706' },
        { type: 'note', text: 'Raízes reais: x = 1, x = 2 e x = 3.' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-alg-sistema-3x3',
      etapa: 'em',
      categoria: 'alg',
      grupo: '2ª Série • Sistemas (Álgebra)',
      titulo: 'Sistema 3×3 por Escalonamento',
      desc: 'Mostra a matriz aumentada [A | b], operações elementares, substituição regressiva e verificação.',
      casOp: 'sysn',
      casInput: 'x + y + z = 6\n2x - y + z = 3\nx + 2y - z = 2',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [],
      params: {},
      geometry: []
    },
    {
      id: 'em-alg-derivada-simbolica',
      etapa: 'em',
      categoria: 'alg',
      grupo: 'EM Avançado • Derivada (CAS)',
      titulo: "Derivada simbólica: f(x) = x³ − 3x",
      desc: "Gera f'(x) = 3x² − 3 e mostra onde f'(x) = 0 coincide com extremos.",
      casOp: 'deriv',
      casInput: 'x^3 - 3x',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 50, scaleY: 46 },
      expressions: [
        { type: 'expr', raw: 'f(x) = x^3 - 3x', color: '#2563eb' },
        { type: 'expr', raw: 'g(x) = 3x^2 - 3', color: '#d97706', lineStyle: 'dash' },
        { type: 'note', text: "Onde f'(x) = 0 (x = -1 e x = 1), f(x) tem máximo e mínimo locais." }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-alg-inequacao-2grau',
      etapa: 'em',
      categoria: 'alg',
      grupo: '1ª Série • Inequações (CAS)',
      titulo: 'Inequação 2º grau + varal de sinais',
      desc: 'Resolve x² − 5x + 6 ≤ 0 com estudo de sinal da parábola e notação de intervalo.',
      casOp: 'ineq',
      casInput: 'x^2 - 5x + 6 <= 0',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 52, scaleY: 48 },
      expressions: [
        { type: 'expr', raw: 'y = x^2 - 5x + 6', color: '#2563eb' },
        { type: 'note', text: 'Solução onde a parábola fica abaixo ou sobre o eixo x: [2; 3].' }
      ],
      params: {},
      geometry: []
    },
    {
      id: 'em-alg-log-ce',
      etapa: 'em',
      categoria: 'alg',
      grupo: '1ª Série • Logaritmos (CAS)',
      titulo: 'Equação logarítmica com CE',
      desc: 'Resolve log₂(x − 1) = 3 verificando a Condição de Existência (x − 1 > 0).',
      casOp: 'explog',
      casInput: 'log_2(x - 1) = 3',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [],
      params: {},
      geometry: []
    },
    {
      id: 'em-alg-matriz-sarrus',
      etapa: 'em',
      categoria: 'alg',
      grupo: '2ª Série • Matrizes (CAS)',
      titulo: 'Determinante 3×3 (Regra de Sarrus)',
      desc: 'Calcula det(A) por Sarrus, traço, transposta e inversa exata A⁻¹.',
      casOp: 'matrix',
      casInput: '1 2 3\n0 1 4\n5 6 0',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [],
      params: {},
      geometry: []
    },
    {
      id: 'em-alg-fracao-algebrica',
      etapa: 'em',
      categoria: 'alg',
      grupo: '8º/9º Ano • Frações Algébricas (CAS)',
      titulo: 'Simplificação de fração algébrica',
      desc: 'Fatora (x² − 9)/(x − 3), cancela o fator comum e destaca a restrição x ≠ 3.',
      casOp: 'algfrac',
      casInput: '(x^2 - 9)/(x - 3)',
      settings: { piAxis: false, lockAspect: true, angleMode: 'rad', scaleX: 48, scaleY: 48 },
      expressions: [],
      params: {},
      geometry: []
    }
  ];
})(window);
