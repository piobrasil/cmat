#!/usr/bin/env node
/* =========================================================================
   CMAT — Suíte de Testes Unitários (Lab Gráfico CMAT)
   Execução: node tests/lab-grafico.test.js (zero dependências externas)
   Cobre: CMAT_LAB_PARSER, CMAT_LAB_CAS (v1 + v2), CMAT_LAB_GEOM e CMAT_LAB_IO
   ========================================================================= */
'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');

// Mock mínimo de window para carregar os IIFEs offline
global.window = global;
const jsDir = path.join(__dirname, '..', 'assets', 'js');

require(path.join(jsDir, 'cmat-lab-parser.js'));
require(path.join(jsDir, 'cmat-lab-cas.js'));
require(path.join(jsDir, 'cmat-lab-geom.js'));
require(path.join(jsDir, 'cmat-lab-io.js'));
require(path.join(jsDir, 'cmat-lab-3d.js'));
require(path.join(jsDir, 'cmat-lab-presets.js'));
require(path.join(jsDir, 'cmat-lab-cas-ui.js'));

const P = global.window.CMAT_LAB_PARSER;
const CAS = global.window.CMAT_LAB_CAS;
const G = global.window.CMAT_LAB_GEOM;
const IO = global.window.CMAT_LAB_IO;
const L3D = global.window.CMAT_LAB_3D;
const PRESETS = global.window.CMAT_LAB_PRESETS || [];
const CAS_UI = global.window.CMAT_LAB_CAS_UI;

let passed = 0;
const failures = [];

async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log('  ✓ ' + name);
  } catch (err) {
    failures.push({ name, err });
    console.error('  ✗ ' + name + ' -> ' + err.message);
  }
}

function approx(a, b, tol = 1e-4, msg = '') {
  assert.ok(Math.abs(a - b) <= tol, `${msg} esperado ~${b}, obtido ${a}`);
}

(async () => {
  console.log('\n[1/4] CMAT_LAB_PARSER');
  await test('precedência, potência e multiplicação implícita', () => {
    const ast = P.parseExpression('2x^2 + 3(x + 1)');
    approx(P.evalAst(ast, { x: 2 }, {}), 17);
  });
  await test('funções em português (sen, tg, sqrt) e modo graus', () => {
    approx(P.evalAst(P.parseExpression('sen(30)'), {}, { angleMode: 'deg' }), 0.5, 1e-6);
    approx(P.evalAst(P.parseExpression('tg(pi/4)'), {}, { angleMode: 'rad' }), 1, 1e-6);
    approx(P.evalAst(P.parseExpression('sqrt(16)'), {}, {}), 4, 1e-6);
  });
  await test('parseLine: explícita, implícita, inequação, polar, paramétrica e ponto', () => {
    assert.equal(P.parseLine('y = 2x + 1').kind, 'explicit');
    assert.equal(P.parseLine('x^2 + y^2 = 9').kind, 'implicit');
    assert.equal(P.parseLine('y <= x^2').kind, 'inequality_y');
    assert.equal(P.parseLine('r = 2cos(theta)').kind, 'polar');
    assert.equal(P.parseLine('(cos(t), sen(t))').kind, 'parametric');
    assert.equal(P.parseLine('A = (2, -3)').kind, 'point');
  });
  await test('pontos notáveis e interseção de curvas', () => {
    const q = P.parseLine('y = x^2 - 4');
    const l = P.parseLine('y = x - 2');
    const fq = (x) => P.evalParsedAt(q, x, {}, {});
    const fl = (x) => P.evalParsedAt(l, x, {}, {});
    const np = P.findNotablePoints(fq, -5, 5, -6, 6);
    const roots = np.filter(p => p.type === 'root').map(p => p.x).sort((a, b) => a - b);
    assert.equal(roots.length, 2);
    approx(roots[0], -2, 1e-3);
    approx(roots[1], 2, 1e-3);
    const inters = P.findCurveIntersections(fq, fl, -5, 5, -6, 6);
    assert.ok(inters.length >= 2);
  });
  await test('regressões linear, quadrática, exponencial e cúbica', () => {
    const lin = P.linearRegression([{ x: 0, y: 1 }, { x: 1, y: 3 }, { x: 2, y: 5 }]);
    approx(lin.a, 2, 1e-6); approx(lin.b, 1, 1e-6); approx(lin.r2, 1, 1e-6);
    const quad = P.quadraticRegression([{ x: -1, y: 1 }, { x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 4 }]);
    approx(quad.a, 1, 1e-5); approx(quad.r2, 1, 1e-5);
    const exp = P.exponentialRegression([{ x: 0, y: 2 }, { x: 1, y: 2 * Math.E }, { x: 2, y: 2 * Math.E * Math.E }]);
    approx(exp.a, 2, 1e-4); approx(exp.b, 1, 1e-4);
    const cub = P.cubicRegression([{ x: -1, y: -1 }, { x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 8 }]);
    approx(cub.a, 1, 1e-4); approx(cub.r2, 1, 1e-4);
  });
  await test('tableStats: média, mediana, moda, variância, desvio padrão, quartis, outliers e bins', () => {
    const pts = [
      { x: 1, y: 2 }, { x: 2, y: 4 }, { x: 3, y: 4 },
      { x: 4, y: 5 }, { x: 5, y: 6 }, { x: 6, y: 7 }, { x: 7, y: 30 }
    ];
    const st = P.tableStats(pts);
    assert.equal(st.n, 7);
    approx(st.medY, 5, 1e-6);
    assert.deepEqual(st.modeY, [4]);
    approx(st.q1Y, 4, 1e-6);
    approx(st.q3Y, 7, 1e-6);
    approx(st.iqrY, 3, 1e-6);
    assert.deepEqual(st.outliersY, [30]);
    assert.ok(st.varSamY > st.varPopY);
    assert.ok(st.sdSamY > st.sdPopY);
    assert.equal(st.rangeY, 28);
    assert.ok(st.bins.length >= 2);
    const totalCount = st.bins.reduce((s, b) => s + b.count, 0);
    assert.equal(totalCount, 7);
  });

  console.log('\n[2/4] CMAT_LAB_CAS (v1 + v2)');
  await test('equações 1º e 2º grau (Δ > 0, Δ = 0, Δ < 0)', () => {
    const r1 = CAS.solveEquation('2x - 6 = 0');
    assert.ok(r1.ok && r1.steps.some(s => s.includes('3')));
    const r2 = CAS.solveEquation('x^2 - 5x + 6 = 0');
    assert.ok(r2.ok && r2.steps.some(s => s.includes('2') && s.includes('3')));
    const r0 = CAS.solveEquation('x^2 - 4x + 4 = 0');
    assert.ok(r0.ok && r0.steps.some(s => s.includes('2')));
    const rn = CAS.solveEquation('x^2 + 1 = 0');
    assert.ok(rn.ok && rn.note.toLowerCase().includes('sem raízes reais'));
  });
  await test('expansão e fatoração (incluindo Briôt-Ruffini grau 3)', () => {
    const ex = CAS.expandExpression('(x + 3)^2');
    assert.ok(ex.ok && ex.steps.some(s => s.includes('6x') && s.includes('9')));
    const fc = CAS.factorPolynomial('x^3 - 6x^2 + 11x - 6');
    assert.ok(fc.ok && fc.steps.some(s => s.includes('x - 1') && s.includes('x - 2') && s.includes('x - 3')));
  });
  await test('sistemas 2×2 (SPD, SPI, SI)', () => {
    const spd = CAS.solveSystem2x2('x + y = 5\nx - y = 1', 'auto');
    assert.ok(spd.ok && spd.note.includes('SPD'));
    const spi = CAS.solveSystem2x2('x + y = 2\n2x + 2y = 4', 'auto');
    assert.ok(spi.ok && spi.note.includes('SPI'));
    const si = CAS.solveSystem2x2('x + y = 2\nx + y = 5', 'auto');
    assert.ok(si.ok && si.note.includes('SI'));
  });
  await test('sistemas 3×3+ Gauss (SPD)', () => {
    const s3 = CAS.solveSystemN('x + y + z = 6\n2x - y + z = 3\nx + 2y - z = 2');
    assert.ok(s3.ok && s3.steps.some(s => s.includes('1') && s.includes('2') && s.includes('3')));
  });
  await test('derivada simbólica', () => {
    const d = CAS.symbolicDerivative('x^3 - 3x');
    assert.ok(d.ok && d.latex.includes('3x^{2}') && d.plotExpr.includes('3*x^2'));
  });
  await test('CAS v2: inequações 1º e 2º grau com varal de sinais', () => {
    const i1 = CAS.solveInequality('-2x + 4 > 0');
    assert.ok(i1.ok && i1.note.includes('invertido'));
    const i2 = CAS.solveInequality('x^2 - 5x + 6 <= 0');
    assert.ok(i2.ok && i2.stepDetails.some(s => s.tex.includes('begin{array}')));
    assert.ok(i2.stepDetails[i2.stepDetails.length - 1].tex.includes('2') && i2.stepDetails[i2.stepDetails.length - 1].tex.includes('3'));
    const iNo = CAS.solveInequality('x^2 + 1 < 0');
    assert.ok(iNo.ok && iNo.stepDetails[iNo.stepDetails.length - 1].tex.includes('varnothing'));
  });
  await test('CAS v2: exponencial e logarítmica com Condição de Existência', () => {
    const e1 = CAS.solveExpLog('2^(x - 1) = 8');
    assert.ok(e1.ok && e1.stepDetails[e1.stepDetails.length - 1].tex.includes('4'));
    const e2 = CAS.solveExpLog('4^x = 8^(x - 1)');
    assert.ok(e2.ok && e2.stepDetails[e2.stepDetails.length - 1].tex.includes('3'));
    const eNeg = CAS.solveExpLog('2^x = -5');
    assert.ok(eNeg.ok && eNeg.stepDetails[eNeg.stepDetails.length - 1].tex.includes('varnothing'));
    const l1 = CAS.solveExpLog('log_2(x - 1) = 3');
    assert.ok(l1.ok && l1.stepDetails.some(s => s.label.includes('Condição de existência')));
    assert.ok(l1.stepDetails[l1.stepDetails.length - 1].tex.includes('9'));
    const l2 = CAS.solveExpLog('log(x) = 2');
    assert.ok(l2.ok && l2.stepDetails[l2.stepDetails.length - 1].tex.includes('100'));
  });
  await test('CAS v2: matrizes e determinantes 2×2 e 3×3 (Sarrus + inversa)', () => {
    const m2 = CAS.solveMatrix('1 2; 3 4');
    assert.ok(m2.ok && m2.stepDetails.some(s => s.tex.includes('-2')));
    const m3 = CAS.solveMatrix('1 2 3\n0 1 4\n5 6 0');
    assert.ok(m3.ok && m3.stepDetails.some(s => s.label.includes('Sarrus')));
    assert.ok(m3.stepDetails.some(s => s.tex.includes('= 1')));
    assert.ok(m3.stepDetails.some(s => s.label.includes('inversa')));
    const ms = CAS.solveMatrix('1 2; 2 4');
    assert.ok(ms.ok && ms.note.includes('singular'));
  });
  await test('CAS v2: frações algébricas (simplificação, MDC numérico + restrição)', () => {
    const f1 = CAS.simplifyAlgFraction('(x^2 - 9)/(x - 3)');
    assert.ok(f1.ok && f1.note.includes('cancelado'));
    const last1 = f1.stepDetails[f1.stepDetails.length - 1].tex;
    assert.ok(last1.includes('x + 3') && last1.includes('x \\ne 3'));
    const f2 = CAS.simplifyAlgFraction('(2x^2 - 8)/(4x - 8)');
    assert.ok(f2.ok && f2.note.includes('cancelado'));
    const last2 = f2.stepDetails[f2.stepDetails.length - 1].tex;
    assert.ok(last2.includes('x + 2') && last2.includes('{2}') && last2.includes('x \\ne 2'));
  });

  console.log('\n[3/4] CMAT_LAB_GEOM');
  await test('grafo reativo: ponto médio, círculo, polígono e cascata', () => {
    const objs = [
      { id: 'A', type: 'point', label: 'A', x: 0, y: 0 },
      { id: 'B', type: 'point', label: 'B', x: 4, y: 0 },
      { id: 'C', type: 'point', label: 'C', x: 0, y: 3 },
      { id: 'M', type: 'midpoint', p1: 'A', p2: 'B' },
      { id: 'P', type: 'polygon', points: ['A', 'B', 'C'] },
      { id: 'K', type: 'circle', center: 'A', rim: 'C' },
      { id: 'ANG', type: 'angle', p1: 'B', vertex: 'A', p3: 'C' }
    ];
    G.recompute(objs);
    const M = objs.find(o => o.id === 'M');
    const Pobj = objs.find(o => o.id === 'P');
    const K = objs.find(o => o.id === 'K');
    const ANG = objs.find(o => o.id === 'ANG');
    approx(M.computed.x, 2, 1e-6);
    approx(M.computed.y, 0, 1e-6);
    approx(Pobj.computed.area, 6, 1e-6);
    approx(Pobj.computed.perimeter, 12, 1e-6);
    approx(K.computed.r, 3, 1e-6);
    approx(ANG.computed.deg, 90, 1e-4);
    // Move B e verifica propagação em cascata
    objs[1].x = 8;
    G.recompute(objs);
    approx(M.computed.x, 4, 1e-6);
    approx(Pobj.computed.area, 12, 1e-6);
  });

  console.log('\n[4/4] CMAT_LAB_IO');
  await test('encode/decode round-trip (UTF-8 PT-BR + formato comprimido e legado)', async () => {
    const sample = JSON.stringify({
      expressions: [{ raw: 'y = x^2', text: 'Parábola com vértice e fração ½' }],
      settings: { angleMode: 'deg' }
    });
    const legacy = IO.encodeSharePayloadSync(sample);
    assert.equal(IO.decodeSharePayloadSync(legacy), sample);
    const compressed = await IO.encodeSharePayload(sample);
    const decoded = await IO.decodeSharePayload(compressed);
    assert.equal(decoded, sample);
  });
  await test('buildSvgString gera SVG vetorial válido com marca d\'água CMAT', () => {
    const mockVp = {
      width: 600, height: 400, scaleX: 40, scaleY: 40, cx: 0, cy: 0,
      piAxis: false, projectorMode: false, angleMode: 'rad',
      gridSettings: { showGrid: true, showMinorGrid: true, showAxes: true, showNumbers: true },
      getBounds: () => ({ xMin: -7.5, xMax: 7.5, yMin: -5, yMax: 5 }),
      w2s: (x, y) => ({ x: 300 + x * 40, y: 200 - y * 40 }),
      svg: { innerHTML: '<circle cx="300" cy="200" r="4"/>' },
      data: {
        params: {}, userFuncs: {},
        expressions: [
          { type: 'expr', visible: true, color: '#2563eb', parsed: P.parseLine('y = x^2 - 1') },
          {
            type: 'table', visible: true, color: '#7c3aed', showHistogram: true, showBoxplot: true,
            rows: [{ x: 1, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 4, y: 4 }]
          }
        ]
      }
    };
    const svg = IO.buildSvgString(mockVp, P);
    assert.ok(svg.startsWith('<?xml version="1.0"'));
    assert.ok(svg.includes('<svg xmlns="http://www.w3.org/2000/svg"'));
    assert.ok(svg.includes('<path d="M'));
    assert.ok(svg.includes('<rect '));
    assert.ok(svg.includes('CMAT - Prof. Pedro Ivo Brasil'));
  });
  await test('Marching Squares SVG gera curva implícita 100% vetorial (sem <image> raster)', () => {
    const mockVp = {
      width: 600, height: 400, scaleX: 40, scaleY: 40, cx: 300, cy: 200,
      piAxis: false, projectorMode: false, angleMode: 'rad',
      gridSettings: { showGrid: true, showMinorGrid: false, showAxes: true, showNumbers: true },
      getBounds: () => ({ xMin: -7.5, xMax: 7.5, yMin: -5, yMax: 5 }),
      w2s: (x, y) => ({ x: 300 + x * 40, y: 200 - y * 40 }),
      svg: { innerHTML: '' },
      canvas: { toDataURL: () => 'data:image/png;base64,RASTER' },
      data: {
        params: {}, userFuncs: {},
        expressions: [{ type: 'expr', visible: true, color: '#dc2626', parsed: P.parseLine('x^2 + y^2 = 9') }]
      }
    };
    const svg = IO.buildSvgString(mockVp, P);
    assert.ok(svg.includes('<path d="M'), 'curva implícita deve gerar <path>');
    assert.ok(!svg.includes('data:image/png;base64,RASTER'), 'não deve cair em raster para implícita pura');
  });

  console.log('\n[5/6] TRILHA A & B (CAS v3, Auto-Detect, Estatística v2, Triângulo Retângulo & 3D)');
  await test('CAS v3: Regra de Cramer 2×2 (SPD, SPI e SI)', () => {
    const c1 = CAS.solveSystem2x2Cramer('2x + y = 7\nx - y = 2');
    assert.ok(c1.ok && c1.sysMethod === 'cramer' && c1.stepDetails.some(s => s.tex.includes('3') && s.tex.includes('1')));
    const c2 = CAS.solveSystem2x2Cramer('x + y = 2\n2x + 2y = 4');
    assert.ok(c2.ok && c2.note.includes('SPI'));
    const c3 = CAS.solveSystem2x2Cramer('x + y = 2\nx + y = 5');
    assert.ok(c3.ok && c3.note.includes('SI'));
  });
  await test('CAS v3: inequação quociente com varal de sinais múltiplo e restrição', () => {
    const iq = CAS.solveInequality('(x - 1)/(x - 3) <= 0');
    assert.ok(iq.ok && iq.stepDetails.some(s => s.tex.includes('\\nexists')));
    const last = iq.stepDetails[iq.stepDetails.length - 1].tex;
    assert.ok(last.includes('1') && last.includes('3'));
  });
  await test('CAS v3: soma/subtração de frações algébricas com MMC simbólico', () => {
    const sf = CAS.simplifyAlgFraction('1/(x - 1) + 2/(x + 1)');
    assert.ok(sf.ok && sf.stepDetails.some(s => s.label.includes('MMC')));
    assert.ok(sf.stepDetails[sf.stepDetails.length - 1].tex.includes('3x'));
  });
  await test('CAS v3: operações entre duas matrizes (A + B, A - B, A * B)', () => {
    const mAdd = CAS.solveMatrix('1 2; 3 4  +  5 6; 7 8');
    assert.ok(mAdd.ok && mAdd.stepDetails[mAdd.stepDetails.length - 1].tex.includes('12'));
    const mMul = CAS.solveMatrix('1 2; 3 4  *  2 0; 1 2');
    assert.ok(mMul.ok && mMul.note.includes('Multiplicação'));
    assert.ok(mMul.stepDetails[mMul.stepDetails.length - 1].tex.includes('10'));
  });
  await test('CAS_UI.detectCasOp detecta automaticamente os principais tipos', () => {
    assert.equal(CAS_UI.detectCasOp('x^2 - 5x + 6 <= 0'), 'ineq');
    assert.equal(CAS_UI.detectCasOp('log_2(x - 1) = 3'), 'explog');
    assert.equal(CAS_UI.detectCasOp('2x + y = 7\nx - y = 2'), 'sys2');
    assert.equal(CAS_UI.detectCasOp('x + y + z = 6\n2x - y + z = 3\nx + 2y - z = 2'), 'sysn');
    assert.equal(CAS_UI.detectCasOp('1 2; 3 4  *  2 0; 1 2'), 'matop');
    assert.equal(CAS_UI.detectCasOp('1 2 3\n0 1 4\n5 6 0'), 'matrix');
    assert.equal(CAS_UI.detectCasOp('(x^2 - 9)/(x - 3)'), 'algfrac');
    assert.equal(CAS_UI.detectCasOp('2x^2 - 4x - 6 = 0'), 'solve');
  });
  await test('Estatística v2: freqTable (fi, Fi, fr%, Fr%) soma 100%', () => {
    const st = P.tableStats([{ x: 1, y: 10 }, { x: 2, y: 20 }, { x: 3, y: 20 }, { x: 4, y: 30 }, { x: 5, y: 50 }]);
    assert.ok(Array.isArray(st.freqTable) && st.freqTable.length >= 2);
    const last = st.freqTable[st.freqTable.length - 1];
    assert.equal(last.Fi, 5);
    approx(last.FrPct, 100, 1e-4);
  });
  await test('Triângulo retângulo didático (3-4-5) detecta hipotenusa e sen/cos/tg', () => {
    const objs = [
      { id: 'A', type: 'point', label: 'A', x: 0, y: 0 },
      { id: 'B', type: 'point', label: 'B', x: 4, y: 0 },
      { id: 'C', type: 'point', label: 'C', x: 0, y: 3 },
      { id: 'T', type: 'polygon', points: ['A', 'B', 'C'] }
    ];
    G.recompute(objs);
    const rt = objs[3].computed.rightTrig;
    assert.ok(rt, 'deve detectar triângulo retângulo');
    approx(rt.hyp, 5, 1e-5);
    approx(rt.sen, 0.8, 1e-4);
    approx(rt.cos, 0.6, 1e-4);
  });
  await test('3D: fórmulas de cubo/cilindro/esfera, planificação de cone e curve3d', () => {
    const cube = { type: 'cube', a: 3 };
    L3D.buildObjectGeometry(cube);
    approx(cube._volume, 27, 1e-5);
    approx(cube._totalArea, 54, 1e-5);

    const cyl = { type: 'cylinder', r: 2, h: 5 };
    L3D.buildObjectGeometry(cyl);
    approx(cyl._volume, Math.PI * 4 * 5, 1e-4);

    const sph = { type: 'sphere', r: 3 };
    L3D.buildObjectGeometry(sph);
    approx(sph._volume, (4 / 3) * Math.PI * 27, 1e-4);

    const coneOpen = { type: 'cone', r: 2, h: 4, unfold: 1 };
    const meshCone = L3D.buildObjectGeometry(coneOpen);
    assert.ok(meshCone.faces.length > 20, 'cone planificado deve gerar malha do setor circular');

    const c3d = { type: 'curve3d', fx: '2*cos(t)', fy: '2*sen(t)', fz: 't/3', tMin: 0, tMax: 12.56 };
    const meshC3d = L3D.buildObjectGeometry(c3d);
    assert.ok(meshC3d.edges.length > 100, 'curve3d deve gerar arestas da hélice');
  });

  console.log('\n[6/6] VALIDAÇÃO INTEGRAL DE TODOS OS ' + PRESETS.length + ' PRESETS');
  await test('todos os presets existentes possuem metadados válidos e expressões sem erro de parse', () => {
    assert.ok(PRESETS.length >= 60, `esperado >=60 presets, obtido ${PRESETS.length}`);
    for (const pr of PRESETS) {
      assert.ok(pr.id && pr.titulo && pr.etapa, `preset inválido: ${JSON.stringify(pr)}`);
      if (pr.expressions) {
        for (const e of pr.expressions) {
          if (e.type === 'expr' && e.raw) {
            const parsed = P.parseLine(e.raw);
            assert.notEqual(parsed.kind, 'error', `Erro de parse no preset "${pr.id}": "${e.raw}" -> ${parsed.error}`);
          }
        }
      }
      if (pr.objects3d) {
        for (const o3 of pr.objects3d) {
          const m = L3D.buildObjectGeometry(Object.assign({}, o3));
          assert.ok(m && (m.faces.length || m.edges.length || m.points.length || m.specials.length), `objeto 3D vazio no preset "${pr.id}"`);
        }
      }
    }
  });

  console.log(`\nResumo: ${passed} passou(aram), ${failures.length} falhou(aram).`);
  if (failures.length) process.exit(1);
})();
