#!/usr/bin/env node
/* =========================================================================
   CMAT — Gerador do Catálogo de Atividades Pontuáveis (dados/catalogo-desafios.js)
   Extrai o mapeamento exato módulo -> atividadeId dos 304 módulos (7º, 8º e 9º),
   além dos jogos de grupo (9º ano), campanhas e revisões da Arena CMAT.
   Uso: node scripts/gerar_catalogo_desafios.js
   ========================================================================= */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function ler(rel) {
  const p = path.join(ROOT, rel);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
}

const labCache = {};
function lerLab(rel) {
  if (!Object.prototype.hasOwnProperty.call(labCache, rel)) {
    labCache[rel] = ler(rel);
  }
  return labCache[rel];
}

// Extrai mapa containerId -> idAtividade de arquivos compartilhados desafios-livro-*.js
function extrairMapaConfig(code) {
  const map = {};
  const re = /['"]([a-zA-Z0-9_-]+)['"]\s*:\s*\{[\s\S]{0,600}?['"]?(?:idAtividade|jogoId)['"]?\s*:\s*['"]([^'"]+)['"]/g;
  let m;
  while ((m = re.exec(code))) {
    if (!map[m[1]]) map[m[1]] = m[2];
  }
  return map;
}

// Extrai o valor padrão da variável modo / modoCena do script do laboratório
function extrairValorModo(code, varName, html) {
  const attrRe = new RegExp(`var\\s+${varName}\\s*=\\s*[^\\n;]*getAttribute\\(['"]([^'"]+)['"]\\)(?:\\s*\\|\\|\\s*['"]([^'"]*)['"])?`);
  const am = code.match(attrRe);
  if (am) {
    const attrName = am[1];
    const fallback = am[2] || '';
    const htmlRe = new RegExp(`${attrName}=["']([^"']+)["']`);
    const hm = html.match(htmlRe);
    return hm ? hm[1] : fallback;
  }
  const litRe = new RegExp(`var\\s+${varName}\\s*=\\s*['"]([^'"]+)['"]`);
  const lm = code.match(litRe);
  return lm ? lm[1] : '';
}

// Limite de pontos espelhando CMAT_PERFIL.limitePontosAtividade
function limitePontos(id) {
  if (id === 'jogo-grupo-02') return 9000;
  if (/^jogo-grupo-0[13456]$/.test(id)) return 5100;
  if (/^jogo-grupo-(0[789]|1[012])$/.test(id)) return 3600;
  return 1850;
}

function limparTituloJogo(tituloHtml) {
  return String(tituloHtml || '')
    .replace(/^CMAT\s*[—–-]\s*/i, '')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

const catalogo = {
  versao: 1,
  geradoEm: new Date().toISOString().slice(0, 10),
  series: {}
};

let totalModulos = 0;
let totalMapeados = 0;
const naoMapeados = [];

const CAMPANHAS = {
  '7ano': {
    id: 'campanha-7ano',
    titulo: 'Sinal Fantasma',
    subtitulo: '6 fases • Mapa das Fendas',
    arquivo: '7ano/sinal-fantasma.html',
    storageKey: 'cmat_sinal_fantasma_v1',
    campoConcluidas: 'fasesConcluidas',
    totalFases: 6,
    capa: 'assets/img/jogo-7ano/mapa-sinal-fantasma.jpg'
  },
  '8ano': {
    id: 'campanha-8ano',
    titulo: 'Vila Brisa',
    subtitulo: '12 fases • Mapa Vivo',
    arquivo: '8ano/vila-brisa.html',
    storageKey: 'cmat_vila_brisa_v1',
    campoConcluidas: 'fasesConcluidas',
    totalFases: 12,
    capa: 'assets/img/jogo-8ano/mapa-vila-brisa.jpg'
  },
  '9ano': {
    id: 'campanha-9ano',
    titulo: 'Arquivo 9',
    subtitulo: '12 setores • Jogos de grupo',
    arquivo: '9ano/arquivo-9.html',
    storageKey: 'cmat_arquivo9_v1',
    campoConcluidas: 'concluidas',
    totalFases: 12,
    capa: ''
  }
};

for (const serie of ['7ano', '8ano', '9ano']) {
  const est = JSON.parse(ler(`dados/estrutura-${serie}.json`));
  const modulosPorArquivo = {};
  const contagemIds = {};
  const revisoes = [];
  const jogosGrupo = [];

  for (const livro of est.livros) {
    for (const cap of livro.capitulos) {
      for (const b of (cap.blocos || [])) {
        totalModulos++;
        const html = ler(b.arquivo);
        const scripts = [...html.matchAll(/src="\.\.\/\.\.\/(assets\/js\/labs\/[^"]+)"/g)].map(x => x[1]);
        const panelIds = [...html.matchAll(/id="([^"]*(?:desafio|painel|lab)[^"]*)"/g)].map(x => x[1]);
        let foundId = null;

        for (const s of scripts) {
          const code = lerLab(s);
          const cfgMap = extrairMapaConfig(code);
          for (const pid of panelIds) {
            if (cfgMap[pid]) {
              foundId = cfgMap[pid];
              break;
            }
          }
          if (foundId) break;

          if (!path.basename(s).startsWith('desafios-livro-')) {
            const direct = code.match(/['"]?(?:idAtividade|jogoId)['"]?\s*:\s*['"]([^'"]+)['"](?:\s*\+\s*([a-zA-Z0-9_]+))?/);
            if (direct) {
              if (direct[2]) {
                foundId = direct[1] + extrairValorModo(code, direct[2], html);
              } else {
                foundId = direct[1];
              }
              break;
            }
          }
        }

        if (foundId) {
          totalMapeados++;
          modulosPorArquivo[b.arquivo] = {
            id: foundId,
            maxPts: limitePontos(foundId)
          };
          contagemIds[foundId] = (contagemIds[foundId] || 0) + 1;
        } else {
          naoMapeados.push(b.arquivo);
        }
      }

      if (cap.revisao && cap.revisao.arquivo) {
        const revHtml = ler(cap.revisao.arquivo);
        const slotM = revHtml.match(/data-arena-cap-slot="([^"]+)"/);
        const revSlot = slotM ? slotM[1] : '';
        revisoes.push({
          livroNumero: livro.numero,
          livroTitulo: livro.titulo || (`Livro ${livro.numero}`),
          capNumero: cap.numero,
          capTitulo: cap.titulo,
          rotulo: cap.revisao.titulo || (`Revisão — ${cap.titulo}`),
          arquivo: cap.revisao.arquivo,
          slot: revSlot
        });
      }
    }
  }

  // Jogos de grupo (atualmente presentes no 9º Ano)
  if (serie === '9ano') {
    for (const livro of est.livros) {
      const dirRel = `9ano/livro-${livro.numero}`;
      const dirAbs = path.join(ROOT, dirRel);
      if (!fs.existsSync(dirAbs)) continue;
      const files = fs.readdirSync(dirAbs).filter(f => /^jogo-grupo-\d+\.html$/.test(f)).sort();
      for (const f of files) {
        const rel = `${dirRel}/${f}`;
        const h = ler(rel);
        const id = f.replace(/\.html$/, '');
        const tm = h.match(/<title>([^<]+)<\/title>/i);
        const h1m = h.match(/<h1[^>]*>([^<]+)<\/h1>/i);
        const fullTitle = limparTituloJogo(tm ? tm[1] : id);
        const parts = fullTitle.split(/\s*•\s*/);
        jogosGrupo.push({
          id: id,
          titulo: limparTituloJogo((h1m ? h1m[1] : parts[0]) || fullTitle),
          grupo: limparTituloJogo(parts[1] || (`Livro ${livro.numero}`)),
          livroNumero: livro.numero,
          arquivo: rel,
          maxPts: limitePontos(id)
        });
      }
    }
  }

  // Marca IDs compartilhados entre múltiplos módulos (ex.: alguns labs do 7º ano)
  let compartilhados = 0;
  for (const arq of Object.keys(modulosPorArquivo)) {
    const info = modulosPorArquivo[arq];
    if (contagemIds[info.id] > 1) {
      info.compartilhado = contagemIds[info.id];
      compartilhados++;
    }
  }

  catalogo.series[serie] = {
    modulos: modulosPorArquivo,
    revisoes: revisoes,
    jogosGrupo: jogosGrupo,
    campanha: CAMPANHAS[serie],
    mesaId: `mesa-${serie}`,
    mesaMaxPts: 1850
  };

  const unicos = Object.keys(contagemIds).length;
  console.log(`[${serie}] módulos=${Object.keys(modulosPorArquivo).length} | desafios únicos=${unicos} | compartilhados=${compartilhados} | revisões=${revisoes.length} | jogosGrupo=${jogosGrupo.length}`);
}

if (naoMapeados.length > 0) {
  console.error('NÃO MAPEADOS:', naoMapeados);
  process.exitCode = 1;
}

const outPath = path.join(ROOT, 'dados', 'catalogo-desafios.js');
const banner = `/* Gerado automaticamente por scripts/gerar_catalogo_desafios.js — não editar à mão. */\n`;
const payload = `${banner}window.CMAT_CATALOGO_DESAFIOS = ${JSON.stringify(catalogo, null, 2)};\n`;
fs.writeFileSync(outPath, payload, 'utf8');
console.log(`Salvo em ${path.relative(ROOT, outPath)} (${totalMapeados}/${totalModulos} módulos mapeados).`);
