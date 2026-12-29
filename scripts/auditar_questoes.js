#!/usr/bin/env node
/* =========================================================================
 * CMAT — Auditoria Pedagógica Completa dos Bancos de Questões (Node.js)
 * Cobre:
 *   1. Labs 7º e 8º Anos (lab-7ano-*.js, lab-8ano-*.js, incluindo BANCOS_POR_MODO)
 *   2. 9º Ano: labs com banco próprio + desafios-livro-*.js + 12 jogos de grupo
 *   3. Arena CMAT: todos os 22 arquivos dados/arena*.js (CMAT_ARENA_BANCO)
 *
 * Uso: node scripts/auditar_questoes.js
 * ========================================================================= */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const LABS_DIR = path.join(ROOT, 'assets', 'js', 'labs');
const JOGOS_DIR = path.join(ROOT, 'assets', 'js', 'jogos');
const DADOS_DIR = path.join(ROOT, 'dados');

let stats = {
  labs78: { arquivos: 0, bancos: 0, questoes: 0 },
  ano9Labs: { arquivos: 0, bancos: 0, questoes: 0 },
  ano9Desafios: { arquivos: 0, bancos: 0, questoes: 0 },
  ano9Jogos: { arquivos: 0, bancos: 0, questoes: 0 },
  arena: { arquivos: 0, modulos: 0, questoes: 0 }
};

const erros = [];
const avisos = [];

function criarStubEl() {
  return {
    style: {},
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    addEventListener() {},
    removeEventListener() {},
    setAttribute() {},
    getAttribute() { return ''; },
    appendChild() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    getContext() { return null; },
    innerHTML: '',
    textContent: '',
    value: ''
  };
}

function criarSandbox() {
  const sb = {
    Math, Date, JSON, Number, String, Array, Object, Boolean, RegExp, Error,
    isNaN, isFinite, parseInt, parseFloat, encodeURIComponent, decodeURIComponent,
    setTimeout() { return 0; },
    clearTimeout() {},
    setInterval() { return 0; },
    clearInterval() {},
    requestAnimationFrame() { return 0; },
    cancelAnimationFrame() {},
    console: { log() {}, warn() {}, error() {} },
    CMAT_ARENA_BANCO: {},
    CMAT_ARENA_QUESTOES_7ANO: {},
    document: {
      body: criarStubEl(),
      head: criarStubEl(),
      documentElement: criarStubEl(),
      getElementById() { return null; },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      createElement() { return criarStubEl(); },
      createElementNS() { return criarStubEl(); },
      addEventListener() {}
    },
    window: null
  };
  sb.window = sb;
  sb.window.CMAT = { fmtBr: n => String(n), mdc: () => 1, mostrarAviso() {} };
  sb.window.CMAT_DESAFIO = { montar() {} };
  return sb;
}

function normalizarTxt(s) {
  // Preserva maiúsculas/minúsculas e marcação matemática (<sup>, <sub>, radicais, frações)
  return String(s || '').replace(/\s+/g, ' ').trim();
}

function auditarBancoPadrao(bucket, nomeArquivo, rotuloBanco, banco, opts) {
  const minN1 = (opts && opts.minN1 !== undefined) ? opts.minN1 : 5;
  const minN2 = (opts && opts.minN2 !== undefined) ? opts.minN2 : 5;
  const minN3 = (opts && opts.minN3 !== undefined) ? opts.minN3 : 4;
  const opcoesValidas = (opts && opts.opcoesValidas) ? opts.opcoesValidas : [4];

  if (!banco || typeof banco !== 'object') return false;
  if (!Array.isArray(banco.nivel1) || !Array.isArray(banco.nivel2) || !Array.isArray(banco.nivel3)) {
    return false;
  }

  bucket.bancos += 1;
  const n1 = banco.nivel1.length;
  const n2 = banco.nivel2.length;
  const n3 = banco.nivel3.length;
  const soma = n1 + n2 + n3;
  bucket.questoes += soma;

  if (n1 < minN1 || n2 < minN2 || n3 < minN3) {
    erros.push(`[PISO] ${nomeArquivo} (${rotuloBanco}): ${n1}+${n2}+${n3}=${soma} (mínimo ${minN1}+${minN2}+${minN3})`);
  }

  ['nivel1', 'nivel2', 'nivel3'].forEach(nv => {
    banco[nv].forEach((q, idx) => {
      const ref = `${nomeArquivo} [${rotuloBanco}.${nv}[${idx}]]`;
      if (!q || typeof q !== 'object') {
        erros.push(`[FORMATO] ${ref} não é objeto`);
        return;
      }
      const enun = q.enunciado !== undefined ? q.enunciado : q.q;
      const ops = Array.isArray(q.opcoes) ? q.opcoes : (Array.isArray(q.opts) ? q.opts : null);
      const corr = q.correta !== undefined ? q.correta : q.ok;
      const exp = q.explicacao !== undefined ? q.explicacao : q.exp;

      // Alguns jogos têm formato não-múltipla-escolha (pares, cartas, etc.)
      if (!ops && q.enunciado === undefined && q.q === undefined) return;
      if (ops && enun !== undefined) {
        if (!String(enun || '').trim()) {
          erros.push(`[ENUNCIADO] ${ref} vazio`);
        }
        if (!opcoesValidas.includes(ops.length)) {
          erros.push(`[OPCOES] ${ref} tem ${ops.length} opções (esperado: ${opcoesValidas.join(' ou ')})`);
        } else {
          const vistas = new Set();
          ops.forEach(op => {
            const val = (op && typeof op === 'object') ? (op.html || op.texto || op.label || JSON.stringify(op)) : op;
            const norm = normalizarTxt(val);
            if (!norm) erros.push(`[OPCAO] ${ref} tem opção vazia`);
            if (vistas.has(norm)) erros.push(`[DUPLICADA] ${ref} tem opções repetidas: "${norm}"`);
            vistas.add(norm);
          });
        }
        if (!Number.isInteger(corr) || corr < 0 || corr >= ops.length) {
          erros.push(`[CORRETA] ${ref} índice inválido: ${corr} (de ${ops.length} opções)`);
        }
        if (exp !== undefined && !String(exp || '').trim()) {
          avisos.push(`[EXPLICACAO] ${ref} sem explicação`);
        }
      }
    });
  });
  return true;
}

// 1. Labs 7º e 8º Anos
const labs78Files = fs.readdirSync(LABS_DIR).filter(f => f.endsWith('.js') && (f.startsWith('lab-7ano-') || f.startsWith('lab-8ano-'))).sort();
stats.labs78.arquivos = labs78Files.length;
for (const file of labs78Files) {
  const code = fs.readFileSync(path.join(LABS_DIR, file), 'utf8');
  const sb = criarSandbox();
  const wrapped = code
    .replace(/\b(?:var|let|const)\s+BANCOS_POR_MODO\s*=/g, 'window.__BANCOS_MODO__ =')
    .replace(/\bBANCOS_POR_MODO\s*\[/g, 'window.__BANCOS_MODO__[')
    .replace(/\b(?:var|let|const)\s+BANCO_QUESTOES\s*=/g, 'window.__BANCO_Q__ =')
    .replace(/\b(?:var|let|const)\s+BANCO\s*=/g, 'window.__BANCO__ =')
    .replace(/\bbanco\s*:\s*BANCO\b/g, 'banco: window.__BANCO__')
    .replace(/\bbanco\s*:\s*BANCO_QUESTOES\b/g, 'banco: window.__BANCO_Q__');
  try { vm.runInNewContext(wrapped, sb, { filename: file, timeout: 1000 }); } catch (_) {}

  let achou = false;
  if (sb.__BANCOS_MODO__ && typeof sb.__BANCOS_MODO__ === 'object') {
    for (const [modo, b] of Object.entries(sb.__BANCOS_MODO__)) {
      if (auditarBancoPadrao(stats.labs78, file, 'modo:' + modo, b)) achou = true;
    }
  }
  if (!achou && sb.__BANCO__) achou = auditarBancoPadrao(stats.labs78, file, 'BANCO', sb.__BANCO__);
  if (!achou && sb.__BANCO_Q__) achou = auditarBancoPadrao(stats.labs78, file, 'BANCO_QUESTOES', sb.__BANCO_Q__);
  if (!achou) avisos.push(`[IGNORADO] ${file}: sem banco detectável`);
}

// 2. 9º Ano: desafios-livro-*.js (11 arquivos)
const desFiles = fs.readdirSync(LABS_DIR).filter(f => f.endsWith('.js') && f.startsWith('desafios-')).sort();
stats.ano9Desafios.arquivos = desFiles.length;
for (const file of desFiles) {
  const code = fs.readFileSync(path.join(LABS_DIR, file), 'utf8');
  const sb = criarSandbox();
  const wrapped = code.replace(/\b(?:var|let|const)\s+CONFIGS\s*=/g, 'window.__CONFIGS__ =');
  try { vm.runInNewContext(wrapped, sb, { filename: file, timeout: 1500 }); } catch (_) {}

  if (sb.__CONFIGS__ && typeof sb.__CONFIGS__ === 'object') {
    for (const [slug, cfg] of Object.entries(sb.__CONFIGS__)) {
      if (cfg && cfg.banco) {
        auditarBancoPadrao(stats.ano9Desafios, file, slug, cfg.banco);
      }
    }
  } else {
    avisos.push(`[IGNORADO] ${file}: sem CONFIGS detectável`);
  }
}

// 3. 9º Ano: labs individuais com banco embutido
const labs9Files = fs.readdirSync(LABS_DIR).filter(f => f.endsWith('.js') && !f.startsWith('lab-7ano-') && !f.startsWith('lab-8ano-') && !f.startsWith('desafios-')).sort();
stats.ano9Labs.arquivos = labs9Files.length;
for (const file of labs9Files) {
  const code = fs.readFileSync(path.join(LABS_DIR, file), 'utf8');
  if (!code.includes('nivel1')) continue;
  const sb = criarSandbox();
  const wrapped = code
    .replace(/\b(?:var|let|const)\s+(BANCO(?:_[A-Z0-9_]+)?)\s*=/g, 'window.__L9_BANCOS__ = window.__L9_BANCOS__ || {}; window.__L9_BANCOS__["$1"] =');
  try { vm.runInNewContext(wrapped, sb, { filename: file, timeout: 1000 }); } catch (_) {}
  if (sb.__L9_BANCOS__ && typeof sb.__L9_BANCOS__ === 'object') {
    for (const [nome, b] of Object.entries(sb.__L9_BANCOS__)) {
      auditarBancoPadrao(stats.ano9Labs, file, nome, b);
    }
  }
}

// 4. 9º Ano: 12 jogos de grupo (múltiplos formatos de minijogo)
const jogoFiles = fs.readdirSync(JOGOS_DIR).filter(f => f.endsWith('.js')).sort();
stats.ano9Jogos.arquivos = jogoFiles.length;
for (const file of jogoFiles) {
  const code = fs.readFileSync(path.join(JOGOS_DIR, file), 'utf8');
  const sb = criarSandbox();
  const wrapped = code
    .replace(/\b(?:var|let|const)\s+(BANCO(?:_[A-Z0-9_]+)?)\s*=/g, 'window.__JOGO_BANCOS__ = window.__JOGO_BANCOS__ || {}; window.__JOGO_BANCOS__["$1"] =');
  try { vm.runInNewContext(wrapped, sb, { filename: file, timeout: 1000 }); } catch (_) {}
  if (sb.__JOGO_BANCOS__ && typeof sb.__JOGO_BANCOS__ === 'object') {
    for (const [nome, b] of Object.entries(sb.__JOGO_BANCOS__)) {
      auditarBancoPadrao(stats.ano9Jogos, file, nome, b, { minN1: 1, minN2: 1, minN3: 1, opcoesValidas: [3, 4] });
    }
  }
}

// 5. Arena CMAT: todos os arquivos dados/arena*.js
const arenaFiles = fs.readdirSync(DADOS_DIR).filter(f => f.endsWith('.js') && f.startsWith('arena')).sort();
stats.arena.arquivos = arenaFiles.length;
for (const file of arenaFiles) {
  const code = fs.readFileSync(path.join(DADOS_DIR, file), 'utf8');
  const sb = criarSandbox();
  try {
    vm.runInNewContext(code, sb, { filename: file, timeout: 3000 });
  } catch (err) {
    erros.push(`[ARENA-SYNTAX] ${file}: ${err.message}`);
    continue;
  }

  const rootBanco = sb.CMAT_ARENA_BANCO || {};
  const keys = Object.keys(rootBanco);
  for (const modId of keys) {
    const mod = rootBanco[modId];
    if (!mod || typeof mod !== 'object') continue;
    stats.arena.modulos += 1;
    for (const [prop, val] of Object.entries(mod)) {
      if (!Array.isArray(val)) continue;
      // Listas de questões da Arena (fechamento, revisao, desafio, abertura, etc.)
      val.forEach((q, idx) => {
        if (!q || typeof q !== 'object' || !Array.isArray(q.alts)) return;
        stats.arena.questoes += 1;
        const ref = `${file} [${modId}.${prop}[${idx}]]`;
        if (!String(q.q || '').trim()) erros.push(`[ARENA-Q] ${ref} enunciado vazio`);
        if (q.alts.length !== 4) {
          erros.push(`[ARENA-ALTS] ${ref} tem ${q.alts.length} alternativas (esperado: 4)`);
        } else {
          const vistas = new Set();
          q.alts.forEach(a => {
            const norm = normalizarTxt(a);
            if (!norm) erros.push(`[ARENA-ALT] ${ref} alternativa vazia`);
            if (vistas.has(norm)) erros.push(`[ARENA-DUP] ${ref} alternativa duplicada: "${norm}"`);
            vistas.add(norm);
          });
        }
        if (!Number.isInteger(q.correta) || q.correta < 0 || q.correta >= q.alts.length) {
          erros.push(`[ARENA-CORRETA] ${ref} índice inválido: ${q.correta}`);
        }
        if (!String(q.res || '').trim()) {
          avisos.push(`[ARENA-RES] ${ref} sem resolução`);
        }
      });
    }
  }
}

console.log('=== CMAT — Auditoria Pedagógica Completa ===');
console.log(`  Labs 7º/8º:      ${stats.labs78.arquivos} arquivos | ${stats.labs78.bancos} bancos | ${stats.labs78.questoes} questões`);
console.log(`  9º Desafios L*:  ${stats.ano9Desafios.arquivos} arquivos | ${stats.ano9Desafios.bancos} bancos | ${stats.ano9Desafios.questoes} questões`);
console.log(`  9º Labs c/banco: ${stats.ano9Labs.arquivos} arquivos | ${stats.ano9Labs.bancos} bancos | ${stats.ano9Labs.questoes} questões`);
console.log(`  9º Jogos grupo:  ${stats.ano9Jogos.arquivos} arquivos | ${stats.ano9Jogos.bancos} bancos | ${stats.ano9Jogos.questoes} questões`);
console.log(`  Arena CMAT:      ${stats.arena.arquivos} arquivos | ${stats.arena.modulos} módulos | ${stats.arena.questoes} questões`);
const totalQ = stats.labs78.questoes + stats.ano9Desafios.questoes + stats.ano9Labs.questoes + stats.ano9Jogos.questoes + stats.arena.questoes;
console.log(`  TOTAL AUDITADO:  ${totalQ} questões`);

if (avisos.length) {
  console.log(`\nAvisos (${avisos.length}):`);
  avisos.slice(0, 20).forEach(a => console.log('  - ' + a));
  if (avisos.length > 20) console.log(`  ... +${avisos.length - 20} aviso(s)`);
}
if (erros.length) {
  console.log(`\nERROS (${erros.length}):`);
  erros.slice(0, 40).forEach(e => console.log('  ! ' + e));
  if (erros.length > 40) console.log(`  ... +${erros.length - 40} erro(s)`);
  process.exit(1);
}
console.log('\nOK — zero erros estruturais ou de gabarito em todos os bancos auditados!');
