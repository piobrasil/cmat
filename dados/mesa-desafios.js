/* =========================================================================
   CMAT — Mesa de Desenho Geométrico (Catálogo Oficial • 20 Construções)
   5 desafios por série (6º, 7º, 8º e 9º Anos) = 20 construções
   Alinhado aos currículos oficiais 2027 • Zero rótulos de dificuldade
   ========================================================================= */
(function (global) {
  'use strict';

  /* Helpers geométricos para validação analítica */
  function linearObjs(objs, G) {
    return objs.filter(function (o) { return G.isLinear(o) && !o.fixed; });
  }

  function linePassesThrough(o, px, py, tol, G) {
    var d = G.dist(o.x1, o.y1, o.x2, o.y2);
    if (d < 12) return false;
    var projInf = G.projectOnLinear(px, py, { type: 'line', x1: o.x1, y1: o.y1, x2: o.x2, y2: o.y2 });
    if (projInf.dist > tol) return false;
    if (o.type === 'segment' || o.type === 'ray') {
      return G.projectOnLinear(px, py, o).dist <= tol;
    }
    return true;
  }

  function dirAngle(o) {
    return Math.atan2(o.y2 - o.y1, o.x2 - o.x1);
  }

  function angleBetweenLinesDeg(a1, a2) {
    var d = Math.abs(a1 - a2) % Math.PI;
    if (d > Math.PI / 2) d = Math.PI - d;
    return (d * 180) / Math.PI;
  }

  function angleFromPointDeg(o, px, py, G) {
    var d1 = G.dist(px, py, o.x1, o.y1);
    var d2 = G.dist(px, py, o.x2, o.y2);
    if (d1 >= d2) return Math.atan2(o.y1 - py, o.x1 - px);
    return Math.atan2(o.y2 - py, o.x2 - px);
  }

  function diffDegAbs(aRad, bRad) {
    var d = Math.abs((aRad - bRad) % (Math.PI * 2));
    if (d > Math.PI) d = Math.PI * 2 - d;
    return (d * 180) / Math.PI;
  }

  function pontosCandidatos(objs, G) {
    return G.coletarPontosSnap(objs, false);
  }

  function temSegmentoLigando(objs, ax, ay, bx, by, tol, G) {
    for (var i = 0; i < objs.length; i++) {
      var o = objs[i];
      if (!G.isLinear(o)) continue;
      if (linePassesThrough(o, ax, ay, tol, G) && linePassesThrough(o, bx, by, tol, G)) {
        return true;
      }
    }
    return false;
  }

  function validarAnguloEmO(objs, G, ox, oy, alvoDeg, tolDeg) {
    var linhas = linearObjs(objs, G);
    if (linhas.length === 0) {
      return { ok: false, msg: 'Ainda não há uma nova semirreta ou segmento partindo de O.' };
    }
    var melhorErro = Infinity;
    for (var i = 0; i < linhas.length; i++) {
      var o = linhas[i];
      if (!linePassesThrough(o, ox, oy, 14, G)) continue;
      var ang = diffDegAbs(angleFromPointDeg(o, ox, oy, G), -G.degToRad(alvoDeg));
      var angEsp = diffDegAbs(angleFromPointDeg(o, ox, oy, G), G.degToRad(alvoDeg));
      var err = Math.min(ang, angEsp);
      if (err < melhorErro) melhorErro = err;
    }
    if (melhorErro <= tolDeg) {
      return { ok: true, msg: 'Excelente! Seu ângulo ficou a apenas ' + melhorErro.toFixed(1).replace('.', ',') + '° do alvo de ' + alvoDeg + '°.' };
    }
    if (isFinite(melhorErro)) {
      return { ok: false, msg: 'O traço parte de O, mas está a ' + melhorErro.toFixed(1).replace('.', ',') + '° do alvo de ' + alvoDeg + '°. Ajuste com o transferidor.' };
    }
    return { ok: false, msg: 'O novo lado precisa partir exatamente do vértice O.' };
  }

  function validarPerpendicular(objs, G, px, py, baseAngleRad, minLen) {
    var linhas = linearObjs(objs, G);
    if (linhas.length === 0) {
      return { ok: false, msg: 'Trace uma reta ou segmento perpendicular passando pelo ponto indicado.' };
    }
    for (var i = 0; i < linhas.length; i++) {
      var o = linhas[i];
      var dP = G.projectOnLinear(px, py, { type: 'line', x1: o.x1, y1: o.y1, x2: o.x2, y2: o.y2 }).dist;
      var ang = angleBetweenLinesDeg(dirAngle(o), baseAngleRad);
      var len = G.dist(o.x1, o.y1, o.x2, o.y2);
      if (dP <= 10 && Math.abs(ang - 90) <= 2.4 && (o.type !== 'segment' || len >= (minLen || 50))) {
        return { ok: true, msg: 'Construção correta! Reta perpendicular com precisão (90°) passando pelo ponto exato.' };
      }
      if (dP <= 10 && Math.abs(ang - 90) > 2.4) {
        return { ok: false, msg: 'O traço passa pelo ponto, mas forma ' + ang.toFixed(0) + '° (precisa ser 90°).' };
      }
    }
    return { ok: false, msg: 'Confira se a reta passa exatamente pelo ponto de referência formando 90°.' };
  }

  var DESAFIOS = [
    /* ===================== 6º ANO (7) ===================== */
    {
      id: 'g6-angulo-60',
      serie: '6ano',
      titulo: 'Ângulo de 60°',
      tema: 'Linhas e ângulos • Uso do transferidor',
      enunciado: 'A partir da semirreta OA já desenhada, construa um segundo lado partindo do vértice O formando 60° com OA.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['protractor', 'ruler'],
      scene: [
        { id: 'fix_o', type: 'point', x: -80, y: 60, label: 'O', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_a', type: 'point', x: 120, y: 60, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_oa', type: 'ray', x1: -80, y1: 60, x2: 120, y2: 60, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'ray', x1: -80, y1: 60, x2: -80 + 200 * Math.cos(-Math.PI / 3), y2: 60 + 200 * Math.sin(-Math.PI / 3), color: '#059669', dash: true, width: 2 },
        { type: 'angleMark', vx: -80, vy: 60, a1: -Math.PI / 3, sweep: Math.PI / 3, r: 42, isRight: false, labelDeg: 60, showLabel: true, color: '#059669' }
      ],
      passos: [
        'Ative o Transferidor e arraste o centro (cruz vermelha) até travar no vértice O.',
        'Confira se a linha do 0° (à direita) está alinhada sobre a semirreta OA.',
        'Gire o braço verde até marcar 60° e clique em "• Ponto" para marcar o ponto B.',
        'Use a ferramenta Semirreta (ou a Régua) ligando O ao ponto B. Se quiser, clique em "∠ Marcar".'
      ],
      verificar: function (objs, G) {
        return validarAnguloEmO(objs, G, -80, 60, 60, 2.2);
      }
    },
    {
      id: 'g6-angulo-reto-90',
      serie: '6ano',
      titulo: 'Ângulo reto (90°)',
      tema: 'Ângulos e perpendiculares • Transferidor',
      enunciado: 'A partir da semirreta OA, construa uma semirreta ou segmento perpendicular partindo de O formando um ângulo reto (90°).',
      paper: 'quadriculado',
      instrumentosSugeridos: ['protractor'],
      scene: [
        { id: 'fix_o', type: 'point', x: -60, y: 80, label: 'O', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_a', type: 'point', x: 140, y: 80, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_oa', type: 'ray', x1: -60, y1: 80, x2: 140, y2: 80, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'ray', x1: -60, y1: 80, x2: -60, y2: -120, color: '#059669', dash: true, width: 2 },
        { type: 'angleMark', vx: -60, vy: 80, a1: -Math.PI / 2, sweep: Math.PI / 2, r: 28, isRight: true, labelDeg: 90, showLabel: true, color: '#059669' }
      ],
      passos: [
        'Ative o Transferidor e posicione o centro exatamente no vértice O.',
        'Gire o braço verde até 90° (vertical) e clique em "• Ponto".',
        'Trace a semirreta ou segmento ligando O ao ponto marcado.',
        'Clique em "∠ Marcar" no transferidor para carimbar o quadradinho de 90°!'
      ],
      verificar: function (objs, G) {
        return validarAnguloEmO(objs, G, -60, 80, 90, 2.2);
      }
    },
    {
      id: 'g6-angulo-obtuso-120',
      serie: '6ano',
      titulo: 'Ângulo obtuso de 120°',
      tema: 'Classificação dos ângulos • Transferidor',
      enunciado: 'Construa um ângulo obtuso de 120° partindo do vértice O e tomando a semirreta OA como lado inicial (0° à direita).',
      paper: 'quadriculado',
      instrumentosSugeridos: ['protractor'],
      scene: [
        { id: 'fix_o', type: 'point', x: 20, y: 70, label: 'O', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_a', type: 'point', x: 180, y: 70, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_oa', type: 'ray', x1: 20, y1: 70, x2: 180, y2: 70, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'ray', x1: 20, y1: 70, x2: 20 + 180 * Math.cos((-2 * Math.PI) / 3), y2: 70 + 180 * Math.sin((-2 * Math.PI) / 3), color: '#059669', dash: true, width: 2 },
        { type: 'angleMark', vx: 20, vy: 70, a1: (-2 * Math.PI) / 3, sweep: (2 * Math.PI) / 3, r: 42, isRight: false, labelDeg: 120, showLabel: true, color: '#059669' }
      ],
      passos: [
        'Encaixe o centro do Transferidor no vértice O com o 0° da direita sobre OA.',
        'Cuidado para ler a escala certa: 120° é obtuso (maior que 90°, abre para a esquerda!).',
        'Clique em "• Ponto" na marca de 120°.',
        'Trace a semirreta saindo de O e passando pelo ponto marcado.'
      ],
      verificar: function (objs, G) {
        return validarAnguloEmO(objs, G, 20, 70, 120, 2.2);
      }
    },
    {
      id: 'g6-circunferencia-3cm',
      serie: '6ano',
      titulo: 'Circunferência de raio 3 cm',
      tema: 'Circunferência e círculo • Compasso',
      enunciado: 'Trace uma circunferência completa com centro no ponto O e raio exatamente igual a 3 cm.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['compass'],
      scene: [
        { id: 'fix_o', type: 'point', x: 0, y: 0, label: 'O', fixed: true, color: '#0f172a', size: 4.8 }
      ],
      guideObjects: [
        { type: 'arc', cx: 0, cy: 0, r: 120, startAngle: 0, sweepAngle: Math.PI * 2, full: true, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 0, y1: 0, x2: 120, y2: 0, color: '#059669', dash: true, width: 1.6 }
      ],
      passos: [
        'Ative o Compasso na barra superior.',
        'Arraste a ponta seca até encaixar exatamente no ponto O.',
        'Clique no botão "r = ..." da barra do compasso (ou arraste a ponta amarela) para ajustar para 3,0 cm.',
        'Clique em "◯ 360°" ou gire o botão azul até completar toda a circunferência.'
      ],
      verificar: function (objs, G) {
        var arcos = objs.filter(function (o) { return o.type === 'arc' && !o.fixed; });
        if (arcos.length === 0) {
          return { ok: false, msg: 'Use o Compasso para traçar uma circunferência centrada em O.' };
        }
        for (var i = 0; i < arcos.length; i++) {
          var a = arcos[i];
          var dC = G.dist(a.cx, a.cy, 0, 0);
          var rCm = G.pxToCm(a.r);
          var completo = a.full || Math.abs(a.sweepAngle) >= Math.PI * 2 - 0.18;
          if (dC <= 10 && Math.abs(rCm - 3) <= 0.18 && completo) {
            return { ok: true, msg: 'Perfeito! Circunferência completa com centro em O e raio ' + rCm.toFixed(1).replace('.', ',') + ' cm.' };
          }
          if (dC <= 10 && Math.abs(rCm - 3) <= 0.18 && !completo) {
            return { ok: false, msg: 'O centro e o raio estão corretos, mas o arco não fechou a volta completa (360°).' };
          }
          if (dC <= 10 && completo) {
            return { ok: false, msg: 'O centro está certo, mas o raio ficou em ' + rCm.toFixed(1).replace('.', ',') + ' cm (o objetivo é 3,0 cm).' };
          }
        }
        return { ok: false, msg: 'Confira se a ponta seca do compasso está travada exatamente no ponto O.' };
      }
    },
    {
      id: 'g6-segmento-6cm',
      serie: '6ano',
      titulo: 'Segmento de 6 cm',
      tema: 'Elementos da geometria • Uso da régua',
      enunciado: 'Partindo do ponto A já marcado, trace um segmento de reta AB com comprimento exatamente igual a 6 cm.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['ruler'],
      scene: [
        { id: 'fix_a', type: 'point', x: -120, y: 0, label: 'A', fixed: true, color: '#0f172a', size: 4.8 }
      ],
      guideObjects: [
        { type: 'segment', x1: -120, y1: 0, x2: 120, y2: 0, color: '#059669', dash: true, width: 2 },
        { type: 'point', x: 120, y: 0, label: 'B', color: '#059669', size: 4.4 }
      ],
      passos: [
        'Ative a Régua e encoste a borda superior (0 cm) exatamente no ponto A.',
        'Arraste pela borda azul da régua até o marcador indicar 6,0 cm.',
        'Você pode traçar em qualquer direção — o importante é o segmento começar em A e medir 6,0 cm!'
      ],
      verificar: function (objs, G) {
        var segs = objs.filter(function (o) { return o.type === 'segment' && !o.fixed; });
        if (segs.length === 0) {
          return { ok: false, msg: 'Trace um segmento começando no ponto A.' };
        }
        for (var i = 0; i < segs.length; i++) {
          var s = segs[i];
          var comecaEmA = G.dist(s.x1, s.y1, -120, 0) <= 12 || G.dist(s.x2, s.y2, -120, 0) <= 12;
          if (!comecaEmA) continue;
          var cm = G.pxToCm(G.dist(s.x1, s.y1, s.x2, s.y2));
          if (Math.abs(cm - 6) <= 0.16) {
            return { ok: true, msg: 'Ótimo! Seu segmento parte de A e mede ' + cm.toFixed(1).replace('.', ',') + ' cm.' };
          }
          return { ok: false, msg: 'O segmento parte de A, mas mede ' + cm.toFixed(1).replace('.', ',') + ' cm (o objetivo é 6,0 cm).' };
        }
        return { ok: false, msg: 'O segmento precisa ter uma das extremidades exatamente no ponto A.' };
      }
    },
    {
      id: 'g6-angulo-45-esquadro',
      serie: '6ano',
      titulo: 'Ângulo de 45° com esquadro',
      tema: 'Linhas e ângulos • Esquadro 45°',
      enunciado: 'Com o esquadro de 45°–45°–90°, trace uma semirreta ou segmento partindo do vértice O formando 45° com a semirreta OA.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['setSquare'],
      scene: [
        { id: 'fix_o', type: 'point', x: -80, y: 80, label: 'O', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_a', type: 'point', x: 120, y: 80, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_oa', type: 'ray', x1: -80, y1: 80, x2: 120, y2: 80, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'ray', x1: -80, y1: 80, x2: 80, y2: -80, color: '#059669', dash: true, width: 2 },
        { type: 'angleMark', vx: -80, vy: 80, a1: -Math.PI / 4, sweep: Math.PI / 4, r: 44, isRight: false, labelDeg: 45, showLabel: true, color: '#059669' }
      ],
      passos: [
        'Ative o Esquadro (botão triangular ou tecla Q) no modelo 45°.',
        'Espelhe (⇄) se preferir e encoste o vértice de 45° exatamente no ponto O, com a base sobre OA.',
        'Arraste sobre a hipotenusa do esquadro para traçar o lado inclinado em 45°.'
      ],
      verificar: function (objs, G) {
        return validarAnguloEmO(objs, G, -80, 80, 45, 2.4);
      }
    },
    {
      id: 'g6-perpendicular-esquadro',
      serie: '6ano',
      titulo: 'Perpendicular rápida com esquadro',
      tema: 'Ângulos e perpendiculares • Esquadro',
      enunciado: 'Apoie o esquadro na reta horizontal r e trace uma reta ou segmento perpendicular (90°) passando pelo ponto P.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['setSquare'],
      scene: [
        { id: 'fix_r', type: 'line', x1: -160, y1: 60, x2: 160, y2: 60, fixed: true, color: '#0f172a', width: 2.5 },
        { id: 'fix_p', type: 'point', x: 0, y: 60, label: 'P', fixed: true, color: '#0f172a', size: 4.8 }
      ],
      guideObjects: [
        { type: 'segment', x1: 0, y1: 60, x2: 0, y2: -120, color: '#059669', dash: true, width: 2 },
        { type: 'angleMark', vx: 0, vy: 60, a1: -Math.PI / 2, sweep: Math.PI / 2, r: 24, isRight: true, labelDeg: 90, showLabel: false, color: '#059669' }
      ],
      passos: [
        'Ative o Esquadro e arraste o canto reto (90°) até travar no ponto P.',
        'Confira se a base está alinhada sobre a reta horizontal r.',
        'Arraste ao longo do cateto vertical para traçar a perpendicular!'
      ],
      verificar: function (objs, G) {
        return validarPerpendicular(objs, G, 0, 60, 0, 50);
      }
    },

    /* ===================== 7º ANO (7) ===================== */
    {
      id: 'g7-bissetriz',
      serie: '7ano',
      titulo: 'Bissetriz de um ângulo',
      tema: 'Ângulos: construções • Régua e compasso',
      enunciado: 'Construa a bissetriz do ângulo AOB (que divide o ângulo em duas partes congruentes).',
      paper: 'branco',
      instrumentosSugeridos: ['compass', 'ruler'],
      scene: [
        { id: 'fix_o', type: 'point', x: -110, y: 80, label: 'O', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_r1', type: 'ray', x1: -110, y1: 80, x2: 140, y2: 80, fixed: true, color: '#0f172a', width: 2.5 },
        { id: 'fix_r2', type: 'ray', x1: -110, y1: 80, x2: -110 + 250 * Math.cos(-Math.PI / 3), y2: 80 + 250 * Math.sin(-Math.PI / 3), fixed: true, color: '#0f172a', width: 2.5 }
      ],
      guideObjects: [
        { type: 'arc', cx: -110, cy: 80, r: 95, startAngle: -Math.PI / 3 - 0.15, sweepAngle: Math.PI / 3 + 0.3, full: false, color: '#d97706', dash: true, width: 1.5 },
        { type: 'ray', x1: -110, y1: 80, x2: -110 + 250 * Math.cos(-Math.PI / 6), y2: 80 + 250 * Math.sin(-Math.PI / 6), color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Com o Compasso em O e uma abertura qualquer (ex.: 2,5 cm), trace um arco que corte os dois lados do ângulo.',
        'Trave o raio (ou use outra abertura fixa). Com a ponta seca em uma das interseções, trace um arco interno.',
        'Com a mesma abertura, coloque a ponta seca na outra interseção e cruze o arco anterior.',
        'Trace a semirreta partindo de O e passando pelo cruzamento dos arcos.'
      ],
      verificar: function (objs, G) {
        return validarAnguloEmO(objs, G, -110, 80, 30, 2.4);
      }
    },
    {
      id: 'g7-triangulo-equilatero',
      serie: '7ano',
      titulo: 'Triângulo equilátero',
      tema: 'Triângulos • Construção com compasso',
      enunciado: 'A partir do segmento AB (5 cm), construa um triângulo equilátero ABC ligando o vértice C aos pontos A e B.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['compass', 'ruler'],
      scene: [
        { id: 'fix_a', type: 'point', x: -100, y: 80, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 100, y: 80, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -100, y1: 80, x2: 100, y2: 80, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'arc', cx: -100, cy: 80, r: 200, startAngle: -1.35, sweepAngle: 0.65, full: false, color: '#d97706', dash: true, width: 1.4 },
        { type: 'arc', cx: 100, cy: 80, r: 200, startAngle: -Math.PI + 0.7, sweepAngle: 0.65, full: false, color: '#d97706', dash: true, width: 1.4 },
        { type: 'segment', x1: -100, y1: 80, x2: 0, y2: 80 - Math.sqrt(3) * 100, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 100, y1: 80, x2: 0, y2: 80 - Math.sqrt(3) * 100, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Ajuste o Compasso com ponta seca em A e abertura até B (5,0 cm). Clique em "🔓 Livre" para travar o raio.',
        'Trace um arco acima do segmento AB.',
        'Sem mudar a abertura, mova a ponta seca para B e cruze o primeiro arco.',
        'Com a ferramenta Segmento, ligue A até a interseção C e B até C.'
      ],
      verificar: function (objs, G) {
        var ax = -100, ay = 80, bx = 100, by = 80;
        var alvos = [{ x: 0, y: 80 - Math.sqrt(3) * 100 }, { x: 0, y: 80 + Math.sqrt(3) * 100 }];
        for (var i = 0; i < alvos.length; i++) {
          if (temSegmentoLigando(objs, ax, ay, alvos[i].x, alvos[i].y, 13, G) &&
              temSegmentoLigando(objs, bx, by, alvos[i].x, alvos[i].y, 13, G)) {
            return { ok: true, msg: 'Triângulo equilátero perfeito! Os três lados medem 5,0 cm.' };
          }
        }
        return { ok: false, msg: 'Use o compasso com raio igual a AB (5 cm) em A e em B para achar C, depois feche AC e BC.' };
      }
    },
    {
      id: 'g7-triangulo-isosceles',
      serie: '7ano',
      titulo: 'Triângulo isósceles (base 4, lados 5 cm)',
      tema: 'Triângulos • Classificação pelos lados',
      enunciado: 'A partir da base AB (4 cm), construa um triângulo isósceles ABC cujos outros dois lados meçam 5 cm cada.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['compass'],
      scene: [
        { id: 'fix_a', type: 'point', x: -80, y: 90, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 80, y: 90, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -80, y1: 90, x2: 80, y2: 90, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'arc', cx: -80, cy: 90, r: 200, startAngle: -1.35, sweepAngle: 0.45, full: false, color: '#d97706', dash: true, width: 1.4 },
        { type: 'arc', cx: 80, cy: 90, r: 200, startAngle: -Math.PI + 0.9, sweepAngle: 0.45, full: false, color: '#d97706', dash: true, width: 1.4 },
        { type: 'segment', x1: -80, y1: 90, x2: 0, y2: 90 - Math.sqrt(200 * 200 - 80 * 80), color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 80, y1: 90, x2: 0, y2: 90 - Math.sqrt(200 * 200 - 80 * 80), color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Ative o Compasso e ajuste o raio para 5,0 cm (clique em "r = ..."). Trave o raio.',
        'Com a ponta seca em A, trace um arco acima de AB.',
        'Com a mesma abertura (5,0 cm), coloque a ponta seca em B e cruze o arco anterior.',
        'Ligue A e B até a interseção C formando o triângulo isósceles.'
      ],
      verificar: function (objs, G) {
        var h = Math.sqrt(200 * 200 - 80 * 80); // ~183.3
        var alvos = [{ x: 0, y: 90 - h }, { x: 0, y: 90 + h }];
        for (var i = 0; i < alvos.length; i++) {
          if (temSegmentoLigando(objs, -80, 90, alvos[i].x, alvos[i].y, 13, G) &&
              temSegmentoLigando(objs, 80, 90, alvos[i].x, alvos[i].y, 13, G)) {
            return { ok: true, msg: 'Excelente! AC e BC medem 5,0 cm e a base AB mede 4,0 cm.' };
          }
        }
        return { ok: false, msg: 'Encontre C usando arcos de raio 5,0 cm a partir de A e B, depois trace os segmentos AC e BC.' };
      }
    },
    {
      id: 'g7-simetria-eixo',
      serie: '7ano',
      titulo: 'Reflexão no eixo de simetria',
      tema: 'Simetria e transformações • Malha',
      enunciado: 'Reflita o segmento AB em relação ao eixo vertical de simetria e, desenhando o segmento simétrico A′B′ do lado direito.',
      paper: 'quadriculado',
      instrumentosSugeridos: [],
      scene: [
        { id: 'fix_e', type: 'line', x1: 0, y1: -180, x2: 0, y2: 180, fixed: true, color: '#dc2626', dash: true, width: 2.2 },
        { id: 'fix_a', type: 'point', x: -120, y: -40, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: -40, y: 60, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -120, y1: -40, x2: -40, y2: 60, fixed: true, color: '#1d4ed8', width: 2.8 }
      ],
      guideObjects: [
        { type: 'point', x: 120, y: -40, label: "A'", color: '#059669', size: 4.4 },
        { type: 'point', x: 40, y: 60, label: "B'", color: '#059669', size: 4.4 },
        { type: 'segment', x1: 120, y1: -40, x2: 40, y2: 60, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Conte a distância horizontal do ponto A até o eixo vermelho (3 cm para a esquerda).',
        'Marque o ponto simétrico A′ na mesma altura, 3 cm para a direita do eixo.',
        'Repita com o ponto B (1 cm para a esquerda → B′ a 1 cm para a direita).',
        'Com a ferramenta Segmento, ligue A′ até B′.'
      ],
      verificar: function (objs, G) {
        if (temSegmentoLigando(objs, 120, -40, 40, 60, 12, G)) {
          return { ok: true, msg: 'Reflexão perfeita! A′B′ está à mesma distância do eixo que AB.' };
        }
        return { ok: false, msg: 'Trace o segmento simétrico A′B′ ligando os pontos espelhados do outro lado do eixo vermelho.' };
      }
    },
    {
      id: 'g7-transporte-segmento',
      serie: '7ano',
      titulo: 'Transporte de segmento com compasso',
      tema: 'Construções com compasso • Medida congruente',
      enunciado: 'Use o Compasso para copiar exatamente o comprimento do segmento AB para a semirreta que parte de C, marcando o ponto D tal que CD = AB.',
      paper: 'branco',
      instrumentosSugeridos: ['compass'],
      scene: [
        { id: 'fix_a', type: 'point', x: -120, y: -80, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 30, y: -120, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -120, y1: -80, x2: 30, y2: -120, fixed: true, color: '#1d4ed8', width: 2.8 },
        { id: 'fix_c', type: 'point', x: -120, y: 80, label: 'C', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_r', type: 'ray', x1: -120, y1: 80, x2: 180, y2: 80, fixed: true, color: '#0f172a', width: 2.4 }
      ],
      guideObjects: [
        { type: 'arc', cx: -120, cy: 80, r: Math.hypot(150, 40), startAngle: -0.35, sweepAngle: 0.7, full: false, color: '#d97706', dash: true, width: 1.5 },
        { type: 'point', x: -120 + Math.hypot(150, 40), y: 80, label: 'D', color: '#059669', size: 4.6 }
      ],
      passos: [
        'Ative o Compasso e leve a ponta seca até o ponto A.',
        'Arraste a ponta amarela do lápis até travar exatamente no ponto B.',
        'Clique em "🔓 Livre" para travar o raio capturado.',
        'Mova a ponta seca para C e trace um pequeno arco cortando a semirreta (ou marque o ponto D na interseção).'
      ],
      verificar: function (objs, G) {
        var rAB = Math.hypot(150, 40);
        var dx = -120 + rAB, dy = 80;
        var pts = pontosCandidatos(objs, G);
        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          if (G.dist(p.x, p.y, dx, dy) <= 12) {
            return { ok: true, msg: 'Muito bem! Você transportou a medida exata de AB para CD usando apenas o compasso.' };
          }
        }
        return { ok: false, msg: 'Capture a abertura AB com o compasso, trave o raio e trace um arco com centro em C cortando a semirreta.' };
      }
    },
    {
      id: 'g7-paralela-esquadro',
      serie: '7ano',
      titulo: 'Reta paralela por um ponto P',
      tema: 'Retas paralelas • Deslizamento do esquadro',
      enunciado: 'Trace uma reta ou segmento paralelo à reta horizontal r passando exatamente pelo ponto P acima dela.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['setSquare', 'ruler'],
      scene: [
        { id: 'fix_r', type: 'line', x1: -180, y1: 80, x2: 180, y2: 80, fixed: true, color: '#0f172a', width: 2.5 },
        { id: 'fix_p', type: 'point', x: 0, y: -60, label: 'P', fixed: true, color: '#1d4ed8', size: 5 }
      ],
      guideObjects: [
        { type: 'line', x1: -180, y1: -60, x2: 180, y2: -60, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Alinhe a base do Esquadro sobre a reta horizontal r.',
        'Deslize o esquadro mantendo o ângulo de 0° até a base (ou canto de 90°) encostar exatamente no ponto P.',
        'Trace pela borda horizontal do esquadro uma reta ou segmento paralelo a r passando por P.'
      ],
      verificar: function (objs, G) {
        var linhas = linearObjs(objs, G);
        for (var i = 0; i < linhas.length; i++) {
          var o = linhas[i];
          var dP = G.projectOnLinear(0, -60, { type: 'line', x1: o.x1, y1: o.y1, x2: o.x2, y2: o.y2 }).dist;
          var ang = angleBetweenLinesDeg(dirAngle(o), 0);
          var len = G.dist(o.x1, o.y1, o.x2, o.y2);
          if (dP <= 10 && ang <= 2.2 && (o.type !== 'segment' || len >= 60)) {
            return { ok: true, msg: 'Paralela perfeita! Ela passa por P mantendo a direção exata de r.' };
          }
        }
        return { ok: false, msg: 'Trace uma reta ou segmento horizontal passando exatamente pelo ponto P.' };
      }
    },
    {
      id: 'g7-triangulo-retangulo-45',
      serie: '7ano',
      titulo: 'Triângulo retângulo isósceles (45°)',
      tema: 'Triângulos • Esquadro 45°–45°–90°',
      enunciado: 'A partir do cateto AB (4 cm), construa o triângulo retângulo isósceles ABC com ângulo reto em A e cateto AC = 4 cm.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['setSquare'],
      scene: [
        { id: 'fix_a', type: 'point', x: -80, y: 80, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 80, y: 80, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -80, y1: 80, x2: 80, y2: 80, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'segment', x1: -80, y1: 80, x2: -80, y2: -80, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: -80, y1: -80, x2: 80, y2: 80, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Ative o Esquadro no modo 45° e ajuste o tamanho para 4 cm (use − / + na barra escura).',
        'Encaixe o canto de 90° exatamente no vértice A.',
        'Arraste ao longo do cateto vertical (4 cm) e depois ao longo da hipotenusa até B!'
      ],
      verificar: function (objs, G) {
        var alvos = [{ x: -80, y: -80 }, { x: -80, y: 240 }];
        for (var i = 0; i < alvos.length; i++) {
          if (temSegmentoLigando(objs, -80, 80, alvos[i].x, alvos[i].y, 13, G) &&
              temSegmentoLigando(objs, alvos[i].x, alvos[i].y, 80, 80, 13, G)) {
            return { ok: true, msg: 'Triângulo retângulo isósceles (45°–45°–90°) perfeito!' };
          }
        }
        return { ok: false, msg: 'Trace o cateto AC perpendicular a AB medindo 4 cm e feche a hipotenusa BC.' };
      }
    },

    /* ===================== 8º ANO (7) ===================== */
    {
      id: 'g8-mediatriz',
      serie: '8ano',
      titulo: 'Mediatriz de um segmento',
      tema: 'Construções fundamentais • Pontos notáveis',
      enunciado: 'Construa a reta mediatriz do segmento AB (perpendicular a AB passando pelo ponto médio).',
      paper: 'branco',
      instrumentosSugeridos: ['compass', 'ruler'],
      scene: [
        { id: 'fix_a', type: 'point', x: -120, y: 0, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 120, y: 0, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -120, y1: 0, x2: 120, y2: 0, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'arc', cx: -120, cy: 0, r: 160, startAngle: -1.2, sweepAngle: 2.4, full: false, color: '#d97706', dash: true, width: 1.4 },
        { type: 'arc', cx: 120, cy: 0, r: 160, startAngle: Math.PI - 1.2, sweepAngle: 2.4, full: false, color: '#d97706', dash: true, width: 1.4 },
        { type: 'line', x1: 0, y1: -140, x2: 0, y2: 140, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Coloque a ponta seca do Compasso em A e abra com raio maior que a metade de AB (ex.: 4,0 cm).',
        'Trave o raio ("🔓 Livre") e trace arcos acima e abaixo de AB.',
        'Com a mesma abertura, coloque a ponta seca em B e cruze os dois arcos anteriores.',
        'Trace a reta ou segmento passando pelas duas interseções criadas acima e abaixo de AB.'
      ],
      verificar: function (objs, G) {
        return validarPerpendicular(objs, G, 0, 0, 0, 60);
      }
    },
    {
      id: 'g8-perpendicular-ponto',
      serie: '8ano',
      titulo: 'Perpendicular por um ponto na reta',
      tema: 'Construções fundamentais • Retas perpendiculares',
      enunciado: 'Construa uma reta ou segmento perpendicular à reta r passando exatamente pelo ponto P.',
      paper: 'branco',
      instrumentosSugeridos: ['compass', 'ruler'],
      scene: [
        { id: 'fix_r', type: 'line', x1: -160, y1: 50, x2: 160, y2: 50, fixed: true, color: '#0f172a', width: 2.5 },
        { id: 'fix_p', type: 'point', x: 0, y: 50, label: 'P', fixed: true, color: '#0f172a', size: 4.8 }
      ],
      guideObjects: [
        { type: 'arc', cx: 0, cy: 50, r: 90, startAngle: -Math.PI, sweepAngle: Math.PI, full: false, color: '#d97706', dash: true, width: 1.4 },
        { type: 'line', x1: 0, y1: -130, x2: 0, y2: 130, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Com o Compasso centrado em P, trace um arco (ex.: 2,5 cm) que corte a reta r nos dois lados (pontos X e Y).',
        'Aumente a abertura do compasso (ex.: 4,0 cm) e trave o raio.',
        'Faça um arco com centro em X e outro com centro em Y, cruzando-se acima (ou abaixo) da reta.',
        'Trace a reta ou segmento ligando o ponto P a essa interseção.'
      ],
      verificar: function (objs, G) {
        return validarPerpendicular(objs, G, 0, 50, 0, 50);
      }
    },
    {
      id: 'g8-perpendicular-fora',
      serie: '8ano',
      titulo: 'Perpendicular por ponto fora da reta',
      tema: 'Construções fundamentais • Altura / distância',
      enunciado: 'Construa uma reta ou segmento perpendicular à reta horizontal r que passe exatamente pelo ponto P acima dela.',
      paper: 'branco',
      instrumentosSugeridos: ['compass', 'ruler'],
      scene: [
        { id: 'fix_r', type: 'line', x1: -180, y1: 60, x2: 180, y2: 60, fixed: true, color: '#0f172a', width: 2.5 },
        { id: 'fix_p', type: 'point', x: 0, y: -80, label: 'P', fixed: true, color: '#1d4ed8', size: 5 }
      ],
      guideObjects: [
        { type: 'arc', cx: 0, cy: -80, r: 170, startAngle: 0.75, sweepAngle: 1.64, full: false, color: '#d97706', dash: true, width: 1.4 },
        { type: 'line', x1: 0, y1: -130, x2: 0, y2: 130, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Com a ponta seca em P, abra o Compasso o suficiente para cortar a reta r em dois pontos X e Y (ex.: 4,5 cm).',
        'Com a mesma abertura, trace um arco a partir de X abaixo da reta r.',
        'Repita a partir de Y cruzando o arco anterior em Q.',
        'Trace a reta ou segmento ligando P até Q (perpendicular a r!).'
      ],
      verificar: function (objs, G) {
        return validarPerpendicular(objs, G, 0, -80, 0, 80);
      }
    },
    {
      id: 'g8-triangulo-lll',
      serie: '8ano',
      titulo: 'Triângulo de lados 6, 5 e 4 cm',
      tema: 'Construção de triângulos • Caso LLL',
      enunciado: 'Sobre a base AB (6 cm), construa o triângulo ABC com AC = 5 cm e BC = 4 cm.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['compass', 'ruler'],
      scene: [
        { id: 'fix_a', type: 'point', x: -120, y: 80, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 120, y: 80, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -120, y1: 80, x2: 120, y2: 80, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'arc', cx: -120, cy: 80, r: 200, startAngle: -1.15, sweepAngle: 0.7, full: false, color: '#d97706', dash: true, width: 1.4 },
        { type: 'arc', cx: 120, cy: 80, r: 160, startAngle: -Math.PI + 0.5, sweepAngle: 1.0, full: false, color: '#d97706', dash: true, width: 1.4 },
        { type: 'segment', x1: -120, y1: 80, x2: 30, y2: 80 - Math.sqrt(200 * 200 - 150 * 150), color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 120, y1: 80, x2: 30, y2: 80 - Math.sqrt(200 * 200 - 150 * 150), color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Com o Compasso em A e raio 5,0 cm, trace um arco acima de AB.',
        'Mova a ponta seca para B, ajuste o raio para 4,0 cm e cruze o arco anterior em C.',
        'Use a ferramenta Segmento para ligar A até C e B até C.'
      ],
      verificar: function (objs, G) {
        var h = Math.sqrt(200 * 200 - 150 * 150); // x = 30, y = 80 ± 132.29
        var alvos = [
          { x: 30, y: 80 - h }, { x: 30, y: 80 + h },
          { x: -30, y: 80 - h }, { x: -30, y: 80 + h } // aceita também simétrico (AC=4, BC=5)
        ];
        for (var i = 0; i < alvos.length; i++) {
          var c = alvos[i];
          if (temSegmentoLigando(objs, -120, 80, c.x, c.y, 13, G) &&
              temSegmentoLigando(objs, 120, 80, c.x, c.y, 13, G)) {
            return { ok: true, msg: 'Triângulo construído com precisão (lados 6, 5 e 4 cm)!' };
          }
        }
        return { ok: false, msg: 'Trace um arco de 5 cm a partir de A e outro de 4 cm a partir de B, depois feche o triângulo ABC.' };
      }
    },
    {
      id: 'g8-circuncentro',
      serie: '8ano',
      titulo: 'Circunferência circunscrita ao triângulo',
      tema: 'Pontos notáveis • Circuncentro',
      enunciado: 'Trace a circunferência que passa pelos três vértices do triângulo ABC (encontre o circuncentro cruzando mediatrizes).',
      paper: 'branco',
      instrumentosSugeridos: ['compass', 'ruler'],
      scene: [
        { id: 'fix_a', type: 'point', x: -96, y: 72, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 96, y: 72, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_c', type: 'point', x: 0, y: -120, label: 'C', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -96, y1: 72, x2: 96, y2: 72, fixed: true, color: '#0f172a', width: 2.3 },
        { id: 'fix_bc', type: 'segment', x1: 96, y1: 72, x2: 0, y2: -120, fixed: true, color: '#0f172a', width: 2.3 },
        { id: 'fix_ca', type: 'segment', x1: 0, y1: -120, x2: -96, y2: 72, fixed: true, color: '#0f172a', width: 2.3 }
      ],
      guideObjects: [
        { type: 'line', x1: 0, y1: -150, x2: 0, y2: 140, color: '#d97706', dash: true, width: 1.5 },
        { type: 'arc', cx: 0, cy: 0, r: 120, startAngle: 0, sweepAngle: Math.PI * 2, full: true, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Construa a mediatriz de dois lados do triângulo (por exemplo, AB e BC).',
        'O ponto onde as mediatrizes se cruzam é o circuncentro O!',
        'Coloque a ponta seca do Compasso em O, abra até um dos vértices (ex.: C) e trace a circunferência completa.'
      ],
      verificar: function (objs, G) {
        var arcos = objs.filter(function (o) { return o.type === 'arc' && !o.fixed; });
        for (var i = 0; i < arcos.length; i++) {
          var a = arcos[i];
          var completo = a.full || Math.abs(a.sweepAngle) >= Math.PI * 2 - 0.18;
          if (!completo) continue;
          var eA = Math.abs(G.dist(a.cx, a.cy, -96, 72) - a.r);
          var eB = Math.abs(G.dist(a.cx, a.cy, 96, 72) - a.r);
          var eC = Math.abs(G.dist(a.cx, a.cy, 0, -120) - a.r);
          if (eA <= 10 && eB <= 10 && eC <= 10) {
            return { ok: true, msg: 'Incrível! Sua circunferência passa exatamente pelos três vértices A, B e C.' };
          }
        }
        return { ok: false, msg: 'Encontre o cruzamento das mediatrizes e trace uma circunferência completa que toque A, B e C.' };
      }
    },
    {
      id: 'g8-retangulo-esquadros',
      serie: '8ano',
      titulo: 'Retângulo 6 × 4 cm com esquadros',
      tema: 'Paralelogramos • Retângulo, losango e quadrado',
      enunciado: 'Sobre a base AB (6 cm), construa um retângulo ABCD com altura de 4 cm usando esquadro para garantir os quatro ângulos de 90°.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['setSquare', 'ruler'],
      scene: [
        { id: 'fix_a', type: 'point', x: -120, y: 80, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 120, y: 80, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -120, y1: 80, x2: 120, y2: 80, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'segment', x1: -120, y1: 80, x2: -120, y2: -80, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 120, y1: 80, x2: 120, y2: -80, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: -120, y1: -80, x2: 120, y2: -80, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Com o Esquadro em A (canto de 90°), suba o lado AD medindo exatamente 4,0 cm.',
        'Mova o Esquadro para B e suba o lado BC também medindo 4,0 cm.',
        'Ligue os pontos superiores D e C fechando o retângulo ABCD!'
      ],
      verificar: function (objs, G) {
        var ad = temSegmentoLigando(objs, -120, 80, -120, -80, 12, G);
        var bc = temSegmentoLigando(objs, 120, 80, 120, -80, 12, G);
        var dc = temSegmentoLigando(objs, -120, -80, 120, -80, 12, G);
        if (ad && bc && dc) return { ok: true, msg: 'Retângulo 6 × 4 cm impecável com ângulos retos!' };
        var faltam = [!ad && 'AD', !bc && 'BC', !dc && 'DC'].filter(Boolean).join(', ');
        return { ok: false, msg: 'Ainda falta fechar corretamente: ' + faltam + ' (altura 4,0 cm acima de AB).' };
      }
    },
    {
      id: 'g8-triangulo-30-60',
      serie: '8ano',
      titulo: 'Triângulo retângulo 30°–60°–90°',
      tema: 'Triângulos • Esquadro 30°–60°',
      enunciado: 'A partir do cateto menor AB (4 cm), construa o triângulo retângulo ABC com ângulo reto em A e ângulo de 60° em B.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['setSquare'],
      scene: [
        { id: 'fix_a', type: 'point', x: -80, y: 120, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 80, y: 120, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -80, y1: 120, x2: 80, y2: 120, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'segment', x1: -80, y1: 120, x2: -80, y2: 120 - 160 * Math.sqrt(3), color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: -80, y1: 120 - 160 * Math.sqrt(3), x2: 80, y2: 120, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Ative o Esquadro, clique em "30°–60°" e ajuste o tamanho para 4 cm.',
        'Encaixe o canto de 90° em A — o vértice de 60° ficará exatamente em B!',
        'Trace o cateto vertical AC e a hipotenusa BC pelas bordas do esquadro.'
      ],
      verificar: function (objs, G) {
        var cy = 120 - 160 * Math.sqrt(3);
        if (temSegmentoLigando(objs, -80, 120, -80, cy, 14, G) &&
            temSegmentoLigando(objs, -80, cy, 80, 120, 14, G)) {
          return { ok: true, msg: 'Triângulo 30°–60°–90° exato! Repare que a hipotenusa BC mede 8,0 cm (o dobro do cateto menor).' };
        }
        return { ok: false, msg: 'Use o esquadro 30°–60° com o canto de 90° em A e o de 60° em B, traçando AC e BC.' };
      }
    },

    /* ===================== 9º ANO (7) ===================== */
    {
      id: 'g9-hexagono-inscrito',
      serie: '9ano',
      titulo: 'Hexágono regular inscrito',
      tema: 'Polígonos regulares inscritos na circunferência',
      enunciado: 'A circunferência de centro O tem raio 4 cm. A partir do ponto A, construa os 6 lados do hexágono regular inscrito.',
      paper: 'branco',
      instrumentosSugeridos: ['compass', 'ruler'],
      scene: [
        { id: 'fix_o', type: 'point', x: 0, y: 0, label: 'O', fixed: true, color: '#0f172a', size: 4.5 },
        { id: 'fix_c', type: 'arc', cx: 0, cy: 0, r: 160, startAngle: 0, sweepAngle: Math.PI * 2, full: true, fixed: true, color: '#0f172a', width: 2.2 },
        { id: 'fix_a', type: 'point', x: 160, y: 0, label: 'A', fixed: true, color: '#1d4ed8', size: 5 }
      ],
      guideObjects: [0, 1, 2, 3, 4, 5].map(function (k) {
        var a1 = (k * Math.PI) / 3;
        var a2 = ((k + 1) * Math.PI) / 3;
        return {
          type: 'segment',
          x1: 160 * Math.cos(a1), y1: 160 * Math.sin(a1),
          x2: 160 * Math.cos(a2), y2: 160 * Math.sin(a2),
          color: '#059669', dash: true, width: 2
        };
      }),
      passos: [
        'No hexágono regular inscrito, o lado é igual ao raio! Ajuste o Compasso para 4,0 cm e trave o raio.',
        'Coloque a ponta seca em A e marque o próximo vértice sobre a circunferência.',
        'Repita "caminhando" de vértice em vértice até marcar os 6 pontos.',
        'Com a ferramenta Segmento, ligue os vértices consecutivos fechando o hexágono.'
      ],
      verificar: function (objs, G) {
        var R = 160;
        var verts = [];
        for (var k = 0; k < 6; k++) {
          var a = (k * Math.PI) / 3;
          verts.push({ x: R * Math.cos(a), y: R * Math.sin(a) });
        }
        var ladosOk = 0;
        for (var i = 0; i < 6; i++) {
          if (temSegmentoLigando(objs, verts[i].x, verts[i].y, verts[(i + 1) % 6].x, verts[(i + 1) % 6].y, 16, G)) {
            ladosOk++;
          }
        }
        if (ladosOk === 6) {
          return { ok: true, msg: 'Hexágono regular inscrito perfeito! Todos os 6 lados coincidem com o raio.' };
        }
        return { ok: false, msg: 'Você já ligou ' + ladosOk + ' de 6 lados do hexágono regular a partir de A.' };
      }
    },
    {
      id: 'g9-quadrado-inscrito',
      serie: '9ano',
      titulo: 'Quadrado inscrito na circunferência',
      tema: 'Polígonos regulares inscritos • Diâmetros perpendiculares',
      enunciado: 'A partir do diâmetro horizontal AC já traçado na circunferência de centro O, construa o quadrado inscrito ABCD.',
      paper: 'branco',
      instrumentosSugeridos: ['compass', 'ruler'],
      scene: [
        { id: 'fix_o', type: 'point', x: 0, y: 0, label: 'O', fixed: true, color: '#0f172a', size: 4.4 },
        { id: 'fix_circ', type: 'arc', cx: 0, cy: 0, r: 160, startAngle: 0, sweepAngle: Math.PI * 2, full: true, fixed: true, color: '#0f172a', width: 2.2 },
        { id: 'fix_a', type: 'point', x: -160, y: 0, label: 'A', fixed: true, color: '#1d4ed8', size: 4.8 },
        { id: 'fix_c', type: 'point', x: 160, y: 0, label: 'C', fixed: true, color: '#1d4ed8', size: 4.8 },
        { id: 'fix_ac', type: 'segment', x1: -160, y1: 0, x2: 160, y2: 0, fixed: true, color: '#64748b', dash: true, width: 1.8 }
      ],
      guideObjects: [
        { type: 'line', x1: 0, y1: -180, x2: 0, y2: 180, color: '#d97706', dash: true, width: 1.4 },
        { type: 'segment', x1: -160, y1: 0, x2: 0, y2: -160, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 0, y1: -160, x2: 160, y2: 0, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 160, y1: 0, x2: 0, y2: 160, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 0, y1: 160, x2: -160, y2: 0, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Trace a mediatriz do diâmetro AC (com compasso ou transferidor em 90° no centro O).',
        'Ela corta a circunferência nos pontos B (acima) e D (abaixo).',
        'Ligue A–B, B–C, C–D e D–A com a ferramenta Segmento.'
      ],
      verificar: function (objs, G) {
        var verts = [{ x: -160, y: 0 }, { x: 0, y: -160 }, { x: 160, y: 0 }, { x: 0, y: 160 }];
        var lados = 0;
        for (var i = 0; i < 4; i++) {
          if (temSegmentoLigando(objs, verts[i].x, verts[i].y, verts[(i + 1) % 4].x, verts[(i + 1) % 4].y, 15, G)) {
            lados++;
          }
        }
        if (lados === 4) {
          return { ok: true, msg: 'Quadrado inscrito perfeito! Os dois diâmetros são perpendiculares.' };
        }
        return { ok: false, msg: 'Você já ligou ' + lados + ' de 4 lados do quadrado inscrito ABCD.' };
      }
    },
    {
      id: 'g9-triangulo-equilatero-inscrito',
      serie: '9ano',
      titulo: 'Triângulo equilátero inscrito',
      tema: 'Polígonos regulares inscritos • Divisão da circunferência',
      enunciado: 'Com a circunferência de raio 4 cm e o vértice A no topo, construa o triângulo equilátero inscrito ABC.',
      paper: 'branco',
      instrumentosSugeridos: ['compass', 'ruler'],
      scene: [
        { id: 'fix_o', type: 'point', x: 0, y: 0, label: 'O', fixed: true, color: '#0f172a', size: 4.4 },
        { id: 'fix_c', type: 'arc', cx: 0, cy: 0, r: 160, startAngle: 0, sweepAngle: Math.PI * 2, full: true, fixed: true, color: '#0f172a', width: 2.2 },
        { id: 'fix_a', type: 'point', x: 0, y: -160, label: 'A', fixed: true, color: '#1d4ed8', size: 5 }
      ],
      guideObjects: [
        { type: 'segment', x1: 0, y1: -160, x2: 160 * Math.cos(Math.PI / 6), y2: 80, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 160 * Math.cos(Math.PI / 6), y1: 80, x2: -160 * Math.cos(Math.PI / 6), y2: 80, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: -160 * Math.cos(Math.PI / 6), y1: 80, x2: 0, y2: -160, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Ajuste o Compasso para o raio da circunferência (4,0 cm) e trave a abertura.',
        'Marque os 6 pontos do hexágono sobre a circunferência começando em A.',
        'Ligue 3 vértices pulando sempre um (A, depois B e C) para formar o triângulo equilátero!'
      ],
      verificar: function (objs, G) {
        var bx = 160 * Math.cos(Math.PI / 6), by = 80;
        var cx = -bx, cy = 80;
        var v = [{ x: 0, y: -160 }, { x: bx, y: by }, { x: cx, y: cy }];
        var lados = 0;
        for (var i = 0; i < 3; i++) {
          if (temSegmentoLigando(objs, v[i].x, v[i].y, v[(i + 1) % 3].x, v[(i + 1) % 3].y, 16, G)) {
            lados++;
          }
        }
        if (lados === 3) {
          return { ok: true, msg: 'Triângulo equilátero inscrito impecável!' };
        }
        return { ok: false, msg: 'Você já ligou ' + lados + ' de 3 lados do triângulo equilátero inscrito.' };
      }
    },
    {
      id: 'g9-triangulo-retangulo-semi',
      serie: '9ano',
      titulo: 'Triângulo retângulo inscrito',
      tema: 'Ângulos na circunferência • Ângulo reto',
      enunciado: 'Escolha qualquer ponto C sobre a semicircunferência de diâmetro AB e trace os segmentos AC e BC para formar um triângulo retângulo em C.',
      paper: 'branco',
      instrumentosSugeridos: ['ruler', 'protractor'],
      scene: [
        { id: 'fix_o', type: 'point', x: 0, y: 60, label: 'O', fixed: true, color: '#64748b', size: 4 },
        { id: 'fix_a', type: 'point', x: -140, y: 60, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 140, y: 60, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -140, y1: 60, x2: 140, y2: 60, fixed: true, color: '#0f172a', width: 2.5 },
        { id: 'fix_semi', type: 'arc', cx: 0, cy: 60, r: 140, startAngle: -Math.PI, sweepAngle: Math.PI, full: false, fixed: true, color: '#1d4ed8', width: 2.2 }
      ],
      guideObjects: [
        { type: 'point', x: -50, y: 60 - Math.sqrt(140 * 140 - 2500), label: 'C', color: '#059669', size: 4.6 },
        { type: 'segment', x1: -140, y1: 60, x2: -50, y2: 60 - Math.sqrt(140 * 140 - 2500), color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 140, y1: 60, x2: -50, y2: 60 - Math.sqrt(140 * 140 - 2500), color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Com a ferramenta Ponto, marque um ponto C em qualquer lugar sobre o arco azul.',
        'Com a ferramenta Segmento, ligue A até C.',
        'Ligue também B até C.',
        'Confira com o Transferidor no vértice C que o ângulo ACB mede 90°!'
      ],
      verificar: function (objs, G) {
        var pts = pontosCandidatos(objs, G);
        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          if (p.y > 42) continue;
          if (Math.abs(G.dist(p.x, p.y, 0, 60) - 140) <= 12) {
            if (temSegmentoLigando(objs, -140, 60, p.x, p.y, 14, G) &&
                temSegmentoLigando(objs, 140, 60, p.x, p.y, 14, G)) {
              return { ok: true, msg: 'Muito bem! Todo triângulo inscrito na semicircunferência sobre o diâmetro é retângulo (90°).' };
            }
          }
        }
        return { ok: false, msg: 'Marque um ponto C sobre o arco azul superior e ligue-o aos pontos A e B com segmentos.' };
      }
    },
    {
      id: 'g9-tangente-ponto',
      serie: '9ano',
      titulo: 'Reta tangente à circunferência',
      tema: 'Circunferência • Propriedade da tangente',
      enunciado: 'Trace a reta tangente à circunferência de centro O passando exatamente pelo ponto de tangência T (perpendicular ao raio OT).',
      paper: 'branco',
      instrumentosSugeridos: ['protractor', 'ruler'],
      scene: [
        { id: 'fix_o', type: 'point', x: -40, y: 0, label: 'O', fixed: true, color: '#0f172a', size: 4.5 },
        { id: 'fix_circ', type: 'arc', cx: -40, cy: 0, r: 120, startAngle: 0, sweepAngle: Math.PI * 2, full: true, fixed: true, color: '#0f172a', width: 2.3 },
        { id: 'fix_t', type: 'point', x: 80, y: 0, label: 'T', fixed: true, color: '#dc2626', size: 5 },
        { id: 'fix_ot', type: 'segment', x1: -40, y1: 0, x2: 80, y2: 0, fixed: true, color: '#64748b', dash: true, width: 1.9 }
      ],
      guideObjects: [
        { type: 'line', x1: 80, y1: -160, x2: 80, y2: 160, color: '#059669', dash: true, width: 2 },
        { type: 'angleMark', vx: 80, vy: 0, a1: -Math.PI, sweep: Math.PI / 2, r: 24, isRight: true, labelDeg: 90, showLabel: false, color: '#059669' }
      ],
      passos: [
        'A reta tangente é sempre perpendicular ao raio OT no ponto de tangência T.',
        'Use o Transferidor em T (90°) ou construa a perpendicular com o Compasso.',
        'Trace a reta ou segmento vertical passando exatamente por T!'
      ],
      verificar: function (objs, G) {
        return validarPerpendicular(objs, G, 80, 0, 0, 80);
      }
    },
    {
      id: 'g9-trapezio-retangulo',
      serie: '9ano',
      titulo: 'Trapézio retângulo com paralelas',
      tema: 'Paralelismo • Bases paralelas com esquadro',
      enunciado: 'A partir da base maior AB (6 cm) e do lado perpendicular AD (4 cm), construa a base menor DC = 3 cm paralela a AB e feche o lado BC.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['setSquare', 'ruler'],
      scene: [
        { id: 'fix_a', type: 'point', x: -120, y: 80, label: 'A', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_b', type: 'point', x: 120, y: 80, label: 'B', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_d', type: 'point', x: -120, y: -80, label: 'D', fixed: true, color: '#0f172a', size: 4.8 },
        { id: 'fix_ab', type: 'segment', x1: -120, y1: 80, x2: 120, y2: 80, fixed: true, color: '#0f172a', width: 2.6 },
        { id: 'fix_ad', type: 'segment', x1: -120, y1: 80, x2: -120, y2: -80, fixed: true, color: '#0f172a', width: 2.6 }
      ],
      guideObjects: [
        { type: 'segment', x1: -120, y1: -80, x2: 0, y2: -80, color: '#059669', dash: true, width: 2 },
        { type: 'segment', x1: 0, y1: -80, x2: 120, y2: 80, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Use o Esquadro em D (canto reto alinhado a AD) para traçar a base menor DC horizontal com 3,0 cm.',
        'Ligue o ponto C ao ponto B fechando o lado oblíquo do trapézio retângulo.'
      ],
      verificar: function (objs, G) {
        var dc = temSegmentoLigando(objs, -120, -80, 0, -80, 12, G);
        var cb = temSegmentoLigando(objs, 0, -80, 120, 80, 12, G);
        if (dc && cb) return { ok: true, msg: 'Trapézio retângulo perfeito! (Bonus: o lado oblíquo BC mede exatamente 5,0 cm por Pitágoras!)' };
        return { ok: false, msg: 'Trace a base menor DC (3,0 cm, paralela a AB) e ligue C até B.' };
      }
    },
    {
      id: 'g9-paralela-tales',
      serie: '9ano',
      titulo: 'Feixe de paralelas (Tales)',
      tema: 'Teorema de Tales • Retas paralelas',
      enunciado: 'Dadas as paralelas r e s, trace uma terceira reta paralela passando exatamente pelo ponto médio M para completar o feixe de Tales.',
      paper: 'quadriculado',
      instrumentosSugeridos: ['setSquare'],
      scene: [
        { id: 'fix_r', type: 'line', x1: -180, y1: -100, x2: 180, y2: -100, fixed: true, color: '#0f172a', width: 2.4 },
        { id: 'fix_s', type: 'line', x1: -180, y1: 100, x2: 180, y2: 100, fixed: true, color: '#0f172a', width: 2.4 },
        { id: 'fix_t1', type: 'line', x1: -110, y1: -150, x2: -50, y2: 150, fixed: true, color: '#64748b', width: 1.8 },
        { id: 'fix_t2', type: 'line', x1: 60, y1: -150, x2: 140, y2: 150, fixed: true, color: '#64748b', width: 1.8 },
        { id: 'fix_m', type: 'point', x: -80, y: 0, label: 'M', fixed: true, color: '#1d4ed8', size: 5 }
      ],
      guideObjects: [
        { type: 'line', x1: -180, y1: 0, x2: 180, y2: 0, color: '#059669', dash: true, width: 2 }
      ],
      passos: [
        'Alinhe a base do Esquadro com a reta horizontal r.',
        'Deslize o esquadro sem girar até a borda horizontal passar exatamente pelo ponto M.',
        'Trace a reta paralela atravessando as duas transversais (completando o feixe de Tales!).'
      ],
      verificar: function (objs, G) {
        var linhas = linearObjs(objs, G);
        for (var i = 0; i < linhas.length; i++) {
          var o = linhas[i];
          var dM = G.projectOnLinear(-80, 0, { type: 'line', x1: o.x1, y1: o.y1, x2: o.x2, y2: o.y2 }).dist;
          var ang = angleBetweenLinesDeg(dirAngle(o), 0);
          var len = G.dist(o.x1, o.y1, o.x2, o.y2);
          if (dM <= 10 && ang <= 2.2 && (o.type !== 'segment' || len >= 120)) {
            return { ok: true, msg: 'Feixe de paralelas perfeito! Os segmentos correspondentes nas duas transversais agora ficam proporcionais.' };
          }
        }
        return { ok: false, msg: 'Trace uma reta horizontal passando pelo ponto M para ficar paralela a r e s.' };
      }
    }
  ];

  global.CMAT_MESA_DESAFIOS_DATA = DESAFIOS;
})(window);
