/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (7º Ano • Coleção Infinito 2027)
   Livro 4 • Construções e expansões • Matemática (Cap. 12 e 13) e Geometria (Cap. 4)
   AVISO: Conteúdo provisório baseado nos títulos, subtítulos e cards HTML em 7ano/livro-4/
          (PDFs do Livro 4 pendentes). TODAS as 296 questões usam origem: 'provisoria_sem_pdf'.
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('provisoria_sem_pdf'), origemLabel, tempo (30|60|90),
              q, svg (opcional), alts[4], correta, res
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var WM_Q = '<text x="412" y="138" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';
  var WM_MAPA = '<text x="846" y="268" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';

  function escSvg(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Helper ES5: Mapa mental 4 ramos limpos + nó central (viewBox 860x278)
  function mapaMental(label, cTit, cSub, r1, r2, r3, r4) {
    function card(x, y, fill, stroke, corTit, corEx, r) {
      return '<rect x="' + x + '" y="' + y + '" width="212" height="84" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
        '<text x="' + (x + 106) + '" y="' + (y + 24) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="900" fill="' + corTit + '">' + escSvg(r[0]) + '</text>' +
        '<text x="' + (x + 106) + '" y="' + (y + 47) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="600" fill="#1E293B">' + escSvg(r[1]) + '</text>' +
        '<text x="' + (x + 106) + '" y="' + (y + 68) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="' + corEx + '">' + escSvg(r[2]) + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="860" height="278" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>' +
      '<g fill="none" stroke-width="3" stroke-linecap="round">' +
        '<path d="M 355 126 C 285 110, 268 72, 238 66" stroke="#2563EB"/>' +
        '<path d="M 355 152 C 285 168, 268 205, 238 210" stroke="#7C3AED"/>' +
        '<path d="M 505 126 C 575 110, 592 72, 622 66" stroke="#059669"/>' +
        '<path d="M 505 152 C 575 168, 592 205, 622 210" stroke="#D97706"/>' +
      '</g>' +
      '<rect x="328" y="94" width="204" height="90" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="131" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="16" font-weight="900" fill="#FFFFFF">' + escSvg(cTit) + '</text>' +
      '<text x="430" y="156" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="700" fill="#DBEAFE">' + escSvg(cSub) + '</text>' +
      card(26, 24, '#EFF6FF', '#3B82F6', '#1D4ED8', '#1E40AF', r1) +
      card(26, 168, '#F5F3FF', '#8B5CF6', '#6D28D9', '#5B21B6', r2) +
      card(622, 24, '#ECFDF5', '#10B981', '#047857', '#065F46', r3) +
      card(622, 168, '#FFFBEB', '#F59E0B', '#B45309', '#92400E', r4) +
      WM_MAPA +
    '</svg>';
  }

  // Helper ES5: Quadro escuro com expressão em destaque (420x144)
  function svgQuadro(label, topo, expr, rodape, corExpr) {
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="24" y="18" width="372" height="102" rx="12" fill="#0f172a"/>' +
      '<text x="210" y="42" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#94a3b8">' + escSvg(topo) + '</text>' +
      '<text x="210" y="80" text-anchor="middle" font-family="ui-monospace,monospace" font-size="23" font-weight="900" fill="' + (corExpr || '#f8fafc') + '">' + escSvg(expr) + '</text>' +
      '<text x="210" y="106" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#93c5fd">' + escSvg(rodape) + '</text>' +
      WM_Q +
    '</svg>';
  }

  // Helper ES5: Dois cartões comparativos (420x144)
  function svgDupla(label, titE, valE, titD, valD, meio) {
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="22" y="24" width="164" height="90" rx="10" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.8"/>' +
      '<text x="104" y="49" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">' + escSvg(titE) + '</text>' +
      '<text x="104" y="84" text-anchor="middle" font-family="ui-monospace,monospace" font-size="18" font-weight="900" fill="#1d4ed8">' + escSvg(valE) + '</text>' +
      '<rect x="234" y="24" width="164" height="90" rx="10" fill="#ecfdf5" stroke="#34d399" stroke-width="1.8"/>' +
      '<text x="316" y="49" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#065f46">' + escSvg(titD) + '</text>' +
      '<text x="316" y="84" text-anchor="middle" font-family="ui-monospace,monospace" font-size="18" font-weight="900" fill="#047857">' + escSvg(valD) + '</text>' +
      '<circle cx="210" cy="69" r="16" fill="#fff" stroke="#475569" stroke-width="2"/>' +
      '<text x="210" y="74" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="900" fill="#0f172a">' + escSvg(meio || '=') + '</text>' +
      WM_Q +
    '</svg>';
  }

  // Helper ES5: Balança de equilíbrio (420x144)
  function svgBalanca(label, esq, dir, sinal) {
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<polygon points="196,118 224,118 210,88" fill="#475569"/>' +
      '<line x1="92" y1="88" x2="328" y2="88" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="108" y1="88" x2="108" y2="66" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="312" y1="88" x2="312" y2="66" stroke="#64748b" stroke-width="2"/>' +
      '<rect x="34" y="28" width="148" height="40" rx="9" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>' +
      '<text x="108" y="54" text-anchor="middle" font-family="ui-monospace,monospace" font-size="18" font-weight="900" fill="#1d4ed8">' + escSvg(esq) + '</text>' +
      '<rect x="238" y="28" width="148" height="40" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>' +
      '<text x="312" y="54" text-anchor="middle" font-family="ui-monospace,monospace" font-size="18" font-weight="900" fill="#b45309">' + escSvg(dir) + '</text>' +
      '<circle cx="210" cy="48" r="15" fill="#fff" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="210" y="54" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="16" font-weight="900" fill="#0f172a">' + escSvg(sinal || '=') + '</text>' +
      '<text x="210" y="132" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#64748b">Balança em equilíbrio</text>' +
      WM_Q +
    '</svg>';
  }

  // Helper ES5: Retângulo com medidas algébricas (420x144)
  function svgRetangulo(label, base, alt, info) {
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="108" y="24" width="194" height="80" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>' +
      '<text x="205" y="69" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">' + escSvg(info) + '</text>' +
      '<text x="205" y="122" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" font-weight="900" fill="#0f172a">' + escSvg(base) + '</text>' +
      '<text x="314" y="69" text-anchor="start" font-family="ui-monospace,monospace" font-size="14" font-weight="900" fill="#0f172a">' + escSvg(alt) + '</text>' +
      WM_Q +
    '</svg>';
  }

  // Helper ES5: Paralelepípedo isométrico (420x144)
  function svgBloco(label, comp, larg, alt) {
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<polygon points="120,52 248,52 288,26 160,26" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>' +
      '<rect x="120" y="52" width="128" height="58" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
      '<polygon points="248,52 288,26 288,84 248,110" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
      '<text x="184" y="128" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13.5" font-weight="900" fill="#0f172a">' + escSvg(comp) + '</text>' +
      '<text x="296" y="64" text-anchor="start" font-family="ui-monospace,monospace" font-size="13.5" font-weight="900" fill="#0f172a">' + escSvg(alt) + '</text>' +
      '<text x="282" y="106" text-anchor="start" font-family="ui-monospace,monospace" font-size="13" font-weight="900" fill="#1e40af">' + escSvg(larg) + '</text>' +
      WM_Q +
    '</svg>';
  }

  // Helper ES5: Sistema linear 2x2 (420x144)
  function svgSistema(label, eq1, eq2, nota) {
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="34" y="20" width="352" height="98" rx="12" fill="#0f172a"/>' +
      '<path d="M 102 36 C 88 36, 90 69, 76 69 C 90 69, 88 102, 102 102" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>' +
      '<text x="118" y="60" font-family="ui-monospace,monospace" font-size="20" font-weight="900" fill="#f8fafc">' + escSvg(eq1) + '</text>' +
      '<text x="118" y="92" font-family="ui-monospace,monospace" font-size="20" font-weight="900" fill="#f8fafc">' + escSvg(eq2) + '</text>' +
      '<text x="374" y="109" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#93c5fd">' + escSvg(nota || '') + '</text>' +
      WM_Q +
    '</svg>';
  }

  // Helper ES5: Plano cartesiano simples (420x144)
  function svgPlano(label, x1, y1, x2, y2, eqTxt) {
    var ox = 150, oy = 96, s = 18;
    var px1 = ox + x1 * s, py1 = oy - y1 * s;
    var px2 = ox + x2 * s, py2 = oy - y2 * s;
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<g stroke="#e2e8f0" stroke-width="1">' +
        '<line x1="78" y1="24" x2="78" y2="114"/><line x1="96" y1="24" x2="96" y2="114"/><line x1="114" y1="24" x2="114" y2="114"/><line x1="132" y1="24" x2="132" y2="114"/>' +
        '<line x1="168" y1="24" x2="168" y2="114"/><line x1="186" y1="24" x2="186" y2="114"/><line x1="204" y1="24" x2="204" y2="114"/><line x1="222" y1="24" x2="222" y2="114"/>' +
        '<line x1="78" y1="24" x2="240" y2="24"/><line x1="78" y1="42" x2="240" y2="42"/><line x1="78" y1="60" x2="240" y2="60"/><line x1="78" y1="78" x2="240" y2="78"/><line x1="78" y1="114" x2="240" y2="114"/>' +
      '</g>' +
      '<line x1="74" y1="' + oy + '" x2="244" y2="' + oy + '" stroke="#0f172a" stroke-width="2"/>' +
      '<line x1="' + ox + '" y1="118" x2="' + ox + '" y2="20" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="247" y="' + (oy + 4) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#0f172a">x</text>' +
      '<text x="' + (ox - 10) + '" y="22" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#0f172a">y</text>' +
      '<line x1="' + px1 + '" y1="' + py1 + '" x2="' + px2 + '" y2="' + py2 + '" stroke="#2563eb" stroke-width="2.6"/>' +
      '<circle cx="' + px1 + '" cy="' + py1 + '" r="5" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="' + px2 + '" cy="' + py2 + '" r="5" fill="#059669" stroke="#fff" stroke-width="1.5"/>' +
      '<rect x="268" y="34" width="132" height="68" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>' +
      '<text x="334" y="61" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">RETA SOLUÇÃO</text>' +
      '<text x="334" y="84" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" font-weight="900" fill="#1d4ed8">' + escSvg(eqTxt) + '</text>' +
      WM_Q +
    '</svg>';
  }

  // Helper ES5: Reta real para inequações (420x144)
  function svgRetaIneq(label, valTxt, aberto, direita, subTxt) {
    var x0 = 210;
    var xEnd = direita ? 386 : 34;
    var fillBola = aberto ? '#ffffff' : '#2563eb';
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<line x1="28" y1="74" x2="392" y2="74" stroke="#64748b" stroke-width="2.5"/>' +
      '<polygon points="396,74 386,68 386,80" fill="#64748b"/>' +
      '<polygon points="24,74 34,68 34,80" fill="#64748b"/>' +
      '<line x1="' + x0 + '" y1="74" x2="' + xEnd + '" y2="74" stroke="#2563eb" stroke-width="6"/>' +
      '<circle cx="' + x0 + '" cy="74" r="9" fill="' + fillBola + '" stroke="#2563eb" stroke-width="3"/>' +
      '<text x="' + x0 + '" y="106" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" font-weight="900" fill="#1d4ed8">' + escSvg(valTxt) + '</text>' +
      '<text x="210" y="34" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + escSvg(subTxt || (aberto ? 'Bolinha aberta (extremo excluído)' : 'Bolinha fechada (extremo incluído)')) + '</text>' +
      WM_Q +
    '</svg>';
  }

  // Helper ES5: Ângulos complementares (90°) ou suplementares (180°)
  function svgAngulo(label, modo, tA, tB) {
    if (modo === 'comp') {
      return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
        '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
        '<line x1="140" y1="112" x2="290" y2="112" stroke="#0f172a" stroke-width="3"/>' +
        '<line x1="140" y1="112" x2="140" y2="20" stroke="#0f172a" stroke-width="3"/>' +
        '<line x1="140" y1="112" x2="255" y2="38" stroke="#7c3aed" stroke-width="2.6"/>' +
        '<rect x="140" y="96" width="16" height="16" fill="none" stroke="#dc2626" stroke-width="2"/>' +
        '<path d="M 192 112 A 52 52 0 0 0 183 84" fill="none" stroke="#2563eb" stroke-width="2.4"/>' +
        '<path d="M 140 60 A 52 52 0 0 1 183 84" fill="none" stroke="#059669" stroke-width="2.4"/>' +
        '<text x="206" y="100" font-family="ui-monospace,monospace" font-size="14" font-weight="900" fill="#1d4ed8">' + escSvg(tA) + '</text>' +
        '<text x="150" y="48" font-family="ui-monospace,monospace" font-size="14" font-weight="900" fill="#047857">' + escSvg(tB) + '</text>' +
        '<text x="330" y="64" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#475569">Soma = 90°</text>' +
        '<text x="330" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#64748b">(ângulo reto)</text>' +
        WM_Q +
      '</svg>';
    }
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<line x1="60" y1="104" x2="360" y2="104" stroke="#0f172a" stroke-width="3"/>' +
      '<line x1="210" y1="104" x2="294" y2="30" stroke="#7c3aed" stroke-width="2.8"/>' +
      '<path d="M 164 104 A 46 46 0 0 1 245 73" fill="none" stroke="#2563eb" stroke-width="2.5"/>' +
      '<path d="M 245 73 A 46 46 0 0 1 256 104" fill="none" stroke="#059669" stroke-width="2.5"/>' +
      '<circle cx="210" cy="104" r="4" fill="#dc2626"/>' +
      '<text x="150" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" font-weight="900" fill="#1d4ed8">' + escSvg(tA) + '</text>' +
      '<text x="292" y="84" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" font-weight="900" fill="#047857">' + escSvg(tB) + '</text>' +
      '<text x="210" y="24" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#475569">Soma = 180° (ângulo raso)</text>' +
      WM_Q +
    '</svg>';
  }

  // Helper ES5: Retas paralelas r // s cortadas por transversal t (420x144)
  // posA, posB em: 's_top_r', 's_top_l', 's_bot_r', 's_bot_l', 'i_top_r', 'i_top_l', 'i_bot_r', 'i_bot_l'
  function svgParalelas(label, posA, txtA, posB, txtB) {
    var coords = {
      s_top_r: [262, 34], s_top_l: [204, 34],
      s_bot_r: [248, 59], s_bot_l: [182, 59],
      i_top_r: [232, 86], i_top_l: [172, 86],
      i_bot_r: [216, 114], i_bot_l: [152, 114]
    };
    var pA = coords[posA], pB = coords[posB];
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escSvg(label) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<line x1="60" y1="44" x2="360" y2="44" stroke="#0f172a" stroke-width="2.6"/>' +
      '<line x1="60" y1="98" x2="360" y2="98" stroke="#0f172a" stroke-width="2.6"/>' +
      '<line x1="258" y1="14" x2="162" y2="128" stroke="#dc2626" stroke-width="2.5"/>' +
      '<text x="368" y="48" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#0f172a">r</text>' +
      '<text x="368" y="102" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#0f172a">s</text>' +
      '<text x="264" y="18" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="900" fill="#dc2626">t</text>' +
      '<text x="72" y="24" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#475569">r // s</text>' +
      '<rect x="' + (pA[0] - 28) + '" y="' + (pA[1] - 11) + '" width="56" height="20" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="' + pA[0] + '" y="' + (pA[1] + 4) + '" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" font-weight="900" fill="#1d4ed8">' + escSvg(txtA) + '</text>' +
      '<rect x="' + (pB[0] - 28) + '" y="' + (pB[1] - 11) + '" width="56" height="20" rx="6" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>' +
      '<text x="' + pB[0] + '" y="' + (pB[1] + 4) + '" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" font-weight="900" fill="#047857">' + escSvg(txtB) + '</text>' +
      WM_Q +
    '</svg>';
  }

  // =========================================================================
  // 1. MÓDULO 65 (OPENER) — Igualdades, fórmulas e termos algébricos
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-65'] = {
    titulo: 'Igualdades, fórmulas e termos algébricos',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulo 65',
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 30,
        q: 'No termo algébrico <strong>−7x²</strong>, qual é o <strong>coeficiente numérico</strong>?',
        svg: svgQuadro('Termo algébrico menos sete x ao quadrado', 'TERMO ALGÉBRICO', '−7x²', 'Identifique o coeficiente e a parte literal', '#fbbf24'),
        alts: ['x²', '−7', '7', '2'],
        correta: 1,
        res: 'O coeficiente numérico inclui o sinal e multiplica a parte literal: em −7x², o coeficiente é −7.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 30,
        q: 'Em <strong>3x + 5</strong>, qual é a <strong>parte literal</strong> do primeiro termo?',
        alts: ['3', '5', 'x', '3x'],
        correta: 2,
        res: 'A parte literal é formada apenas pela(s) letra(s) com seu(s) expoente(s): em 3x, a parte literal é x.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 30,
        q: 'Quando dois termos algébricos são chamados de <strong>semelhantes</strong>?',
        alts: [
          'Quando têm o mesmo coeficiente numérico.',
          'Quando possuem sinais iguais.',
          'Quando têm a mesma quantidade de letras.',
          'Quando possuem exatamente a mesma parte literal.'
        ],
        correta: 3,
        res: 'Termos semelhantes têm as mesmas variáveis elevadas aos mesmos expoentes, como 4a e −9a.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 30,
        q: 'Qual par apresenta dois <strong>termos semelhantes</strong>?',
        alts: ['5x e 5x²', '3a e 3b', '7m e 7', '4xy e −2xy'],
        correta: 3,
        res: 'Apenas 4xy e −2xy possuem exatamente a mesma parte literal (xy).'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 30,
        q: 'Reduza os termos semelhantes da expressão <strong>4x + 7x − 2x</strong>.',
        alts: ['9x', '13x', '9', '9x³'],
        correta: 0,
        res: 'Somamos os coeficientes e mantemos a parte literal: (4 + 7 − 2)x = 9x.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 30,
        q: 'Qual é o valor numérico da expressão <strong>3x + 5</strong> quando <strong>x = 4</strong>?',
        alts: ['12', '15', '17', '20'],
        correta: 2,
        res: 'Substituindo x por 4: 3 · 4 + 5 = 12 + 5 = 17.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 60,
        q: 'Uma <strong>fórmula matemática</strong>, como <strong>P = 4L</strong> (perímetro do quadrado), serve principalmente para:',
        alts: [
          'Relacionar grandezas por meio de letras e calcular valores variando L.',
          'Provar que toda letra vale sempre 1.',
          'Substituir números inteiros por frações negativas.',
          'Impedir que o valor de P seja calculado.'
        ],
        correta: 0,
        res: 'Fórmulas generalizam relações entre grandezas e permitem calcular rapidamente qualquer caso.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 60,
        q: 'Simplifique a expressão <strong>6a − 2b + 3a + 5b</strong> agrupando os termos semelhantes.',
        alts: ['9a − 3b', '12ab', '9a + 7b', '9a + 3b'],
        correta: 3,
        res: 'Em a: 6a + 3a = 9a. Em b: −2b + 5b = +3b. Resultado: 9a + 3b.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 60,
        q: 'Na expressão <strong>x + 2x</strong>, qual é o coeficiente numérico do termo <strong>x</strong> escrito sem número na frente?',
        alts: ['0', '1', '2', '−1'],
        correta: 1,
        res: 'Quando não há número visível antes da letra, o coeficiente subentendido é 1 (1 · x = x).'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 60,
        q: 'Na fórmula <strong>v = d / t</strong>, qual é o valor de <strong>v</strong> quando <strong>d = 180</strong> e <strong>t = 3</strong>?',
        svg: svgDupla('Fórmula velocidade média', 'FÓRMULA', 'v = d / t', 'DADOS', 'd=180 • t=3', '⇒'),
        alts: ['60', '54', '540', '177'],
        correta: 0,
        res: 'Substituindo: v = 180 / 3 = 60.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 90,
        q: 'Calcule o valor numérico de <strong>2a² − 3b + 1</strong> para <strong>a = −2</strong> e <strong>b = −1</strong>.',
        alts: ['−4', '12', '6', '5'],
        correta: 1,
        res: 'a² = (−2)² = 4. Logo: 2 · 4 − 3 · (−1) + 1 = 8 + 3 + 1 = 12.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 65', tempo: 90,
        q: 'Por que a soma <strong>3x + 4y</strong> <strong>não</strong> pode ser reduzida para <strong>7xy</strong>?',
        alts: [
          'Porque 3 e 4 são números de paridades opostas.',
          'Porque x + y é sempre igual a zero.',
          'Porque 3x e 4y não são termos semelhantes (partes literais diferentes).',
          'Porque termos algébricos só podem ser multiplicados.'
        ],
        correta: 2,
        res: 'Só podemos somar ou subtrair termos com a mesma parte literal; x e y são variáveis distintas.'
      }
    ]
  };

  // =========================================================================
  // 2. MÓDULOS 68–69 — Igualdade e equação (ant: Igualdades, fórmulas e termos algébricos)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-68-69'] = {
    titulo: 'Igualdade e equação',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulos 68 e 69',
    moduloAnterior: 'Módulo 65',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 65',
      titulo: 'O Essencial: Igualdades, Fórmulas e Termos Algébricos',
      mapaSvg: mapaMental(
        'Mapa mental do Módulo 65: Igualdades, fórmulas e termos algébricos',
        'Termos Algébricos', 'Fórmulas e redução',
        ['1. COEFICIENTE', 'Número que multiplica a letra', 'Em −5x: coeficiente = −5'],
        ['2. PARTE LITERAL', 'Letras com seus expoentes', 'Em 3x²y: literal = x²y'],
        ['3. SEMELHANTES', 'Mesma parte literal exata', '4x + 7x − 2x = 9x'],
        ['4. FÓRMULAS', 'Relacionam grandezas reais', 'P = 4L • v = d / t']
      ),
      pontos: [
        'Em um <strong>termo algébrico</strong>, o <strong>coeficiente</strong> é o número (com sinal) e a <strong>parte literal</strong> são as letras.',
        'Só podemos somar ou subtrair <strong>termos semelhantes</strong> (mesmas letras e expoentes).',
        '<strong>Valor numérico</strong>: substitua cada letra pelo número dado e respeite a ordem das operações.'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 65', tempo: 30,
        q: 'No termo algébrico <strong>5y³</strong>, o número <strong>5</strong> é chamado de:',
        alts: ['Coeficiente numérico', 'Parte literal', 'Expoente', 'Incógnita'],
        correta: 0,
        res: 'O fator numérico que multiplica a parte literal y³ é o coeficiente 5.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 65', tempo: 30,
        q: 'Qual alternativa traz <strong>termos semelhantes</strong> a <strong>−8m</strong>?',
        alts: ['−8n', '8m²', '3m', '−8'],
        correta: 2,
        res: 'Apenas 3m possui a mesma parte literal (m com expoente 1).'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 65', tempo: 30,
        q: 'Quanto vale <strong>2x + 6x − 3x</strong>?',
        alts: ['5x²', '5x', '11x', '5'],
        correta: 1,
        res: 'Mantendo a parte literal x: (2 + 6 − 3)x = 5x.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 65', tempo: 30,
        q: 'Na expressão <strong>−a + 4</strong>, qual é o coeficiente do termo <strong>−a</strong>?',
        alts: ['0', '4', '1', '−1'],
        correta: 3,
        res: 'O sinal negativo sem número visível indica coeficiente −1.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 65', tempo: 30,
        q: 'O que diferencia <strong>3x</strong> de <strong>x³</strong>?',
        alts: [
          'Nada: ambos têm o mesmo significado.',
          '3x soma x três vezes; x³ multiplica x por ele mesmo três vezes.',
          '3x é sempre menor que x³.',
          'x³ só existe para números negativos.'
        ],
        correta: 1,
        res: '3x = x + x + x (multiplicação por 3), enquanto x³ = x · x · x (potenciação).'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 65', tempo: 60,
        q: 'Qual é o valor numérico de <strong>4k − 7</strong> para <strong>k = 5</strong>?',
        alts: ['13', '2', '27', '−3'],
        correta: 0,
        res: 'Substituindo k por 5: 4 · 5 − 7 = 20 − 7 = 13.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 65', tempo: 60,
        q: 'Uma expressão algébrica <strong>sem o sinal de igual</strong> (como 2x + 3) é diferente de uma igualdade porque:',
        alts: [
          'Não pode conter letras.',
          'Só admite números negativos.',
          'Não compara dois membros; apenas representa um valor em função de x.',
          'É sempre uma equação impossível.'
        ],
        correta: 2,
        res: 'Sem o sinal "=", não existe comparação entre 1º e 2º membros.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 65', tempo: 60,
        q: 'Reduzindo <strong>5x + 2y − x + 4y</strong>, obtemos:',
        alts: ['10xy', '6x + 6y', '4x − 2y', '4x + 6y'],
        correta: 3,
        res: 'Em x: 5x − x = 4x. Em y: 2y + 4y = 6y. Logo: 4x + 6y.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 30,
        q: 'Toda <strong>equação</strong> é obrigatoriamente uma sentença matemática que possui:',
        alts: [
          'Apenas números naturais.',
          'Sinal de igual (=) e pelo menos uma incógnita.',
          'Sinal de diferente (≠) e nenhuma letra.',
          'Dois sinais de maior (&gt;) e menor (&lt;).'
        ],
        correta: 1,
        res: 'Equação exige igualdade (=) entre dois membros e pelo menos uma letra representando valor desconhecido.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 30,
        q: 'Qual das sentenças abaixo é uma <strong>equação</strong>?',
        alts: ['2x + 5 = 11', '7 + 3 = 10', '4x − 1', 'x + 2 &gt; 8'],
        correta: 0,
        res: 'Apenas 2x + 5 = 11 tem sinal de igual (=) e incógnita (x).'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 30,
        q: 'Na equação <strong>3x − 4 = 14</strong>, qual é o <strong>1º membro</strong>?',
        svg: svgBalanca('Balança com 3x - 4 à esquerda e 14 à direita', '3x − 4', '14', '='),
        alts: ['Apenas 3x', '14', '3x − 4', 'x'],
        correta: 2,
        res: 'O 1º membro é tudo o que fica à esquerda do sinal de igual: 3x − 4.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 30,
        q: 'O que significa a <strong>raiz (solução)</strong> de uma equação?',
        alts: [
          'O maior número que aparece no enunciado.',
          'Sempre o número zero.',
          'O número de termos do 1º membro.',
          'O valor da incógnita que torna a igualdade verdadeira.'
        ],
        correta: 3,
        res: 'Ao substituir a incógnita pela raiz, o 1º membro e o 2º membro ficam numericamente iguais.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 30,
        q: 'Verifique por substituição: qual valor é raiz de <strong>2x + 1 = 9</strong>?',
        alts: ['x = 4', 'x = 3', 'x = 5', 'x = 8'],
        correta: 0,
        res: 'Testando x = 4: 2 · 4 + 1 = 8 + 1 = 9 (verdadeiro!).'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 30,
        q: 'A sentença <strong>x + x = 2x</strong> é verdadeira para <strong>qualquer</strong> número real x. Ela é chamada de:',
        alts: ['Inequação', 'Identidade algébrica', 'Igualdade falsa', 'Expressão sem igualdade'],
        correta: 1,
        res: 'Uma igualdade algébrica verdadeira para todo valor da variável é uma identidade.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 60,
        q: 'Em uma balança de dois pratos em equilíbrio, se <strong>retirarmos 5 kg do prato esquerdo</strong>, o que mantém o equilíbrio?',
        alts: [
          'Somar 5 kg no prato direito.',
          'Dobrar o peso do prato direito.',
          'Retirar 5 kg também do prato direito.',
          'Não fazer nada no prato direito.'
        ],
        correta: 2,
        res: 'Princípio aditivo da igualdade: a mesma operação aplicada aos dois membros preserva o equilíbrio.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 60,
        q: 'Para qual equação o número <strong>x = 5</strong> é solução?',
        alts: ['x + 5 = 5', '2x + 1 = 10', '4x = 16', '3x − 2 = 13'],
        correta: 3,
        res: 'Em 3x − 2 = 13: 3 · 5 − 2 = 15 − 2 = 13 (verdadeiro).'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 60,
        q: 'Classifique <strong>5 · 4 = 20</strong> e <strong>5 · x = 20</strong>, respectivamente:',
        alts: [
          'Equação e igualdade numérica',
          'Identidade e inequação',
          'Expressão algébrica e equação',
          'Igualdade numérica e equação'
        ],
        correta: 3,
        res: '5 · 4 = 20 não tem incógnita (igualdade numérica); 5 · x = 20 tem incógnita x (equação).'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 60,
        q: 'Na balança equilibrada <strong>x + x + 3 = 11</strong>, qual é o valor de <strong>x</strong>?',
        svg: svgBalanca('Balança com 2x + 3 e 11', 'x + x + 3', '11', '='),
        alts: ['x = 4', 'x = 7', 'x = 8', 'x = 5,5'],
        correta: 0,
        res: 'Tirando 3 dos dois lados: 2x = 8; dividindo por 2: x = 4.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 90,
        q: 'Duas equações são chamadas de <strong>equivalentes</strong> quando:',
        alts: [
          'Têm exatamente os mesmos coeficientes.',
          'Ambas têm resultado igual a zero.',
          'Possuem exatamente o mesmo conjunto-solução (mesmas raízes).',
          'Contêm a mesma letra x.'
        ],
        correta: 2,
        res: 'Equações como 2x = 6 e x + 1 = 4 são diferentes na escrita, mas equivalentes pois ambas têm raiz x = 3.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 68–69', tempo: 90,
        q: 'O número <strong>x = −2</strong> é solução da equação <strong>3x + k = 4</strong>. Qual deve ser o valor de <strong>k</strong>?',
        alts: ['−2', '10', '2', '−10'],
        correta: 1,
        res: 'Substituindo x = −2: 3 · (−2) + k = 4 ⇒ −6 + k = 4 ⇒ k = 10.'
      }
    ]
  };

  // =========================================================================
  // 3. MÓDULO 70 — Álgebra em área e volume (ant: Igualdade e equação)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-70'] = {
    titulo: 'Álgebra em área e volume',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulo 70',
    moduloAnterior: 'Módulos 68 e 69',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 68 e 69',
      titulo: 'O Essencial: Igualdade e Equação',
      mapaSvg: mapaMental(
        'Mapa mental dos Módulos 68 e 69: Igualdade e equação',
        'Igualdade e Equação', '1º membro = 2º membro',
        ['1. EQUAÇÃO', 'Igualdade com incógnita', 'Ex.: 3x − 4 = 14'],
        ['2. MEMBROS', 'Esquerda = Direita', '1º membro | = | 2º membro'],
        ['3. IDENTIDADE', 'Sempre verdadeira', 'Ex.: x + x = 2x'],
        ['4. RAIZ (SOLUÇÃO)', 'Torna a sentença real', 'Em 2x+1=9, raiz é x=4']
      ),
      pontos: [
        'Toda <strong>equação</strong> combina o sinal <strong>=</strong> com pelo menos uma <strong>incógnita</strong>.',
        'Uma <strong>identidade</strong> vale para qualquer valor da letra; uma equação comum vale só para suas raízes.',
        '<strong>Equações equivalentes</strong> têm a mesma solução — como uma balança mantida em equilíbrio.'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 68–69', tempo: 30,
        q: 'Qual das opções representa uma <strong>igualdade numérica</strong> (e não uma equação)?',
        alts: ['x + 4 = 9', '2a = 12', '15 − 6 = 9', 'y = 3'],
        correta: 2,
        res: '15 − 6 = 9 não possui incógnita; portanto é uma igualdade numérica.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 68–69', tempo: 30,
        q: 'Na equação <strong>5x + 2 = 17</strong>, qual é o <strong>2º membro</strong>?',
        alts: ['17', '5x', '5x + 2', '2'],
        correta: 0,
        res: 'O 2º membro fica à direita do sinal de igualdade: 17.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 68–69', tempo: 30,
        q: 'Se uma equação é uma balança em equilíbrio, o sinal de igual (<strong>=</strong>) representa:',
        alts: ['O prato mais pesado', 'O equilíbrio entre os dois pratos', 'A soma dos pesos', 'A subtração das massas'],
        correta: 1,
        res: 'O sinal "=" garante que ambos os membros têm exatamente o mesmo valor.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 68–69', tempo: 30,
        q: 'Qual número é solução da equação <strong>x − 6 = 9</strong>?',
        alts: ['3', '−3', '14', '15'],
        correta: 3,
        res: 'Verificando: 15 − 6 = 9 (verdadeiro).'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 68–69', tempo: 30,
        q: 'A igualdade <strong>3 · (a + 1) = 3a + 3</strong> vale para todo número a. Isso a classifica como:',
        alts: ['Identidade', 'Igualdade numérica', 'Desigualdade', 'Equação sem solução'],
        correta: 0,
        res: 'Pela propriedade distributiva, os dois lados são sempre iguais: é uma identidade.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 68–69', tempo: 60,
        q: 'Qual par de equações é <strong>equivalente</strong>?',
        alts: ['x = 2 e x + 2 = 6', 'x + 1 = 4 e 2x = 6', 'x = 5 e x − 5 = 5', '3x = 9 e x + 3 = 3'],
        correta: 1,
        res: 'Ambas as equações x + 1 = 4 e 2x = 6 têm a mesma raiz: x = 3.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 68–69', tempo: 60,
        q: 'Testando <strong>x = 3</strong> na equação <strong>4x − 5 = 2x + 1</strong>, concluímos que:',
        alts: [
          'Os dois lados dão 5, logo é raiz.',
          'O 1º membro é maior que o 2º.',
          'Os dois lados dão 7, logo x = 3 é raiz.',
          'O 2º membro é negativo.'
        ],
        correta: 2,
        res: '1º membro: 4(3) − 5 = 7. 2º membro: 2(3) + 1 = 7. Como 7 = 7, x = 3 é raiz!'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 68–69', tempo: 60,
        q: 'Se <strong>a = b</strong>, qual operação aplicada aos dois lados <strong>quebra</strong> o equilíbrio?',
        alts: [
          'Somar 4 em ambos os membros.',
          'Multiplicar ambos por 2.',
          'Subtrair 10 de ambos os membros.',
          'Multiplicar o 1º por 3 e somar 3 ao 2º.'
        ],
        correta: 3,
        res: 'É preciso aplicar a mesma operação aos dois membros; operações diferentes rompem a igualdade.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 30,
        q: 'O <strong>perímetro</strong> de um polígono com lados algébricos é obtido pela:',
        alts: [
          'Soma das medidas de todos os seus lados.',
          'Multiplicação de apenas dois lados.',
          'Diferença entre o maior e o menor lado.',
          'Potência cúbica do maior lado.'
        ],
        correta: 0,
        res: 'Perímetro é o contorno total da figura: P = soma de todos os lados.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 30,
        q: 'Um quadrado tem lado de medida <strong>x</strong>. Qual expressão representa sua <strong>área</strong>?',
        alts: ['4x', 'x²', '2x', 'x + 4'],
        correta: 1,
        res: 'Área do quadrado = lado × lado = x · x = x².'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 30,
        q: 'Qual é o <strong>perímetro</strong> do retângulo de base <strong>x + 2</strong> e altura <strong>x</strong>?',
        svg: svgRetangulo('Retângulo de base x+2 e altura x', 'base = x + 2', 'x', 'P = 2(b + h)'),
        alts: ['2x + 2', 'x² + 2x', '4x + 4', '4x + 2'],
        correta: 2,
        res: 'P = 2 · (x + 2 + x) = 2 · (2x + 2) = 4x + 4.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 30,
        q: 'Qual é a fórmula do <strong>volume</strong> de um paralelepípedo reto de arestas <strong>a, b e c</strong>?',
        alts: ['V = a + b + c', 'V = 2(ab + bc + ac)', 'V = a · b', 'V = a · b · c'],
        correta: 3,
        res: 'O volume de um bloco retangular é o produto das três dimensões: comprimento × largura × altura.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 30,
        q: 'Um cubo tem aresta de medida <strong>2x</strong>. Qual é a soma das medidas das <strong>12 arestas</strong>?',
        alts: ['24x', '8x³', '12x', '6x²'],
        correta: 0,
        res: 'O cubo possui 12 arestas iguais: 12 · (2x) = 24x.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 30,
        q: 'Para expressar a <strong>área</strong> de um retângulo de base <strong>b</strong> e altura <strong>h</strong>, usamos:',
        alts: ['A = 2(b + h)', 'A = b · h', 'A = b + h', 'A = (b · h) / 2'],
        correta: 1,
        res: 'Área do retângulo = base × altura (A = b · h). Dividir por 2 é para triângulos.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 60,
        q: 'Qual expressão representa o <strong>volume</strong> do paralelepípedo com arestas <strong>2x, 3 e x</strong>?',
        svg: svgBloco('Paralelepípedo de arestas 2x, 3 e x', '2x', '3', 'x'),
        alts: ['6x', '3x + 3', '6x²', '5x²'],
        correta: 2,
        res: 'V = (2x) · 3 · x = (2 · 3) · (x · x) = 6x².'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 60,
        q: 'Se <strong>dobrarmos</strong> a aresta de um cubo (de x para 2x), o que acontece com o seu <strong>volume</strong>?',
        alts: [
          'Dobra (passa a ser 2x³).',
          'Quadruplica (passa a ser 4x³).',
          'Permanece igual (x³).',
          'Multiplica por 8 (passa a ser 8x³).'
        ],
        correta: 3,
        res: 'Novo volume: (2x)³ = 2³ · x³ = 8x³. O volume fica 8 vezes maior!'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 60,
        q: 'Um retângulo tem lados <strong>x + 3</strong> e <strong>5</strong>. Para <strong>x = 4</strong>, qual é a sua <strong>área</strong>?',
        alts: ['35', '24', '20', '32'],
        correta: 0,
        res: 'Para x = 4, a base vale 4 + 3 = 7. Logo A = 7 · 5 = 35.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 60,
        q: 'Na geometria algébrica, uma medida de comprimento como <strong>x − 3</strong> só tem sentido físico quando:',
        alts: [
          'x = 0.',
          'x &gt; 3 (para que o lado seja positivo).',
          'x &lt; 3 (para que o lado seja negativo).',
          'x é um número ímpar.'
        ],
        correta: 1,
        res: 'Comprimentos reais devem ser estritamente positivos: x − 3 &gt; 0 ⇒ x &gt; 3.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 90,
        q: 'Um terreno quadrado de lado <strong>x</strong> tem <strong>perímetro</strong> igual a <strong>28 m</strong>. Qual é a sua <strong>área</strong>?',
        alts: ['14 m²', '28 m²', '49 m²', '56 m²'],
        correta: 2,
        res: '4x = 28 ⇒ x = 7 m. Logo a área é A = 7² = 49 m².'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 70', tempo: 90,
        q: 'Um bloco retangular tem base quadrada de lado <strong>x</strong> e altura <strong>x + 1</strong>. Qual é o volume quando <strong>x = 3</strong>?',
        alts: ['12', '27', '18', '36'],
        correta: 3,
        res: 'V = x · x · (x + 1). Para x = 3: V = 3 · 3 · 4 = 36.'
      }
    ]
  };

  // =========================================================================
  // 4. MÓDULOS 71–72 — Equação do 1º grau com uma incógnita (ant: Álgebra em área e volume)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-71-72'] = {
    titulo: 'Equação do 1º grau com uma incógnita',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulos 71 e 72',
    moduloAnterior: 'Módulo 70',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 70',
      titulo: 'O Essencial: Álgebra em Área e Volume',
      mapaSvg: mapaMental(
        'Mapa mental do Módulo 70: Álgebra em área e volume',
        'Área e Volume', 'Fórmulas com variáveis',
        ['1. PERÍMETRO (P)', 'Soma de todos os lados', 'Retângulo: P = 2(b + h)'],
        ['2. ÁREA (A)', 'Superfície em unid.²', 'Retângulo: A = b · h'],
        ['3. VOLUME (V)', 'Espaço em unid.³', 'Bloco: V = a · b · c'],
        ['4. CONDIÇÃO REAL', 'Medidas sempre positivas', 'Lado x − 3 ⇒ x > 3']
      ),
      pontos: [
        '<strong>Perímetro</strong> soma todos os lados; <strong>área</strong> multiplica duas dimensões (quadrado: x²).',
        '<strong>Volume</strong> do paralelepípedo multiplica as três arestas: <strong>V = a · b · c</strong> (cubo: a³).',
        'Medidas geométricas reais devem ser sempre <strong>maiores que zero</strong>.'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 70', tempo: 30,
        q: 'Qual fórmula expressa a <strong>área</strong> de um retângulo de dimensões <strong>x</strong> e <strong>y</strong>?',
        alts: ['A = x + y', 'A = x · y', 'A = 2x + 2y', 'A = x² · y²'],
        correta: 1,
        res: 'A área do retângulo é o produto da base pela altura: A = x · y.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 70', tempo: 30,
        q: 'Qual unidade de medida é adequada para expressar o <strong>volume</strong> de uma caixa?',
        alts: ['cm', 'cm²', 'm', 'cm³'],
        correta: 3,
        res: 'Volume envolve três dimensões (comprimento, largura e altura), logo usa unidade cúbica (cm³).'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 70', tempo: 30,
        q: 'Um quadrado tem lado <strong>3a</strong>. Qual é o seu <strong>perímetro</strong>?',
        alts: ['12a', '9a²', '6a', '3a⁴'],
        correta: 0,
        res: 'O quadrado tem 4 lados iguais: P = 4 · (3a) = 12a.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 70', tempo: 30,
        q: 'Qual expressão representa o <strong>volume</strong> de um cubo de aresta <strong>m</strong>?',
        alts: ['3m', 'm²', 'm³', '6m²'],
        correta: 2,
        res: 'O volume do cubo é V = m · m · m = m³.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 70', tempo: 30,
        q: 'Se <strong>2x</strong> e <strong>x + 1</strong> são lados de um retângulo, dobrar o número x significa multiplicar cada termo por:',
        alts: ['1', '2', '4', '0'],
        correta: 1,
        res: 'Dobrar uma medida equivale a multiplicá-la por 2.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 70', tempo: 60,
        q: 'Um retângulo tem base <strong>2x</strong> e altura <strong>x</strong>. Se <strong>x = 5</strong>, qual é a <strong>área</strong>?',
        alts: ['50', '30', '25', '15'],
        correta: 0,
        res: 'Base = 2 · 5 = 10 e altura = 5. Logo A = 10 · 5 = 50.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 70', tempo: 60,
        q: 'Em um paralelepípedo, ao escrever <strong>V = 3x · 2 · x = 6x²</strong>, por que aparece <strong>x²</strong>?',
        alts: [
          'Porque x + x = x².',
          'Porque todo volume exige expoente 2.',
          'Porque multiplicamos o fator x por ele mesmo duas vezes (x · x).',
          'Porque o coeficiente 6 é par.'
        ],
        correta: 2,
        res: 'Na multiplicação, x · x = x² (produto de potências de mesma base soma expoentes: 1 + 1 = 2).'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 70', tempo: 60,
        q: 'Qual é o <strong>perímetro</strong> de um triângulo equilátero de lado <strong>x + 4</strong>?',
        alts: ['3x + 4', 'x + 12', 'x³ + 64', '3x + 12'],
        correta: 3,
        res: 'Triângulo equilátero tem 3 lados iguais: P = 3 · (x + 4) = 3x + 12.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 30,
        q: 'Na forma reduzida <strong>ax + b = c</strong> de uma equação do 1º grau, qual condição o coeficiente <strong>a</strong> deve satisfazer?',
        alts: ['a = 0', 'a ≠ 0', 'a &gt; 1', 'a &lt; 0'],
        correta: 1,
        res: 'Se a = 0, a incógnita x desaparece e deixa de ser equação do 1º grau.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 30,
        q: 'Qual é a <strong>operação inversa</strong> usada para isolar <strong>x</strong> em <strong>x + 9 = 15</strong>?',
        alts: ['Subtrair 9 dos dois membros', 'Somar 9 aos dois membros', 'Multiplicar por 9', 'Dividir por 9'],
        correta: 0,
        res: 'A operação inversa da adição (+9) é a subtração (−9): x = 15 − 9 = 6.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 30,
        q: 'Resolva a equação <strong>3x = 24</strong>.',
        alts: ['x = 21', 'x = 27', 'x = 8', 'x = 72'],
        correta: 2,
        res: 'Dividindo os dois membros por 3: x = 24 / 3 = 8.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 30,
        q: 'Qual é a raiz de <strong>2x − 5 = 9</strong>?',
        svg: svgQuadro('Equação do 1º grau 2x - 5 = 9', 'EQUAÇÃO DO 1º GRAU', '2x − 5 = 9', 'Use operações inversas para isolar x', '#38bdf8'),
        alts: ['x = 2', 'x = 4', 'x = 14', 'x = 7'],
        correta: 3,
        res: '2x = 9 + 5 ⇒ 2x = 14 ⇒ x = 14 / 2 = 7.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 30,
        q: 'Ao aplicar a propriedade distributiva em <strong>4(x − 2)</strong>, obtemos:',
        alts: ['4x − 8', '4x − 2', 'x − 8', '4x + 8'],
        correta: 0,
        res: 'Multiplicamos o 4 por todos os termos dos parênteses: 4 · x − 4 · 2 = 4x − 8.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 30,
        q: 'Na equação <strong>−x = 7</strong>, multiplicar ambos os membros por <strong>−1</strong> resulta em:',
        alts: ['x = 7', 'x = −7', 'x = −1', 'x = 0'],
        correta: 1,
        res: '(−1) · (−x) = (−1) · 7 ⇒ x = −7.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 60,
        q: 'Resolva <strong>5x − 3 = 2x + 12</strong>.',
        alts: ['x = 3', 'x = 9', 'x = 5', 'x = 15'],
        correta: 2,
        res: '5x − 2x = 12 + 3 ⇒ 3x = 15 ⇒ x = 5.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 60,
        q: 'Qual é o conjunto-solução de <strong>3(x + 2) = 18</strong> em ℝ?',
        alts: ['S = {6}', 'S = {8}', 'S = {2}', 'S = {4}'],
        correta: 3,
        res: '3x + 6 = 18 ⇒ 3x = 12 ⇒ x = 4. (Ou dividindo por 3: x + 2 = 6 ⇒ x = 4.)'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 60,
        q: 'Quando resolvemos uma equação e chegamos a uma sentença falsa como <strong>0x = 5</strong>, concluímos que ela é:',
        alts: [
          'Impossível (sem solução: S = ∅).',
          'Identidade com infinitas soluções.',
          'Uma equação cuja raiz é x = 5.',
          'Uma equação cuja raiz é x = 0.'
        ],
        correta: 0,
        res: 'Nenhum número multiplicado por zero dá 5; logo não existe solução real.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 60,
        q: 'O que acontece quando um erro comum faz o aluno somar <strong>3x + 4</strong> e escrever <strong>7x</strong> ao resolver uma equação?',
        alts: [
          'A raiz fica correta mesmo assim.',
          'Ele cometeu erro de agrupar termos não semelhantes.',
          'Ele aplicou corretamente a distributiva.',
          'Ele eliminou o coeficiente angular.'
        ],
        correta: 1,
        res: '4 não possui parte literal x; portanto não pode ser somado com 3x.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 90,
        q: 'Determine a raiz de <strong>2(x − 1) − (x + 3) = 4</strong>.',
        alts: ['x = 3', 'x = 5', 'x = 9', 'x = 1'],
        correta: 2,
        res: '2x − 2 − x − 3 = 4 ⇒ x − 5 = 4 ⇒ x = 9. Conferência: 2(8) − 12 = 16 − 12 = 4.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 71–72', tempo: 90,
        q: 'Para qual valor de <strong>k</strong> a equação <strong>4x + 2 = kx + 2</strong> admite <strong>infinitas soluções</strong>?',
        alts: ['k = 0', 'k = 2', 'k = −4', 'k = 4'],
        correta: 3,
        res: 'Com k = 4, obtemos 4x + 2 = 4x + 2 ⇒ 0x = 0, verdadeira para qualquer x (identidade).'
      }
    ]
  };

  // =========================================================================
  // 5. MÓDULOS 73–74 — Equações com frações (ant: Equação do 1º grau com uma incógnita)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-73-74'] = {
    titulo: 'Equações com frações',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulos 73 e 74',
    moduloAnterior: 'Módulos 71 e 72',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 71 e 72',
      titulo: 'O Essencial: Equação do 1º Grau com uma Incógnita',
      mapaSvg: mapaMental(
        'Mapa mental dos Módulos 71 e 72: Equação do 1º grau',
        'ax + b = c', 'Operações inversas (a ≠ 0)',
        ['1. SEPARAR TERMOS', 'Incógnita num membro', 'Números no outro membro'],
        ['2. DISTRIBUTIVA', 'Eliminar parênteses antes', '3(x − 2) = 3x − 6'],
        ['3. ISOLAR x', 'Multiplicar por −1 se −x', 'ax = d ⇒ x = d / a'],
        ['4. CONFERIR RAIZ', 'Substituir na original', '1º membro = 2º membro']
      ),
      pontos: [
        'Na forma <strong>ax + b = c</strong> (com <strong>a ≠ 0</strong>), isolamos x usando <strong>operações inversas</strong>.',
        'Quando há parênteses, aplique a <strong>distributiva</strong> com atenção aos sinais antes de agrupar.',
        '<strong>0x = 0</strong> indica infinitas soluções; <strong>0x = 5</strong> indica equação impossível.'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 71–72', tempo: 30,
        q: 'Qual é o primeiro passo para resolver <strong>2(x + 3) = 10</strong> pela distributiva?',
        alts: ['Multiplicar 2 por x e por 3', 'Somar 2 e 3', 'Trocar o sinal do 10', 'Dividir apenas o x por 2'],
        correta: 0,
        res: 'A distributiva multiplica o fator externo (2) por todos os termos internos: 2x + 6 = 10.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 71–72', tempo: 30,
        q: 'Se <strong>−3x = 12</strong>, qual é a operação inversa para isolar <strong>x</strong>?',
        alts: ['Somar 3', 'Subtrair 3', 'Dividir ambos os lados por −3', 'Multiplicar por 3'],
        correta: 2,
        res: 'Como −3 está multiplicando x, dividimos os dois membros por −3: x = −4.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 71–72', tempo: 30,
        q: 'Qual é a raiz de <strong>4x + 1 = 17</strong>?',
        alts: ['x = 3', 'x = 4', 'x = 5', 'x = 16'],
        correta: 1,
        res: '4x = 17 − 1 = 16 ⇒ x = 16 / 4 = 4.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 71–72', tempo: 30,
        q: 'Em uma equação do 1º grau, por que sempre devemos <strong>verificar a raiz</strong>?',
        alts: [
          'Para mudar o resultado final.',
          'Porque a raiz é sempre fracionária.',
          'Porque é proibido usar sinais negativos.',
          'Para confirmar que os dois membros ficam iguais (sem erro de sinal).'
        ],
        correta: 3,
        res: 'Substituir a raiz na equação original garante que o 1º membro iguala o 2º membro.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 71–72', tempo: 30,
        q: 'Se <strong>x − 7 = −2</strong>, então <strong>x</strong> vale:',
        alts: ['−9', '5', '−5', '9'],
        correta: 1,
        res: 'Somando 7 aos dois membros: x = −2 + 7 = 5.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 71–72', tempo: 60,
        q: 'Resolva <strong>6x − 4 = 4x + 8</strong>.',
        alts: ['x = 6', 'x = 2', 'x = 4', 'x = 12'],
        correta: 0,
        res: '6x − 4x = 8 + 4 ⇒ 2x = 12 ⇒ x = 6.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 71–72', tempo: 60,
        q: 'Na equação <strong>−(x − 5) = 2</strong>, eliminar os parênteses corretamente dá:',
        alts: ['−x − 5 = 2', 'x + 5 = 2', '−x + 5 = 2', 'x − 5 = −2'],
        correta: 2,
        res: 'O sinal negativo antes dos parênteses troca o sinal de todos os termos internos: −x + 5 = 2.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 71–72', tempo: 60,
        q: 'Qual é a solução de <strong>3(x − 1) = 2x + 4</strong>?',
        alts: ['x = 1', 'x = 3', 'x = 5', 'x = 7'],
        correta: 3,
        res: '3x − 3 = 2x + 4 ⇒ 3x − 2x = 4 + 3 ⇒ x = 7.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 30,
        q: 'Qual é o principal objetivo de calcular o <strong>MMC dos denominadores</strong> em uma equação com frações?',
        alts: [
          'Aumentar o expoente de x.',
          'Obter uma equação equivalente sem denominadores.',
          'Transformar a equação em inequação.',
          'Eliminar o sinal de igualdade.'
        ],
        correta: 1,
        res: 'Reduzindo tudo ao mesmo denominador (MMC) e multiplicando ambos os membros por ele, eliminamos as frações.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 30,
        q: 'Para resolver <strong>x/2 + x/3 = 10</strong>, qual é o <strong>MMC(2, 3)</strong>?',
        svg: svgQuadro('Equação fracionária x/2 + x/3 = 10', 'EQUAÇÃO COM FRAÇÕES', 'x/2 + x/3 = 10', 'Reduza todos os termos ao mesmo denominador!', '#34d399'),
        alts: ['6', '5', '12', '3'],
        correta: 0,
        res: 'Como 2 e 3 são primos entre si, MMC(2, 3) = 2 · 3 = 6.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 30,
        q: 'Resolva a equação <strong>x / 4 = 7</strong>.',
        alts: ['x = 3', 'x = 11', 'x = 28', 'x = 1,75'],
        correta: 2,
        res: 'Multiplicando os dois membros por 4: x = 7 · 4 = 28.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 30,
        q: 'Ao multiplicar uma equação fracionária pelo MMC, um termo inteiro como <strong>“+ 5”</strong> deve ser tratado como:',
        alts: [
          'Ignorado (não muda).',
          'Subtraído do MMC.',
          'Dividido por 2.',
          'Fração 5/1 (também multiplicado pelo MMC).'
        ],
        correta: 3,
        res: 'TODOS os termos dos dois membros devem ser multiplicados pelo MMC para manter a equivalência.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 30,
        q: 'Qual é a raiz de <strong>x/2 + x/3 = 10</strong>?',
        alts: ['x = 12', 'x = 5', 'x = 10', 'x = 6'],
        correta: 0,
        res: 'Multiplicando por 6: 3x + 2x = 60 ⇒ 5x = 60 ⇒ x = 12. Confira: 6 + 4 = 10.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 30,
        q: 'A equação <strong>(3x)/5 = 9</strong> é resolvida multiplicando por 5 e depois:',
        alts: ['Somando 3', 'Dividindo por 3', 'Multiplicando por 3', 'Subtraindo 5'],
        correta: 1,
        res: '3x = 45 ⇒ dividindo por 3: x = 15.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 60,
        q: 'Determine a raiz de <strong>x/3 + 2 = 6</strong>.',
        alts: ['x = 8', 'x = 24', 'x = 12', 'x = 4'],
        correta: 2,
        res: 'x/3 = 6 − 2 ⇒ x/3 = 4 ⇒ x = 12.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 60,
        q: 'Qual é o <strong>erro mais comum</strong> ao resolver <strong>x/2 − (x − 1)/2 = 3</strong>?',
        alts: [
          'Usar MMC = 2.',
          'Escrever 3 como 6/2.',
          'Conferir a resposta no final.',
          'Esquecer de distribuir o sinal “−” para o “−1” (ficar −x − 1 em vez de −x + 1).'
        ],
        correta: 3,
        res: 'A barra da fração funciona como parênteses: −(x − 1) = −x + 1!'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 60,
        q: 'Qual é o valor de <strong>x</strong> em <strong>x/2 − x/4 = 3</strong>?',
        alts: ['x = 12', 'x = 6', 'x = 3', 'x = 24'],
        correta: 0,
        res: 'MMC(2, 4) = 4 ⇒ 2x − x = 12 ⇒ x = 12. Confira: 6 − 3 = 3.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 60,
        q: 'Na proporção <strong>x/6 = 2/3</strong>, qual propriedade permite concluir rapidamente que <strong>3x = 12</strong>?',
        alts: [
          'Soma de numeradores.',
          'Multiplicação cruzada (produto dos meios = produto dos extremos).',
          'Regra de sinais.',
          'Eliminação da variável.'
        ],
        correta: 1,
        res: 'Na igualdade entre duas frações, a/b = c/d equivale a a · d = b · c.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 90,
        q: 'Resolva: <strong>(x + 1)/2 + (x − 1)/3 = 3</strong>.',
        alts: ['x = 2', 'x = 5', 'x = 3,4', 'x = 4'],
        correta: 2,
        res: 'MMC = 6: 3(x + 1) + 2(x − 1) = 18 ⇒ 3x + 3 + 2x − 2 = 18 ⇒ 5x + 1 = 18 ⇒ 5x = 17 ⇒ x = 17/5 = 3,4.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 73–74', tempo: 90,
        q: 'Determine a raiz de <strong>x/2 + x/3 + x/6 = 8</strong>.',
        alts: ['x = 4', 'x = 6', 'x = 12', 'x = 8'],
        correta: 3,
        res: 'MMC(2, 3, 6) = 6: (3x + 2x + x)/6 = 8 ⇒ 6x/6 = 8 ⇒ x = 8!'
      }
    ]
  };

  // =========================================================================
  // 6. MÓDULO 75 — Situações-problema com equações (ant: Equações com frações)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-75'] = {
    titulo: 'Situações-problema com equações',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulo 75',
    moduloAnterior: 'Módulos 73 e 74',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 73 e 74',
      titulo: 'O Essencial: Equações com Frações',
      mapaSvg: mapaMental(
        'Mapa mental dos Módulos 73 e 74: Equações com frações',
        'Equações Fracionárias', 'Elimine com o MMC',
        ['1. CALCULE O MMC', 'Dos denominadores', 'MMC(2, 3) = 6'],
        ['2. MULTIPLIQUE TUDO', 'Inclua termos inteiros!', '5 vira 5/1 → 30/6'],
        ['3. CUIDADO COM “−”', 'Sinal antes da barra', '−(x − 1) = −x + 1'],
        ['4. PROPORÇÃO', 'Multiplicação cruzada', 'a/b = c/d ⇒ ad = bc']
      ),
      pontos: [
        'Multiplique <strong>todos os termos</strong> dos dois membros pelo <strong>MMC</strong> dos denominadores.',
        'Atenção ao sinal de menos antes de uma fração: ele <strong>inverte todos os sinais</strong> do numerador.',
        'Em igualdade de duas frações, a <strong>multiplicação cruzada</strong> economiza passos.'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 73–74', tempo: 30,
        q: 'Qual é o <strong>MMC(4, 6)</strong> usado para eliminar os denominadores de <strong>x/4 + x/6 = 5</strong>?',
        alts: ['10', '24', '12', '2'],
        correta: 2,
        res: 'O menor múltiplo comum positivo de 4 e 6 é 12 (24 também funciona, mas 12 é o MMC).'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 73–74', tempo: 30,
        q: 'Se <strong>x / 5 = 3</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['15', '8', '0,6', '2'],
        correta: 0,
        res: 'Multiplicando por 5: x = 3 · 5 = 15.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 73–74', tempo: 30,
        q: 'Ao multiplicar <strong>x/2 + 1 = 4</strong> por <strong>2</strong>, qual equação equivalente obtemos?',
        alts: ['x + 1 = 4', 'x + 2 = 8', 'x + 2 = 4', '2x + 2 = 8'],
        correta: 1,
        res: '2·(x/2) + 2·1 = 2·4 ⇒ x + 2 = 8.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 73–74', tempo: 30,
        q: 'Em <strong>x/3 − x/3 = 0</strong>, as frações têm o mesmo denominador. Essa equação é:',
        alts: ['Impossível', 'Só tem raiz x = 3', 'Só tem raiz x = 1', 'Verdadeira para todo x real (identidade)'],
        correta: 3,
        res: 'Para qualquer número x, x/3 − x/3 sempre dá 0.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 73–74', tempo: 30,
        q: 'Na igualdade <strong>x/2 = 6/4</strong>, multiplicar cruzado gera:',
        alts: ['4x = 12', '2x = 24', '6x = 8', 'x = 12'],
        correta: 0,
        res: 'Produto dos extremos = produto dos meios: 4 · x = 2 · 6 ⇒ 4x = 12 ⇒ x = 3.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 73–74', tempo: 60,
        q: 'Qual é a solução de <strong>x/2 + x/4 = 9</strong>?',
        alts: ['x = 6', 'x = 12', 'x = 18', 'x = 9'],
        correta: 1,
        res: 'MMC = 4: 2x + x = 36 ⇒ 3x = 36 ⇒ x = 12.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 73–74', tempo: 60,
        q: 'Por que <strong>−(x − 4)/3</strong> equivale a <strong>(−x + 4)/3</strong>?',
        alts: [
          'Porque o denominador 3 é ímpar.',
          'Porque 4 é positivo.',
          'Porque o sinal negativo afeta todo o numerador (x e −4).',
          'Porque frações não aceitam sinal negativo.'
        ],
        correta: 2,
        res: 'O traço de fração agrupa o numerador inteiro: −(x − 4) = −x + 4.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 73–74', tempo: 60,
        q: 'Resolva <strong>(2x)/3 − 1 = 5</strong>.',
        alts: ['x = 4', 'x = 6', 'x = 12', 'x = 9'],
        correta: 3,
        res: '(2x)/3 = 6 ⇒ 2x = 18 ⇒ x = 9.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 30,
        q: 'Na sequência <strong>Texto → Equação → Raiz → Conferência</strong>, qual é a primeira etapa ao resolver um problema?',
        svg: svgQuadro('Fluxo de resolução de problemas', 'ROTEIRO DO MÓDULO 75', 'Texto → Equação → Raiz', 'Por último, confira se faz sentido no contexto!', '#fbbf24'),
        alts: [
          'Chutar um número alto.',
          'Identificar a grandeza desconhecida e representá-la por uma incógnita (x).',
          'Apagar as palavras do enunciado.',
          'Somar todos os números do texto.'
        ],
        correta: 1,
        res: 'Definir claramente o que x representa é o passo que organiza toda a tradução algébrica.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 30,
        q: 'Como traduzimos <strong>“o triplo de um número somado a 7 é igual a 28”</strong>?',
        alts: ['3x + 7 = 28', '3(x + 7) = 28', 'x³ + 7 = 28', 'x/3 + 7 = 28'],
        correta: 0,
        res: 'O triplo de x é 3x; somado a 7 resulta em 3x + 7 = 28.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 30,
        q: 'Dois <strong>números inteiros consecutivos</strong> podem ser escritos como:',
        alts: ['x e 2x', 'x e x − 2', 'x e x + 1', 'x e x²'],
        correta: 2,
        res: 'O consecutivo de um inteiro x é obtido somando 1: x + 1.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 30,
        q: 'O dobro de um número menos 4 é igual a 14. Qual é esse número?',
        alts: ['5', '7', '10', '9'],
        correta: 3,
        res: '2x − 4 = 14 ⇒ 2x = 18 ⇒ x = 9. Conferência: 2 · 9 − 4 = 14.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 30,
        q: 'Por que uma raiz negativa como <strong>x = −4</strong> deve ser <strong>descartada</strong> em um problema sobre quantidade de alunos?',
        alts: [
          'Porque não existe quantidade negativa de pessoas (fora do contexto).',
          'Porque números negativos não resolvem equações.',
          'Porque toda equação só tem raiz positiva.',
          'Porque −4 é número par.'
        ],
        correta: 0,
        res: 'A conferência final valida tanto a conta quanto o sentido prático da resposta.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 30,
        q: 'A soma de dois números inteiros consecutivos é <strong>31</strong>. Qual é o <strong>menor</strong> deles?',
        alts: ['14', '15', '16', '17'],
        correta: 1,
        res: 'x + (x + 1) = 31 ⇒ 2x = 30 ⇒ x = 15 (os números são 15 e 16).'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 60,
        q: 'Qual expressão representa <strong>“a metade de um número mais a terça parte desse mesmo número”</strong>?',
        alts: ['x/5', '2x + 3x', 'x/2 + x/3', '(x + 2)/3'],
        correta: 2,
        res: 'Metade é x/2 e terça parte é x/3; a soma é x/2 + x/3.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 60,
        q: 'Ana comprou 3 cadernos iguais e pagou R$ 5,00 de frete, totalizando <strong>R$ 50,00</strong>. Quanto custou cada caderno?',
        alts: ['R$ 10,00', 'R$ 18,33', 'R$ 20,00', 'R$ 15,00'],
        correta: 3,
        res: '3x + 5 = 50 ⇒ 3x = 45 ⇒ x = R$ 15,00.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 60,
        q: 'A soma das idades de Lucas e seu pai é <strong>48 anos</strong>. O pai tem o <strong>triplo</strong> da idade de Lucas. Qual a idade de Lucas?',
        alts: ['12 anos', '16 anos', '14 anos', '18 anos'],
        correta: 0,
        res: 'x + 3x = 48 ⇒ 4x = 48 ⇒ x = 12 anos (pai tem 36).'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 60,
        q: 'Qual frase corresponde à equação <strong>2(x + 3) = 20</strong>?',
        alts: [
          'O dobro de um número, mais 3, dá 20.',
          'O dobro da soma de um número com 3 dá 20.',
          'A metade de um número somada a 3 dá 20.',
          'O quadrado da soma de um número com 3 dá 20.'
        ],
        correta: 1,
        res: 'Os parênteses indicam que primeiro somamos x e 3, e depois multiplicamos o resultado por 2.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 90,
        q: 'A soma de <strong>três números pares consecutivos</strong> é <strong>42</strong>. Qual é o <strong>maior</strong> deles?',
        alts: ['12', '14', '16', '18'],
        correta: 2,
        res: 'x + (x + 2) + (x + 4) = 42 ⇒ 3x + 6 = 42 ⇒ 3x = 36 ⇒ x = 12. Os números são 12, 14 e 16; o maior é 16.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 75', tempo: 90,
        q: 'Um reservatório continha água. Retirou-se <strong>1/3</strong> da capacidade e depois mais <strong>1/4</strong>, totalizando <strong>210 L</strong> retirados. Qual é a capacidade total?',
        alts: ['240 L', '300 L', '420 L', '360 L'],
        correta: 3,
        res: 'x/3 + x/4 = 210 ⇒ MMC = 12 ⇒ 4x + 3x = 2520 ⇒ 7x = 2520 ⇒ x = 360 L. Confira: 120 + 90 = 210.'
      }
    ]
  };

  // =========================================================================
  // 7. MÓDULOS 76–77 (OPENER) — Equações do 1º grau com duas incógnitas
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-76-77'] = {
    titulo: 'Equações do 1º grau com duas incógnitas',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulos 76 e 77',
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 30,
        q: 'Uma solução de uma equação com duas incógnitas, como <strong>x + y = 6</strong>, é escrita na forma de:',
        alts: ['Um único número inteiro.', 'Um par ordenado (x, y).', 'Uma fração irredutível.', 'Um conjunto vazio.'],
        correta: 1,
        res: 'Cada solução atribui simultaneamente um valor para x e outro para y, na ordem (x, y).'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 30,
        q: 'Por que o par ordenado <strong>(2, 4)</strong> é <strong>diferente</strong> do par <strong>(4, 2)</strong>?',
        alts: [
          'Porque a ordem importa: o 1º valor é sempre x e o 2º valor é sempre y.',
          'Porque números pares não podem trocar de lugar.',
          'Porque 2 + 4 ≠ 4 + 2.',
          'Não são diferentes: representam o mesmo ponto.'
        ],
        correta: 0,
        res: 'No par ordenado (x, y), x indica o deslocamento horizontal e y indica o vertical.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 30,
        q: 'Qual par ordenado é solução da equação <strong>x + y = 6</strong>?',
        svg: svgPlano('Reta da equação x + y = 6 no plano cartesiano', 0, 6, 6, 0, 'x + y = 6'),
        alts: ['(1, 4)', '(3, 2)', '(2, 4)', '(5, 2)'],
        correta: 2,
        res: 'Verificando (2, 4): x + y = 2 + 4 = 6 (verdadeiro!).'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 30,
        q: 'Quantas soluções reais possui a equação <strong>x + y = 6</strong>?',
        alts: ['Nenhuma', 'Apenas uma', 'Apenas duas', 'Infinitas soluções'],
        correta: 3,
        res: 'Para cada número real escolhido para x, existe um y correspondente (y = 6 − x), formando infinitos pares.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 30,
        q: 'No plano cartesiano, o conjunto de todas as soluções reais de uma equação do 1º grau com duas incógnitas forma:',
        alts: ['Uma reta.', 'Um círculo.', 'Um único ponto.', 'Um triângulo.'],
        correta: 0,
        res: 'Toda equação ax + by = c (com a e b não ambos nulos) tem como gráfico uma linha reta.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 30,
        q: 'Na equação <strong>y = 2x + 1</strong>, se escolhermos <strong>x = 3</strong>, qual é o valor de <strong>y</strong>?',
        alts: ['5', '7', '6', '4'],
        correta: 1,
        res: 'y = 2 · 3 + 1 = 6 + 1 = 7. Portanto o par (3, 7) é solução.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 60,
        q: 'Qual par ordenado <strong>NÃO</strong> pertence à reta <strong>x − y = 2</strong>?',
        alts: ['(5, 3)', '(2, 0)', '(3, 5)', '(0, −2)'],
        correta: 2,
        res: 'Para (3, 5): 3 − 5 = −2 ≠ 2. Todos os outros satisfazem x − y = 2.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 60,
        q: 'No plano cartesiano, quantos pontos distintos bastam para traçar corretamente a reta de uma equação do 1º grau?',
        alts: ['Quatro pontos', 'Apenas um ponto', 'Três pontos alinhados verticalmente', 'Dois pontos distintos'],
        correta: 3,
        res: 'Por dois pontos distintos passa uma única reta; o terceiro serve apenas para conferência.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 60,
        q: 'Em qual ponto a reta <strong>2x + y = 8</strong> cruza o <strong>eixo y</strong> (onde <strong>x = 0</strong>)?',
        alts: ['(0, 8)', '(8, 0)', '(0, 4)', '(4, 0)'],
        correta: 0,
        res: 'No eixo y, x = 0: 2(0) + y = 8 ⇒ y = 8. Ponto: (0, 8).'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 60,
        q: 'Para encontrar o ponto onde a reta cruza o <strong>eixo x</strong>, qual valor devemos substituir na equação?',
        alts: ['x = 0', 'y = 0', 'x = 1', 'y = 1'],
        correta: 1,
        res: 'Todos os pontos sobre o eixo horizontal x têm ordenada y = 0.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 90,
        q: 'O par <strong>(k, 2)</strong> é solução da equação <strong>3x − 2y = 11</strong>. Qual é o valor de <strong>k</strong>?',
        alts: ['3', '7', '5', '9'],
        correta: 2,
        res: 'Substituindo x = k e y = 2: 3k − 2(2) = 11 ⇒ 3k − 4 = 11 ⇒ 3k = 15 ⇒ k = 5.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 76–77', tempo: 90,
        q: 'Uma reta cruza os eixos em <strong>(4, 0)</strong> e <strong>(0, 4)</strong>. Qual equação representa essa reta?',
        alts: ['x − y = 4', 'y = 4x', '2x + y = 4', 'x + y = 4'],
        correta: 3,
        res: 'Testando os dois pontos: 4 + 0 = 4 e 0 + 4 = 4. Logo a equação é x + y = 4.'
      }
    ]
  };

  // =========================================================================
  // 8. MÓDULOS 78–79 — Sistema de equações do 1º grau (ant: Equações com duas incógnitas)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-78-79'] = {
    titulo: 'Sistema de equações do 1º grau',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulos 78 e 79',
    moduloAnterior: 'Módulos 76 e 77',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 76 e 77',
      titulo: 'O Essencial: Equações com Duas Incógnitas',
      mapaSvg: mapaMental(
        'Mapa mental dos Módulos 76 e 77: Equações com duas incógnitas',
        'ax + by = c', 'Pares ordenados (x, y)',
        ['1. PAR ORDENADO', 'Ordem importa sempre!', '(2, 4) ≠ (4, 2)'],
        ['2. INFINITAS RAÍZES', 'Um y para cada x', 'x + y = 6 → (0,6), (2,4)...'],
        ['3. GRÁFICO = RETA', '2 pontos bastam', 'Soluções ficam alinhadas'],
        ['4. EIXOS', 'Cruzamento nos eixos', 'Eixo y: x=0 • Eixo x: y=0']
      ),
      pontos: [
        'A solução de uma equação com duas letras é um <strong>par ordenado (x, y)</strong>, onde a ordem importa.',
        'Uma única equação ax + by = c admite <strong>infinitas soluções reais</strong>.',
        'No plano cartesiano, todas essas soluções formam uma <strong>linha reta</strong>.'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 76–77', tempo: 30,
        q: 'No par ordenado <strong>(3, −1)</strong>, qual é o valor da incógnita <strong>y</strong>?',
        alts: ['3', '−1', '2', '−3'],
        correta: 1,
        res: 'Em todo par ordenado (x, y), o segundo número é y: portanto y = −1.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 76–77', tempo: 30,
        q: 'O gráfico de <strong>x + y = 5</strong> no plano cartesiano é:',
        alts: ['Uma parábola', 'Um único ponto', 'Um quadrado', 'Uma reta'],
        correta: 3,
        res: 'Equações do 1º grau com duas incógnitas representam retas no plano.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 76–77', tempo: 30,
        q: 'Qual par ordenado é solução de <strong>x + y = 10</strong>?',
        alts: ['(7, 3)', '(6, 5)', '(4, 4)', '(8, 1)'],
        correta: 0,
        res: '7 + 3 = 10 (verdadeiro!).'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 76–77', tempo: 30,
        q: 'Quando atribuímos <strong>x = 0</strong> em uma equação de duas incógnitas, descobrimos onde a reta cruza:',
        alts: ['O eixo x', 'Apenas a diagonal', 'O eixo y', 'Fora do plano'],
        correta: 2,
        res: 'Todo ponto com x = 0 está sobre o eixo vertical y.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 76–77', tempo: 30,
        q: 'Quantas soluções tem uma única equação <strong>2x − y = 4</strong> em ℝ?',
        alts: ['Duas', 'Infinitas', 'Uma', 'Nenhuma'],
        correta: 1,
        res: 'Há infinitos pares (x, y) que satisfazem y = 2x − 4.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 76–77', tempo: 60,
        q: 'Para <strong>y = x + 4</strong>, qual é o ponto que cruza o <strong>eixo x</strong>?',
        alts: ['(−4, 0)', '(0, 4)', '(4, 0)', '(0, −4)'],
        correta: 0,
        res: 'No eixo x, y = 0: 0 = x + 4 ⇒ x = −4. Ponto: (−4, 0).'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 76–77', tempo: 60,
        q: 'Isolar <strong>x</strong> na equação <strong>x − y = 4</strong> significa reescrevê-la como:',
        alts: ['x = 4 − y', 'x = y − 4', 'x = y + 4', 'x = −y − 4'],
        correta: 2,
        res: 'Somando y aos dois membros: x = y + 4 (ou 4 + y).'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 76–77', tempo: 60,
        q: 'O par <strong>(2, m)</strong> pertence à reta <strong>3x + y = 11</strong>. Quanto vale <strong>m</strong>?',
        alts: ['3', '4', '6', '5'],
        correta: 3,
        res: '3 · 2 + m = 11 ⇒ 6 + m = 11 ⇒ m = 5.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 30,
        q: 'O que significa a <strong>solução</strong> de um sistema de duas equações do 1º grau com duas incógnitas?',
        alts: [
          'Um par (x, y) que satisfaz apenas a primeira equação.',
          'Um par ordenado (x, y) que satisfaz simultaneamente as duas equações.',
          'A soma dos termos independentes.',
          'Dois números sempre positivos e iguais.'
        ],
        correta: 1,
        res: 'A solução do sistema precisa tornar verdadeiras a 1ª e a 2ª equações ao mesmo tempo.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 30,
        q: 'No <strong>método da adição</strong>, quando somamos <strong>x + y = 10</strong> com <strong>x − y = 4</strong>, qual incógnita é eliminada?',
        svg: svgSistema('Sistema x + y = 10 e x - y = 4', 'x + y = 10', 'x − y = 4', 'Observe os sinais opostos em y!'),
        alts: ['A incógnita y (pois +y − y = 0).', 'A incógnita x.', 'Ambas são eliminadas.', 'Nenhuma delas.'],
        correta: 0,
        res: 'Os coeficientes de y são opostos (+1 e −1), então ao somar obtemos 2x = 14.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 30,
        q: 'Qual é a solução do sistema <strong>{ x + y = 10 ; x − y = 4 }</strong>?',
        alts: ['(6, 4)', '(5, 5)', '(7, 3)', '(8, 2)'],
        correta: 2,
        res: 'Somando: 2x = 14 ⇒ x = 7. Substituindo em x + y = 10: y = 3. Solução: (7, 3).'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 30,
        q: 'Graficamente, a solução única de um sistema 2×2 corresponde ao:',
        alts: [
          'Ponto onde ambas as retas tocam o eixo y.',
          'Espaço vazio entre duas retas paralelas.',
          'Comprimento de uma das retas.',
          'Ponto de encontro (interseção) das duas retas.'
        ],
        correta: 3,
        res: 'O ponto de interseção pertence às duas retas ao mesmo tempo, logo satisfaz ambas as equações.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 30,
        q: 'No <strong>método da substituição</strong>, qual é o primeiro passo?',
        alts: [
          'Isolar uma incógnita em uma das equações e substituí-la na outra.',
          'Apagar a segunda equação.',
          'Multiplicar os lados direitos entre si.',
          'Somar as duas equações sem verificar os sinais.'
        ],
        correta: 0,
        res: 'Ao substituir, transformamos o sistema em uma única equação com apenas uma incógnita.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 30,
        q: 'Verifique qual par ordenado é solução de <strong>{ x + y = 8 ; y = 3x }</strong>.',
        alts: ['(3, 5)', '(2, 6)', '(4, 4)', '(6, 2)'],
        correta: 1,
        res: 'Substituindo y = 3x em x + y = 8: 4x = 8 ⇒ x = 2 e y = 6. Solução: (2, 6).'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 60,
        q: 'Resolva o sistema <strong>{ 2x + y = 11 ; x − y = 1 }</strong>.',
        alts: ['(3, 5)', '(5, 1)', '(4, 3)', '(2, 7)'],
        correta: 2,
        res: 'Somando as equações: 3x = 12 ⇒ x = 4. Em x − y = 1: 4 − y = 1 ⇒ y = 3.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 60,
        q: 'Quando as duas retas de um sistema são <strong>paralelas distintas</strong> (não se cruzam), o sistema tem:',
        alts: ['Infinitas soluções', 'Duas soluções', 'Uma solução', 'Nenhuma solução (impossível)'],
        correta: 3,
        res: 'Sem ponto de interseção, não existe par ordenado comum às duas equações.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 60,
        q: 'Se as duas equações representam a <strong>mesma reta</strong> (retas coincidentes), dizemos que o sistema possui:',
        alts: ['Infinitas soluções', 'Nenhuma solução', 'Exatamente uma solução', 'Solução apenas em (0, 0)'],
        correta: 0,
        res: 'Todos os infinitos pontos da reta são comuns às duas equações.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 60,
        q: 'No sistema <strong>{ x + 2y = 10 ; x = y + 1 }</strong>, qual é o valor de <strong>y</strong>?',
        alts: ['2', '3', '4', '5'],
        correta: 1,
        res: 'Substituindo x = y + 1: (y + 1) + 2y = 10 ⇒ 3y = 9 ⇒ y = 3 (e x = 4).'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 90,
        q: 'Resolva o sistema <strong>{ 3x + 2y = 12 ; 2x + y = 7 }</strong>.',
        alts: ['(1, 5)', '(3, 1)', '(2, 3)', '(4, 0)'],
        correta: 2,
        res: 'Multiplicando a 2ª por −2: −4x − 2y = −14. Somando com a 1ª: −x = −2 ⇒ x = 2. Logo 4 + y = 7 ⇒ y = 3.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 78–79', tempo: 90,
        q: 'Por que o sistema <strong>{ x + y = 5 ; 2x + 2y = 12 }</strong> é classificado como <strong>impossível</strong>?',
        alts: [
          'Porque tem coeficientes pares.',
          'Porque x e y são números diferentes.',
          'Porque falta o termo constante.',
          'Porque dobrando a 1ª obtemos 2x + 2y = 10, contradizendo 2x + 2y = 12.'
        ],
        correta: 3,
        res: 'Uma mesma expressão (2x + 2y) não pode ser igual a 10 e a 12 ao mesmo tempo (retas paralelas).'
      }
    ]
  };

  // =========================================================================
  // 9. MÓDULO 80 — Problemas com sistemas de equações (ant: Sistema de equações do 1º grau)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-80'] = {
    titulo: 'Problemas com sistemas de equações',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulo 80',
    moduloAnterior: 'Módulos 78 e 79',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 78 e 79',
      titulo: 'O Essencial: Sistema de Equações do 1º Grau',
      mapaSvg: mapaMental(
        'Mapa mental dos Módulos 78 e 79: Sistema de equações',
        'Sistemas 2×2', 'Solução comum (x, y)',
        ['1. SUBSTITUIÇÃO', 'Isolar uma incógnita', 'Substituir na outra'],
        ['2. ADIÇÃO', 'Somar p/ cancelar letra', 'Coeficientes opostos'],
        ['3. INTERPRETAÇÃO', 'Interseção de 2 retas', '1 ponto = solução única'],
        ['4. CLASSIFICAÇÃO', 'Posição das retas', 'Paralelas=0 • Iguais=∞']
      ),
      pontos: [
        'A solução de um sistema 2×2 satisfaz <strong>as duas equações simultaneamente</strong>.',
        '<strong>Adição</strong> elimina uma incógnita com coeficientes opostos; <strong>substituição</strong> isola uma letra e troca na outra.',
        'No gráfico: retas <strong>concorrentes</strong> (1 solução), <strong>paralelas</strong> (nenhuma) ou <strong>coincidentes</strong> (infinitas).'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 78–79', tempo: 30,
        q: 'Um par ordenado é solução de um sistema 2×2 somente quando:',
        alts: [
          'Torna as duas equações verdadeiras ao mesmo tempo.',
          'Torna apenas a 1ª equação verdadeira.',
          'Zera o segundo membro das equações.',
          'Tem x = y sempre.'
        ],
        correta: 0,
        res: 'A solução precisa satisfazer simultaneamente todas as equações do sistema.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 78–79', tempo: 30,
        q: 'Para usar o <strong>método da adição</strong> sem multiplicar nada, o ideal é ter:',
        alts: [
          'Todos os coeficientes iguais a 1.',
          'As duas equações com o mesmo termo independente.',
          'Uma mesma incógnita com coeficientes opostos (ex.: +y e −y).',
          'Apenas sinais de subtração.'
        ],
        correta: 2,
        res: 'Coeficientes opostos se anulam diretamente na soma (+y + (−y) = 0).'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 78–79', tempo: 30,
        q: 'Qual é a solução de <strong>{ x + y = 9 ; x − y = 3 }</strong>?',
        alts: ['(5, 4)', '(6, 3)', '(7, 2)', '(3, 6)'],
        correta: 1,
        res: '2x = 12 ⇒ x = 6; substituindo: 6 + y = 9 ⇒ y = 3.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 78–79', tempo: 30,
        q: 'Se as retas de um sistema se cruzam em um único ponto <strong>(3, 5)</strong>, então:',
        alts: ['O sistema é impossível.', 'Há infinitas soluções.', 'x = 5 e y = 3.', 'x = 3 e y = 5 é a única solução.'],
        correta: 3,
        res: 'O ponto de interseção (3, 5) dá x = 3 e y = 5 como única solução.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 78–79', tempo: 30,
        q: 'Qual método fica mais rápido quando uma das equações já vem escrita como <strong>y = 2x</strong>?',
        alts: ['Substituição', 'Eliminação por MMC', 'Fatoração', 'Média aritmética'],
        correta: 0,
        res: 'Com y já isolado, basta trocar y por 2x na outra equação (substituição).'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 78–79', tempo: 60,
        q: 'No sistema <strong>{ x + y = 12 ; y = 2x }</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['3', '4', '6', '8'],
        correta: 1,
        res: 'x + 2x = 12 ⇒ 3x = 12 ⇒ x = 4 (e y = 8).'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 78–79', tempo: 60,
        q: 'Para eliminar <strong>y</strong> em <strong>{ x + y = 7 ; 2x + y = 10 }</strong> pela adição, devemos multiplicar uma das equações por:',
        alts: ['2', '0', '−1', '3'],
        correta: 2,
        res: 'Multiplicando a 1ª por −1 obtemos −x − y = −7; somando com a 2ª, y cancela e x = 3.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 78–79', tempo: 60,
        q: 'Determine a solução de <strong>{ 2x − y = 4 ; x + y = 5 }</strong>.',
        alts: ['(1, 4)', '(2, 3)', '(4, 1)', '(3, 2)'],
        correta: 3,
        res: 'Somando: 3x = 9 ⇒ x = 3; em x + y = 5: y = 2. Solução: (3, 2).'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 30,
        q: 'Para montar um <strong>sistema 2×2</strong> a partir de um problema do cotidiano, precisamos identificar:',
        svg: svgQuadro('Regra de modelagem de sistemas', 'MODELAGEM 2×2', '2 incógnitas + 2 equações', 'Traduza cada frase do enunciado em uma equação', '#38bdf8'),
        alts: [
          'Apenas uma incógnita.',
          'Duas incógnitas e duas informações independentes que geram duas equações.',
          'Três incógnitas e uma única frase.',
          'Somente números pares.'
        ],
        correta: 1,
        res: 'Duas grandezas desconhecidas exigem duas relações (equações) para determinar uma solução única.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 30,
        q: '“A soma de dois números é <strong>20</strong> e a diferença entre eles é <strong>6</strong>.” Qual sistema representa essa frase?',
        alts: ['{ x + y = 20 ; x − y = 6 }', '{ x · y = 20 ; x / y = 6 }', '{ 2x + y = 20 ; x + y = 6 }', '{ x + y = 6 ; x − y = 20 }'],
        correta: 0,
        res: 'Soma: x + y = 20. Diferença: x − y = 6.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 30,
        q: 'Dois números têm soma <strong>20</strong> e diferença <strong>6</strong>. Quais são esses números?',
        alts: ['10 e 10', '14 e 6', '13 e 7', '15 e 5'],
        correta: 2,
        res: '2x = 26 ⇒ x = 13; y = 20 − 13 = 7. Confira: 13 + 7 = 20 e 13 − 7 = 6.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 30,
        q: 'Num estacionamento com <strong>c</strong> carros (4 rodas) e <strong>m</strong> motos (2 rodas), qual equação representa o total de <strong>50 rodas</strong>?',
        alts: ['c + m = 50', '2c + 4m = 50', '4c − 2m = 50', '4c + 2m = 50'],
        correta: 3,
        res: 'Cada carro contribui com 4 rodas (4c) e cada moto com 2 rodas (2m): 4c + 2m = 50.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 30,
        q: 'Após resolver um problema de preços com sistema e achar <strong>x = 5</strong> e <strong>y = 3</strong>, a etapa final correta é:',
        alts: [
          'Conferir nas duas informações do enunciado e responder com as unidades (R$).',
          'Somar x e y para trocar a resposta.',
          'Descartar o menor valor.',
          'Ignorar a segunda equação.'
        ],
        correta: 0,
        res: 'Sempre verifique se (x, y) satisfaz o texto original e informe a resposta completa no contexto.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 30,
        q: 'Em uma caixa há <strong>15 bolas</strong> entre azuis (a) e vermelhas (v). Há <strong>3 bolas azuis a mais</strong> que vermelhas. Quantas são as azuis?',
        alts: ['6', '9', '8', '12'],
        correta: 1,
        res: '{ a + v = 15 ; a − v = 3 } ⇒ 2a = 18 ⇒ a = 9 (e v = 6).'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 60,
        q: 'No estacionamento há <strong>12 veículos</strong> entre carros e motos, somando <strong>34 rodas</strong>. Quantos <strong>carros</strong> há?',
        alts: ['7', '6', '5', '8'],
        correta: 2,
        res: '{ c + m = 12 ; 4c + 2m = 34 } ⇒ dividindo a 2ª por 2: 2c + m = 17. Subtraindo a 1ª: c = 5 carros (e 7 motos).'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 60,
        q: 'Um ingresso inteiro (x) e um meia (y) somam <strong>R$ 30</strong>. Dois inteiros e um meia custam <strong>R$ 50</strong>. Quanto custa o <strong>ingresso inteiro</strong>?',
        alts: ['R$ 10', 'R$ 15', 'R$ 25', 'R$ 20'],
        correta: 3,
        res: '{ x + y = 30 ; 2x + y = 50 }. Subtraindo a 1ª da 2ª: x = R$ 20 (e y = R$ 10).'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 60,
        q: 'Em um teste com 20 questões, cada acerto (c) vale <strong>+5 pontos</strong> e cada erro (e) tira <strong>−2 pontos</strong>. Se o aluno fez 72 pontos, qual equação traduz a pontuação?',
        alts: ['5c − 2e = 72', '5c + 2e = 72', 'c + e = 72', '2c − 5e = 72'],
        correta: 0,
        res: 'Acertos somam 5c e erros subtraem 2e: 5c − 2e = 72 (junto com c + e = 20).'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 60,
        q: 'Um retângulo tem perímetro <strong>24 cm</strong>. Se a base é <strong>b</strong> e a altura é <strong>h</strong>, a equação simplificada do perímetro é:',
        alts: ['b + h = 24', 'b + h = 12', 'b · h = 24', '2b + h = 12'],
        correta: 1,
        res: '2(b + h) = 24 ⇒ dividindo ambos os membros por 2: b + h = 12.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 90,
        q: 'Em um cofre há <strong>10 moedas</strong> de R$ 0,50 e R$ 1,00, totalizando <strong>R$ 7,50</strong>. Quantas moedas de <strong>R$ 1,00</strong> existem?',
        alts: ['4', '6', '5', '3'],
        correta: 2,
        res: '{ c + u = 10 ; 0,5c + u = 7,5 }. Subtraindo a 2ª da 1ª: 0,5c = 2,5 ⇒ c = 5 ⇒ u = 5 moedas de R$ 1,00.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 80', tempo: 90,
        q: 'A soma das idades de pai e filho é <strong>50 anos</strong>. Hoje, a idade do pai é <strong>4 vezes</strong> a do filho. Qual será a idade do <strong>filho daqui a 5 anos</strong>?',
        alts: ['10 anos', '12 anos', '14 anos', '15 anos'],
        correta: 3,
        res: '{ p + f = 50 ; p = 4f } ⇒ 5f = 50 ⇒ f = 10 anos hoje. Daqui a 5 anos: 10 + 5 = 15 anos!'
      }
    ]
  };

  // =========================================================================
  // 10. MÓDULOS 81–82 — Desigualdades (ant: Problemas com sistemas de equações)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-81-82'] = {
    titulo: 'Desigualdades',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulos 81 e 82',
    moduloAnterior: 'Módulo 80',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 80',
      titulo: 'O Essencial: Problemas com Sistemas de Equações',
      mapaSvg: mapaMental(
        'Mapa mental do Módulo 80: Problemas com sistemas',
        'Problemas 2×2', 'Do texto ao sistema',
        ['1. DEFINIR LETRAS', 'Nomeie cada grandeza', 'Ex.: c=carros, m=motos'],
        ['2. DUAS EQUAÇÕES', 'Uma para cada dado', 'c+m=12 • 4c+2m=34'],
        ['3. RESOLVER', 'Adição ou substituição', 'Encontre o par (x, y)'],
        ['4. CONFERIR', 'Volte ao enunciado!', 'Valide valores e unidades']
      ),
      pontos: [
        'Para resolver problemas com <strong>duas incógnitas</strong>, extraia <strong>duas equações</strong> do texto.',
        'Atribua sempre significado claro às letras (ex.: <strong>x</strong> = preço do caderno, <strong>y</strong> = preço da caneta).',
        'Confira se a solução encontrada responde exatamente à pergunta final (às vezes pede <strong>x + 5</strong> ou o <strong>maior</strong>).'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 80', tempo: 30,
        q: 'Qual informação completa o sistema para descobrir dois números cuja <strong>soma é 18</strong>?',
        alts: [
          'Uma segunda equação independente (como a diferença entre eles).',
          'Apenas saber que ambos são inteiros.',
          'Escrever x + y = 18 novamente.',
          'Trocar x por y na mesma equação.'
        ],
        correta: 0,
        res: 'Duas incógnitas exigem duas relações independentes para solução única.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 80', tempo: 30,
        q: 'Em um problema sobre bicicletas (2 rodas) e triciclos (3 rodas), a equação <strong>2b + 3t = 19</strong> contabiliza:',
        alts: ['O total de veículos', 'A diferença entre veículos', 'O total de rodas', 'O preço unitário'],
        correta: 2,
        res: '2b são as rodas das bicicletas e 3t são as rodas dos triciclos.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 80', tempo: 30,
        q: 'Dois números somam <strong>14</strong> e têm diferença <strong>2</strong>. Quais são eles?',
        alts: ['9 e 5', '8 e 6', '10 e 4', '7 e 7'],
        correta: 1,
        res: '2x = 16 ⇒ x = 8 e y = 6. Confira: 8 + 6 = 14 e 8 − 6 = 2.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 80', tempo: 30,
        q: 'Qual é o erro ao responder apenas <strong>“x = 5”</strong> em um problema que perguntou “quantas <strong>motos</strong> (m) há”?',
        alts: [
          'Nenhum erro: qualquer letra serve.',
          'Sistemas não podem usar a letra m.',
          'Deveria multiplicar por 4.',
          'Falta indicar explicitamente a quantidade correspondente à grandeza pedida (m).'
        ],
        correta: 3,
        res: 'A resposta deve corresponder à grandeza e à unidade perguntadas no enunciado.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 80', tempo: 30,
        q: 'A frase <strong>“a idade de Pedro (p) é o dobro da de Bia (b)”</strong> vira:',
        alts: ['p = 2b', 'b = 2p', 'p + b = 2', 'p − b = 2'],
        correta: 0,
        res: '“Dobro de Bia” é 2b; logo p = 2b.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 80', tempo: 60,
        q: 'Um caderno e uma caneta custam <strong>R$ 16</strong> juntos. O caderno custa <strong>R$ 10 a mais</strong> que a caneta. Quanto custa a caneta?',
        alts: ['R$ 6', 'R$ 3', 'R$ 5', 'R$ 4'],
        correta: 1,
        res: '{ c + k = 16 ; c − k = 10 } ⇒ subtraindo: 2k = 6 ⇒ k = R$ 3 (e caderno R$ 13).'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 80', tempo: 60,
        q: 'No sistema <strong>{ b + h = 10 ; b − h = 2 }</strong> representando lados de um retângulo, como conferir se a resposta está certa?',
        alts: [
          'Somando b e h e verificando se dá 12.',
          'Multiplicando os lados por zero.',
          'Testando se o semiperímetro dá 10 e a diferença entre lados dá 2.',
          'Basta conferir que b é positivo.'
        ],
        correta: 2,
        res: 'Conferir nas duas relações originais garante coerência total (b = 6, h = 4).'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 80', tempo: 60,
        q: 'Há <strong>8 animais</strong> entre patos (2 patas) e cães (4 patas), num total de <strong>22 patas</strong>. Quantos são os <strong>cães</strong>?',
        alts: ['5', '4', '2', '3'],
        correta: 3,
        res: '{ p + c = 8 ; 2p + 4c = 22 } ⇒ p + 2c = 11 ⇒ subtraindo a 1ª: c = 3 cães (e 5 patos).'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 30,
        q: 'Qual símbolo matemático representa a leitura <strong>“é menor ou igual a”</strong>?',
        alts: ['&lt;', '≤', '≥', '≠'],
        correta: 1,
        res: 'O símbolo ≤ combina “menor” (&lt;) com “igual” (=): significa “no máximo”.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 30,
        q: 'Qual das desigualdades numéricas abaixo é <strong>verdadeira</strong>?',
        alts: ['−8 &lt; −3', '−2 &lt; −5', '4 ≥ 9', '0 &lt; −1'],
        correta: 0,
        res: 'Na reta numérica, −8 está à esquerda de −3, portanto −8 &lt; −3.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 30,
        q: 'Sabendo que <strong>a &lt; b</strong>, ao <strong>somar 5</strong> aos dois membros, o sentido da desigualdade:',
        alts: [
          'Inverte para &gt;.',
          'Vira igualdade (=).',
          'Permanece o mesmo (a + 5 &lt; b + 5).',
          'Desaparece.'
        ],
        correta: 2,
        res: 'Propriedade aditiva: somar ou subtrair o mesmo número em ambos os lados mantém o sentido.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 30,
        q: 'O que acontece com o sinal da desigualdade quando multiplicamos ou dividimos os dois membros por um <strong>número negativo</strong>?',
        svg: svgQuadro('Regra de ouro das desigualdades', 'PROPRIEDADE MULTIPLICATIVA', 'a < b ⇒ −a > −b', 'Multiplicou ou dividiu por negativo? INVERTE o sinal!', '#fbbf24'),
        alts: [
          'Permanece igual.',
          'Vira sempre igual (=).',
          'Só muda se os números forem frações.',
          'Inverte o sentido (&lt; vira &gt;, ≤ vira ≥).'
        ],
        correta: 3,
        res: 'Exemplo: 2 &lt; 5, mas multiplicando por −1 temos −2 &gt; −5!'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 30,
        q: 'A sentença <strong>x ≥ 18</strong> traduz corretamente qual frase?',
        alts: [
          'Idade mínima de 18 anos (18 ou mais).',
          'Idade menor que 18 anos.',
          'Idade exatamente igual a 18 anos.',
          'Idade inferior a 17 anos.'
        ],
        correta: 0,
        res: '“Maior ou igual a 18” inclui o 18 e todos os valores acima dele.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 30,
        q: 'Partindo de <strong>3 &lt; 7</strong>, ao multiplicar ambos os membros por <strong>−2</strong>, qual sentença verdadeira obtemos?',
        alts: ['−6 &lt; −14', '−6 &gt; −14', '6 &gt; 14', '−6 = −14'],
        correta: 1,
        res: '3(−2) = −6 e 7(−2) = −14; invertendo o sinal: −6 &gt; −14.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 60,
        q: 'Se <strong>a &lt; b</strong> e <strong>c &gt; 0</strong>, então <strong>a · c</strong> e <strong>b · c</strong> satisfazem:',
        alts: ['a · c &gt; b · c', 'a · c = b · c', 'a · c &lt; b · c', 'Não é possível comparar.'],
        correta: 2,
        res: 'Multiplicar por um número positivo mantém o sentido original da desigualdade.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 60,
        q: 'Quantos <strong>números inteiros</strong> satisfazem a desigualdade dupla <strong>−2 &lt; x ≤ 2</strong>?',
        alts: ['3', '5', '6', '4'],
        correta: 3,
        res: '−2 não entra (estrito), mas 2 entra (≤). Os inteiros são {−1, 0, 1, 2}: 4 números.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 60,
        q: 'Sabendo que <strong>a &lt; b</strong> e <strong>b &lt; c</strong>, pela propriedade <strong>transitiva</strong> concluímos que:',
        alts: ['a &lt; c', 'a &gt; c', 'a = c', 'c &lt; b'],
        correta: 0,
        res: 'Se a está à esquerda de b e b está à esquerda de c, então a está à esquerda de c (a &lt; c).'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 60,
        q: 'Qual desigualdade é equivalente a <strong>−x &gt; 4</strong>?',
        alts: ['x &gt; −4', 'x &lt; −4', 'x &lt; 4', 'x ≥ −4'],
        correta: 1,
        res: 'Multiplicando os dois lados por −1, o sinal &gt; inverte para &lt;: x &lt; −4.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 90,
        q: 'Se <strong>0 &lt; a &lt; b</strong> (ambos positivos), qual afirmação sobre seus <strong>inversos</strong> <strong>1/a</strong> e <strong>1/b</strong> é verdadeira?',
        alts: ['1/a &lt; 1/b', '1/a = 1/b', '1/a &gt; 1/b', '1/a &lt; 0'],
        correta: 2,
        res: 'Quanto maior o denominador positivo, menor a fração. Ex.: 2 &lt; 4, mas 1/2 &gt; 1/4.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 81–82', tempo: 90,
        q: 'Dada a desigualdade <strong>−3 &lt; x &lt; 5</strong>, qual é o intervalo correto para <strong>2x − 1</strong>?',
        alts: ['−6 &lt; 2x − 1 &lt; 10', '−5 &lt; 2x − 1 &lt; 9', '−7 &lt; 2x − 1 &lt; 10', '−7 &lt; 2x − 1 &lt; 9'],
        correta: 3,
        res: 'Multiplicando por 2: −6 &lt; 2x &lt; 10. Subtraindo 1: −7 &lt; 2x − 1 &lt; 9.'
      }
    ]
  };

  // =========================================================================
  // 11. MÓDULOS 83–84 — Inequações do 1º grau com uma incógnita (ant: Desigualdades)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-83-84'] = {
    titulo: 'Inequações do 1º grau com uma incógnita',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulos 83 e 84',
    moduloAnterior: 'Módulos 81 e 82',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 81 e 82',
      titulo: 'O Essencial: Desigualdades',
      mapaSvg: mapaMental(
        'Mapa mental dos Módulos 81 e 82: Desigualdades',
        'Desigualdades', '<, >, ≤, ≥',
        ['1. SINAIS', 'Estrito vs. inclusivo', '≤ no máximo • ≥ no mínimo'],
        ['2. PROP. ADITIVA', 'Somar/subtrair mantém', 'a < b ⇒ a + 5 < b + 5'],
        ['3. PROP. MULTIPLICATIVA', 'Positivo mantém sinal', 'Negativo INVERTE o sinal!'],
        ['4. INVERSÃO CHAVE', 'Multiplicou por −1?', 'a < b ⇒ −a > −b']
      ),
      pontos: [
        '<strong>&lt;</strong> e <strong>&gt;</strong> excluem o extremo; <strong>≤</strong> e <strong>≥</strong> incluem o extremo.',
        'Somar ou subtrair o mesmo valor, ou multiplicar por <strong>positivo</strong>, mantém o sentido da desigualdade.',
        'Multiplicar ou dividir os dois lados por <strong>número negativo INVERTE</strong> o sinal!'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 81–82', tempo: 30,
        q: 'Qual frase corresponde ao símbolo <strong>≤</strong>?',
        alts: ['Estritamente maior que', 'Diferente de', 'No máximo (menor ou igual a)', 'Pelo menos (maior ou igual a)'],
        correta: 2,
        res: '“No máximo k” significa ≤ k (pode ser menor ou exatamente igual a k).'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 81–82', tempo: 30,
        q: 'Ao multiplicar os dois lados de <strong>−4 &lt; 2</strong> por <strong>−1</strong>, obtemos:',
        alts: ['4 &gt; −2', '4 &lt; −2', '−4 &gt; 2', '4 = −2'],
        correta: 0,
        res: 'Multiplicar por negativo inverte o sinal: 4 &gt; −2.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 81–82', tempo: 30,
        q: 'Qual relação é verdadeira entre <strong>−5</strong> e <strong>−1</strong>?',
        alts: ['−5 &gt; −1', '−5 &lt; −1', '−5 = −1', '−5 ≥ 0'],
        correta: 1,
        res: '−5 está mais à esquerda na reta numérica, portanto é menor que −1.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 81–82', tempo: 30,
        q: 'Se <strong>x &gt; 4</strong>, qual dos valores abaixo <strong>pertence</strong> ao conjunto-solução?',
        alts: ['2', '4', '3,9', '5'],
        correta: 3,
        res: 'A desigualdade é estrita (&gt;): 4 não pertence, mas 5 pertence.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 81–82', tempo: 30,
        q: 'Na propriedade aditiva, se <strong>x − 3 &lt; 7</strong>, somar 3 aos dois lados resulta em:',
        alts: ['x &lt; 10', 'x &gt; 10', 'x &lt; 4', 'x &gt; 4'],
        correta: 0,
        res: 'Somar 3 mantém o sinal: x &lt; 10.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 81–82', tempo: 60,
        q: 'Partindo de <strong>10 ≥ 4</strong>, dividimos ambos os lados por <strong>−2</strong>. O resultado correto é:',
        alts: ['−5 ≥ −2', '−5 ≤ −2', '5 ≤ 2', '−5 = −2'],
        correta: 1,
        res: '10/(−2) = −5 e 4/(−2) = −2; invertendo ≥ para ≤: −5 ≤ −2.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 81–82', tempo: 60,
        q: 'Qual é o único número que pertence simultaneamente a <strong>x ≥ 6</strong> e <strong>x ≤ 6</strong>?',
        alts: ['Nenhum número', '5', '6', '7'],
        correta: 2,
        res: 'O único valor que é maior ou igual a 6 e menor ou igual a 6 é o próprio 6.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 81–82', tempo: 60,
        q: 'Qual alternativa apresenta um inteiro que satisfaz <strong>−3 ≤ x &lt; 0</strong>?',
        alts: ['0', '1', '−4', '−2'],
        correta: 3,
        res: 'Os inteiros desse intervalo são {−3, −2, −1}. O 0 está excluído.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 30,
        q: 'Qual é a principal diferença entre uma <strong>equação</strong> e uma <strong>inequação</strong> do 1º grau?',
        alts: [
          'A equação usa letras e a inequação não.',
          'A inequação usa sinal de desigualdade (&lt;, &gt;, ≤, ≥) e costuma ter infinitos valores em intervalo.',
          'A inequação só aceita números inteiros.',
          'Não existe diferença entre elas.'
        ],
        correta: 1,
        res: 'Enquanto a equação busca igualdade (=), a inequação determina uma faixa de valores reais.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 30,
        q: 'Na representação na reta real, qual símbolo indica <strong>bolinha aberta</strong> (extremo excluído)?',
        svg: svgRetaIneq('Reta real com bolinha aberta em 5 apontando para a direita', '5', true, true, 'x > 5: bolinha aberta em 5'),
        alts: ['&lt; ou &gt;', '≤ ou ≥', '=', '≠'],
        correta: 0,
        res: 'Desigualdades estritas (&lt; ou &gt;) usam bolinha aberta porque o extremo não faz parte da solução.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 30,
        q: 'Resolva a inequação <strong>2x − 4 &gt; 6</strong>.',
        alts: ['x &gt; 1', 'x &lt; 5', 'x &gt; 5', 'x ≥ 5'],
        correta: 2,
        res: '2x &gt; 10 ⇒ x &gt; 5.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 30,
        q: 'Na reta real, o gráfico de <strong>x ≤ −2</strong> possui:',
        svg: svgRetaIneq('Reta real com bolinha fechada em -2 apontando para a esquerda', '−2', false, false, 'Que intervalo é este?'),
        alts: [
          'Bolinha aberta em −2 e seta para a direita.',
          'Bolinha aberta em −2 e seta para a esquerda.',
          'Bolinha fechada em −2 e seta para a direita.',
          'Bolinha fechada em −2 e seta para a esquerda.'
        ],
        correta: 3,
        res: 'O símbolo ≤ inclui −2 (bolinha fechada) e pega valores menores (à esquerda).'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 30,
        q: 'Qual é o conjunto-solução de <strong>x + 7 ≤ 12</strong>?',
        alts: ['x ≤ 5', 'x ≥ 5', 'x &lt; 5', 'x ≤ 19'],
        correta: 0,
        res: 'Subtraindo 7: x ≤ 12 − 7 ⇒ x ≤ 5.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 30,
        q: 'Ao resolver <strong>−3x &gt; 9</strong>, dividimos por −3 e obtemos:',
        alts: ['x &gt; −3', 'x &lt; −3', 'x &lt; 3', 'x ≥ −3'],
        correta: 1,
        res: 'Dividindo por número negativo (−3), o sinal &gt; obrigatoriamente inverte para &lt;: x &lt; −3.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 60,
        q: 'Qual é a solução da inequação <strong>5x − 2 &lt; 3x + 8</strong>?',
        alts: ['x &gt; 5', 'x &lt; 3', 'x &lt; 5', 'x ≤ 5'],
        correta: 2,
        res: '5x − 3x &lt; 8 + 2 ⇒ 2x &lt; 10 ⇒ x &lt; 5.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 60,
        q: 'Resolva <strong>4 − 2x ≥ 10</strong>.',
        alts: ['x ≥ −3', 'x ≤ 3', 'x ≥ 3', 'x ≤ −3'],
        correta: 3,
        res: '−2x ≥ 6 ⇒ dividindo por −2 (inverte o sinal!): x ≤ −3.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 60,
        q: 'Em <strong>x &gt; 5</strong>, qual é o <strong>menor número inteiro</strong> que pertence ao conjunto-solução?',
        alts: ['6', '5', '4', '0'],
        correta: 0,
        res: 'Como x deve ser estritamente maior que 5, o primeiro inteiro válido é 6.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 60,
        q: 'Quando resolvemos uma inequação e <strong>esquecemos de inverter o sinal</strong> ao multiplicar por −1, o erro gera:',
        alts: [
          'Apenas uma diferença de 1 unidade.',
          'O intervalo exatamente oposto (errado) na reta real.',
          'O mesmo resultado correto.',
          'A eliminação do conjunto vazio.'
        ],
        correta: 1,
        res: 'Testar um valor como x = 0 na inequação original ajuda a detectar esse erro na hora!'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 90,
        q: 'Qual é o <strong>maior inteiro</strong> que satisfaz <strong>3(x − 1) ≤ 10 + x</strong>?',
        alts: ['5', '7', '6', '4'],
        correta: 2,
        res: '3x − 3 ≤ 10 + x ⇒ 2x ≤ 13 ⇒ x ≤ 6,5. O maior número inteiro menor ou igual a 6,5 é 6.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 83–84', tempo: 90,
        q: 'Resolva a inequação com fração: <strong>x/2 − x/3 &gt; 1</strong>.',
        alts: ['x &gt; 1', 'x &gt; 3', 'x &lt; 6', 'x &gt; 6'],
        correta: 3,
        res: 'MMC = 6 (positivo, mantém sinal!): 3x − 2x &gt; 6 ⇒ x &gt; 6.'
      }
    ]
  };

  // =========================================================================
  // 12. MÓDULO 85 — Situações-problema com inequações (ant: Inequações do 1º grau)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-mod-85'] = {
    titulo: 'Situações-problema com inequações',
    referencia: 'Livro 4 • Construções e expansões • Matemática • Módulo 85',
    moduloAnterior: 'Módulos 83 e 84',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 83 e 84',
      titulo: 'O Essencial: Inequações do 1º Grau',
      mapaSvg: mapaMental(
        'Mapa mental dos Módulos 83 e 84: Inequações do 1º grau',
        'Inequações', 'Solução em intervalo',
        ['1. RESOLUÇÃO', 'Como equação do 1º grau', '2x − 4 > 6 ⇒ x > 5'],
        ['2. REGRA DO NEGATIVO', 'Dividiu/mult. por < 0?', 'INVERTE o sinal!'],
        ['3. BOLINHA ABERTA', 'Sinais < ou >', 'Extremo excluído'],
        ['4. BOLINHA FECHADA', 'Sinais ≤ ou ≥', 'Extremo incluído']
      ),
      pontos: [
        'Resolva a inequação como uma equação, mas <strong>inverta o sinal</strong> ao multiplicar ou dividir por número negativo.',
        'Na reta real: <strong>&lt;, &gt;</strong> usam bolinha aberta; <strong>≤, ≥</strong> usam bolinha fechada.',
        'Sempre <strong>teste um número simples</strong> (como x = 0) na inequação original para conferir o lado certo.'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 83–84', tempo: 30,
        q: 'Na reta real, o sinal <strong>≥</strong> é desenhado com:',
        alts: ['Bolinha fechada e seta para a direita', 'Bolinha aberta e seta para a direita', 'Bolinha fechada e seta para a esquerda', 'Apenas um ponto isolado'],
        correta: 0,
        res: '“Maior ou igual” inclui o extremo (fechada) e segue para valores maiores (direita).'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 83–84', tempo: 30,
        q: 'Qual é o conjunto-solução de <strong>3x &lt; 18</strong>?',
        alts: ['x &gt; 6', 'x ≤ 6', 'x &lt; 6', 'x &lt; 15'],
        correta: 2,
        res: 'Dividindo por 3 (positivo, mantém sinal): x &lt; 6.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 83–84', tempo: 30,
        q: 'Em <strong>−2x ≥ 8</strong>, o erro mais perigoso é:',
        alts: [
          'Escrever 8 dividido por 2 igual a 4.',
          'Esquecer de inverter ≥ para ≤ ao dividir por −2.',
          'Desenhar a reta horizontal.',
          'Testar a resposta final.'
        ],
        correta: 1,
        res: 'O correto é x ≤ −4 (sinal invertido ao dividir por negativo).'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 83–84', tempo: 30,
        q: 'Qual é o <strong>menor número inteiro</strong> que satisfaz <strong>x ≥ 4</strong>?',
        alts: ['3', '4', '5', '0'],
        correta: 1,
        res: 'Como inclui a igualdade (≥), o próprio 4 é o menor inteiro válido.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 83–84', tempo: 30,
        q: 'O número <strong>x = 5</strong> pertence à solução de qual inequação?',
        alts: ['x &lt; 5', 'x &gt; 5', 'x ≤ 4', '2x − 1 ≥ 9'],
        correta: 3,
        res: 'Testando x = 5 em 2x − 1 ≥ 9: 9 ≥ 9 (verdadeiro!).'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 83–84', tempo: 60,
        q: 'Resolva <strong>4x − 5 &gt; 2x + 3</strong>.',
        alts: ['x &gt; 4', 'x &lt; 4', 'x &gt; 1', 'x ≥ 4'],
        correta: 0,
        res: '4x − 2x &gt; 3 + 5 ⇒ 2x &gt; 8 ⇒ x &gt; 4.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 83–84', tempo: 60,
        q: 'Para conferir se <strong>x &lt; 2</strong> está correto em <strong>5 − x &gt; 3</strong>, basta testar <strong>x = 0</strong>. O que ocorre?',
        alts: [
          'Dá 5 &gt; 3 (falso), mostrando erro.',
          'Dá 0 &gt; 3 (falso), mostrando erro.',
          'Dá 5 &gt; 3 (verdadeiro), confirmando o lado certo da reta.',
          'Não é possível testar x = 0.'
        ],
        correta: 2,
        res: 'Como 0 pertence a x &lt; 2 e 5 − 0 = 5 &gt; 3 é verdadeiro, o sentido está confirmado!'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 83–84', tempo: 60,
        q: 'Resolva <strong>10 − 3x ≤ 1</strong>.',
        alts: ['x ≤ 3', 'x ≥ −3', 'x ≤ −3', 'x ≥ 3'],
        correta: 3,
        res: '−3x ≤ −9 ⇒ dividindo por −3 (inverte o sinal!): x ≥ 3.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 30,
        q: 'Em problemas de orçamento, a expressão <strong>“gastar no máximo R$ 100”</strong> é traduzida por:',
        svg: svgDupla('Modelagem com inequações', 'ORÇAMENTO', 'Gasto ≤ Máx.', 'META', 'Lucro > Meta', '•'),
        alts: ['Gasto ≥ 100', 'Gasto ≤ 100', 'Gasto &lt; 100', 'Gasto = 100'],
        correta: 1,
        res: '“No máximo 100” permite gastar valores menores ou exatamente R$ 100 (≤).'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 30,
        q: 'A expressão <strong>“obter lucro acima de R$ 500”</strong> corresponde ao sinal:',
        alts: ['&gt;', '≥', '&lt;', '≤'],
        correta: 0,
        res: '“Acima de” significa estritamente maior (&gt;), sem incluir o 500.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 30,
        q: 'Cada livro custa <strong>R$ 15</strong> e o orçamento é de <strong>R$ 90</strong>. Qual é o número <strong>máximo</strong> de livros que podem ser comprados?',
        alts: ['5', '7', '6', '8'],
        correta: 2,
        res: '15x ≤ 90 ⇒ x ≤ 6. Logo é possível comprar no máximo 6 livros.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 30,
        q: 'Quando o resultado de uma inequação de objetos dá <strong>x ≤ 4,8</strong>, qual é a quantidade <strong>máxima inteira</strong> possível?',
        alts: ['5 objetos', '4,8 objetos', '6 objetos', '4 objetos'],
        correta: 3,
        res: 'Arredondar para 5 violaria o limite (5 &gt; 4,8)! O máximo inteiro admissível é 4.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 30,
        q: 'Se uma meta exige <strong>“pelo menos 12 pontos”</strong> (x ≥ 12), qual pontuação <strong>não</strong> atinge a meta?',
        alts: ['11 pontos', '12 pontos', '13 pontos', '20 pontos'],
        correta: 0,
        res: '11 é menor que 12; todas as outras satisfazem x ≥ 12.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 30,
        q: 'Um elevador suporta <strong>no máximo 420 kg</strong> e já está com 300 kg. Qual inequação traduz corretamente o limite para o peso extra <strong>x</strong>?',
        alts: ['300 + x &lt; 420', '300 + x ≤ 420', '300 + x ≥ 420', 'x − 300 ≤ 420'],
        correta: 1,
        res: '“No máximo 420 kg” significa menor ou igual a 420: 300 + x ≤ 420 (logo x ≤ 120 kg).'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 60,
        q: 'Com <strong>R$ 50</strong>, Bia paga R$ 8 de frete e compra camisetas de <strong>R$ 12</strong> cada. Qual o <strong>máximo inteiro</strong> de camisetas?',
        alts: ['4', '5', '3', '2'],
        correta: 2,
        res: '12x + 8 ≤ 50 ⇒ 12x ≤ 42 ⇒ x ≤ 3,5. Máximo inteiro: 3 camisetas.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 60,
        q: 'Na resolução de um problema sobre número de caixas que dá <strong>x ≥ 4,2</strong>, por que o mínimo inteiro é <strong>5</strong> (e não 4)?',
        alts: [
          'Porque 4 é par.',
          'Porque 4,2 está mais perto de 4.',
          'Porque inequações sempre somam 1.',
          'Porque 4 não atinge o mínimo (4 &lt; 4,2), exigindo o próximo inteiro acima.'
        ],
        correta: 3,
        res: 'Em metas mínimas (≥), qualquer arredondamento para baixo fica abaixo do mínimo exigido.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 60,
        q: 'Um aplicativo cobra R$ 6 fixos mais R$ 2 por km. Para gastar <strong>menos de R$ 20</strong>, a distância <strong>d</strong> deve cumprir:',
        alts: ['d &lt; 7 km', 'd ≤ 7 km', 'd &gt; 7 km', 'd &lt; 13 km'],
        correta: 0,
        res: '6 + 2d &lt; 20 ⇒ 2d &lt; 14 ⇒ d &lt; 7 km.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 60,
        q: 'Para um lado de triângulo medir <strong>x + 2</strong> e o perímetro do equilátero superar <strong>24 cm</strong>, qual condição <strong>x</strong> deve satisfazer?',
        alts: ['x ≥ 6', 'x &gt; 6', 'x &lt; 6', 'x &gt; 22'],
        correta: 1,
        res: '3(x + 2) &gt; 24 ⇒ x + 2 &gt; 8 ⇒ x &gt; 6.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 90,
        q: 'Um vendedor ganha R$ 1.200 fixos mais R$ 50 por venda. Para receber <strong>pelo menos R$ 2.000</strong>, quantas vendas no mínimo deve fazer?',
        alts: ['15 vendas', '14 vendas', '16 vendas', '17 vendas'],
        correta: 2,
        res: '1200 + 50v ≥ 2000 ⇒ 50v ≥ 800 ⇒ v ≥ 16 vendas.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 85', tempo: 90,
        q: 'O plano A custa R$ 40 fixos + R$ 2/GB. O plano B custa R$ 10 fixos + R$ 5/GB. A partir de quantos GB (inteiro) o <strong>plano A fica mais barato</strong> que o B?',
        alts: ['9 GB', '10 GB', '12 GB', '11 GB'],
        correta: 3,
        res: 'Plano A &lt; Plano B: 40 + 2g &lt; 10 + 5g ⇒ 30 &lt; 3g ⇒ g &gt; 10. O primeiro inteiro maior que 10 é 11 GB!'
      }
    ]
  };

  // =========================================================================
  // 13. GEO MÓDULO 14 (OPENER) — Ângulos complementares e suplementares
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-geo-mod-14'] = {
    titulo: 'Ângulos complementares e suplementares',
    referencia: 'Livro 4 • Construções e expansões • Geometria • Módulo 14',
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 30,
        q: 'Dois ângulos são chamados de <strong>complementares</strong> quando a soma de suas medidas é igual a:',
        svg: svgAngulo('Dois ângulos complementares somando 90 graus', 'comp', 'α', 'β'),
        alts: ['45°', '90°', '180°', '360°'],
        correta: 1,
        res: 'Ângulos complementares somam um ângulo reto: α + β = 90°.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 30,
        q: 'Dois ângulos são chamados de <strong>suplementares</strong> quando a soma de suas medidas é igual a:',
        svg: svgAngulo('Dois ângulos suplementares somando 180 graus', 'sup', 'α', 'β'),
        alts: ['180°', '90°', '270°', '360°'],
        correta: 0,
        res: 'Ângulos suplementares somam um ângulo raso: α + β = 180°.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 30,
        q: 'Qual é o <strong>complemento</strong> de um ângulo de <strong>35°</strong>?',
        alts: ['145°', '45°', '55°', '65°'],
        correta: 2,
        res: 'Complemento = 90° − 35° = 55°.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 30,
        q: 'Qual é o <strong>suplemento</strong> de um ângulo de <strong>110°</strong>?',
        alts: ['20°', '90°', '60°', '70°'],
        correta: 3,
        res: 'Suplemento = 180° − 110° = 70°.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 30,
        q: 'Um ângulo <strong>reto</strong> (90°) e dois ângulos <strong>agudos</strong> podem formar um par complementar?',
        alts: [
          'Apenas dois ângulos agudos podem somar 90° (um reto já vale 90°).',
          'Sim, 90° + 45° = 90°.',
          'Sim, um reto e um obtuso são complementares.',
          'Não existem ângulos agudos complementares.'
        ],
        correta: 0,
        res: 'Para α + β = 90° com ângulos positivos, ambos precisam ser estritamente menores que 90° (agudos).'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 30,
        q: 'O suplemento de um ângulo <strong>agudo</strong> (entre 0° e 90°) é sempre um ângulo:',
        alts: ['Agudo', 'Obtuso (entre 90° e 180°)', 'Reto (90°)', 'Nulo (0°)'],
        correta: 1,
        res: 'Se α &lt; 90°, então 180° − α &gt; 90° (ângulo obtuso).'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 60,
        q: 'Dois ângulos complementares medem <strong>x</strong> e <strong>x + 20°</strong>. Qual é a medida do <strong>menor</strong> ângulo?',
        alts: ['55°', '45°', '35°', '25°'],
        correta: 2,
        res: 'x + (x + 20°) = 90° ⇒ 2x = 70° ⇒ x = 35° (e o outro mede 55°).'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 60,
        q: 'Qual é a medida do ângulo que é <strong>igual ao seu próprio complemento</strong>?',
        alts: ['30°', '60°', '90°', '45°'],
        correta: 3,
        res: 'x = 90° − x ⇒ 2x = 90° ⇒ x = 45°.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 60,
        q: 'A diferença entre o <strong>suplemento</strong> e o <strong>complemento</strong> de um mesmo ângulo agudo α vale sempre:',
        alts: ['90°', '180°', '45°', 'Depende do valor de α'],
        correta: 0,
        res: '(180° − α) − (90° − α) = 180° − 90° = 90° (constante para todo α agudo!).'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 60,
        q: 'Dois ângulos suplementares medem <strong>2x</strong> e <strong>3x</strong>. Qual é a medida do <strong>maior</strong>?',
        alts: ['72°', '108°', '90°', '120°'],
        correta: 1,
        res: '2x + 3x = 180° ⇒ 5x = 180° ⇒ x = 36°. Maior: 3 · 36° = 108°.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 90,
        q: 'Qual ângulo tem medida igual à <strong>metade do seu suplemento</strong>?',
        alts: ['30°', '45°', '60°', '90°'],
        correta: 2,
        res: 'x = (180° − x)/2 ⇒ 2x = 180° − x ⇒ 3x = 180° ⇒ x = 60°.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 14', tempo: 90,
        q: 'Determine o <strong>suplemento do complemento</strong> de um ângulo de <strong>40°</strong>.',
        alts: ['50°', '140°', '120°', '130°'],
        correta: 3,
        res: 'Complemento de 40° = 90° − 40° = 50°. Suplemento de 50° = 180° − 50° = 130°.'
      }
    ]
  };

  // =========================================================================
  // 14. GEO MÓDULO 15 — Retas paralelas cortadas por transversal (ant: Complementares e suplementares)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-geo-mod-15'] = {
    titulo: 'Retas paralelas cortadas por transversal',
    referencia: 'Livro 4 • Construções e expansões • Geometria • Módulo 15',
    moduloAnterior: 'Geo Módulo 14',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 14',
      titulo: 'O Essencial: Ângulos Complementares e Suplementares',
      mapaSvg: mapaMental(
        'Mapa mental do Geo Módulo 14: Ângulos complementares e suplementares',
        'Pares de Ângulos', 'Soma 90° ou 180°',
        ['1. COMPLEMENTARES', 'Formam ângulo reto', 'α + β = 90°'],
        ['2. SUPLEMENTARES', 'Formam ângulo raso', 'α + β = 180°'],
        ['3. COMPLEMENTO', 'O que falta p/ 90°', 'Comp(α) = 90° − α'],
        ['4. SUPLEMENTO', 'O que falta p/ 180°', 'Sup(α) = 180° − α']
      ),
      pontos: [
        '<strong>Complementares</strong> somam <strong>90°</strong> (ex.: 35° e 55°).',
        '<strong>Suplementares</strong> somam <strong>180°</strong> (ex.: 110° e 70°).',
        'A diferença entre o suplemento e o complemento de qualquer ângulo agudo é sempre <strong>90°</strong>.'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 14', tempo: 30,
        q: 'Dois ângulos que juntos formam um <strong>ângulo raso</strong> (meia volta) são:',
        alts: ['Complementares', 'Suplementares', 'Replementares', 'Nulos'],
        correta: 1,
        res: 'Um ângulo raso mede 180°; logo os dois ângulos são suplementares.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 14', tempo: 30,
        q: 'Qual é o <strong>complemento</strong> de <strong>62°</strong>?',
        alts: ['118°', '38°', '28°', '32°'],
        correta: 2,
        res: '90° − 62° = 28°.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 14', tempo: 30,
        q: 'O <strong>suplemento</strong> de um ângulo reto (90°) mede:',
        alts: ['90°', '45°', '180°', '0°'],
        correta: 0,
        res: '180° − 90° = 90° (outro ângulo reto).'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 14', tempo: 30,
        q: 'Um par de ângulos de <strong>125°</strong> e <strong>55°</strong> é classificado como:',
        alts: ['Complementar', 'Agudo', 'Reto', 'Suplementar'],
        correta: 3,
        res: '125° + 55° = 180° ⇒ ângulos suplementares.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 14', tempo: 30,
        q: 'Para calcular o <strong>complemento</strong> de um ângulo x, escrevemos:',
        alts: ['90° − x', '180° − x', 'x − 90°', '360° − x'],
        correta: 0,
        res: 'O complemento é o que falta para completar 90°: 90° − x.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 14', tempo: 60,
        q: 'Qual é o ângulo cuja medida é o <strong>dobro do seu complemento</strong>?',
        alts: ['30°', '60°', '45°', '120°'],
        correta: 1,
        res: 'x = 2(90° − x) ⇒ x = 180° − 2x ⇒ 3x = 180° ⇒ x = 60°.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 14', tempo: 60,
        q: 'Em uma reta, dois ângulos adjacentes que formam a linha reta toda somam sempre:',
        alts: ['90°', '270°', '180°', '360°'],
        correta: 2,
        res: 'Qualquer par adjacente sobre uma linha reta forma um ângulo raso (180°).'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 14', tempo: 60,
        q: 'Se dois ângulos suplementares medem <strong>x + 10°</strong> e <strong>x + 50°</strong>, quanto vale <strong>x</strong>?',
        alts: ['30°', '40°', '70°', '60°'],
        correta: 3,
        res: '(x + 10°) + (x + 50°) = 180° ⇒ 2x + 60° = 180° ⇒ 2x = 120° ⇒ x = 60°.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 30,
        q: 'Quando duas <strong>retas paralelas</strong> (r // s) são cortadas por uma transversal t, os <strong>8 ângulos</strong> formados resumem-se a quantas medidas diferentes?',
        alts: ['No máximo 2 medidas suplementares', 'Sempre 8 medidas distintas', '4 medidas distintas', '3 medidas distintas'],
        correta: 0,
        res: 'Todos os ângulos agudos são congruentes entre si e todos os obtusos também; e um agudo + um obtuso = 180°.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 30,
        q: 'Ângulos <strong>correspondentes</strong> em retas paralelas cortadas por transversal são sempre:',
        svg: svgParalelas('Retas paralelas com ângulos correspondentes em destaque', 's_top_r', 'α', 'i_top_r', 'β'),
        alts: ['Complementares (somam 90°)', 'Congruentes (têm a mesma medida)', 'Suplementares (somam 180°)', 'Sempre retos'],
        correta: 1,
        res: 'Correspondentes ocupam a mesma posição relativa nos dois cruzamentos e são iguais (α = β).'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 30,
        q: 'Ângulos <strong>alternos internos</strong> (em lados opostos da transversal e entre as paralelas) são sempre:',
        svg: svgParalelas('Retas paralelas com ângulos alternos internos', 's_bot_l', '65°', 'i_top_r', 'x'),
        alts: ['Complementares', 'Suplementares', 'Congruentes (x = 65°)', 'Diferentes em 90°'],
        correta: 2,
        res: 'Ângulos alternos internos (regra do Z) são congruentes: x = 65°.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 30,
        q: 'Ângulos <strong>colaterais internos</strong> (do mesmo lado da transversal, entre as paralelas) são sempre:',
        alts: ['Congruentes', 'Opostos pelo vértice', 'Complementares (somam 90°)', 'Suplementares (somam 180°)'],
        correta: 3,
        res: 'Colaterais (internos ou externos) ficam do mesmo lado da transversal e sempre somam 180°.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 30,
        q: 'Em <strong>r // s</strong>, se um ângulo agudo mede <strong>50°</strong>, quanto mede qualquer um dos ângulos <strong>obtusos</strong>?',
        alts: ['130°', '40°', '50°', '140°'],
        correta: 0,
        res: 'Cada ângulo obtuso é suplementar ao agudo: 180° − 50° = 130°.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 30,
        q: 'Dois ângulos <strong>colaterais internos</strong> medem <strong>125°</strong> e <strong>x</strong>. Qual é o valor de <strong>x</strong>?',
        svg: svgParalelas('Retas paralelas com colaterais internos 125° e x', 's_bot_r', '125°', 'i_top_r', 'x'),
        alts: ['125°', '55°', '65°', '35°'],
        correta: 1,
        res: 'Colaterais internos são suplementares: 125° + x = 180° ⇒ x = 55°.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 60,
        q: 'Quando dois ângulos ficam em lados opostos da transversal e <strong>fora</strong> da faixa entre as paralelas, eles são chamados de:',
        alts: ['Colaterais internos', 'Correspondentes', 'Alternos externos', 'Complementares'],
        correta: 2,
        res: 'Lados opostos = alternos; fora das paralelas = externos. Eles também são congruentes!'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 60,
        q: 'Dois ângulos <strong>alternos externos</strong> medem <strong>2x</strong> e <strong>x + 52°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['64°', '128°', '26°', '52°'],
        correta: 3,
        res: 'Alternos externos são congruentes: 2x = x + 52° ⇒ x = 52° (cada ângulo mede 104°).'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 60,
        q: 'Se duas retas <strong>NÃO</strong> são paralelas e são cortadas por uma transversal, os ângulos correspondentes:',
        alts: [
          'Deixam de ser obrigatoriamente iguais.',
          'Continuam sempre iguais.',
          'Passam a somar 90°.',
          'Viram todos ângulos retos.'
        ],
        correta: 0,
        res: 'As propriedades de congruência e suplementaridade dos pares só valem quando r // s.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 60,
        q: 'Dois ângulos <strong>colaterais externos</strong> medem <strong>x</strong> e <strong>x + 40°</strong>. Quanto vale o <strong>menor</strong>?',
        alts: ['110°', '70°', '25°', '60°'],
        correta: 1,
        res: 'x + (x + 40°) = 180° ⇒ 2x = 140° ⇒ x = 70° (o outro mede 110°).'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 90,
        q: 'Um ângulo correspondente a <strong>3x − 10°</strong> é oposto pelo vértice a um ângulo de <strong>x + 50°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['20°', '40°', '30°', '15°'],
        correta: 2,
        res: 'Correspondentes e OPV são ambos congruentes: 3x − 10° = x + 50° ⇒ 2x = 60° ⇒ x = 30°.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 15', tempo: 90,
        q: 'Se uma transversal corta <strong>r // s</strong> formando um ângulo de <strong>90°</strong> com r, como ficam os 8 ângulos?',
        alts: [
          '4 de 90° e 4 de 45°.',
          '4 de 60° e 4 de 120°.',
          'Todos de 180°.',
          'Todos os 8 ângulos medem 90°.'
        ],
        correta: 3,
        res: 'O suplemento de 90° é 90°; logo a transversal é perpendicular a ambas as paralelas.'
      }
    ]
  };

  // =========================================================================
  // 15. GEO MÓDULO 16 — Situações-problema com ângulos (ant: Retas paralelas e transversal)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-geo-mod-16'] = {
    titulo: 'Situações-problema com ângulos',
    referencia: 'Livro 4 • Construções e expansões • Geometria • Módulo 16',
    moduloAnterior: 'Geo Módulo 15',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 15',
      titulo: 'O Essencial: Retas Paralelas Cortadas por Transversal',
      mapaSvg: mapaMental(
        'Mapa mental do Geo Módulo 15: Retas paralelas cortadas por transversal',
        'r // s com t', 'Apenas 2 medidas (α e β)',
        ['1. CORRESPONDENTES', 'Mesma posição relativa', 'Congruentes (α = β)'],
        ['2. ALTERNOS (Z)', 'Lados opostos de t', 'Int. e ext. são IGUAIS'],
        ['3. COLATERAIS', 'Mesmo lado de t', 'Somam 180° (suplement.)'],
        ['4. OPOSTOS (OPV)', 'Cruzamento de 2 retas', 'Sempre congruentes!']
      ),
      pontos: [
        'Com <strong>r // s</strong>, os 8 ângulos têm apenas <strong>duas medidas</strong>: uma aguda e uma obtusa (que somam 180°).',
        '<strong>Correspondentes</strong> e <strong>alternos</strong> (internos/externos) são sempre <strong>congruentes (=)</strong>.',
        '<strong>Colaterais</strong> (internos/externos) ficam do mesmo lado da transversal e são <strong>suplementares (+ = 180°)</strong>.'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 15', tempo: 30,
        q: 'Em <strong>r // s</strong> cortadas por transversal, dois ângulos <strong>alternos internos</strong> são:',
        alts: ['Suplementares', 'Complementares', 'Congruentes (iguais)', 'Sempre de 90°'],
        correta: 2,
        res: 'Alternos internos sempre possuem exatamente a mesma medida.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 15', tempo: 30,
        q: 'Qual par de ângulos em retas paralelas soma obrigatoriamente <strong>180°</strong>?',
        alts: ['Colaterais internos', 'Alternos internos', 'Alternos externos', 'Correspondentes'],
        correta: 0,
        res: 'Apenas os colaterais (internos ou externos) são suplementares.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 15', tempo: 30,
        q: 'Numa figura com <strong>r // s</strong>, um ângulo mede <strong>140°</strong>. O ângulo agudo formado nessa figura mede:',
        alts: ['50°', '40°', '140°', '30°'],
        correta: 1,
        res: '180° − 140° = 40°.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 15', tempo: 30,
        q: 'Ângulos <strong>opostos pelo vértice (OPV)</strong> são sempre:',
        alts: ['Suplementares', 'Complementares', 'Diferentes', 'Congruentes'],
        correta: 3,
        res: 'Ângulos OPV sempre têm medidas iguais.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 15', tempo: 30,
        q: 'Se dois ângulos <strong>correspondentes</strong> medem <strong>a</strong> e <strong>b</strong>, qual equação devemos montar?',
        alts: ['a = b', 'a + b = 180°', 'a + b = 90°', 'a − b = 90°'],
        correta: 0,
        res: 'Ângulos correspondentes em r // s são iguais: a = b.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 15', tempo: 60,
        q: 'Dois ângulos <strong>correspondentes</strong> medem <strong>72°</strong> e <strong>3x</strong>. Quanto vale <strong>x</strong>?',
        alts: ['36°', '24°', '18°', '12°'],
        correta: 1,
        res: '3x = 72° ⇒ x = 24°.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 15', tempo: 60,
        q: 'Quando dois ângulos em <strong>r // s</strong> são visualmente um <strong>agudo</strong> e o outro <strong>obtuso</strong>, a equação correta é:',
        alts: ['Iguala os dois (=).', 'Subtrai e iguala a 0.', 'Soma os dois e iguala a 180°.', 'Soma os dois e iguala a 90°.'],
        correta: 2,
        res: 'Num feixe de paralelas, todo par formado por um agudo e um obtuso soma 180°.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 15', tempo: 60,
        q: 'Dois ângulos <strong>colaterais internos</strong> medem <strong>2x</strong> e <strong>4x</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['15°', '20°', '45°', '30°'],
        correta: 3,
        res: '2x + 4x = 180° ⇒ 6x = 180° ⇒ x = 30°.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 30,
        q: 'Ao montar uma equação com dois ângulos em <strong>r // s</strong>, a primeira decisão é verificar se eles são:',
        alts: [
          'Ambos ímpares ou ambos pares.',
          'Congruentes (=) ou suplementares (+ = 180°).',
          'Desenhados em azul ou verde.',
          'Maiores que 180°.'
        ],
        correta: 1,
        res: 'Definir se igualamos os ângulos ou se somamos para 180° é o coração da resolução.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 30,
        q: 'Na figura, os ângulos <strong>alternos internos</strong> valem <strong>3x − 10°</strong> e <strong>x + 40°</strong>. Qual é o valor de <strong>x</strong>?',
        svg: svgParalelas('Alternos internos 3x - 10° e x + 40°', 's_bot_l', '3x−10°', 'i_top_r', 'x+40°'),
        alts: ['25°', '15°', '30°', '50°'],
        correta: 0,
        res: '3x − 10° = x + 40° ⇒ 2x = 50° ⇒ x = 25° (cada ângulo mede 65°).'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 30,
        q: 'No problema anterior (<strong>x = 25°</strong>), qual é a medida real do <strong>ângulo</strong> <strong>x + 40°</strong>?',
        alts: ['25°', '50°', '65°', '115°'],
        correta: 2,
        res: 'Substituindo x = 25°: 25° + 40° = 65°.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 30,
        q: 'Por que <strong>achar o valor de x</strong> muitas vezes <strong>não é</strong> a resposta final em problemas de ângulos?',
        alts: [
          'Porque x sempre é negativo.',
          'Porque ângulos nunca usam x.',
          'Porque é preciso somar 90° no final.',
          'Porque o enunciado pode pedir a medida do ângulo (ex.: 3x − 10°), não apenas x.'
        ],
        correta: 3,
        res: 'Sempre releia a pergunta: confira se pede x, o ângulo agudo ou o suplemento!'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 30,
        q: 'Ao montar a equação para dois ângulos <strong>opostos pelo vértice</strong> expressos por <strong>A</strong> e <strong>B</strong>, qual relação sempre vale?',
        alts: ['A = B (são congruentes).', 'A + B = 90°.', 'A + B = 180°.', 'A − B = 90°.'],
        correta: 0,
        res: 'Ângulos opostos pelo vértice são sempre congruentes, portanto igualamos A = B.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 30,
        q: 'Em uma situação com duas retas paralelas e um ponto intermediário formando um “bico” (regra do M), o truque clássico para resolver é:',
        alts: [
          'Apagar o vértice do meio.',
          'Traçar uma 3ª reta paralela auxiliar passando pelo vértice do “bico”.',
          'Somar 360° aos dois ângulos.',
          'Transformar os ângulos em frações.'
        ],
        correta: 1,
        res: 'A reta paralela auxiliar divide o ângulo central em dois alternos internos fáceis de calcular!'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 60,
        q: 'Dois ângulos <strong>colaterais internos</strong> em <strong>r // s</strong> medem <strong>2x + 30°</strong> e <strong>x</strong>. Quanto vale o <strong>maior ângulo</strong>?',
        alts: ['50°', '100°', '130°', '120°'],
        correta: 2,
        res: '(2x + 30°) + x = 180° ⇒ 3x = 150° ⇒ x = 50°. O maior é 2(50°) + 30° = 130°.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 60,
        q: 'Em um cruzamento de retas, dois ângulos adjacentes suplementares medem <strong>3x</strong> e <strong>x + 20°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['20°', '30°', '50°', '40°'],
        correta: 3,
        res: '3x + x + 20° = 180° ⇒ 4x = 160° ⇒ x = 40°.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 60,
        q: 'Numa “regra do bico” entre paralelas, o ângulo aberto para a direita vale <strong>x</strong> e os dois abertos para a esquerda valem <strong>35°</strong> e <strong>45°</strong>. Então <strong>x</strong> vale:',
        alts: ['80°', '10°', '100°', '180°'],
        correta: 0,
        res: 'Soma dos ângulos voltados para a direita = soma dos voltados para a esquerda: x = 35° + 45° = 80°.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 60,
        q: 'Um aluno achou <strong>x = 10°</strong> e, ao substituir nos ângulos, obteve <strong>120°</strong> e <strong>60°</strong> para um par de <strong>alternos internos</strong>. Ele concluiu que:',
        alts: [
          'Está certo pois 120° + 60° = 180°.',
          'Errou a montagem da equação, pois alternos internos deveriam ser iguais.',
          'Os ângulos alternos somam sempre 90°.',
          'Faltou multiplicar por 2.'
        ],
        correta: 1,
        res: 'A conferência geométrica detectou o erro na hora: alternos internos precisam ter medidas iguais.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 90,
        q: 'Três ângulos consecutivos formam exatamente uma <strong>meia volta (180°)</strong> e medem <strong>x</strong>, <strong>2x − 10°</strong> e <strong>x + 30°</strong>. Quanto vale o <strong>ângulo do meio</strong>?',
        alts: ['40°', '80°', '70°', '90°'],
        correta: 2,
        res: 'x + (2x − 10°) + (x + 30°) = 180° ⇒ 4x + 20° = 180° ⇒ x = 40°. Ângulo do meio: 2(40°) − 10° = 70°.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 16', tempo: 90,
        q: 'Num par de <strong>paralelas</strong>, um ângulo correspondente mede <strong>2x − 20°</strong> e o suplemento dele mede <strong>x + 50°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['40°', '70°', '60°', '50°'],
        correta: 3,
        res: 'Um ângulo + seu suplemento = 180°: (2x − 20°) + (x + 50°) = 180° ⇒ 3x + 30° = 180° ⇒ x = 50°.'
      }
    ]
  };

  // =========================================================================
  // 16. GEO MÓDULO 17 — Ângulo: mudança de base (Base 60) (ant: Situações-problema com ângulos)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l04-geo-mod-17'] = {
    titulo: 'Ângulo: mudança de base (Base 60)',
    referencia: 'Livro 4 • Construções e expansões • Geometria • Módulo 17',
    moduloAnterior: 'Geo Módulo 16',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 16',
      titulo: 'O Essencial: Situações-Problema com Ângulos',
      mapaSvg: mapaMental(
        'Mapa mental do Geo Módulo 16: Situações-problema com ângulos',
        'Problemas c/ Ângulos', 'Geometria + Equação',
        ['1. CLASSIFICAR PAR', 'Olhe a posição em r // s', 'Igual (=) ou soma 180°?'],
        ['2. MONTAR EQUAÇÃO', 'Equação do 1º grau', '3x − 10° = x + 40°'],
        ['3. RETA AUXILIAR', 'Regra do “bico” (M)', 'Soma dir. = Soma esq.'],
        ['4. CONFERIR PEDIDO', 'Achou x? Releia!', 'Substitua p/ achar o ângulo']
      ),
      pontos: [
        'Identifique primeiro a relação geométrica: <strong>congruentes (=)</strong> ou <strong>suplementares (+ = 180°)</strong>.',
        'Em figuras com vértice intermediário (“bico”), trace uma <strong>paralela auxiliar</strong>.',
        'Depois de achar <strong>x</strong>, <strong>substitua</strong> nas expressões para conferir e responder ao ângulo pedido.'
      ]
    },
    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 16', tempo: 30,
        q: 'Qual é o primeiro passo ao resolver uma situação-problema envolvendo ângulos com <strong>x</strong>?',
        alts: [
          'Identificar a relação geométrica (iguais, somam 90° ou somam 180°).',
          'Dividir todos os termos por 60.',
          'Substituir x por 100.',
          'Apagar os símbolos de grau.'
        ],
        correta: 0,
        res: 'A relação geométrica determina qual equação do 1º grau deve ser montada.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 16', tempo: 30,
        q: 'Se <strong>2x + 10° = x + 45°</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['55°', '25°', '35°', '15°'],
        correta: 2,
        res: '2x − x = 45° − 10° ⇒ x = 35°.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 16', tempo: 30,
        q: 'A soma dos ângulos ao redor de um ponto (uma volta completa) é sempre igual a:',
        alts: ['180°', '360°', '90°', '270°'],
        correta: 1,
        res: 'Uma volta completa corresponde a 360°.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 16', tempo: 30,
        q: 'Na “regra do bico” entre paralelas, a reta auxiliar traçada no vértice intermediário deve ser:',
        alts: ['Curva', 'Oblíqua às duas', 'Mais curta', 'Paralela às retas r e s'],
        correta: 3,
        res: 'Sendo paralela a r e s, ela cria pares de ângulos alternos internos congruentes.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 16', tempo: 30,
        q: 'Dois ângulos complementares medem <strong>x</strong> e <strong>50°</strong>. A equação correta é:',
        alts: ['x + 50° = 90°', 'x + 50° = 180°', 'x = 50°', 'x − 50° = 90°'],
        correta: 0,
        res: 'Complementares somam 90°: x + 50° = 90° ⇒ x = 40°.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 16', tempo: 60,
        q: 'Dois ângulos <strong>colaterais externos</strong> medem <strong>3x</strong> e <strong>x + 20°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['20°', '40°', '50°', '30°'],
        correta: 1,
        res: 'Colaterais somam 180°: 4x + 20° = 180° ⇒ 4x = 160° ⇒ x = 40°.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 16', tempo: 60,
        q: 'Por que a <strong>bissetriz</strong> de um ângulo de 80° facilita problemas geométricos?',
        alts: [
          'Porque soma 80° ao ângulo.',
          'Porque multiplica o ângulo por 2.',
          'Porque o divide em dois ângulos congruentes de 40°.',
          'Porque o transforma em 180°.'
        ],
        correta: 2,
        res: 'Bissetriz é a semirreta que divide um ângulo exatamente ao meio.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo 16', tempo: 60,
        q: 'Numa volta completa com 4 ângulos iguais a <strong>x</strong> e um ângulo de <strong>120°</strong>, quanto vale <strong>x</strong>?',
        alts: ['40°', '50°', '70°', '60°'],
        correta: 3,
        res: '4x + 120° = 360° ⇒ 4x = 240° ⇒ x = 60°.'
      }
    ],
    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 30,
        q: 'No sistema <strong>sexagesimal (base 60)</strong> usado em ângulos, <strong>1 grau (1°)</strong> equivale a:',
        svg: svgQuadro('Relações fundamentais da Base 60', 'SISTEMA SEXAGESIMAL (BASE 60)', '1° = 60\'  •  1\' = 60"', '1° = 3 600" (grau → minuto → segundo)', '#34d399'),
        alts: ['100 minutos', '60 minutos (60\')', '30 minutos', '360 minutos'],
        correta: 1,
        res: 'Cada grau é dividido em 60 minutos: 1° = 60\'.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 30,
        q: 'Para converter uma medida de uma unidade <strong>maior para uma menor</strong> (graus → minutos), devemos:',
        alts: ['Multiplicar por 60.', 'Dividir por 60.', 'Multiplicar por 100.', 'Somar 60.'],
        correta: 0,
        res: 'De grau (°) para minuto (\') multiplica-se por 60; de minuto (\') para segundo (") também.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 30,
        q: 'Quantos <strong>minutos</strong> equivalem a <strong>3°</strong>?',
        alts: ['120\'', '300\'', '180\'', '60\''],
        correta: 2,
        res: '3° = 3 × 60\' = 180\'.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 30,
        q: 'O ângulo escrito como <strong>2,5°</strong> em forma decimal corresponde a:',
        alts: ['2° 50\'', '2° 05\'', '2° 15\'', '2° 30\''],
        correta: 3,
        res: 'Cuidado com a base 60! 0,5° = 0,5 × 60\' = 30\'. Logo 2,5° = 2° 30\'.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 30,
        q: 'Quantos <strong>segundos (")</strong> existem em <strong>1 grau (1°)</strong>?',
        alts: ['3 600"', '120"', '600"', '60"'],
        correta: 0,
        res: '1° = 60\' e 1\' = 60", logo 1° = 60 × 60 = 3 600".'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 30,
        q: 'Na base 60, para converter uma medida de <strong>segundos (")</strong> para <strong>minutos (\')</strong>, qual operação devemos aplicar?',
        alts: ['Multiplicar por 60.', 'Dividir por 60.', 'Dividir por 100.', 'Multiplicar por 3 600.'],
        correta: 1,
        res: 'De unidade menor para unidade maior na base 60, dividimos por 60 (ex.: 180" ÷ 60 = 3\').'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 60,
        q: 'Qual é a medida de <strong>1° 20\'</strong> escrita totalmente em <strong>minutos</strong>?',
        alts: ['120\'', '100\'', '80\'', '60\''],
        correta: 2,
        res: '1° = 60\'. Logo 60\' + 20\' = 80\'.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 60,
        q: 'Converta <strong>12° 15\'</strong> para a <strong>forma decimal</strong> em graus.',
        alts: ['12,15°', '12,5°', '12,3°', '12,25°'],
        correta: 3,
        res: '15\' ÷ 60 = 0,25°. Logo 12° 15\' = 12,25°.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 60,
        q: 'Ao somar ângulos e obter <strong>10° 75\'</strong>, qual é a forma simplificada correta?',
        alts: ['11° 15\'', '10° 75\'', '17° 05\'', '11° 25\''],
        correta: 0,
        res: '75\' = 60\' + 15\' = 1° 15\'. Somando ao 10°: 11° 15\'.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 60,
        q: 'Qual é o resultado de <strong>5° 40\' + 3° 35\'</strong>?',
        alts: ['8° 75\'', '9° 15\'', '9° 05\'', '8° 15\''],
        correta: 1,
        res: 'Graus: 5° + 3° = 8°. Minutos: 40\' + 35\' = 75\' = 1° 15\'. Total: 9° 15\'.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 90,
        q: 'Calcule o <strong>complemento</strong> de <strong>25° 20\'</strong> (lembre: 90° = 89° 60\').',
        svg: svgDupla('Subtraindo na Base 60', 'ÂNGULO RETO', '89° 60\'', 'SUBTRAIR', '25° 20\'', '−'),
        alts: ['65° 80\'', '65° 20\'', '64° 40\'', '64° 80\''],
        correta: 2,
        res: '89° 60\' − 25° 20\' = (89 − 25)° (60 − 20)\' = 64° 40\'.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 17', tempo: 90,
        q: 'Converta <strong>4,75°</strong> para graus e minutos.',
        alts: ['4° 75\'', '4° 35\'', '4° 50\'', '4° 45\''],
        correta: 3,
        res: '0,75° = 0,75 × 60\' = 45\'. Logo 4,75° = 4° 45\'.'
      }
    ]
  };
})();
