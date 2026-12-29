/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (7º Ano • Coleção Infinito 2027)
   Livro 1 • O ser humano e o mundo • Matemática • Capítulos 3 e 4 (Mód. 11–20)
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('livro_aplicacao'|'revisao_anterior'|'autoral_piloto'),
              origemLabel, tempo (30|60|90), q, svg (opcional), alts[4], correta, res
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var WM_Q = '<text x="412" y="138" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';
  var WM_MAPA = '<text x="846" y="269" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="600" fill="#64748b" opacity="0.75">Prof. Pedro Ivo Brasil</text>';
  var FONT = '-apple-system,Segoe UI,sans-serif';
  var MONO = 'ui-monospace,SFMono-Regular,Menlo,monospace';

  function mapaBase(ariaLabel, centralL1, centralL2, centralSub, ramos) {
    // ramos: [tl, tr, bl, br], cada um = { cor, bg, borda, titulo, l1, l2, l3 }
    var pos = [
      { x: 24, y: 20, path: 'M 324 122 C 298 122, 302 68, 276 68' },
      { x: 584, y: 20, path: 'M 536 122 C 562 122, 558 68, 584 68' },
      { x: 24, y: 156, path: 'M 324 150 C 298 150, 302 204, 276 204' },
      { x: 584, y: 156, path: 'M 536 150 C 562 150, 558 204, 584 204' }
    ];
    var body = '';
    for (var i = 0; i < 4; i++) {
      var r = ramos[i];
      var p = pos[i];
      body +=
        '<path d="' + p.path + '" fill="none" stroke="' + r.cor + '" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="' + p.x + '" y="' + p.y + '" width="252" height="96" rx="12" fill="' + r.bg + '" stroke="' + r.borda + '" stroke-width="1.8"/>' +
        '<rect x="' + p.x + '" y="' + p.y + '" width="6" height="96" rx="3" fill="' + r.cor + '"/>' +
        '<text x="' + (p.x + 18) + '" y="' + (p.y + 24) + '" font-family="' + FONT + '" font-size="13" font-weight="800" fill="' + r.cor + '">' + r.titulo + '</text>' +
        '<text x="' + (p.x + 18) + '" y="' + (p.y + 47) + '" font-family="' + FONT + '" font-size="11.5" font-weight="600" fill="#1e293b">' + r.l1 + '</text>' +
        '<text x="' + (p.x + 18) + '" y="' + (p.y + 66) + '" font-family="' + FONT + '" font-size="11.5" font-weight="600" fill="#1e293b">' + r.l2 + '</text>' +
        '<text x="' + (p.x + 18) + '" y="' + (p.y + 84) + '" font-family="' + FONT + '" font-size="10.8" font-weight="500" fill="#475569">' + r.l3 + '</text>';
    }
    return (
      '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ariaLabel + '">' +
        '<rect x="0" y="0" width="860" height="278" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>' +
        body +
        '<rect x="324" y="96" width="212" height="80" rx="16" fill="#0f172a" stroke="#334155" stroke-width="2"/>' +
        '<text x="430" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#94a3b8" letter-spacing="0.8">' + centralSub + '</text>' +
        '<text x="430" y="143" text-anchor="middle" font-family="' + FONT + '" font-size="14.5" font-weight="800" fill="#ffffff">' + centralL1 + '</text>' +
        '<text x="430" y="162" text-anchor="middle" font-family="' + FONT + '" font-size="13" font-weight="700" fill="#38bdf8">' + centralL2 + '</text>' +
        WM_MAPA +
      '</svg>'
    );
  }

  /* =========================================================================
     SVGs DAS QUESTÕES (100% offline, viewBox 420×144, watermark padrão)
     ========================================================================= */

  // Mód. 11-12: Operação inversa (divisão ↔ multiplicação)
  var SVG_DIV_INVERSA =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Equivalência entre divisão e multiplicação: (−36) ÷ (+9) = ? equivale a ? × (+9) = −36">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="20" y="28" width="166" height="78" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<text x="103" y="50" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1e40af">DIVISÃO</text>' +
      '<text x="103" y="80" text-anchor="middle" font-family="' + MONO + '" font-size="17" font-weight="800" fill="#0f172a">(−36) ÷ (+9) = ?</text>' +
      '<line x1="190" y1="67" x2="230" y2="67" stroke="#64748b" stroke-width="2.5"/>' +
      '<polygon points="234,67 226,62 226,72" fill="#64748b"/>' +
      '<polygon points="186,67 194,62 194,72" fill="#64748b"/>' +
      '<rect x="234" y="28" width="166" height="78" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.8"/>' +
      '<text x="317" y="50" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#166534">OPERAÇÃO INVERSA</text>' +
      '<text x="317" y="80" text-anchor="middle" font-family="' + MONO + '" font-size="17" font-weight="800" fill="#0f172a">? × (+9) = −36</text>' +
      WM_Q +
    '</svg>';

  // Mód. 11-12: Zero no dividendo vs zero no divisor
  var SVG_DIV_ZERO =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação entre 0 ÷ (−8) e (−8) ÷ 0">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="26" y="22" width="174" height="94" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.8"/>' +
      '<text x="113" y="44" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#065f46">CARTÃO A</text>' +
      '<rect x="44" y="54" width="138" height="44" rx="8" fill="#0f172a"/>' +
      '<text x="113" y="83" text-anchor="middle" font-family="' + MONO + '" font-size="20" font-weight="800" fill="#34d399">0 ÷ (−8)</text>' +
      '<rect x="220" y="22" width="174" height="94" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.8"/>' +
      '<text x="307" y="44" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#991b1b">CARTÃO B</text>' +
      '<rect x="238" y="54" width="138" height="44" rx="8" fill="#0f172a"/>' +
      '<text x="307" y="83" text-anchor="middle" font-family="' + MONO + '" font-size="20" font-weight="800" fill="#f87171">(−8) ÷ 0</text>' +
      WM_Q +
    '</svg>';

  // Mód. 11-12: Regra de sinais na divisão (matriz 2×2)
  var SVG_DIV_SINAIS =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quadro da regra de sinais na divisão com uma célula marcada com interrogação">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<g font-family="' + FONT + '" font-size="14" font-weight="800" text-anchor="middle">' +
        '<rect x="44" y="18" width="158" height="46" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<text x="123" y="46" fill="#1e3a8a">(+) ÷ (+) = (+)</text>' +
        '<rect x="218" y="18" width="158" height="46" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<text x="297" y="46" fill="#b45309">(−) ÷ (−) =  ?</text>' +
        '<rect x="44" y="76" width="158" height="46" rx="8" fill="#fee2e2" stroke="#f87171" stroke-width="1.5"/>' +
        '<text x="123" y="104" fill="#991b1b">(+) ÷ (−) = (−)</text>' +
        '<rect x="218" y="76" width="158" height="46" rx="8" fill="#fee2e2" stroke="#f87171" stroke-width="1.5"/>' +
        '<text x="297" y="104" fill="#991b1b">(−) ÷ (+) = (−)</text>' +
      '</g>' +
      WM_Q +
    '</svg>';

  // Mód. 13-14: Comparação visual (−3)² vs −3²
  var SVG_POT_PARENTESES =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação visual entre (−3)² e −3² mostrando a ação do expoente 2">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      // Lado esquerdo: (-3)^2
      '<rect x="18" y="16" width="184" height="104" rx="10" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.8"/>' +
      '<text x="110" y="36" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1d4ed8">EXPRESSÃO A</text>' +
      '<rect x="64" y="46" width="92" height="36" rx="6" fill="#0f172a"/>' +
      '<text x="110" y="72" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="800" fill="#93c5fd">(−3)²</text>' +
      '<text x="110" y="104" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#1e3a8a">base = (−3)</text>' +
      // Divisor
      '<text x="210" y="74" text-anchor="middle" font-family="' + FONT + '" font-size="18" font-weight="900" fill="#dc2626">≠</text>' +
      // Lado direito: -3^2
      '<rect x="218" y="16" width="184" height="104" rx="10" fill="#fef2f2" stroke="#f87171" stroke-width="1.8"/>' +
      '<text x="310" y="36" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#b91c1c">EXPRESSÃO B</text>' +
      '<rect x="264" y="46" width="92" height="36" rx="6" fill="#0f172a"/>' +
      '<text x="310" y="72" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="800" fill="#fca5a5">−3²</text>' +
      '<text x="310" y="104" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#991b1b">sinal fora da base 3</text>' +
      WM_Q +
    '</svg>';

  // Mód. 13-14: Sinal da potência com base negativa (expoente par × ímpar)
  var SVG_POT_SINAL =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sinal de (−2) elevado a expoente par e a expoente ímpar">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="22" y="20" width="178" height="96" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.8"/>' +
      '<text x="111" y="42" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#166534">EXPOENTE PAR</text>' +
      '<text x="111" y="72" text-anchor="middle" font-family="' + MONO + '" font-size="18" font-weight="800" fill="#0f172a">(−2)⁴ = +16</text>' +
      '<text x="111" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#15803d">4 sinais (−) → pares se anulam</text>' +
      '<rect x="220" y="20" width="178" height="96" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.8"/>' +
      '<text x="309" y="42" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#9f1239">EXPOENTE ÍMPAR</text>' +
      '<text x="309" y="72" text-anchor="middle" font-family="' + MONO + '" font-size="18" font-weight="800" fill="#0f172a">(−2)⁵ =  ?</text>' +
      '<text x="309" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#be123c">sobra 1 sinal (−)</text>' +
      WM_Q +
    '</svg>';

  // Mód. 15: Grade 6×6 mostrando quadrado perfeito 36 e lado √36
  var SVG_RAIZ_GRADE = (function () {
    var cells = '';
    for (var r = 0; r < 6; r++) {
      for (var c = 0; c < 6; c++) {
        cells += '<rect x="' + (132 + c * 16) + '" y="' + (22 + r * 16) + '" width="14" height="14" rx="2" fill="#3b82f6" opacity="' + (((r + c) % 2 === 0) ? '0.92' : '0.72') + '"/>';
      }
    }
    return (
      '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grade quadrada com 36 quadradinhos formando lado 6">' +
        '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
        cells +
        '<line x1="120" y1="22" x2="120" y2="116" stroke="#0f172a" stroke-width="2"/>' +
        '<line x1="115" y1="22" x2="125" y2="22" stroke="#0f172a" stroke-width="2"/>' +
        '<line x1="115" y1="116" x2="125" y2="116" stroke="#0f172a" stroke-width="2"/>' +
        '<text x="90" y="74" text-anchor="middle" font-family="' + FONT + '" font-size="13" font-weight="800" fill="#1e3a8a">lado = ?</text>' +
        '<rect x="250" y="34" width="144" height="72" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>' +
        '<text x="322" y="60" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1e40af">ÁREA TOTAL</text>' +
        '<text x="322" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#0f172a">36 un²</text>' +
        WM_Q +
      '</svg>'
    );
  })();

  // Mód. 15: Comparação −√25 vs √(−25)
  var SVG_RAIZ_NEGATIVA =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação entre menos raiz de 25 e raiz de menos 25">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="24" y="22" width="176" height="94" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.8"/>' +
      '<text x="112" y="44" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#065f46">ITEM I</text>' +
      '<rect x="52" y="54" width="120" height="40" rx="8" fill="#0f172a"/>' +
      '<text x="112" y="81" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="800" fill="#34d399">−√25</text>' +
      '<text x="112" y="108" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#047857">sinal fora do radical</text>' +
      '<rect x="220" y="22" width="176" height="94" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.8"/>' +
      '<text x="308" y="44" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#991b1b">ITEM II</text>' +
      '<rect x="248" y="54" width="120" height="40" rx="8" fill="#0f172a"/>' +
      '<text x="308" y="81" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="800" fill="#f87171">√(−25)</text>' +
      '<text x="308" y="108" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#b91c1c">sinal dentro do radical</text>' +
      WM_Q +
    '</svg>';

  // Mód. 16-17: Pirâmide/hierarquia de operações e sinais de associação
  var SVG_HIERARQUIA =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama da hierarquia das operações e dos sinais de associação">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      // Coluna esquerda: Operações
      '<text x="112" y="22" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#475569">ORDEM DAS OPERAÇÕES</text>' +
      '<rect x="22" y="30" width="180" height="28" rx="6" fill="#7c3aed"/>' +
      '<text x="112" y="48" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#fff">1º  Potências e Raízes</text>' +
      '<rect x="22" y="63" width="180" height="28" rx="6" fill="#2563eb"/>' +
      '<text x="112" y="81" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#fff">2º  ×  e  ÷  (esq. → dir.)</text>' +
      '<rect x="22" y="96" width="180" height="28" rx="6" fill="#0d9488"/>' +
      '<text x="112" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#fff">3º  +  e  −  (esq. → dir.)</text>' +
      // Coluna direita: Associação
      '<text x="310" y="22" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#475569">ORDEM DOS SINAIS</text>' +
      '<rect x="224" y="30" width="172" height="94" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>' +
      '<text x="242" y="49" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#92400e">3º { chaves }</text>' +
      '<rect x="240" y="56" width="140" height="60" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.6"/>' +
      '<text x="256" y="73" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e40af">2º [ colchetes ]</text>' +
      '<rect x="256" y="80" width="108" height="29" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>' +
      '<text x="310" y="99" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#166534">1º ( parênteses )</text>' +
      WM_Q +
    '</svg>';

  // Mód. 16-17: Armadilha clássica sem parênteses 10 - 6 ÷ 2 × 3
  var SVG_EXPR_LINHA =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Expressão 24 ÷ (−4) × 2 escrita em destaque no quadro">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="40" y="24" width="340" height="72" rx="12" fill="#0f172a"/>' +
      '<text x="210" y="69" text-anchor="middle" font-family="' + MONO + '" font-size="28" font-weight="800" fill="#f8fafc">24 ÷ (−4) × 2</text>' +
      '<text x="210" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#475569">Divisão e multiplicação têm a mesma prioridade!</text>' +
      WM_Q +
    '</svg>';

  // Mód. 18-19: Grade de pares de divisores de 24
  var SVG_DIVISORES_24 =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arcos ligando pares de divisores cujo produto é 24">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="210" y="22" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1e3a8a">DIVISORES POSITIVOS DE 24 (PARES COM PRODUTO 24)</text>' +
      // Arcos
      '<path d="M 46 86 Q 210 18 374 86" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<path d="M 93 86 Q 210 34 327 86" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<path d="M 140 86 Q 210 50 280 86" fill="none" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<path d="M 186 86 Q 210 66 234 86" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      // Bolinhas
      '<g font-family="' + FONT + '" font-size="12.5" font-weight="800" text-anchor="middle">' +
        '<circle cx="46" cy="96" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><text x="46" y="101" fill="#1e3a8a">1</text>' +
        '<circle cx="93" cy="96" r="16" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><text x="93" y="101" fill="#5b21b6">2</text>' +
        '<circle cx="140" cy="96" r="16" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/><text x="140" y="101" fill="#115e59">3</text>' +
        '<circle cx="186" cy="96" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="186" y="101" fill="#92400e">4</text>' +
        '<circle cx="234" cy="96" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="234" y="101" fill="#92400e">6</text>' +
        '<circle cx="280" cy="96" r="16" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/><text x="280" y="101" fill="#115e59">8</text>' +
        '<circle cx="327" cy="96" r="16" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><text x="327" y="101" fill="#5b21b6">12</text>' +
        '<circle cx="374" cy="96" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><text x="374" y="101" fill="#1e3a8a">24</text>' +
      '</g>' +
      WM_Q +
    '</svg>';

  // Mód. 18-19: Cartão do critério de divisibilidade (algarismo oculto)
  var SVG_DIVISIB_3 =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Número 4, 7, quadrado vazio, 2 para testar divisibilidade por 3">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="210" y="28" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#334155">QUAL ALGARISMO TORNA ESTE NÚMERO DIVISÍVEL POR 3?</text>' +
      '<g font-family="' + MONO + '" font-size="34" font-weight="900" text-anchor="middle">' +
        '<rect x="92" y="42" width="52" height="62" rx="8" fill="#0f172a"/><text x="118" y="85" fill="#f8fafc">4</text>' +
        '<rect x="154" y="42" width="52" height="62" rx="8" fill="#0f172a"/><text x="180" y="85" fill="#f8fafc">7</text>' +
        '<rect x="216" y="42" width="52" height="62" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 3"/><text x="242" y="85" fill="#b45309">?</text>' +
        '<rect x="278" y="42" width="52" height="62" rx="8" fill="#0f172a"/><text x="304" y="85" fill="#f8fafc">2</text>' +
      '</g>' +
      '<text x="210" y="124" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="600" fill="#64748b">Dica: some os algarismos do número.</text>' +
      WM_Q +
    '</svg>';

  // Mód. 20: Árvore de fatoração de 60
  var SVG_ARVORE_60 =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Árvore de fatoração do número 60 em fatores primos">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      // Arestas
      '<line x1="210" y1="30" x2="128" y2="68" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="210" y1="30" x2="292" y2="68" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="128" y1="68" x2="86" y2="108" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="128" y1="68" x2="170" y2="108" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="292" y1="68" x2="250" y2="108" stroke="#64748b" stroke-width="2"/>' +
      '<line x1="292" y1="68" x2="334" y2="108" stroke="#64748b" stroke-width="2"/>' +
      // Nós
      '<g font-family="' + FONT + '" font-size="13.5" font-weight="800" text-anchor="middle">' +
        '<circle cx="210" cy="28" r="17" fill="#0f172a"/><text x="210" y="33" fill="#fff">60</text>' +
        '<circle cx="128" cy="68" r="16" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/><text x="128" y="73" fill="#0f172a">6</text>' +
        '<circle cx="292" cy="68" r="16" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/><text x="292" y="73" fill="#0f172a">10</text>' +
        // Folhas primas
        '<circle cx="86" cy="108" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="86" y="113" fill="#1e3a8a">2</text>' +
        '<circle cx="170" cy="108" r="16" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/><text x="170" y="113" fill="#5b21b6">3</text>' +
        '<circle cx="250" cy="108" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="250" y="113" fill="#1e3a8a">2</text>' +
        '<circle cx="334" cy="108" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="334" y="113" fill="#166534">5</text>' +
      '</g>' +
      '<text x="24" y="128" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">Folhas coloridas = primos</text>' +
      WM_Q +
    '</svg>';

  // Mód. 20: Mini Crivo de Eratóstenes (1 a 20)
  var SVG_CRIVO_20 = (function () {
    var primos = { 2: 1, 3: 1, 5: 1, 7: 1, 11: 1, 13: 1, 17: 1, 19: 1 };
    var grid = '';
    for (var n = 1; n <= 20; n++) {
      var col = (n - 1) % 10;
      var row = Math.floor((n - 1) / 10);
      var x = 26 + col * 37;
      var y = 34 + row * 40;
      var bg = '#f1f5f9', bd = '#cbd5e1', fg = '#64748b';
      if (n === 1) { bg = '#fef3c7'; bd = '#f59e0b'; fg = '#92400e'; }
      else if (primos[n]) { bg = '#dbeafe'; bd = '#2563eb'; fg = '#1e3a8a'; }
      grid +=
        '<rect x="' + x + '" y="' + y + '" width="32" height="32" rx="6" fill="' + bg + '" stroke="' + bd + '" stroke-width="1.5"/>' +
        '<text x="' + (x + 16) + '" y="' + (y + 21) + '" text-anchor="middle" font-family="' + FONT + '" font-size="13" font-weight="800" fill="' + fg + '">' + n + '</text>';
    }
    return (
      '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grade numérica de 1 a 20 destacando os números primos em azul e o 1 em amarelo">' +
        '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
        '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e3a8a">DE 1 A 20 • AZUL = PRIMO • AMARELO = CASO ESPECIAL</text>' +
        grid +
        WM_Q +
      '</svg>'
    );
  })();

  // Mód. 20: Decomposição vertical de 72 com fator oculto
  var SVG_FATORACAO_72 =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decomposição simultânea vertical do número 72 em fatores primos">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<line x1="205" y1="18" x2="205" y2="124" stroke="#0f172a" stroke-width="2.5"/>' +
      '<g font-family="' + MONO + '" font-size="14.5" font-weight="800">' +
        '<text x="190" y="34" text-anchor="end" fill="#0f172a">72</text><text x="220" y="34" fill="#2563eb">2</text>' +
        '<text x="190" y="54" text-anchor="end" fill="#0f172a">36</text><text x="220" y="54" fill="#2563eb">2</text>' +
        '<text x="190" y="74" text-anchor="end" fill="#0f172a">18</text><text x="220" y="74" fill="#2563eb">2</text>' +
        '<text x="190" y="94" text-anchor="end" fill="#0f172a">9</text><text x="220" y="94" fill="#7c3aed">3</text>' +
        '<text x="190" y="114" text-anchor="end" fill="#0f172a">3</text><text x="220" y="114" fill="#7c3aed">3</text>' +
        '<text x="190" y="132" text-anchor="end" fill="#64748b">1</text>' +
      '</g>' +
      '<text x="266" y="72" font-family="' + FONT + '" font-size="12" font-weight="700" fill="#334155">72 = ?</text>' +
      WM_Q +
    '</svg>';

  /* =========================================================================
     1. MÓDULOS 11–12 (OPENER — Cap. 3: Divisão de números inteiros)
     Apenas fechamento: 12q (6F + 4M + 2D, ≥6 conceituais)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['7ef-l01-mod-11-12'] = {
    titulo: 'Divisão de números inteiros',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 11 e 12',
    moduloAnterior: null,
    fechamento: [
      {
        id: 'm11-fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 30,
        q: 'Qual operação é a <strong>operação inversa</strong> da divisão exata em ℤ?',
        svg: SVG_DIV_INVERSA,
        alts: ['Adição', 'Subtração', 'Multiplicação', 'Potenciação'],
        correta: 2,
        res: 'Dividir a por b é procurar o inteiro q tal que q × b = a.'
      },
      {
        id: 'm11-fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 30,
        q: 'Observe o quadro de sinais da divisão. Qual sinal completa corretamente a célula destacada com <strong>?</strong>?',
        svg: SVG_DIV_SINAIS,
        alts: ['(+)', '(−)', '0', 'Depende dos módulos'],
        correta: 0,
        res: 'Na divisão exata, sinais iguais sempre produzem quociente positivo: (−) ÷ (−) = (+).'
      },
      {
        id: 'm11-fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 30,
        q: 'Comparando os cartões <strong>A: 0 ÷ (−8)</strong> e <strong>B: (−8) ÷ 0</strong>, qual afirmação é verdadeira?',
        svg: SVG_DIV_ZERO,
        alts: [
          'Ambos resultam em 0.',
          'A vale 0 e B não existe (divisão por zero é impossível).',
          'A não existe e B vale 0.',
          'A vale −8 e B vale +8.'
        ],
        correta: 1,
        res: '0 ÷ (−8) = 0 pois 0 × (−8) = 0; já nenhum número vezes 0 resulta em −8.'
      },
      {
        id: 'm11-fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 30,
        q: 'Qual é o quociente de <strong>(−48) ÷ (+6)</strong>?',
        alts: ['+8', '−42', '−8', '+6'],
        correta: 2,
        res: 'Sinais diferentes dão resultado negativo e 48 ÷ 6 = 8, logo −8.'
      },
      {
        id: 'm11-fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 30,
        q: 'Calcule o valor de <strong>(−63) ÷ (−9)</strong>:',
        alts: ['−7', '+7', '+9', '−9'],
        correta: 1,
        res: 'Sinais iguais resultam em positivo e 63 ÷ 9 = 7, portanto +7.'
      },
      {
        id: 'm11-fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 30,
        q: 'Ao dividir qualquer número inteiro não nulo por <strong>−1</strong>, o que acontece com esse número?',
        alts: [
          'Ele permanece exatamente igual.',
          'Ele se transforma em 0.',
          'Ele é multiplicado por 2.',
          'Ele se transforma no seu oposto (troca de sinal).'
        ],
        correta: 3,
        res: 'Dividir por −1 mantém o módulo e inverte o sinal, gerando o oposto do número.'
      },
      {
        id: 'm11-fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 60,
        q: 'O quociente <strong>(+7) ÷ (+2)</strong> é um número inteiro?',
        alts: [
          'Sim, pois os dois números são positivos.',
          'Sim, e vale +3.',
          'Não, pois 7 não é múltiplo de 2 (o quociente exato não pertence a ℤ).',
          'Não, pois só números negativos podem ser divididos.'
        ],
        correta: 2,
        res: 'A divisão não é fechada em ℤ: 7 ÷ 2 = 3,5, que não é um número inteiro.'
      },
      {
        id: 'm11-fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 60,
        q: 'A divisão entre números inteiros é <strong>comutativa</strong> (isto é, <em>a ÷ b = b ÷ a</em> sempre)?',
        alts: [
          'Sim, sempre que a e b forem positivos.',
          'Sim, vale para todo inteiro diferente de zero.',
          'Só é comutativa quando o dividendo é zero.',
          'Não; por exemplo, (−12) ÷ (+3) = −4, mas (+3) ÷ (−12) nem é inteiro.'
        ],
        correta: 3,
        res: 'Trocar dividendo e divisor altera o resultado, portanto a divisão não é comutativa.'
      },
      {
        id: 'm11-fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 60,
        q: 'Em uma câmara fria, a temperatura caiu <strong>24 °C</strong> de maneira uniforme durante <strong>6 horas</strong>. Qual foi a variação média por hora?',
        alts: ['+4 °C por hora', '−18 °C por hora', '+6 °C por hora', '−4 °C por hora'],
        correta: 3,
        res: 'Uma queda de 24 °C equivale a −24; dividindo por +6 horas: (−24) ÷ (+6) = −4 °C/h.'
      },
      {
        id: 'm11-fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 60,
        q: 'Sabendo que <strong>x ÷ (−5) = +14</strong>, qual é o valor do inteiro <strong>x</strong>?',
        alts: ['−70', '+70', '−19', '+9'],
        correta: 0,
        res: 'Pela operação inversa: x = (+14) × (−5) = −70.'
      },
      {
        id: 'm11-fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 90,
        q: 'Se <strong>a</strong> e <strong>b</strong> são inteiros não nulos e <strong>a ÷ b &lt; 0</strong>, o que podemos garantir sobre o produto <strong>a × b</strong>?',
        alts: [
          'a × b também é negativo (a e b têm sinais contrários).',
          'a × b é positivo.',
          'a × b é igual a zero.',
          'Nada se pode concluir sem saber os valores.'
        ],
        correta: 0,
        res: 'Quociente negativo indica sinais diferentes entre a e b, o que também torna o produto negativo.'
      },
      {
        id: 'm11-fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12',
        tempo: 90,
        q: 'Calcule o valor da expressão sequencial <strong>[(−120) ÷ (+4)] ÷ (−5)</strong>:',
        alts: ['−6', '+6', '−15', '+150'],
        correta: 1,
        res: 'Primeiro (−120) ÷ (+4) = −30; depois (−30) ÷ (−5) = +6.'
      }
    ]
  };

  /* =========================================================================
     2. MÓDULOS 13–14 (CONT — Cap. 3: Potenciação de números inteiros)
     Revisa Mód. 11–12: Divisão
     ========================================================================= */
  window.CMAT_ARENA_BANCO['7ef-l01-mod-13-14'] = {
    titulo: 'Potenciação de números inteiros',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 13 e 14',
    moduloAnterior: 'Módulos 11 e 12',

    revisaoSlide: {
      kicker: 'Revisão • Módulos 11 e 12',
      titulo: 'Divisão de números inteiros',
      mapaSvg: mapaBase(
        'Mapa mental de divisão de números inteiros',
        'Divisão em ℤ',
        'a ÷ b = q',
        'MÓD. 11 E 12',
        [
          {
            cor: '#2563eb', bg: '#eff6ff', borda: '#93c5fd',
            titulo: '1. Operação inversa',
            l1: 'a ÷ b = q  ⇔  q × b = a',
            l2: 'Ex.: (−36) ÷ (+9) = −4',
            l3: 'pois (−4) × (+9) = −36'
          },
          {
            cor: '#7c3aed', bg: '#f5f3ff', borda: '#c4b5fd',
            titulo: '2. Regra de sinais',
            l1: 'Sinais iguais → positivo (+)',
            l2: 'Sinais diferentes → negativo (−)',
            l3: '(+)÷(+) = +   |   (−)÷(−) = +'
          },
          {
            cor: '#dc2626', bg: '#fef2f2', borda: '#fca5a5',
            titulo: '3. O papel do zero',
            l1: '0 ÷ a = 0  (se a ≠ 0)',
            l2: 'a ÷ 0 → IMPOSSÍVEL',
            l3: 'Nunca divida por zero!'
          },
          {
            cor: '#0d9488', bg: '#f0fdfa', borda: '#5eead4',
            titulo: '4. Limites em ℤ',
            l1: 'Não é comutativa: a÷b ≠ b÷a',
            l2: 'Nem sempre é exata em ℤ',
            l3: 'Ex.: 7 ÷ 2 não é inteiro'
          }
        ]
      ),
      pontos: [
        '<strong>Sinais na divisão:</strong> sinais iguais dão resultado <strong>positivo</strong>; sinais contrários dão resultado <strong>negativo</strong>.',
        '<strong>Zero no dividendo vs divisor:</strong> <code>0 ÷ (−5) = 0</code> existe, mas <code>(−5) ÷ 0</code> é <strong>impossível</strong>.',
        '<strong>Conferência rápida:</strong> multiplique o quociente pelo divisor — o resultado precisa voltar ao dividendo.'
      ]
    },

    abertura: [
      {
        id: 'm13-ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12',
        tempo: 30,
        q: 'Na divisão de dois números inteiros de <strong>mesmo sinal</strong> (ambos positivos ou ambos negativos), o quociente é:',
        alts: ['Sempre positivo', 'Sempre negativo', 'Sempre zero', 'Sempre igual a −1'],
        correta: 0,
        res: 'Tanto (+) ÷ (+) quanto (−) ÷ (−) produzem quociente positivo.'
      },
      {
        id: 'm13-ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12',
        tempo: 30,
        q: 'Qual das expressões abaixo é <strong>impossível</strong> de calcular?',
        alts: ['(+12) ÷ 0', '(+12) ÷ (−1)', '0 ÷ (+12)', '0 ÷ (−3)'],
        correta: 0,
        res: 'Dividir por zero nunca tem resultado definido em nenhum conjunto numérico.'
      },
      {
        id: 'm13-ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12',
        tempo: 30,
        q: 'O resultado de <strong>(−45) ÷ (+5)</strong> é:',
        alts: ['+9', '−9', '−40', '+5'],
        correta: 1,
        res: 'Sinais contrários resultam em sinal negativo e 45 ÷ 5 = 9, logo −9.'
      },
      {
        id: 'm13-ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12',
        tempo: 30,
        q: 'Quando dividimos um número inteiro <strong>n</strong> (com n ≠ 0) por ele mesmo (<strong>n ÷ n</strong>), obtemos:',
        alts: ['−1', '0', 'n', '+1'],
        correta: 3,
        res: 'Todo número não nulo dividido por si mesmo resulta em +1, pois (+1) × n = n.'
      },
      {
        id: 'm13-ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12',
        tempo: 30,
        q: 'Qual é o valor de <strong>(−56) ÷ (−7)</strong>?',
        alts: ['−8', '+7', '+8', '−7'],
        correta: 2,
        res: 'Dois sinais negativos na divisão dão resultado positivo: 56 ÷ 7 = +8.'
      },
      {
        id: 'm13-ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12',
        tempo: 60,
        q: 'Por que a divisão <strong>0 ÷ (−10)</strong> é igual a 0?',
        alts: [
          'Porque todo número negativo dividido por zero dá zero.',
          'Porque o zero anula os parênteses.',
          'Porque (−10) + 10 = 0.',
          'Porque 0 × (−10) = 0, satisfazendo a operação inversa.'
        ],
        correta: 3,
        res: 'A prova real confirma: o quociente 0 multiplicado pelo divisor −10 devolve o dividendo 0.'
      },
      {
        id: 'm13-ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 13–14',
        tempo: 60,
        q: 'Qual é o sinal do produto de <strong>três fatores negativos</strong> iguais, como <strong>(−2) × (−2) × (−2)</strong>?',
        alts: [
          'Positivo (+), pois há dois números pares.',
          'Zero.',
          'Negativo (−), pois (−)×(−) = (+) e (+)×(−) = (−).',
          'Depende da ordem dos fatores.'
        ],
        correta: 2,
        res: 'Os dois primeiros sinais negativos se anulam (+4), mas o terceiro torna o resultado negativo (−8).'
      },
      {
        id: 'm13-ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12',
        tempo: 60,
        q: 'Se um saldo bancário de <strong>−R$ 180</strong> for dividido igualmente em dívida entre <strong>3 sócios</strong>, qual é a cota de cada um?',
        alts: ['+R$ 60', '−R$ 60', '−R$ 177', '−R$ 540'],
        correta: 1,
        res: '(−180) ÷ (+3) = −60; cada sócio assume uma dívida de R$ 60.'
      }
    ],

    fechamento: [
      {
        id: 'm13-fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 30,
        q: 'Observe as expressões <strong>A: (−3)<sup>2</sup></strong> e <strong>B: −3<sup>2</sup></strong>. Quais são seus resultados, respectivamente?',
        svg: SVG_POT_PARENTESES,
        alts: ['+9 e +9', '−9 e −9', '+9 e −9', '−9 e +9'],
        correta: 2,
        res: 'Em (−3)² o sinal faz parte da base: (−3)·(−3) = +9; em −3² o sinal está fora: −(3·3) = −9.'
      },
      {
        id: 'm13-fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 30,
        q: 'Quando a base é um número inteiro <strong>negativo</strong> e o expoente é um número natural <strong>par</strong>, a potência é:',
        alts: ['Sempre positiva', 'Sempre negativa', 'Sempre zero', 'Igual à base'],
        correta: 0,
        res: 'Fatores negativos agrupados aos pares sempre geram produto positivo.'
      },
      {
        id: 'm13-fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 30,
        q: 'Qual é o valor de qualquer número inteiro <strong>não nulo</strong> elevado ao expoente <strong>0</strong>, como <strong>(−7)<sup>0</sup></strong>?',
        alts: ['+1', '0', '−1', '−7'],
        correta: 0,
        res: 'Para todo a ≠ 0, vale a⁰ = 1 — inclusive quando a base negativa está entre parênteses.'
      },
      {
        id: 'm13-fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 30,
        q: 'Complete o quadro: qual é o valor de <strong>(−2)<sup>5</sup></strong>?',
        svg: SVG_POT_SINAL,
        alts: ['+32', '−10', '−32', '+10'],
        correta: 2,
        res: 'Base negativa com expoente ímpar (5) mantém o sinal negativo e 2⁵ = 32, logo −32.'
      },
      {
        id: 'm13-fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 30,
        q: 'Qual é o valor de <strong>(−19)<sup>1</sup></strong>?',
        alts: ['+19', '+1', '−1', '−19'],
        correta: 3,
        res: 'Todo número elevado ao expoente 1 é igual a ele mesmo: (−19)¹ = −19.'
      },
      {
        id: 'm13-fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 30,
        q: 'Qual é o valor de <strong>(−1)<sup>2027</sup></strong>?',
        alts: ['−1', '+1', '−2027', '+2027'],
        correta: 0,
        res: 'Como 2027 é ímpar, (−1) elevado a 2027 permanece igual a −1.'
      },
      {
        id: 'm13-fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 60,
        q: 'Usando a propriedade do <strong>produto de potências de mesma base</strong>, como fica <strong>(−5)<sup>3</sup> × (−5)<sup>4</sup></strong> na forma de uma única potência?',
        alts: ['(−5)<sup>12</sup>', '(+25)<sup>7</sup>', '(−5)<sup>1</sup>', '(−5)<sup>7</sup>'],
        correta: 3,
        res: 'Na multiplicação de potências de mesma base, conserva-se a base e somam-se os expoentes: 3 + 4 = 7.'
      },
      {
        id: 'm13-fe-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 60,
        q: 'Qual é o valor de <strong>(−4)<sup>9</sup> ÷ (−4)<sup>7</sup></strong>?',
        alts: ['−16', '+16', '−8', '+8'],
        correta: 1,
        res: 'Conserva-se a base e subtraem-se os expoentes: (−4)⁹⁻⁷ = (−4)² = +16.'
      },
      {
        id: 'm13-fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 60,
        q: 'A potência de potência <strong>[(−2)<sup>3</sup>]<sup>2</sup></strong> equivale a:',
        alts: ['(−2)<sup>5</sup>', '(−2)<sup>6</sup>', '(−2)<sup>9</sup>', '−2<sup>5</sup>'],
        correta: 1,
        res: 'Na potência de potência, conserva-se a base e multiplicam-se os expoentes: 3 × 2 = 6.'
      },
      {
        id: 'm13-fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 60,
        q: 'Calcule o valor de <strong>−5<sup>0</sup> + (−5)<sup>0</sup></strong>:',
        alts: ['+2', '−2', '0', '−10'],
        correta: 2,
        res: '−5⁰ = −(5⁰) = −1 e (−5)⁰ = +1; somando: −1 + 1 = 0.'
      },
      {
        id: 'm13-fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 90,
        q: 'Um aluno afirmou que <strong>(−3)<sup>2</sup> + (−3)<sup>3</sup> = (−3)<sup>5</sup></strong>. Essa afirmação está correta?',
        alts: [
          'Sim, pois as bases são iguais.',
          'Não; a regra de somar expoentes vale na multiplicação, nunca na soma de potências.',
          'Sim, pois 2 + 3 = 5.',
          'Não, o certo seria multiplicar os expoentes.'
        ],
        correta: 1,
        res: 'Conferindo: (−3)² + (−3)³ = 9 + (−27) = −18, que é diferente de (−3)⁵ = −243.'
      },
      {
        id: 'm13-fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–14',
        tempo: 90,
        q: 'Simplifique a expressão <strong>[(−3)<sup>2</sup>]<sup>3</sup> × (−3)<sup>4</sup> ÷ (−3)<sup>8</sup></strong> e calcule seu valor:',
        alts: ['−9', '+6', '−3', '+9'],
        correta: 3,
        res: '[(−3)²]³ = (−3)⁶; (−3)⁶ × (−3)⁴ = (−3)¹⁰; (−3)¹⁰ ÷ (−3)⁸ = (−3)² = +9.'
      }
    ]
  };

  /* =========================================================================
     3. MÓDULO 15 (CONT — Cap. 3: Raiz quadrada de um número inteiro)
     Revisa Mód. 13–14: Potenciação
     ========================================================================= */
  window.CMAT_ARENA_BANCO['7ef-l01-mod-15'] = {
    titulo: 'Raiz quadrada de um número inteiro',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulo 15',
    moduloAnterior: 'Módulos 13 e 14',

    revisaoSlide: {
      kicker: 'Revisão • Módulos 13 e 14',
      titulo: 'Potenciação de números inteiros',
      mapaSvg: mapaBase(
        'Mapa mental de potenciação de números inteiros',
        'Potenciação em ℤ',
        'aⁿ = a·a·…·a',
        'MÓD. 13 E 14',
        [
          {
            cor: '#2563eb', bg: '#eff6ff', borda: '#93c5fd',
            titulo: '1. Base negativa',
            l1: 'Expoente PAR → positivo (+)',
            l2: 'Expoente ÍMPAR → negativo (−)',
            l3: '(−2)⁴ = +16  |  (−2)³ = −8'
          },
          {
            cor: '#dc2626', bg: '#fef2f2', borda: '#fca5a5',
            titulo: '2. Parênteses importam!',
            l1: '(−3)² = (−3)·(−3) = +9',
            l2: '−3² = −(3·3) = −9',
            l3: 'Sem ( ), o sinal fica fora!'
          },
          {
            cor: '#0d9488', bg: '#f0fdfa', borda: '#5eead4',
            titulo: '3. Expoentes 0 e 1',
            l1: 'a⁰ = 1  (para todo a ≠ 0)',
            l2: 'a¹ = a  (qualquer inteiro)',
            l3: '(−5)⁰ = 1  |  −5⁰ = −1'
          },
          {
            cor: '#7c3aed', bg: '#f5f3ff', borda: '#c4b5fd',
            titulo: '4. Propriedades',
            l1: 'Produto: soma expoentes (aᵐ⁺ⁿ)',
            l2: 'Divisão: subtrai (aᵐ⁻ⁿ)',
            l3: 'Pot. de pot.: multiplica (aᵐ·ⁿ)'
          }
        ]
      ),
      pontos: [
        '<strong>Regra dos sinais:</strong> base negativa com expoente <strong>par</strong> dá positivo; com expoente <strong>ímpar</strong> dá negativo.',
        '<strong>Atenção aos parênteses:</strong> <code>(−3)<sup>2</sup> = +9</code>, mas <code>−3<sup>2</sup> = −9</code>.',
        '<strong>Propriedades só valem em × e ÷:</strong> na soma ou subtração de potências, calcule cada uma antes.'
      ]
    },

    abertura: [
      {
        id: 'm15-ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 13–14',
        tempo: 30,
        q: 'Qual é o sinal de <strong>(−10)<sup>4</sup></strong> sem precisar fazer toda a conta?',
        alts: ['Positivo (+)', 'Negativo (−)', 'Zero', 'Indeterminado'],
        correta: 0,
        res: 'A base é negativa e está entre parênteses com expoente par (4), logo o resultado é positivo.'
      },
      {
        id: 'm15-ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 13–14',
        tempo: 30,
        q: 'As expressões <strong>(−5)<sup>2</sup></strong> e <strong>−5<sup>2</sup></strong> têm o mesmo valor?',
        alts: [
          'Sim, ambas valem +25.',
          'Sim, ambas valem −25.',
          'Não: (−5)<sup>2</sup> = +25 e −5<sup>2</sup> = −25.',
          'Não: (−5)<sup>2</sup> = −10 e −5<sup>2</sup> = +10.'
        ],
        correta: 2,
        res: 'Os parênteses incluem o sinal na base; sem eles, o sinal fica apenas na frente da potência.'
      },
      {
        id: 'm15-ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 13–14',
        tempo: 30,
        q: 'Qual é o valor de <strong>(−1)<sup>100</sup></strong>?',
        alts: ['−1', '+1', '+100', '−100'],
        correta: 1,
        res: 'Como 100 é um expoente par, (−1)¹⁰⁰ = +1.'
      },
      {
        id: 'm15-ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 13–14',
        tempo: 30,
        q: 'Todo número inteiro diferente de zero elevado ao expoente <strong>0</strong> resulta em:',
        alts: ['0', 'O próprio número', '−1', '+1'],
        correta: 3,
        res: 'Por definição das propriedades das potências, a⁰ = 1 para todo a ≠ 0.'
      },
      {
        id: 'm15-ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 13–14',
        tempo: 30,
        q: 'Qual é o resultado de <strong>(−3)<sup>3</sup></strong>?',
        alts: ['+9', '+27', '−9', '−27'],
        correta: 3,
        res: '(−3) × (−3) × (−3) = (+9) × (−3) = −27.'
      },
      {
        id: 'm15-ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 13–14',
        tempo: 60,
        q: 'Para simplificar <strong>7<sup>8</sup> ÷ 7<sup>5</sup></strong>, qual operação fazemos com os expoentes?',
        alts: [
          'Somamos: 8 + 5 = 13.',
          'Subtraímos: 8 − 5 = 3.',
          'Multiplicamos: 8 × 5 = 40.',
          'Dividimos: 8 ÷ 5.'
        ],
        correta: 1,
        res: 'Na divisão de potências de mesma base, conservamos a base e subtraímos os expoentes: 7³.'
      },
      {
        id: 'm15-ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 15',
        tempo: 60,
        q: 'Existe algum número inteiro cujo <strong>quadrado</strong> (elevado a 2) seja um número <strong>negativo</strong>?',
        alts: [
          'Sim, por exemplo (−2)<sup>2</sup> = −4.',
          'Sim, todo número negativo ao quadrado fica negativo.',
          'Não, porque (+)<sup>2</sup> ≥ 0 e (−)<sup>2</sup> > 0 em ℤ.',
          'Só existe se o número for ímpar.'
        ],
        correta: 2,
        res: 'O quadrado de qualquer inteiro é positivo ou zero; nunca resulta em número negativo.'
      },
      {
        id: 'm15-ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 13–14',
        tempo: 60,
        q: 'Simplifique <strong>(−2)<sup>2</sup> × (−2)<sup>3</sup></strong> na forma de uma única potência e calcule seu valor:',
        alts: ['(−2)<sup>5</sup> = −32', '(−2)<sup>6</sup> = +64', '(−2)<sup>5</sup> = +32', '(+4)<sup>5</sup> = +1024'],
        correta: 0,
        res: 'Somando os expoentes: (−2)²⁺³ = (−2)⁵ = −32.'
      }
    ],

    fechamento: [
      {
        id: 'm15-fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 30,
        q: 'Na grade quadrada ao lado há <strong>36 quadradinhos</strong>. O lado desse quadrado corresponde a <strong>√36</strong>, que vale:',
        svg: SVG_RAIZ_GRADE,
        alts: ['18', '6', '9', '12'],
        correta: 1,
        res: 'Como 6² = 6 × 6 = 36, o lado do quadrado (√36) mede 6.'
      },
      {
        id: 'm15-fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 30,
        q: 'Analise os itens <strong>I: −√25</strong> e <strong>II: √(−25)</strong> no conjunto dos números inteiros (ℤ):',
        svg: SVG_RAIZ_NEGATIVA,
        alts: [
          'Ambos valem −5.',
          'I vale −5 e II vale +5.',
          'I vale −5 e II não existe em ℤ.',
          'I não existe em ℤ e II vale −5.'
        ],
        correta: 2,
        res: 'Em −√25 calculamos √25 = 5 e aplicamos o sinal (−5). Já √(−25) não existe em ℤ.'
      },
      {
        id: 'm15-fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 30,
        q: 'O que é um número <strong>quadrado perfeito</strong>?',
        alts: [
          'Um número inteiro que possui raiz quadrada exata (quadrado de um inteiro).',
          'Qualquer número par.',
          'Um número que termina sempre em 4.',
          'Apenas os números primos maiores que 2.'
        ],
        correta: 0,
        res: 'Exemplos: 0, 1, 4, 9, 16, 25, 36… pois são quadrados exatos de números inteiros.'
      },
      {
        id: 'm15-fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 30,
        q: 'Qual é o valor exato de <strong>√81</strong>?',
        alts: ['9', '8', '40', '−9'],
        correta: 0,
        res: 'A raiz quadrada principal de 81 é o inteiro não negativo 9, pois 9² = 81.'
      },
      {
        id: 'm15-fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 30,
        q: 'Qual dos números abaixo é um <strong>quadrado perfeito</strong>?',
        alts: ['18', '50', '72', '100'],
        correta: 3,
        res: '100 = 10², logo √100 = 10 é exata; 18, 50 e 72 não possuem raiz inteira.'
      },
      {
        id: 'm15-fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 30,
        q: 'Por que <strong>√(−49)</strong> não existe no conjunto dos números inteiros?',
        alts: [
          'Porque 49 é número ímpar.',
          'Porque a raiz de 49 é maior que 10.',
          'Porque o radical não aceita múltiplos de 7.',
          'Porque nenhum inteiro elevado ao quadrado resulta em −49.'
        ],
        correta: 3,
        res: 'Tanto (+7)² = +49 quanto (−7)² = +49; nenhum inteiro ao quadrado dá −49.'
      },
      {
        id: 'm15-fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 60,
        q: 'O número <strong>√50</strong> é um número inteiro exato? Entre quais inteiros consecutivos ele está?',
        alts: [
          'Sim, vale exatamente 25.',
          'Não; como 49 &lt; 50 &lt; 64, está entre 7 e 8.',
          'Não; está entre 6 e 7.',
          'Não; está entre 8 e 9.'
        ],
        correta: 1,
        res: 'Como 7² = 49 e 8² = 64, √50 fica logo acima de 7, entre 7 e 8.'
      },
      {
        id: 'm15-fe-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 60,
        q: 'Calcule o valor de <strong>√144 − √64</strong>:',
        alts: ['4', '8', '√80', '20'],
        correta: 0,
        res: '√144 = 12 e √64 = 8; logo 12 − 8 = 4 (nunca subtraia os radicandos!).'
      },
      {
        id: 'm15-fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 60,
        q: 'Qual é o valor de <strong>−√121 + √0</strong>?',
        alts: ['+11', '−12', '−11', '0'],
        correta: 2,
        res: '√121 = 11, portanto −√121 = −11; e √0 = 0, resultando em −11 + 0 = −11.'
      },
      {
        id: 'm15-fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 60,
        q: 'Sobre a igualdade <strong>√(9 + 16) = √9 + √16</strong>, o que podemos afirmar?',
        alts: [
          'É verdadeira: ambas valem 7.',
          'É verdadeira: ambas valem 5.',
          'É falsa: o lado esquerdo vale 5 e o direito vale 7.',
          'É falsa: nenhuma das raízes é exata.'
        ],
        correta: 2,
        res: '√(9+16) = √25 = 5, enquanto √9 + √16 = 3 + 4 = 7; não se distribui a raiz na soma.'
      },
      {
        id: 'm15-fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 90,
        q: 'Qual é o valor de <strong>√((−6)<sup>2</sup>)</strong> em ℤ?',
        alts: ['−6', 'Não existe em ℤ', '−36', '+6'],
        correta: 3,
        res: 'Primeiro resolvemos o radicando: (−6)² = +36; depois √36 = +6 (raiz principal).'
      },
      {
        id: 'm15-fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 15',
        tempo: 90,
        q: 'Quantos números <strong>quadrados perfeitos</strong> existem entre <strong>10 e 100</strong> (sem incluir o 10 e o 100)?',
        alts: ['5 números', '6 números', '7 números', '8 números'],
        correta: 1,
        res: 'São eles: 16 (4²), 25 (5²), 36 (6²), 49 (7²), 64 (8²) e 81 (9²) — ao todo 6 números.'
      }
    ]
  };

  /* =========================================================================
     4. MÓDULOS 16–17 (OPENER — Cap. 4: Expressões numéricas em ℤ)
     Apenas fechamento: 12q (6F + 4M + 2D, ≥6 conceituais)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['7ef-l01-mod-16-17'] = {
    titulo: 'Expressões numéricas em ℤ',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 16 e 17',
    moduloAnterior: null,
    fechamento: [
      {
        id: 'm16-fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 30,
        q: 'De acordo com o diagrama, qual grupo de operações deve ser resolvido <strong>primeiro</strong> em uma expressão numérica sem parênteses?',
        svg: SVG_HIERARQUIA,
        alts: [
          'Adições e subtrações',
          'Multiplicações e divisões',
          'Potenciações e radiciações',
          'Sempre o que estiver mais à direita'
        ],
        correta: 2,
        res: 'Na hierarquia das operações: 1º potências e raízes, 2º multiplicações e divisões, 3º adições e subtrações.'
      },
      {
        id: 'm16-fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 30,
        q: 'Quando uma expressão traz parênteses, colchetes e chaves, qual é a <strong>ordem correta</strong> para eliminá-los?',
        alts: [
          'Qualquer ordem dá o mesmo resultado',
          '{ } → [ ] → ( )',
          '[ ] → ( ) → { }',
          '( ) → [ ] → { }'
        ],
        correta: 3,
        res: 'Resolvemos sempre de dentro para fora: primeiro parênteses ( ), depois colchetes [ ], por fim chaves { }.'
      },
      {
        id: 'm16-fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 30,
        q: 'Na expressão <strong>24 ÷ (−4) × 2</strong>, qual operação deve ser realizada <strong>primeiro</strong>?',
        svg: SVG_EXPR_LINHA,
        alts: [
          '(−4) × 2, pois multiplicação sempre vence divisão.',
          '24 ÷ (−4), pois em mesma prioridade resolvemos da esquerda para a direita.',
          '24 × 2, por ser mais fácil.',
          'Tanto faz a ordem.'
        ],
        correta: 1,
        res: 'Divisão e multiplicação têm a mesma prioridade; resolvendo da esquerda para a direita: (−6) × 2 = −12.'
      },
      {
        id: 'm16-fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 30,
        q: 'Qual é o valor de <strong>10 − 3 × 4</strong>?',
        alts: ['+28', '−22', '+2', '−2'],
        correta: 3,
        res: 'Primeiro multiplicamos 3 × 4 = 12; depois 10 − 12 = −2.'
      },
      {
        id: 'm16-fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 30,
        q: 'Calcule <strong>(−2)<sup>3</sup> + 10</strong>:',
        alts: ['+2', '+18', '−2', '+4'],
        correta: 0,
        res: 'Primeiro a potência: (−2)³ = −8; depois a soma: −8 + 10 = +2.'
      },
      {
        id: 'm16-fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 30,
        q: 'Qual efeito um sinal <strong>− (menos)</strong> antes de parênteses provoca nos termos de dentro, como em <strong>−(−5 + 3)</strong>?',
        alts: [
          'Mantém todos os sinais iguais.',
          'Apaga os termos negativos.',
          'Multiplica todos os termos por 2.',
          'Inverte o sinal de cada termo ao eliminar os parênteses (ou do resultado interno).'
        ],
        correta: 3,
        res: '−(−5 + 3) = −(−2) = +2; ou invertendo cada sinal: +5 − 3 = +2.'
      },
      {
        id: 'm16-fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 60,
        q: 'Calcule o valor de <strong>18 ÷ (−3) + (−2)<sup>2</sup> × 5</strong>:',
        alts: ['−26', '+14', '−10', '+26'],
        correta: 1,
        res: '18÷(−3) = −6 e (−2)²×5 = 4×5 = 20; somando: −6 + 20 = +14.'
      },
      {
        id: 'm16-fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 60,
        q: 'Em qual das expressões abaixo os parênteses são <strong>indispensáveis</strong> para que o resultado seja <strong>+16</strong>?',
        alts: [
          '(5 + 3) × 2',
          '(5 × 3) + 1',
          '20 − (4)',
          '(2<sup>3</sup>) × 2'
        ],
        correta: 0,
        res: 'Sem parênteses, 5 + 3 × 2 daria 11; com parênteses, (5 + 3) × 2 = 8 × 2 = 16.'
      },
      {
        id: 'm16-fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 60,
        q: 'Resolva de dentro para fora: <strong>−[12 − (4 − 9)]</strong>:',
        alts: ['−7', '+17', '−17', '+7'],
        correta: 2,
        res: '4 − 9 = −5; 12 − (−5) = 17; com o sinal negativo fora: −[17] = −17.'
      },
      {
        id: 'm16-fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 60,
        q: 'Um estudante resolveu <strong>20 − 8 + 5</strong> fazendo primeiro 8 + 5 = 13 e depois 20 − 13 = 7. Ele acertou?',
        alts: [
          'Sim, pois adição sempre vem antes da subtração.',
          'Sim, pois 7 é um número inteiro positivo.',
          'Não; em + e − resolvemos da esquerda para a direita: (20 − 8) + 5 = 17.',
          'Não, o resultado correto é −3.'
        ],
        correta: 2,
        res: 'Subtração e adição têm a mesma prioridade: 20 − 8 = 12 e 12 + 5 = 17.'
      },
      {
        id: 'm16-fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 90,
        q: 'Calcule com atenção: <strong>{−2 × [√49 − (3<sup>2</sup> − 5)] + (−4)<sup>0</sup>}</strong>:',
        alts: ['−5', '+7', '−7', '+5'],
        correta: 0,
        res: '(3²−5) = 4; [√49−4] = 7−4 = 3; −2×3 = −6; (−4)⁰ = +1; final: −6 + 1 = −5.'
      },
      {
        id: 'm16-fe-12',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16–17',
        tempo: 90,
        q: 'Qual expressão numérica representa corretamente: <em>“o triplo da diferença entre −4 e −10, somado ao quadrado de −2”</em>?',
        alts: [
          '3 × (−4) − (−10) + (−2)<sup>2</sup>',
          '3 × [(−4) − (−10)] + (−2)<sup>2</sup>',
          '3 × [(−4) − (−10)] − 2<sup>2</sup>',
          '(−4 − 10) × 3 + (−2)<sup>2</sup>'
        ],
        correta: 1,
        res: 'A diferença (−4) − (−10) precisa ficar entre colchetes para ser multiplicada por 3; depois soma-se (−2)².'
      }
    ]
  };

  /* =========================================================================
     5. MÓDULOS 18–19 (CONT — Cap. 4: Múltiplos e divisores)
     Revisa Mód. 16–17: Expressões numéricas
     ========================================================================= */
  window.CMAT_ARENA_BANCO['7ef-l01-mod-18-19'] = {
    titulo: 'Múltiplos e divisores',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 18 e 19',
    moduloAnterior: 'Módulos 16 e 17',

    revisaoSlide: {
      kicker: 'Revisão • Módulos 16 e 17',
      titulo: 'Expressões numéricas em ℤ',
      mapaSvg: mapaBase(
        'Mapa mental de expressões numéricas em ℤ',
        'Expressões em ℤ',
        'Ordem & Sinais',
        'MÓD. 16 E 17',
        [
          {
            cor: '#7c3aed', bg: '#f5f3ff', borda: '#c4b5fd',
            titulo: '1. Prioridade das operações',
            l1: '1º Potências e raízes',
            l2: '2º Multiplicação e divisão',
            l3: '3º Adição e subtração'
          },
          {
            cor: '#2563eb', bg: '#eff6ff', borda: '#93c5fd',
            titulo: '2. Sinais de associação',
            l1: 'Resolva de dentro para fora:',
            l2: '1º ( )  →  2º [ ]  →  3º { }',
            l3: 'Mantenha cada linha organizada'
          },
          {
            cor: '#0d9488', bg: '#f0fdfa', borda: '#5eead4',
            titulo: '3. Mesma prioridade',
            l1: 'Em × e ÷: esquerda → direita',
            l2: 'Em + e −: esquerda → direita',
            l3: 'Ex.: 24÷4×2 = 6×2 = 12'
          },
          {
            cor: '#dc2626', bg: '#fef2f2', borda: '#fca5a5',
            titulo: '4. Sinal antes do bloco',
            l1: '+(a − b) mantém os sinais',
            l2: '−(a − b) inverte os sinais',
            l3: 'Ex.: −(−5 + 3) = +5 − 3 = +2'
          }
        ]
      ),
      pontos: [
        '<strong>Sequência das operações:</strong> potências e raízes → <code>×</code> e <code>÷</code> → <code>+</code> e <code>−</code>.',
        '<strong>Associação de dentro para fora:</strong> elimine primeiro <code>( )</code>, depois <code>[ ]</code> e por último <code>{ }</code>.',
        '<strong>Empate de prioridade:</strong> resolva sempre da <strong>esquerda para a direita</strong> — nunca pule uma subtração ou divisão!'
      ]
    },

    abertura: [
      {
        id: 'm18-ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16–17',
        tempo: 30,
        q: 'Qual é a primeira etapa ao resolver <strong>4 + 5 × 2<sup>3</sup></strong>?',
        alts: ['4 + 5', '5 × 2', '2<sup>3</sup>', '4 × 2'],
        correta: 2,
        res: 'Potenciações têm prioridade máxima; calculamos primeiro 2³ = 8.'
      },
      {
        id: 'm18-ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16–17',
        tempo: 30,
        q: 'Em uma expressão com <code>( )</code>, <code>[ ]</code> e <code>{ }</code>, qual sinal de associação é eliminado por <strong>último</strong>?',
        alts: ['Parênteses ( )', 'Colchetes [ ]', 'Tanto faz', 'Chaves { }'],
        correta: 3,
        res: 'Eliminamos de dentro para fora: ( ), depois [ ] e por último { }.'
      },
      {
        id: 'm18-ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16–17',
        tempo: 30,
        q: 'Quando aparecem apenas <strong>adição e subtração</strong> em sequência, como devemos resolver?',
        alts: [
          'Da esquerda para a direita.',
          'Da direita para a esquerda.',
          'Sempre todas as adições primeiro.',
          'Sempre começando pelo maior número.'
        ],
        correta: 0,
        res: 'Adição e subtração têm a mesma prioridade: resolvemos da esquerda para a direita.'
      },
      {
        id: 'm18-ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16–17',
        tempo: 30,
        q: 'Qual é o resultado de <strong>15 − 12 ÷ 3</strong>?',
        alts: ['11', '1', '−1', '9'],
        correta: 0,
        res: 'Primeiro a divisão: 12 ÷ 3 = 4; depois a subtração: 15 − 4 = 11.'
      },
      {
        id: 'm18-ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16–17',
        tempo: 30,
        q: 'Elimine os parênteses e calcule: <strong>8 − (−3 + 7)</strong>:',
        alts: ['+12', '+18', '−2', '+4'],
        correta: 3,
        res: '−3 + 7 = +4; logo 8 − (+4) = 4.'
      },
      {
        id: 'm18-ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 18–19',
        tempo: 60,
        q: 'A divisão <strong>36 ÷ 9</strong> tem resto <strong>0</strong>. O que isso significa sobre 36 e 9?',
        alts: [
          '36 é divisor de 9.',
          '36 é múltiplo de 9, e 9 é divisor de 36.',
          '9 e 36 não têm relação.',
          'O resto seria 1 se trocássemos o sinal.'
        ],
        correta: 1,
        res: 'Resto zero significa que 36 = 9 × 4: 36 é múltiplo de 9 e 9 é divisor de 36.'
      },
      {
        id: 'm18-ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16–17',
        tempo: 60,
        q: 'Em <strong>−[−(−6)]</strong>, qual é o resultado final?',
        alts: ['+6', '0', '−6', '−18'],
        correta: 2,
        res: 'Três inversões de sinal: −(−6) = +6; depois −[+6] = −6.'
      },
      {
        id: 'm18-ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16–17',
        tempo: 60,
        q: 'Qual é o valor de <strong>30 ÷ 6 × (−5)</strong>?',
        alts: ['−1', '−25', '+25', '−30'],
        correta: 1,
        res: 'Da esquerda para a direita: 30 ÷ 6 = 5; depois 5 × (−5) = −25.'
      }
    ],

    fechamento: [
      {
        id: 'm18-fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 30,
        q: 'Analisando os pares de divisores de <strong>24</strong> na figura, qual afirmação é verdadeira?',
        svg: SVG_DIVISORES_24,
        alts: [
          'O conjunto D(24) é infinito.',
          'O número 24 tem exatamente 8 divisores naturais.',
          'O número 5 é divisor de 24.',
          'O zero é um dos divisores de 24.'
        ],
        correta: 1,
        res: 'Os divisores naturais de 24 são {1, 2, 3, 4, 6, 8, 12, 24} — exatamente 8 divisores.'
      },
      {
        id: 'm18-fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 30,
        q: 'O conjunto dos <strong>múltiplos naturais</strong> de 5, <code>M(5) = {0, 5, 10, 15, …}</code>, é:',
        alts: ['Finito e começa em 5.', 'Infinito e inclui o 0.', 'Finito e termina em 100.', 'Infinito e não inclui o 0.'],
        correta: 1,
        res: 'Zero é múltiplo de todo número (5 × 0 = 0), e existem infinitos múltiplos.'
      },
      {
        id: 'm18-fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 30,
        q: 'Qual é o critério correto para saber se um número natural é <strong>divisível por 3</strong>?',
        alts: [
          'Terminar em 3, 6 ou 9.',
          'Ser um número ímpar.',
          'A soma de seus algarismos ser divisível por 3.',
          'Terminar em 0 ou 5.'
        ],
        correta: 2,
        res: 'Um número é divisível por 3 quando a soma de todos os seus algarismos é múltiplo de 3.'
      },
      {
        id: 'm18-fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 30,
        q: 'Para ser <strong>divisível por 6</strong>, um número precisa ser divisível simultaneamente por:',
        alts: ['2 e 3', '2 e 4', '3 e 5', '3 e 9'],
        correta: 0,
        res: 'Um número é múltiplo de 6 quando é par (divisível por 2) e divisível por 3.'
      },
      {
        id: 'm18-fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 30,
        q: 'Qual dos números abaixo é divisível por <strong>2 e por 5 ao mesmo tempo</strong>?',
        alts: ['125', '232', '480', '315'],
        correta: 2,
        res: 'Ser divisível por 2 e por 5 equivale a ser divisível por 10 (terminar em 0): 480.'
      },
      {
        id: 'm18-fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 30,
        q: 'Qual das listas apresenta <strong>todos</strong> os divisores naturais de <strong>12</strong>?',
        alts: [
          '{0, 1, 2, 3, 4, 6, 12}',
          '{1, 2, 3, 4, 6, 12}',
          '{12, 24, 36, 48}',
          '{1, 2, 3, 6, 12}'
        ],
        correta: 1,
        res: '12 = 1×12 = 2×6 = 3×4; logo D(12) = {1, 2, 3, 4, 6, 12}. O zero nunca é divisor!'
      },
      {
        id: 'm18-fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 60,
        q: 'No número <strong>47?2</strong>, qual algarismo colocado no lugar de <strong>?</strong> torna o número <strong>divisível por 3</strong>?',
        svg: SVG_DIVISIB_3,
        alts: ['1', '3', '4', '2'],
        correta: 3,
        res: 'Soma conhecida: 4 + 7 + 2 = 13. Com 2, a soma vira 15, que é divisível por 3! (1→14, 3→16, 4→17).'
      },
      {
        id: 'm18-fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 60,
        q: 'Sobre o critério de divisibilidade por <strong>4</strong>, qual afirmação está correta?',
        alts: [
          'Basta os dois últimos algarismos formarem um número divisível por 4 (como 00, 12, 24…).',
          'Basta o último algarismo ser 4 ou 8.',
          'A soma dos algarismos deve ser 4.',
          'Basta o número ser par.'
        ],
        correta: 0,
        res: 'Como 100 é múltiplo de 4, apenas os dois últimos algarismos decidem a divisibilidade por 4.'
      },
      {
        id: 'm18-fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 60,
        q: '<em>“Todo número divisível por 9 também é divisível por 3.”</em> Essa afirmação é:',
        alts: [
          'Verdadeira, pois todo múltiplo de 9 também é múltiplo de 3.',
          'Falsa; um contraexemplo é 18.',
          'Falsa; só vale para números pares.',
          'Verdadeira apenas abaixo de 100.'
        ],
        correta: 0,
        res: 'Como 9 = 3 × 3, se a soma dos algarismos é múltipla de 9, automaticamente é múltipla de 3.'
      },
      {
        id: 'm18-fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 60,
        q: 'Quantos <strong>múltiplos de 6</strong> existem entre <strong>1 e 50</strong>?',
        alts: ['7', '9', '10', '8'],
        correta: 3,
        res: 'São: 6, 12, 18, 24, 30, 36, 42 e 48 — ao todo 8 múltiplos positivos até 50.'
      },
      {
        id: 'm18-fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 90,
        q: 'Qual é o <strong>maior</strong> algarismo que podemos colocar em <strong>528_</strong> para que o número de 4 algarismos seja divisível por <strong>6</strong>?',
        alts: ['9', '8', '6', '4'],
        correta: 2,
        res: 'Para ser divisível por 6, precisa ser par e ter soma múltipla de 3: 5+2+8 = 15; somando 6 dá 21 (par e ÷3). 8 dá soma 23.'
      },
      {
        id: 'm18-fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18–19',
        tempo: 90,
        q: 'Qual alternativa apresenta um número que é simultaneamente divisível por <strong>3, 4 e 5</strong>?',
        alts: ['150', '160', '220', '180'],
        correta: 3,
        res: '180: soma 1+8+0 = 9 (÷3), termina em 80 (÷4) e em 0 (÷5). Já 150 não divide por 4; 160 e 220 não dividem por 3.'
      }
    ]
  };

  /* =========================================================================
     6. MÓDULO 20 (CONT — Cap. 4: Números primos e decomposição)
     Revisa Mód. 18–19: Múltiplos e divisores
     ========================================================================= */
  window.CMAT_ARENA_BANCO['7ef-l01-mod-20'] = {
    titulo: 'Números primos e decomposição',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulo 20',
    moduloAnterior: 'Módulos 18 e 19',

    revisaoSlide: {
      kicker: 'Revisão • Módulos 18 e 19',
      titulo: 'Múltiplos e divisores',
      mapaSvg: mapaBase(
        'Mapa mental de múltiplos e divisores',
        'Múltiplos &',
        'Divisores',
        'MÓD. 18 E 19',
        [
          {
            cor: '#2563eb', bg: '#eff6ff', borda: '#93c5fd',
            titulo: '1. Múltiplos M(n)',
            l1: 'Obtidos multiplicando por 0, 1, 2…',
            l2: 'Conjunto INFINITO (inclui o 0)',
            l3: 'Ex.: M(6) = {0, 6, 12, 18, …}'
          },
          {
            cor: '#7c3aed', bg: '#f5f3ff', borda: '#c4b5fd',
            titulo: '2. Divisores D(n)',
            l1: 'Divisões exatas (resto = 0)',
            l2: 'Conjunto FINITO (0 nunca entra)',
            l3: 'Ex.: D(12) = {1, 2, 3, 4, 6, 12}'
          },
          {
            cor: '#0d9488', bg: '#f0fdfa', borda: '#5eead4',
            titulo: '3. Critérios por 2, 4, 5, 10',
            l1: '÷2: par  |  ÷5: termina em 0 ou 5',
            l2: '÷10: termina em 0',
            l3: '÷4: 2 últimos algarismos ÷ 4'
          },
          {
            cor: '#d97706', bg: '#fffbeb', borda: '#fcd34d',
            titulo: '4. Critérios por 3, 6 e 9',
            l1: '÷3 e ÷9: soma dos algarismos',
            l2: '÷6: divisível por 2 E por 3',
            l3: 'Todo ÷9 também é ÷3!'
          }
        ]
      ),
      pontos: [
        '<strong>Múltiplos × divisores:</strong> <code>M(n)</code> é infinito e começa no 0; <code>D(n)</code> é finito, começa no 1 e termina em <code>n</code>.',
        '<strong>Truque da soma:</strong> para testar <code>3</code> e <code>9</code>, basta somar os algarismos do número.',
        '<strong>Critérios combinados:</strong> divisível por <code>6</code> = por <code>2</code> e por <code>3</code>; por <code>10</code> = por <code>2</code> e por <code>5</code>.'
      ]
    },

    abertura: [
      {
        id: 'm20-ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 18–19',
        tempo: 30,
        q: 'Qual afirmação compara corretamente <strong>M(n)</strong> e <strong>D(n)</strong> (para n &gt; 0)?',
        alts: [
          'Ambos são finitos.',
          'M(n) é infinito e D(n) é finito.',
          'M(n) é finito e D(n) é infinito.',
          'Ambos incluem sempre o zero.'
        ],
        correta: 1,
        res: 'Um número natural positivo tem infinitos múltiplos, mas apenas uma quantidade finita de divisores.'
      },
      {
        id: 'm20-ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 18–19',
        tempo: 30,
        q: 'Qual número é <strong>divisor de todos</strong> os números naturais diferentes de zero?',
        alts: ['0', '1', '2', '10'],
        correta: 1,
        res: 'O 1 divide exatamente qualquer número natural (n ÷ 1 = n).'
      },
      {
        id: 'm20-ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 18–19',
        tempo: 30,
        q: 'Um número natural terminado em <strong>0 ou 5</strong> é sempre divisível por:',
        alts: ['2', '3', '5', '9'],
        correta: 2,
        res: 'Esse é o critério de divisibilidade por 5.'
      },
      {
        id: 'm20-ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 18–19',
        tempo: 30,
        q: 'O número <strong>126</strong> é divisível por <strong>9</strong>?',
        alts: [
          'Sim, porque 1 + 2 + 6 = 9 (múltiplo de 9).',
          'Não, porque termina em 6.',
          'Não, porque 126 é par.',
          'Sim, porque todo número terminado em 6 é ÷9.'
        ],
        correta: 0,
        res: 'A soma dos algarismos é 9, que é divisível por 9: 126 ÷ 9 = 14.'
      },
      {
        id: 'm20-ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 18–19',
        tempo: 30,
        q: 'Quantos divisores naturais tem o número <strong>7</strong>?',
        alts: ['1 divisor', '3 divisores', '7 divisores', '2 divisores (1 e 7)'],
        correta: 3,
        res: 'Apenas 1 e 7 dividem o 7 exatamente: D(7) = {1, 7}.'
      },
      {
        id: 'm20-ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 20',
        tempo: 60,
        q: 'Ao comparar <code>D(7) = {1, 7}</code> e <code>D(12) = {1, 2, 3, 4, 6, 12}</code>, o que chama atenção no número <strong>7</strong>?',
        alts: [
          'Ele tem exatamente dois divisores naturais distintos: 1 e ele mesmo.',
          'Ele não tem divisores.',
          'Todos os seus divisores são pares.',
          'Ele é múltiplo de 12.'
        ],
        correta: 0,
        res: 'Ter exatamente dois divisores naturais distintos (1 e ele mesmo) é a definição de número primo!'
      },
      {
        id: 'm20-ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 18–19',
        tempo: 60,
        q: 'Um número que é divisível por <strong>2 e por 3</strong> é obrigatoriamente divisível por:',
        alts: ['5', '12', '9', '6'],
        correta: 3,
        res: 'Todo número simultaneamente divisível por 2 e por 3 também é divisível por 6.'
      },
      {
        id: 'm20-ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 18–19',
        tempo: 60,
        q: 'Qual número abaixo é <strong>divisível por 3</strong>, mas <strong>NÃO é divisível por 2</strong>?',
        alts: ['24', '30', '45', '56'],
        correta: 2,
        res: '45 é ímpar (não ÷2) e 4 + 5 = 9 (÷3). Os demais são pares.'
      }
    ],

    fechamento: [
      {
        id: 'm20-fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 30,
        q: 'Qual afirmação sobre os números <strong>0 e 1</strong> é verdadeira?',
        alts: [
          'O 1 é primo e o 0 é composto.',
          'Tanto 0 quanto 1 são números primos.',
          'Nem 0 nem 1 são primos (e nem compostos).',
          'O 0 é o menor número primo.'
        ],
        correta: 2,
        res: 'Um primo precisa ter exatamente dois divisores distintos: o 1 tem apenas um e o 0 tem infinitos.'
      },
      {
        id: 'm20-fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 30,
        q: 'Observando o Crivo de Eratóstenes de 1 a 20, qual é o <strong>único número primo par</strong>?',
        svg: SVG_CRIVO_20,
        alts: ['0', '2', '4', '10'],
        correta: 1,
        res: 'Todos os outros números pares são divisíveis por 2 além de 1 e si mesmos, logo são compostos.'
      },
      {
        id: 'm20-fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 30,
        q: 'O que caracteriza um número natural <strong>composto</strong>?',
        alts: [
          'Possuir mais de dois divisores naturais distintos.',
          'Possuir exatamente dois divisores.',
          'Ser sempre um número par.',
          'Terminar em 1, 3, 7 ou 9.'
        ],
        correta: 0,
        res: 'Compostos têm 3 ou mais divisores naturais distintos (ex.: 4, 6, 8, 9, 10…).'
      },
      {
        id: 'm20-fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 30,
        q: 'Olhando as folhas coloridas da árvore de fatoração, como escrevemos <strong>60</strong> em fatores primos?',
        svg: SVG_ARVORE_60,
        alts: [
          '2<sup>2</sup> × 3 × 5',
          '6 × 10',
          '2 × 3<sup>2</sup> × 5',
          '2 × 3 × 5'
        ],
        correta: 0,
        res: 'As folhas primas são 2, 2, 3 e 5, logo 60 = 2² × 3 × 5.'
      },
      {
        id: 'm20-fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 30,
        q: 'Qual dos números abaixo é <strong>primo</strong>?',
        alts: ['9', '15', '21', '17'],
        correta: 3,
        res: 'D(17) = {1, 17}. Já 9 = 3², 15 = 3×5 e 21 = 3×7 são compostos.'
      },
      {
        id: 'm20-fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 30,
        q: '<em>“Todo número ímpar maior que 1 é primo.”</em> Essa frase é verdadeira?',
        alts: [
          'Sim, todos os ímpares só dividem por 1 e por eles mesmos.',
          'Não, pois nenhum número ímpar é primo.',
          'Sim, com exceção apenas do 15.',
          'Não; por exemplo, 9, 15 e 21 são ímpares e compostos.'
        ],
        correta: 3,
        res: 'Ímpar apenas garante que não divide por 2; 9 = 3×3 e 15 = 3×5 são exemplos de ímpares compostos.'
      },
      {
        id: 'm20-fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 60,
        q: 'De acordo com a decomposição vertical ao lado, qual é a fatoração prima de <strong>72</strong>?',
        svg: SVG_FATORACAO_72,
        alts: [
          '2<sup>2</sup> × 3<sup>3</sup>',
          '2<sup>3</sup> × 3<sup>2</sup>',
          '2<sup>3</sup> × 9',
          '8 × 3<sup>2</sup>'
        ],
        correta: 1,
        res: 'Contando os fatores à direita: três vezes o 2 e duas vezes o 3 → 72 = 2³ × 3².'
      },
      {
        id: 'm20-fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 60,
        q: 'Por que a escrita <strong>36 = 4 × 9</strong> <strong>NÃO</strong> é a decomposição em fatores primos de 36?',
        alts: [
          'Porque 4 × 9 não dá 36.',
          'Porque 4 e 9 não são números primos (são compostos).',
          'Porque falta o número 1 na multiplicação.',
          'Porque números pares não podem ser fatorados.'
        ],
        correta: 1,
        res: 'Na fatoração prima só entram fatores primos: 36 = 2² × 3².'
      },
      {
        id: 'm20-fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 60,
        q: 'Qual é o número cuja decomposição em fatores primos é <strong>2 × 3<sup>2</sup> × 7</strong>?',
        alts: ['42', '84', '126', '63'],
        correta: 2,
        res: '3² = 9; multiplicando: 2 × 9 × 7 = 18 × 7 = 126.'
      },
      {
        id: 'm20-fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 60,
        q: 'No Crivo de Eratóstenes, por que o número <strong>2</strong> é mantido e os demais múltiplos de 2 são riscados?',
        alts: [
          'Porque todo múltiplo de 2 maior que 2 tem pelo menos três divisores (1, 2 e ele mesmo).',
          'Porque o 2 é menor que 10.',
          'Porque múltiplos de 2 não têm divisores.',
          'Para facilitar a soma dos demais números.'
        ],
        correta: 0,
        res: 'Todo múltiplo de 2 acima do próprio 2 já é composto por ser divisível por 2.'
      },
      {
        id: 'm20-fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 90,
        q: 'Qual é a decomposição em fatores primos do número <strong>360</strong>?',
        alts: [
          '2<sup>2</sup> × 3<sup>2</sup> × 5',
          '2<sup>3</sup> × 3 × 5<sup>2</sup>',
          '2<sup>3</sup> × 3<sup>2</sup> × 5',
          '2<sup>4</sup> × 3<sup>2</sup> × 5'
        ],
        correta: 2,
        res: '360 = 8 × 9 × 5 = 2³ × 3² × 5.'
      },
      {
        id: 'm20-fe-12',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20',
        tempo: 90,
        q: 'O número <strong>2<sup>3</sup> × 3<sup>2</sup> × 5</strong> é um <strong>quadrado perfeito</strong>?',
        alts: [
          'Sim, pois só tem fatores primos.',
          'Sim, pois 2, 3 e 5 somam 10.',
          'Não, porque números com fator 5 nunca são quadrados perfeitos.',
          'Não, pois os expoentes de 2 e 5 são ímpares (precisariam ser todos pares).'
        ],
        correta: 3,
        res: 'Num quadrado perfeito, todo fator primo aparece com expoente par na decomposição.'
      }
    ]
  };
})();
