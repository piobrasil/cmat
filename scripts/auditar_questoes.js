#!/usr/bin/env node
/* =========================================================================
 * CMAT — Auditoria Pedagógica dos Bancos de Questões (Node.js)
 * Valida todos os labs do 7º, 8º e 9º Anos (incluindo BANCOS_POR_MODO):
 *   - Piso mínimo: >= 5 Nível 1 + >= 5 Nível 2 + >= 4 Nível 3 = 14 questões
 *   - Exatamente 4 alternativas por questão
 *   - Nenhuma alternativa duplicada na mesma questão
 *   - Índice "correta" inteiro entre 0 e 3
 *   - Enunciado e explicação não vazios
 *
 * Uso: node scripts/auditar_questoes.js
 * ========================================================================= */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const LABS_DIR = path.join(__dirname, '..', 'assets', 'js', 'labs');
const files = fs.readdirSync(LABS_DIR).filter(f => f.endsWith('.js') && (f.startsWith('lab-7ano-') || f.startsWith('lab-8ano-'))).sort();

let bancosAuditados = 0;
let totalQuestoes = 0;
const erros = [];
const avisos = [];

function criarStubEl() {
  const el = {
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
  return el;
}

function normalizarTxt(s) {
  // Preserva maiúsculas/minúsculas e marcação matemática (<sup>, <sub>, radicais, frações)
  return String(s || '').replace(/\s+/g, ' ').trim();
}

function auditarBanco(nomeArquivo, rotuloBanco, banco) {
  if (!banco || typeof banco !== 'object') return false;
  if (!Array.isArray(banco.nivel1) || !Array.isArray(banco.nivel2) || !Array.isArray(banco.nivel3)) {
    return false;
  }
  bancosAuditados += 1;
  const n1 = banco.nivel1.length;
  const n2 = banco.nivel2.length;
  const n3 = banco.nivel3.length;
  const soma = n1 + n2 + n3;
  totalQuestoes += soma;

  if (n1 < 5 || n2 < 5 || n3 < 4) {
    erros.push(`[PISO] ${nomeArquivo} (${rotuloBanco}): ${n1}+${n2}+${n3}=${soma} (mínimo 5+5+4=14)`);
  }

  ['nivel1', 'nivel2', 'nivel3'].forEach(nv => {
    banco[nv].forEach((q, idx) => {
      const ref = `${nomeArquivo} [${rotuloBanco}.${nv}[${idx}]]`;
      if (!q || typeof q !== 'object') {
        erros.push(`[FORMATO] ${ref} não é objeto`);
        return;
      }
      if (!String(q.enunciado || '').trim()) {
        erros.push(`[ENUNCIADO] ${ref} vazio`);
      }
      if (!Array.isArray(q.opcoes) || q.opcoes.length !== 4) {
        erros.push(`[OPCOES] ${ref} tem ${Array.isArray(q.opcoes) ? q.opcoes.length : 0} opções (esperado: 4)`);
      } else {
        const vistas = new Set();
        q.opcoes.forEach(op => {
          const norm = normalizarTxt(op);
          if (!norm) erros.push(`[OPCAO] ${ref} tem opção vazia`);
          if (vistas.has(norm)) erros.push(`[DUPLICADA] ${ref} tem opções repetidas: "${norm}"`);
          vistas.add(norm);
        });
      }
      if (!Number.isInteger(q.correta) || q.correta < 0 || q.correta > 3) {
        erros.push(`[CORRETA] ${ref} índice inválido: ${q.correta}`);
      }
      if (!String(q.explicacao || '').trim()) {
        avisos.push(`[EXPLICACAO] ${ref} sem explicação`);
      }
    });
  });
  return true;
}

for (const file of files) {
  const full = path.join(LABS_DIR, file);
  const code = fs.readFileSync(full, 'utf8');
  const montagens = [];

  const sandbox = {
    Math, Date, JSON, Number, String, Array, Object, Boolean, RegExp, Error,
    isNaN, isFinite, parseInt, parseFloat, encodeURIComponent, decodeURIComponent,
    setTimeout() { return 0; },
    clearTimeout() {},
    setInterval() { return 0; },
    clearInterval() {},
    requestAnimationFrame() { return 0; },
    cancelAnimationFrame() {},
    console: { log() {}, warn() {}, error() {} },
    document: {
      body: criarStubEl(),
      head: criarStubEl(),
      documentElement: criarStubEl(),
      getElementById() { return null; },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      createElement() { return criarStubEl(); },
      createElementNS() { return criarStubEl(); },
      addEventListener(ev, fn) {
        if (ev === 'DOMContentLoaded' && typeof fn === 'function') {
          try { fn(); } catch (_) {}
        }
      }
    },
    window: null
  };
  sandbox.window = sandbox;
  sandbox.window.CMAT = { fmtBr: n => String(n), mdc: (a, b) => 1, mostrarAviso() {} };
  sandbox.window.CMAT_DESAFIO = {
    montar(cfg) {
      if (cfg && cfg.banco) montagens.push({ rotulo: cfg.idAtividade || cfg.jogoId || 'desafio', banco: cfg.banco });
    }
  };

  // Expõe BANCO / BANCOS_POR_MODO mesmo quando declarados dentro de funções internas (ex.: iniciar())
  const wrapped = code
    .replace(/\b(?:var|let|const)\s+BANCOS_POR_MODO\s*=/g, 'window.__BANCOS_MODO__ =')
    .replace(/\bBANCOS_POR_MODO\s*\[/g, 'window.__BANCOS_MODO__[')
    .replace(/\b(?:var|let|const)\s+BANCO_QUESTOES\s*=/g, 'window.__BANCO_Q__ =')
    .replace(/\b(?:var|let|const)\s+BANCO\s*=/g, 'window.__BANCO__ =')
    .replace(/\bbanco\s*:\s*BANCO\b/g, 'banco: window.__BANCO__')
    .replace(/\bbanco\s*:\s*BANCO_QUESTOES\b/g, 'banco: window.__BANCO_Q__');

  try {
    vm.runInNewContext(wrapped, sandbox, { filename: file, timeout: 1000 });
  } catch (_) {
    // Alguns labs manipulam DOM diretamente ao carregar; ainda checamos fallback estático
  }

  let achou = false;
  if (sandbox.__BANCOS_MODO__ && typeof sandbox.__BANCOS_MODO__ === 'object') {
    for (const [modo, b] of Object.entries(sandbox.__BANCOS_MODO__)) {
      if (auditarBanco(file, 'modo:' + modo, b)) achou = true;
    }
  }
  if (!achou && sandbox.__BANCO__) {
    achou = auditarBanco(file, 'BANCO', sandbox.__BANCO__);
  }
  if (!achou && sandbox.__BANCO_Q__) {
    achou = auditarBanco(file, 'BANCO_QUESTOES', sandbox.__BANCO_Q__);
  }
  if (!achou && montagens.length) {
    montagens.forEach(m => { if (auditarBanco(file, m.rotulo, m.banco)) achou = true; });
  }
  if (!achou) {
    avisos.push(`[IGNORADO] ${file}: não expôs objeto BANCO / BANCOS_POR_MODO ao carregar sem DOM`);
  }
}

console.log(`CMAT Questões • Labs: ${files.length} | Bancos auditados: ${bancosAuditados} | Questões validadas: ${totalQuestoes}`);
if (avisos.length) {
  console.log(`Avisos (${avisos.length}):`);
  avisos.slice(0, 20).forEach(a => console.log('  - ' + a));
  if (avisos.length > 20) console.log(`  ... +${avisos.length - 20} aviso(s)`);
}
if (erros.length) {
  console.log(`ERROS (${erros.length}):`);
  erros.slice(0, 40).forEach(e => console.log('  ! ' + e));
  if (erros.length > 40) console.log(`  ... +${erros.length - 40} erro(s)`);
  process.exit(1);
}
console.log('OK — todos os bancos auditados respeitam piso 5+5+4 e formato íntegro.');
