/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (7º Ano • Coleção Infinito 2027)
   Livro 1 • O ser humano e o mundo • Matemática • Capítulos 1 e 2
   Módulos incluídos: 1–2, 5, 6–7, 8–9 e 10 (Módulos 3–4 em arena-questoes-7ano.js)
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('livro_aplicacao'|'revisao_anterior'|'autoral_piloto'),
              origemLabel, tempo (30|60|90), q, svg (opcional), alts[4], correta, res
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var WM_Q = '<text x="412" y="138" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';
  var WM_MAPA = '<text x="846" y="268" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';

  // =========================================================================
  // FIGURAS SVG INLINE — MÓDULOS 1 E 2 (Conjunto dos números inteiros)
  // =========================================================================
  var SVG_M12_ALTITUDE =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Escala vertical com nível do mar em 0 m, balão em +30 m e submarino em −20 m">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      // Céu e mar
      '<rect x="16" y="14" width="388" height="64" rx="6" fill="#eff6ff"/>' +
      '<rect x="16" y="78" width="388" height="48" rx="6" fill="#dbeafe"/>' +
      // Eixo vertical
      '<line x1="210" y1="18" x2="210" y2="124" stroke="#0f172a" stroke-width="2.2"/>' +
      // Nível do mar
      '<line x1="24" y1="78" x2="396" y2="78" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="6 4"/>' +
      '<text x="34" y="73" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">Nível do mar (0 m)</text>' +
      // Balão (+30 m)
      '<circle cx="210" cy="34" r="5.5" fill="#ea580c" stroke="#fff" stroke-width="1.8"/>' +
      '<line x1="216" y1="34" x2="254" y2="34" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="3 2"/>' +
      '<rect x="254" y="20" width="122" height="28" rx="7" fill="#fff7ed" stroke="#fdba74" stroke-width="1.5"/>' +
      '<text x="315" y="38" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#c2410c">Balão: 30 m acima</text>' +
      // Submarino (-20 m)
      '<circle cx="210" cy="108" r="5.5" fill="#1d4ed8" stroke="#fff" stroke-width="1.8"/>' +
      '<line x1="204" y1="108" x2="174" y2="108" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="3 2"/>' +
      '<rect x="30" y="94" width="144" height="28" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
      '<text x="102" y="112" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">Submarino: 20 m abaixo</text>' +
      WM_Q +
    '</svg>';

  var SVG_M12_RETA_MN =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta numérica com pontos M em −3 e N em +2">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<line x1="26" y1="78" x2="394" y2="78" stroke="#0f172a" stroke-width="2.5"/>' +
      '<polygon points="398,78 388,72 388,84" fill="#0f172a"/>' +
      '<polygon points="22,78 32,72 32,84" fill="#0f172a"/>' +
      // Ticks de -5 a +5 (passo 32, origem x=210)
      '<g stroke="#334155" stroke-width="1.6" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#334155">' +
        '<line x1="50" y1="72" x2="50" y2="84"/><text x="50" y="103" stroke="none">−5</text>' +
        '<line x1="82" y1="72" x2="82" y2="84"/>' +
        '<line x1="114" y1="71" x2="114" y2="85"/>' +
        '<line x1="146" y1="72" x2="146" y2="84"/>' +
        '<line x1="178" y1="71" x2="178" y2="85"/><text x="178" y="103" stroke="none">−1</text>' +
        '<line x1="210" y1="67" x2="210" y2="89" stroke="#dc2626" stroke-width="2.6"/><text x="210" y="105" stroke="none" fill="#dc2626">0</text>' +
        '<line x1="242" y1="71" x2="242" y2="85"/><text x="242" y="103" stroke="none">+1</text>' +
        '<line x1="274" y1="72" x2="274" y2="84"/>' +
        '<line x1="306" y1="71" x2="306" y2="85"/>' +
        '<line x1="338" y1="72" x2="338" y2="84"/>' +
        '<line x1="370" y1="72" x2="370" y2="84"/><text x="370" y="103" stroke="none">+5</text>' +
      '</g>' +
      '<circle cx="114" cy="78" r="8" fill="#7c3aed" stroke="#fff" stroke-width="2"/>' +
      '<text x="114" y="56" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="800" fill="#6d28d9">M</text>' +
      '<circle cx="274" cy="78" r="8" fill="#059669" stroke="#fff" stroke-width="2"/>' +
      '<text x="274" y="56" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="800" fill="#047857">N</text>' +
      WM_Q +
    '</svg>';

  // =========================================================================
  // FIGURAS SVG INLINE — MÓDULO 5 (Comparação entre números inteiros)
  // =========================================================================
  var SVG_M5_SIMETRIA_AB =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta numérica com pontos simétricos A em −4 e B em +4">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<path d="M 94 78 Q 152 24 210 78" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<path d="M 210 78 Q 268 24 326 78" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<text x="152" y="42" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">4 unid.</text>' +
      '<text x="268" y="42" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">4 unid.</text>' +
      '<line x1="28" y1="78" x2="392" y2="78" stroke="#0f172a" stroke-width="2.5"/>' +
      '<polygon points="396,78 386,72 386,84" fill="#0f172a"/>' +
      '<polygon points="24,78 34,72 34,84" fill="#0f172a"/>' +
      '<line x1="210" y1="67" x2="210" y2="89" stroke="#dc2626" stroke-width="2.6"/>' +
      '<text x="210" y="108" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="800" fill="#dc2626">0</text>' +
      '<circle cx="94" cy="78" r="8" fill="#7c3aed" stroke="#fff" stroke-width="2"/>' +
      '<text x="94" y="108" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#6d28d9">A (−4)</text>' +
      '<circle cx="326" cy="78" r="8" fill="#16a34a" stroke="#fff" stroke-width="2"/>' +
      '<text x="326" y="108" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#15803d">B (+4)</text>' +
      WM_Q +
    '</svg>';

  var SVG_M5_MODULO_11 =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Valor absoluto de um número oculto igual a 11">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="64" y="24" width="292" height="92" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="118" y1="42" x2="118" y2="100" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="134" y="46" width="54" height="50" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="161" y="79" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="24" font-weight="900" fill="#1d4ed8">□</text>' +
      '<line x1="204" y1="42" x2="204" y2="100" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>' +
      '<text x="274" y="82" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="33" font-weight="900" fill="#0f766e">= 11</text>' +
      WM_Q +
    '</svg>';

  var SVG_M5_RETA_ABCD =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta numérica com os pontos A, B, C e D em ordem da esquerda para a direita">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="210" y="26" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#64748b">menor ←————————————————→ maior</text>' +
      '<line x1="26" y1="78" x2="394" y2="78" stroke="#0f172a" stroke-width="2.5"/>' +
      '<polygon points="398,78 388,72 388,84" fill="#0f172a"/>' +
      '<polygon points="22,78 32,72 32,84" fill="#0f172a"/>' +
      // Origem x=210, passo 28
      '<line x1="210" y1="67" x2="210" y2="89" stroke="#dc2626" stroke-width="2.6"/>' +
      '<text x="210" y="106" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="800" fill="#dc2626">0</text>' +
      // A=-5 (70), B=-1 (182), C=+1 (238), D=+4 (322)
      '<circle cx="70" cy="78" r="8" fill="#1d4ed8" stroke="#fff" stroke-width="2"/>' +
      '<text x="70" y="57" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#1e40af">A</text>' +
      '<text x="70" y="106" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#475569">−5</text>' +
      '<circle cx="182" cy="78" r="8" fill="#7c3aed" stroke="#fff" stroke-width="2"/>' +
      '<text x="182" y="57" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#6d28d9">B</text>' +
      '<text x="182" y="106" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#475569">−1</text>' +
      '<circle cx="238" cy="78" r="8" fill="#059669" stroke="#fff" stroke-width="2"/>' +
      '<text x="238" y="57" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#047857">C</text>' +
      '<text x="238" y="106" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#475569">+1</text>' +
      '<circle cx="322" cy="78" r="8" fill="#d97706" stroke="#fff" stroke-width="2"/>' +
      '<text x="322" y="57" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#b45309">D</text>' +
      '<text x="322" y="106" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#475569">+4</text>' +
      WM_Q +
    '</svg>';

  var SVG_M5_SALDOS =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabela de saldos de gols: Alfa −4, Beta +2, Gama −1, Delta 0">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="210" y="25" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">SALDO DE GOLS NO TORNEIO</text>' +
      // 4 cards de times
      '<rect x="22" y="38" width="88" height="78" rx="9" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>' +
      '<text x="66" y="61" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="800" fill="#991b1b">ALFA</text>' +
      '<text x="66" y="95" text-anchor="middle" font-family="ui-monospace,monospace" font-size="23" font-weight="900" fill="#dc2626">−4</text>' +
      '<rect x="118" y="38" width="88" height="78" rx="9" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>' +
      '<text x="162" y="61" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="800" fill="#065f46">BETA</text>' +
      '<text x="162" y="95" text-anchor="middle" font-family="ui-monospace,monospace" font-size="23" font-weight="900" fill="#059669">+2</text>' +
      '<rect x="214" y="38" width="88" height="78" rx="9" fill="#fff7ed" stroke="#fdba74" stroke-width="1.5"/>' +
      '<text x="258" y="61" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="800" fill="#9a3412">GAMA</text>' +
      '<text x="258" y="95" text-anchor="middle" font-family="ui-monospace,monospace" font-size="23" font-weight="900" fill="#ea580c">−1</text>' +
      '<rect x="310" y="38" width="88" height="78" rx="9" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<text x="354" y="61" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="800" fill="#334155">DELTA</text>' +
      '<text x="354" y="95" text-anchor="middle" font-family="ui-monospace,monospace" font-size="23" font-weight="900" fill="#475569">0</text>' +
      WM_Q +
    '</svg>';

  // =========================================================================
  // FIGURAS SVG INLINE — MÓDULOS 6 E 7 (Adição de números inteiros)
  // =========================================================================
  var SVG_M67_SALTO_ADICAO =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta numérica mostrando salto saindo de −2 e avançando +5 unidades até +3">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      // Arco de salto de -2 (x=140) para +3 (x=315), passo 35, origem x=210
      '<path d="M 140 76 Q 227 18 315 76" fill="none" stroke="#059669" stroke-width="2.6"/>' +
      '<polygon points="315,78 306,68 319,65" fill="#059669"/>' +
      '<rect x="196" y="25" width="62" height="22" rx="11" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>' +
      '<text x="227" y="40" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#047857">+5 unid.</text>' +
      '<line x1="26" y1="84" x2="394" y2="84" stroke="#0f172a" stroke-width="2.5"/>' +
      '<polygon points="398,84 388,78 388,90" fill="#0f172a"/>' +
      '<polygon points="22,84 32,78 32,90" fill="#0f172a"/>' +
      '<g stroke="#334155" stroke-width="1.5" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#334155">' +
        '<line x1="70" y1="78" x2="70" y2="90"/><text x="70" y="108" stroke="none">−4</text>' +
        '<line x1="105" y1="78" x2="105" y2="90"/><text x="105" y="108" stroke="none">−3</text>' +
        '<line x1="140" y1="78" x2="140" y2="90"/><text x="140" y="108" stroke="none" fill="#1d4ed8">−2</text>' +
        '<line x1="175" y1="78" x2="175" y2="90"/><text x="175" y="108" stroke="none">−1</text>' +
        '<line x1="210" y1="73" x2="210" y2="95" stroke="#dc2626" stroke-width="2.4"/><text x="210" y="110" stroke="none" fill="#dc2626">0</text>' +
        '<line x1="245" y1="78" x2="245" y2="90"/><text x="245" y="108" stroke="none">+1</text>' +
        '<line x1="280" y1="78" x2="280" y2="90"/><text x="280" y="108" stroke="none">+2</text>' +
        '<line x1="315" y1="78" x2="315" y2="90"/><text x="315" y="108" stroke="none" fill="#047857">+3</text>' +
        '<line x1="350" y1="78" x2="350" y2="90"/><text x="350" y="108" stroke="none">+4</text>' +
      '</g>' +
      '<circle cx="140" cy="84" r="7" fill="#2563eb" stroke="#fff" stroke-width="2"/>' +
      '<circle cx="315" cy="84" r="7" fill="#059669" stroke="#fff" stroke-width="2"/>' +
      WM_Q +
    '</svg>';

  var SVG_M67_EXTRATO =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Extrato bancário: saldo inicial −R$ 20, depósito +R$ 55 e compra −R$ 48">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="34" y="18" width="352" height="106" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<rect x="34" y="18" width="352" height="28" rx="10" fill="#0f172a"/>' +
      '<rect x="34" y="34" width="352" height="12" fill="#0f172a"/>' +
      '<text x="210" y="37" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#f8fafc">EXTRATO DA CONTA — RESUMO DO DIA</text>' +
      '<g font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="700">' +
        '<text x="54" y="68" fill="#334155">Saldo inicial</text>' +
        '<text x="366" y="68" text-anchor="end" fill="#dc2626" font-family="ui-monospace,monospace" font-weight="800">−R$ 20</text>' +
        '<line x1="54" y1="76" x2="366" y2="76" stroke="#e2e8f0"/>' +
        '<text x="54" y="94" fill="#334155">Depósito recebido</text>' +
        '<text x="366" y="94" text-anchor="end" fill="#059669" font-family="ui-monospace,monospace" font-weight="800">+R$ 55</text>' +
        '<line x1="54" y1="102" x2="366" y2="102" stroke="#e2e8f0"/>' +
        '<text x="54" y="118" fill="#334155">Compra no débito</text>' +
        '<text x="366" y="118" text-anchor="end" fill="#dc2626" font-family="ui-monospace,monospace" font-weight="800">−R$ 48</text>' +
      '</g>' +
      WM_Q +
    '</svg>';

  // =========================================================================
  // FIGURAS SVG INLINE — MÓDULOS 8 E 9 (Subtração de números inteiros)
  // =========================================================================
  var SVG_M89_SALTO_NEG =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta numérica mostrando salto saindo de +3 e recuando 7 unidades para a esquerda até −4">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      // Origem x=210, passo 34: +3 (312) -> -4 (74)
      '<path d="M 312 76 Q 193 14 74 76" fill="none" stroke="#dc2626" stroke-width="2.6"/>' +
      '<polygon points="74,78 83,68 70,65" fill="#dc2626"/>' +
      '<rect x="162" y="23" width="62" height="22" rx="11" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>' +
      '<text x="193" y="38" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#b91c1c">−7 unid.</text>' +
      '<line x1="26" y1="84" x2="394" y2="84" stroke="#0f172a" stroke-width="2.5"/>' +
      '<polygon points="398,84 388,78 388,90" fill="#0f172a"/>' +
      '<polygon points="22,84 32,78 32,90" fill="#0f172a"/>' +
      '<g stroke="#334155" stroke-width="1.5" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#334155">' +
        '<line x1="74" y1="78" x2="74" y2="90"/><text x="74" y="108" stroke="none" fill="#dc2626">−4</text>' +
        '<line x1="108" y1="78" x2="108" y2="90"/>' +
        '<line x1="142" y1="78" x2="142" y2="90"/><text x="142" y="108" stroke="none">−2</text>' +
        '<line x1="176" y1="78" x2="176" y2="90"/>' +
        '<line x1="210" y1="73" x2="210" y2="95" stroke="#dc2626" stroke-width="2.4"/><text x="210" y="110" stroke="none" fill="#dc2626">0</text>' +
        '<line x1="244" y1="78" x2="244" y2="90"/>' +
        '<line x1="278" y1="78" x2="278" y2="90"/><text x="278" y="108" stroke="none">+2</text>' +
        '<line x1="312" y1="78" x2="312" y2="90"/><text x="312" y="108" stroke="none" fill="#1d4ed8">+3</text>' +
        '<line x1="346" y1="78" x2="346" y2="90"/>' +
      '</g>' +
      '<circle cx="312" cy="84" r="7" fill="#2563eb" stroke="#fff" stroke-width="2"/>' +
      '<circle cx="74" cy="84" r="7" fill="#dc2626" stroke="#fff" stroke-width="2"/>' +
      WM_Q +
    '</svg>';

  var SVG_M89_AMPLITUDE =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Amplitude térmica: temperatura mínima −3 °C e máxima +7 °C">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="34" y="26" width="136" height="84" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
      '<text x="102" y="47" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">MÍNIMA</text>' +
      '<rect x="52" y="58" width="100" height="36" rx="6" fill="#0f172a"/>' +
      '<text x="102" y="83" text-anchor="middle" font-family="ui-monospace,monospace" font-size="21" font-weight="800" fill="#38bdf8">−3 °C</text>' +
      '<rect x="250" y="26" width="136" height="84" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.5"/>' +
      '<text x="318" y="47" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#9a3412">MÁXIMA</text>' +
      '<rect x="268" y="58" width="100" height="36" rx="6" fill="#0f172a"/>' +
      '<text x="318" y="83" text-anchor="middle" font-family="ui-monospace,monospace" font-size="21" font-weight="800" fill="#fb923c">+7 °C</text>' +
      '<line x1="170" y1="68" x2="250" y2="68" stroke="#64748b" stroke-width="2.2" stroke-dasharray="4 3"/>' +
      '<rect x="184" y="55" width="52" height="26" rx="13" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/>' +
      '<text x="210" y="73" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#6d28d9">Δ = ?</text>' +
      WM_Q +
    '</svg>';

  var SVG_M89_ALT_PROF =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Distância vertical entre pico de montanha em +120 m e submarino em −85 m">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="20" y="14" width="380" height="62" rx="6" fill="#f0fdf4"/>' +
      '<rect x="20" y="76" width="380" height="50" rx="6" fill="#dbeafe"/>' +
      '<polygon points="88,76 144,24 200,76" fill="#10b981" stroke="#047857" stroke-width="1.5"/>' +
      '<line x1="20" y1="76" x2="400" y2="76" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<text x="34" y="70" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">0 m</text>' +
      '<circle cx="144" cy="24" r="5" fill="#047857" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="160" y="29" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#065f46">Pico: +120 m</text>' +
      '<ellipse cx="272" cy="108" rx="34" ry="11" fill="#1d4ed8"/>' +
      '<text x="272" y="112" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#fff">Submarino</text>' +
      '<text x="316" y="112" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">−85 m</text>' +
      '<line x1="364" y1="24" x2="364" y2="108" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3 2"/>' +
      '<polygon points="364,22 360,30 368,30" fill="#7c3aed"/>' +
      '<polygon points="364,110 360,102 368,102" fill="#7c3aed"/>' +
      WM_Q +
    '</svg>';

  // =========================================================================
  // FIGURAS SVG INLINE — MÓDULO 10 (Multiplicação de números inteiros)
  // =========================================================================
  var SVG_M10_PARENTESES =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cartão mostrando a regra de eliminação de parênteses com sinal negativo na frente">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="28" y="26" width="166" height="86" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.8"/>' +
      '<text x="111" y="52" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#991b1b">OPOSTO DE POSITIVO</text>' +
      '<text x="111" y="88" text-anchor="middle" font-family="ui-monospace,monospace" font-size="22" font-weight="900" fill="#dc2626">−(+a) = −a</text>' +
      '<rect x="226" y="26" width="166" height="86" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.8"/>' +
      '<text x="309" y="52" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#065f46">OPOSTO DE NEGATIVO</text>' +
      '<text x="309" y="88" text-anchor="middle" font-family="ui-monospace,monospace" font-size="22" font-weight="900" fill="#059669">−(−a) = +a</text>' +
      WM_Q +
    '</svg>';

  var SVG_M10_AMP_TERM =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta térmica de −5 °C até +4 °C">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<line x1="40" y1="80" x2="380" y2="80" stroke="#0f172a" stroke-width="2.5"/>' +
      // -5 (72), 0 (232), +4 (360) -> passo 32
      '<line x1="72" y1="68" x2="72" y2="92" stroke="#2563eb" stroke-width="2.6"/>' +
      '<text x="72" y="112" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">−5 °C</text>' +
      '<line x1="232" y1="70" x2="232" y2="90" stroke="#64748b" stroke-width="2"/>' +
      '<text x="232" y="112" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="700" fill="#475569">0 °C</text>' +
      '<line x1="360" y1="68" x2="360" y2="92" stroke="#ea580c" stroke-width="2.6"/>' +
      '<text x="360" y="112" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="800" fill="#c2410c">+4 °C</text>' +
      '<path d="M 72 64 L 72 42 L 360 42 L 360 64" fill="none" stroke="#7c3aed" stroke-width="2.2"/>' +
      '<rect x="164" y="29" width="104" height="24" rx="12" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>' +
      '<text x="216" y="45" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#6d28d9">Amplitude = ?</text>' +
      WM_Q +
    '</svg>';

  var SVG_M10_REGRA_SINAIS =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quadro da regra de sinais na multiplicação: sinais iguais geram resultado positivo, sinais diferentes geram resultado negativo">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="26" y="22" width="174" height="44" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>' +
      '<text x="113" y="50" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" font-weight="900" fill="#047857">(+) · (+) = (+)</text>' +
      '<rect x="220" y="22" width="174" height="44" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>' +
      '<text x="307" y="50" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" font-weight="900" fill="#047857">(−) · (−) = ?</text>' +
      '<rect x="26" y="76" width="174" height="44" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>' +
      '<text x="113" y="104" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" font-weight="900" fill="#b91c1c">(+) · (−) = (−)</text>' +
      '<rect x="220" y="76" width="174" height="44" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>' +
      '<text x="307" y="104" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" font-weight="900" fill="#b91c1c">(−) · (+) = (−)</text>' +
      WM_Q +
    '</svg>';

  var SVG_M10_QUATRO_FATORES =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Expressão com quatro fatores: (−2) × (+3) × (−1) × (−4)">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="24" y="28" width="372" height="82" rx="12" fill="#0f172a"/>' +
      '<text x="210" y="79" text-anchor="middle" font-family="ui-monospace,monospace" font-size="23" font-weight="900" fill="#f8fafc">(−2) · (+3) · (−1) · (−4) = ?</text>' +
      '<text x="210" y="100" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#93c5fd">Conte primeiro quantos fatores são negativos!</text>' +
      WM_Q +
    '</svg>';

  // =========================================================================
  // 1. MÓDULOS 1 E 2 (OPENER) — Conjunto dos números inteiros
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l01-mod-01-02'] = {
    titulo: 'Conjunto dos números inteiros',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 1 e 2',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 30,
        q: 'Qual afirmação sobre o número <strong>0 (zero)</strong> está correta no conjunto dos números inteiros?',
        alts: [
          'O zero é considerado o menor número positivo.',
          'O zero não é positivo nem negativo.',
          'O zero é o maior número negativo.',
          'O zero não faz parte do conjunto ℤ.'
        ],
        correta: 1,
        res: 'O zero é a origem da reta numérica e serve de referência, sem ser positivo nem negativo.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 30,
        q: 'Um mergulhador desceu até <strong>45 metros abaixo do nível do mar</strong>. Qual número inteiro representa essa profundidade?',
        alts: ['+45', '0', '450', '−45'],
        correta: 3,
        res: 'Adotando o nível do mar como 0 m, valores abaixo dele são representados com sinal negativo: −45.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 30,
        q: 'Tomando o <strong>nível do mar como 0 m</strong>, como representamos as posições do balão e do submarino?',
        svg: SVG_M12_ALTITUDE,
        alts: [
          'Balão: +30 m e Submarino: −20 m',
          'Balão: −30 m e Submarino: +20 m',
          'Balão: +30 m e Submarino: +20 m',
          'Balão: 0 m e Submarino: −20 m'
        ],
        correta: 0,
        res: 'Acima do nível do mar usamos sinal positivo (+30 m) e abaixo usamos sinal negativo (−20 m).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 30,
        q: 'Qual símbolo representa o conjunto dos <strong>números inteiros não nulos</strong> (todos os inteiros, exceto o zero)?',
        alts: ['ℤ<sub>+</sub>', 'ℤ<sub>−</sub>', 'ℤ*', 'ℕ'],
        correta: 2,
        res: 'O asterisco (*) junto ao símbolo de um conjunto indica a exclusão do número zero.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 30,
        q: 'Observe os pontos <strong>M</strong> e <strong>N</strong> na reta numérica. Quais números inteiros eles representam?',
        svg: SVG_M12_RETA_MN,
        alts: [
          'M = −2 e N = +3',
          'M = −3 e N = +2',
          'M = −4 e N = +2',
          'M = −3 e N = +3'
        ],
        correta: 1,
        res: 'Contando de 1 em 1 a partir do zero: M está 3 unidades à esquerda (−3) e N está 2 à direita (+2).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 30,
        q: 'Qual é a relação correta entre o conjunto dos <strong>naturais (ℕ)</strong> e o dos <strong>inteiros (ℤ)</strong>?',
        alts: [
          'Todo número natural é inteiro, mas nem todo inteiro é natural.',
          'Todo número inteiro é natural, mas nem todo natural é inteiro.',
          'Os conjuntos ℕ e ℤ não possuem nenhum número em comum.',
          'Os conjuntos ℕ e ℤ são exatamente iguais.'
        ],
        correta: 0,
        res: 'Como ℤ reúne 0, positivos e negativos, ℕ está contido em ℤ, mas os negativos não pertencem a ℕ.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 60,
        q: 'Qual é o significado exato da notação <strong>ℤ<sub>−</sub></strong>?',
        alts: [
          'Apenas os números negativos pares.',
          'Apenas os números negativos, excluindo o zero.',
          'Todos os números inteiros positivos e o zero.',
          'Os números inteiros não positivos (negativos e o zero).'
        ],
        correta: 3,
        res: 'Sem asterisco, ℤ₋ mantém o zero junto com todos os negativos: {…, −3, −2, −1, 0}.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 60,
        q: 'Em um torneio escolar, uma equipe marcou <strong>9 gols</strong> e sofreu <strong>12 gols</strong>. Qual é o seu saldo de gols?',
        alts: ['+3', '+21', '−3', '−21'],
        correta: 2,
        res: 'Como sofreu 3 gols a mais do que marcou, o saldo da equipe fica negativo: −3.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 60,
        q: 'Quantos números inteiros existem <strong>entre −3 e +2</strong> (sem incluir −3 nem +2)?',
        alts: ['3 números', '4 números', '5 números', '6 números'],
        correta: 1,
        res: 'Os inteiros situados estritamente entre −3 e +2 são −2, −1, 0 e +1, totalizando 4 números.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 60,
        q: 'Um elevador está no <strong>3º subsolo (−3)</strong> e sobe <strong>5 andares</strong>. Considerando o térreo como 0, em qual andar ele para?',
        alts: ['2º andar (+2)', '3º andar (+3)', '8º andar (+8)', '1º subsolo (−1)'],
        correta: 0,
        res: 'Subindo 3 andares chega ao térreo (0) e subindo mais 2 andares chega ao 2º andar (+2).'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 90,
        q: 'Um colega afirmou: <em>“Como os negativos começam depois do zero, o conjunto ℤ possui um menor elemento.”</em> Essa frase é:',
        alts: [
          'Verdadeira: o menor elemento de ℤ é 0.',
          'Verdadeira: o menor elemento de ℤ é −1.',
          'Falsa: ℤ é infinito para ambos os lados e não tem menor nem maior elemento.',
          'Falsa: ℤ não tem maior elemento, mas tem um menor elemento negativo.'
        ],
        correta: 2,
        res: 'Para qualquer inteiro n, sempre existe n − 1 à esquerda e n + 1 à direita; logo ℤ não tem extremos.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2',
        tempo: 90,
        q: 'Um número inteiro pertence ao conjunto <strong>ℤ<sub>−</sub></strong>, mas <strong>NÃO</strong> pertence ao conjunto <strong>ℤ*<sub>−</sub></strong>. Que número é esse?',
        alts: ['−1', '+1', 'Não existe esse número.', '0'],
        correta: 3,
        res: 'A única diferença entre ℤ₋ (não positivos) e ℤ*₋ (negativos) é a presença do zero (0).'
      }
    ]
  };

  // =========================================================================
  // 2. MÓDULO 5 (CONT) — Comparação entre números inteiros (revisa Mód. 3–4)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l01-mod-05'] = {
    titulo: 'Comparação entre números inteiros',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulo 5',
    moduloAnterior: 'Módulos 3 e 4',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 3 e 4',
      titulo: 'O Essencial: Números Opostos e Valor Absoluto',
      mapaSvg:
        '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa mental dos Módulos 3 e 4: Números opostos e valor absoluto">' +
          '<rect x="0" y="0" width="860" height="278" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>' +
          '<g fill="none" stroke-width="3" stroke-linecap="round">' +
            '<path d="M 355 126 C 285 110, 268 72, 238 66" stroke="#2563EB"/>' +
            '<path d="M 355 152 C 285 168, 268 205, 238 212" stroke="#7C3AED"/>' +
            '<path d="M 505 126 C 575 110, 592 72, 622 66" stroke="#059669"/>' +
            '<path d="M 505 152 C 575 168, 592 205, 622 212" stroke="#D97706"/>' +
          '</g>' +
          '<rect x="330" y="96" width="200" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
          '<text x="430" y="131" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">Opostos e Módulo</text>' +
          '<text x="430" y="157" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="700" fill="#DBEAFE">Simetria e distância ao 0</text>' +
          // Ramo 1
          '<rect x="26" y="24" width="212" height="84" rx="12" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>' +
          '<text x="132" y="49" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#1D4ED8">1. OPOSTOS (SIMÉTRICOS)</text>' +
          '<text x="132" y="72" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="600" fill="#1E293B">Mesma distância do zero</text>' +
          '<text x="132" y="92" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1E40AF">Sinais contrários: −5 e +5</text>' +
          // Ramo 2
          '<rect x="26" y="168" width="212" height="86" rx="12" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="2"/>' +
          '<text x="132" y="192" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#6D28D9">2. OPOSTO ≠ INVERSO</text>' +
          '<text x="132" y="214" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#1E293B">Oposto troca sinal: +3 → −3</text>' +
          '<text x="132" y="234" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#5B21B6">Inverso troca fração: +3 → 1/3</text>' +
          // Ramo 3
          '<rect x="622" y="24" width="212" height="84" rx="12" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>' +
          '<text x="728" y="49" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#047857">3. VALOR ABSOLUTO |a|</text>' +
          '<text x="728" y="72" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="600" fill="#1E293B">Distância até a origem 0</text>' +
          '<text x="728" y="92" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#065F46">Nunca é negativo: |−8| = 8</text>' +
          // Ramo 4
          '<rect x="622" y="168" width="212" height="86" rx="12" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>' +
          '<text x="728" y="192" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#B45309">4. CASOS ESPECIAIS</text>' +
          '<text x="728" y="214" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#1E293B">Oposto de 0 é o próprio 0</text>' +
          '<text x="728" y="234" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#92400E">|x| = k ⇒ x = +k ou x = −k</text>' +
          WM_MAPA +
        '</svg>',
      pontos: [
        '<strong>Opostos ou simétricos</strong> estão à mesma distância do zero, mas em lados contrários.',
        '<strong>Valor absoluto |a|</strong> mede distância até a origem — por isso é sempre maior ou igual a 0.',
        'O <strong>zero</strong> é o único inteiro igual ao seu próprio oposto, e <strong>|−a| = |+a|</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4',
        tempo: 30,
        q: 'Quando dois números inteiros são chamados de <strong>opostos ou simétricos</strong>?',
        alts: [
          'Quando são ambos negativos e consecutivos.',
          'Quando multiplicados dão sempre 1.',
          'Quando têm a mesma distância ao zero e sinais contrários.',
          'Quando estão no mesmo lado da reta numérica.'
        ],
        correta: 2,
        res: 'Números opostos ficam simetricamente posicionados em lados opostos do zero, com mesmo módulo.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4',
        tempo: 30,
        q: 'Observe os pontos <strong>A (−4)</strong> e <strong>B (+4)</strong> na reta simétrica. O que é correto afirmar?',
        svg: SVG_M5_SIMETRIA_AB,
        alts: [
          'Ambos têm o mesmo valor absoluto (4).',
          'A e B têm módulos diferentes.',
          'O ponto A está mais perto do zero que B.',
          'O módulo de A é −4 e o de B é +4.'
        ],
        correta: 0,
        res: 'A distância de −4 até 0 e de +4 até 0 é a mesma: |−4| = |+4| = 4.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4',
        tempo: 30,
        q: 'Qual é o valor de <strong>|−37|</strong>?',
        alts: ['−37', '0', '−7', '37'],
        correta: 3,
        res: 'O valor absoluto indica a distância até o zero, logo |−37| = 37.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4',
        tempo: 30,
        q: 'Qual é o número <strong>oposto</strong> de <strong>−12</strong>?',
        alts: ['−12', '+12', '−11', '0'],
        correta: 1,
        res: 'Trocar o sinal mantendo a distância ao zero leva de −12 ao seu simétrico +12.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4',
        tempo: 30,
        q: 'Por que o <strong>valor absoluto</strong> de um número inteiro nunca pode ser negativo?',
        alts: [
          'Porque ele representa uma distância até a origem 0.',
          'Porque números negativos não existem na reta.',
          'Porque todo número inteiro é maior que zero.',
          'Porque o módulo sempre multiplica o número por zero.'
        ],
        correta: 0,
        res: 'Toda distância é maior ou igual a zero; por isso |a| ≥ 0 para qualquer inteiro a.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4',
        tempo: 60,
        q: 'Qual é o único número inteiro que é igual ao seu próprio simétrico?',
        alts: ['+1', '−1', '0', '+10'],
        correta: 2,
        res: 'O zero está exatamente no ponto de simetria da reta numérica e não possui sinal.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4',
        tempo: 60,
        q: 'Quanto vale a expressão <strong>|−9| + |+4| − |−3|</strong>?',
        alts: ['−8', '10', '16', '2'],
        correta: 1,
        res: 'Substituindo cada módulo: |−9| = 9, |+4| = 4 e |−3| = 3; logo 9 + 4 − 3 = 10.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4',
        tempo: 60,
        q: 'Quais números inteiros podem ocupar o espaço <strong>□</strong> para tornar a igualdade verdadeira?',
        svg: SVG_M5_MODULO_11,
        alts: [
          'Apenas +11',
          'Apenas −11',
          'Nenhum número inteiro',
          '−11 e +11'
        ],
        correta: 3,
        res: 'Tanto −11 quanto +11 estão a 11 unidades do zero: |−11| = 11 e |+11| = 11.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 30,
        q: 'Na reta numérica horizontal tradicional, comparando dois números inteiros distintos, o <strong>maior</strong> é sempre aquele que está:',
        alts: [
          'Mais à direita na reta.',
          'Mais à esquerda na reta.',
          'Mais próximo do zero.',
          'Com o maior número de algarismos.'
        ],
        correta: 0,
        res: 'A reta numérica cresce da esquerda para a direita; portanto quem está mais à direita é maior.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 30,
        q: 'Comparando os números <strong>−8</strong> e <strong>−3</strong>, qual afirmação é verdadeira?',
        alts: [
          '−8 é maior que −3.',
          '−8 e −3 são iguais.',
          '−3 é maior que −8.',
          'Não é possível comparar negativos.'
        ],
        correta: 2,
        res: 'Na reta numérica, −3 está à direita de −8 (mais perto do zero), logo −3 > −8.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 30,
        q: 'Observe os pontos na reta. Qual alternativa mostra a <strong>ordem crescente</strong> correta?',
        svg: SVG_M5_RETA_ABCD,
        alts: [
          'D < C < B < A',
          'A < B < C < D',
          'B < A < C < D',
          'A < C < B < D'
        ],
        correta: 1,
        res: 'Lendo da esquerda (menor) para a direita (maior): −5 < −1 < +1 < +4, isto é, A < B < C < D.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 30,
        q: 'Qual símbolo torna a comparação <strong>−15 ___ +2</strong> verdadeira?',
        alts: ['>', '=', '≥', '<'],
        correta: 3,
        res: 'Qualquer número negativo é menor que qualquer número positivo: −15 < +2.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 30,
        q: 'O <strong>antecessor</strong> e o <strong>sucessor</strong> do número inteiro <strong>−10</strong> são, respectivamente:',
        alts: [
          '−11 e −9',
          '−9 e −11',
          '−11 e +10',
          '−9 e −8'
        ],
        correta: 0,
        res: 'O antecessor fica 1 unidade à esquerda (−11) e o sucessor 1 unidade à direita (−9).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 30,
        q: 'Numa manhã de inverno, a Cidade X marcou <strong>−7 °C</strong> e a Cidade Y marcou <strong>−2 °C</strong>. Qual delas estava <strong>mais fria</strong>?',
        alts: [
          'Cidade Y, pois −2 < −7.',
          'As duas estavam com a mesma temperatura.',
          'Cidade X, pois −7 < −2.',
          'Não há frio abaixo de 0 °C.'
        ],
        correta: 2,
        res: 'Quanto menor a temperatura, mais frio está; como −7 está à esquerda de −2, −7 °C é mais frio.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 60,
        q: 'Organizando os quatro times em <strong>ordem decrescente</strong> (do maior para o menor saldo de gols), obtemos:',
        svg: SVG_M5_SALDOS,
        alts: [
          'Alfa, Gama, Delta, Beta',
          'Beta, Delta, Gama, Alfa',
          'Beta, Gama, Delta, Alfa',
          'Delta, Beta, Gama, Alfa'
        ],
        correta: 1,
        res: 'Do maior para o menor: +2 (Beta) > 0 (Delta) > −1 (Gama) > −4 (Alfa).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 60,
        q: 'Comparando dois números inteiros <strong>negativos</strong> diferentes, podemos garantir que o <strong>maior</strong> deles é sempre aquele que:',
        alts: [
          'Tem o maior valor absoluto.',
          'Está mais distante do zero.',
          'Tem mais algarismos.',
          'Tem o menor valor absoluto (está mais perto do zero).'
        ],
        correta: 3,
        res: 'No lado negativo, quanto mais próximo de zero, mais à direita e portanto maior é o número.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 60,
        q: 'Qual é o <strong>maior</strong> número inteiro <strong>negativo</strong>?',
        alts: ['−1', '0', '−100', 'Não existe'],
        correta: 0,
        res: 'O zero não é negativo; logo o inteiro negativo mais à direita na reta é o −1.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 60,
        q: 'Quantos números inteiros <strong>x</strong> satisfazem a condição <strong>−4 ≤ x &lt; 2</strong>?',
        alts: ['4 números', '5 números', '6 números', '7 números'],
        correta: 2,
        res: 'Incluindo −4 e excluindo +2, temos: −4, −3, −2, −1, 0 e +1 (6 números inteiros).'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 90,
        q: 'Sabendo que <strong>x</strong> e <strong>y</strong> são inteiros <strong>negativos</strong> e que <strong>|x| &gt; |y|</strong>, qual relação é sempre verdadeira?',
        alts: ['x &gt; y', 'x &lt; y', 'x = y', 'x &gt; 0'],
        correta: 1,
        res: 'Como ambos são negativos, ter módulo maior significa estar mais à esquerda na reta; logo x < y.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5',
        tempo: 90,
        q: 'Qual alternativa apresenta os valores <strong>−|−6|</strong>, <strong>oposto(−2)</strong>, <strong>−1</strong> e <strong>|−4|</strong> em <strong>ordem crescente</strong>?',
        alts: [
          '−1 &lt; oposto(−2) &lt; |−4| &lt; −|−6|',
          '|−4| &lt; oposto(−2) &lt; −1 &lt; −|−6|',
          '−|−6| &lt; oposto(−2) &lt; −1 &lt; |−4|',
          '−|−6| &lt; −1 &lt; oposto(−2) &lt; |−4|'
        ],
        correta: 3,
        res: 'Calculando cada um: −|−6| = −6, −1 = −1, oposto(−2) = +2 e |−4| = +4; logo −6 < −1 < +2 < +4.'
      }
    ]
  };

  // =========================================================================
  // 3. MÓDULOS 6 E 7 (OPENER) — Adição de números inteiros
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l01-mod-06-07'] = {
    titulo: 'Adição de números inteiros',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 6 e 7',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 30,
        q: 'Ao <strong>somar dois números inteiros de mesmo sinal</strong>, qual procedimento devemos seguir?',
        alts: [
          'Subtrair os módulos e deixar o resultado sempre positivo.',
          'Somar os módulos e conservar o sinal comum.',
          'Multiplicar os módulos e trocar o sinal.',
          'Somar os módulos e sempre colocar sinal negativo.'
        ],
        correta: 1,
        res: 'Com sinais iguais, juntamos as quantidades (somamos os módulos) e mantemos o mesmo sinal.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 30,
        q: 'Qual é o resultado da adição <strong>(−6) + (−9)</strong>?',
        alts: ['−15', '+15', '−3', '+3'],
        correta: 0,
        res: 'Sinais iguais (ambos negativos): somamos 6 + 9 = 15 e conservamos o sinal negativo → −15.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 30,
        q: 'Qual adição está representada pelo salto na reta numérica abaixo?',
        svg: SVG_M67_SALTO_ADICAO,
        alts: [
          '(+3) + (+5) = +8',
          '(−2) + (−5) = −7',
          '(−5) + (+2) = −3',
          '(−2) + (+5) = +3'
        ],
        correta: 3,
        res: 'O salto parte do ponto −2, avança 5 unidades para a direita (+5) e termina em +3.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 30,
        q: 'Qual é o resultado da soma de um número inteiro com o seu <strong>oposto</strong>, como <strong>(+14) + (−14)</strong>?',
        alts: ['+28', '−28', '0', '+1'],
        correta: 2,
        res: 'Dois números opostos têm o mesmo módulo e sinais contrários, por isso se anulam e somam 0.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 30,
        q: 'Calcule o valor de <strong>(+18) + (−11)</strong>.',
        alts: ['−7', '+7', '+29', '−29'],
        correta: 1,
        res: 'Sinais diferentes: subtraímos os módulos (18 − 11 = 7) e mantemos o sinal do maior módulo (+).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 30,
        q: 'Qual número é o <strong>elemento neutro</strong> da adição no conjunto ℤ?',
        alts: ['0', '+1', '−1', 'Não existe'],
        correta: 0,
        res: 'Somar 0 a qualquer inteiro não altera seu valor: a + 0 = 0 + a = a.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 60,
        q: 'Considerando as movimentações do extrato abaixo, qual será o <strong>saldo final</strong> da conta?',
        svg: SVG_M67_EXTRATO,
        alts: ['+R$ 13', '−R$ 27', '−R$ 13', '+R$ 27'],
        correta: 2,
        res: 'Fazendo a soma algébrica: (−20) + (+55) + (−48) = (+35) + (−48) = −13 (saldo de −R$ 13).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 60,
        q: 'Se dois números inteiros <strong>a</strong> e <strong>b</strong> satisfazem <strong>a + b = 0</strong>, o que podemos afirmar com certeza?',
        alts: [
          'Ambos são positivos.',
          'Ambos são negativos.',
          'Um deles é necessariamente +1.',
          'São números opostos (simétricos), ou seja, b = −a.'
        ],
        correta: 3,
        res: 'A soma de dois inteiros só é zero quando um é o simétrico do outro (incluindo o caso 0 + 0 = 0).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 60,
        q: 'Quando somamos um número inteiro <strong>positivo</strong> e um <strong>negativo</strong> de módulos diferentes, o sinal do resultado é igual ao sinal:',
        alts: [
          'Da primeira parcela da expressão.',
          'Da parcela que possui maior valor absoluto (módulo).',
          'Da parcela que possui menor valor absoluto.',
          'Sempre negativo.'
        ],
        correta: 1,
        res: 'Na soma de sinais contrários, prevalece o sinal do número de maior módulo.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 60,
        q: 'Calcule a soma algébrica <strong>(−8) + (+12) + (−5) + (+3)</strong>.',
        alts: ['+2', '−2', '+8', '−8'],
        correta: 0,
        res: 'Agrupando positivos (12 + 3 = +15) e negativos (−8 − 5 = −13): (+15) + (−13) = +2.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 90,
        q: 'A soma de dois inteiros é <strong>negativa</strong> e um deles é <strong>positivo</strong>. O que é necessariamente verdadeiro sobre o outro número?',
        alts: [
          'É positivo e maior que o primeiro.',
          'É igual a zero.',
          'É negativo e tem módulo menor que o positivo.',
          'É negativo e tem módulo maior que o positivo.'
        ],
        correta: 3,
        res: 'Para vencer o sinal positivo e gerar soma negativa, o outro número precisa ser negativo e ter módulo maior.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6–7',
        tempo: 90,
        q: 'Use as propriedades de cancelamento de opostos e calcule: <strong>(−17) + (+29) + (−13) + (+17) + (−9)</strong>.',
        alts: ['−7', '+17', '+7', '+11'],
        correta: 2,
        res: 'Os opostos (−17) e (+17) somam 0; resta (+29) + (−13) + (−9) = (+29) + (−22) = +7.'
      }
    ]
  };

  // =========================================================================
  // 4. MÓDULOS 8 E 9 (CONT) — Subtração de números inteiros (revisa Mód. 6–7)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l01-mod-08-09'] = {
    titulo: 'Subtração de números inteiros',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 8 e 9',
    moduloAnterior: 'Módulos 6 e 7',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 6 e 7',
      titulo: 'O Essencial: Adição de Números Inteiros',
      mapaSvg:
        '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa mental dos Módulos 6 e 7: Adição de números inteiros">' +
          '<rect x="0" y="0" width="860" height="278" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>' +
          '<g fill="none" stroke-width="3" stroke-linecap="round">' +
            '<path d="M 355 126 C 285 110, 268 72, 238 66" stroke="#2563EB"/>' +
            '<path d="M 355 152 C 285 168, 268 205, 238 212" stroke="#7C3AED"/>' +
            '<path d="M 505 126 C 575 110, 592 72, 622 66" stroke="#059669"/>' +
            '<path d="M 505 152 C 575 168, 592 205, 622 212" stroke="#D97706"/>' +
          '</g>' +
          '<rect x="330" y="96" width="200" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
          '<text x="430" y="131" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">Adição em ℤ</text>' +
          '<text x="430" y="157" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="700" fill="#DBEAFE">Soma de créditos e débitos</text>' +
          // Ramo 1
          '<rect x="26" y="24" width="212" height="84" rx="12" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>' +
          '<text x="132" y="49" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#1D4ED8">1. SINAIS IGUAIS</text>' +
          '<text x="132" y="72" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="600" fill="#1E293B">Soma os módulos e mantém</text>' +
          '<text x="132" y="92" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1E40AF">(−4) + (−7) = −11</text>' +
          // Ramo 2
          '<rect x="26" y="168" width="212" height="86" rx="12" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="2"/>' +
          '<text x="132" y="192" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#6D28D9">2. OPOSTOS E NEUTRO</text>' +
          '<text x="132" y="214" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#1E293B">Opostos somam 0: (+a)+(−a)=0</text>' +
          '<text x="132" y="234" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#5B21B6">Neutro: a + 0 = a</text>' +
          // Ramo 3
          '<rect x="622" y="24" width="212" height="84" rx="12" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>' +
          '<text x="728" y="49" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#047857">3. SINAIS DIFERENTES</text>' +
          '<text x="728" y="72" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="600" fill="#1E293B">Subtrai módulos; sinal do maior</text>' +
          '<text x="728" y="92" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#065F46">(−8) + (+12) = +4</text>' +
          // Ramo 4
          '<rect x="622" y="168" width="212" height="86" rx="12" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>' +
          '<text x="728" y="192" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#B45309">4. SOMA ALGÉBRICA</text>' +
          '<text x="728" y="214" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#1E293B">Comutativa e associativa</text>' +
          '<text x="728" y="234" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#92400E">Junte (+) com (+) e (−) com (−)</text>' +
          WM_MAPA +
        '</svg>',
      pontos: [
        '<strong>Sinais iguais</strong>: some os módulos e mantenha o sinal comum.',
        '<strong>Sinais diferentes</strong>: subtraia os módulos e conserve o sinal da parcela de maior módulo.',
        'Em várias parcelas, <strong>cancele opostos</strong> e agrupe positivos e negativos para ganhar rapidez.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6–7',
        tempo: 30,
        q: 'Na adição <strong>(−4) + (−7)</strong>, qual regra aplicamos para encontrar o resultado?',
        alts: [
          'Somar os módulos (11) e manter o sinal negativo (−11).',
          'Subtrair os módulos (3) e manter o sinal negativo (−3).',
          'Somar os módulos (11) e trocar para positivo (+11).',
          'Multiplicar os módulos e deixar negativo (−28).'
        ],
        correta: 0,
        res: 'Quando as duas parcelas têm o mesmo sinal, somamos os módulos e conservamos esse sinal.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6–7',
        tempo: 30,
        q: 'O salto na reta numérica abaixo parte de <strong>+3</strong> e recua <strong>7 unidades</strong>. Em qual ponto ele termina?',
        svg: SVG_M89_SALTO_NEG,
        alts: ['+10', '−3', '−4', '+4'],
        correta: 2,
        res: 'Partindo de +3 e somando −7 (recuando 7 para a esquerda), chegamos exatamente em −4.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6–7',
        tempo: 30,
        q: 'Quanto vale <strong>(+25) + (−25)</strong>?',
        alts: ['+50', '0', '−50', '+25'],
        correta: 1,
        res: 'A soma de dois números opostos (mesmo módulo e sinais contrários) é sempre zero.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6–7',
        tempo: 30,
        q: 'Adicionar <strong>0</strong> a qualquer número inteiro altera o resultado?',
        alts: [
          'Sim, troca o sinal do número.',
          'Sim, aumenta o número em 1.',
          'Sim, torna o resultado zero.',
          'Não, pois 0 é o elemento neutro da adição.'
        ],
        correta: 3,
        res: 'Como elemento neutro da adição, 0 não altera o valor de nenhuma parcela: a + 0 = a.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6–7',
        tempo: 30,
        q: 'Calcule o valor de <strong>(−12) + (+19)</strong>.',
        alts: ['+7', '−7', '+31', '−31'],
        correta: 0,
        res: 'Sinais diferentes: 19 − 12 = 7, mantendo o sinal do maior módulo (+19) → +7.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6–7',
        tempo: 60,
        q: 'Um elevador está no <strong>2º subsolo (−2)</strong> e sobe <strong>6 andares</strong>. Qual adição representa essa situação e o andar final?',
        alts: [
          '(−2) + (−6) = −8',
          '(+2) + (−6) = −4',
          '(−2) + (+6) = +4',
          '(+2) + (+6) = +8'
        ],
        correta: 2,
        res: 'Subir é variação positiva (+6); partindo de −2, temos (−2) + (+6) = +4 (4º andar).'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6–7',
        tempo: 60,
        q: 'Resolva a soma algébrica <strong>(−6) + (+10) + (−9)</strong>.',
        alts: ['+5', '+25', '−25', '−5'],
        correta: 3,
        res: 'Agrupando os negativos (−6 − 9 = −15) e somando +10: (−15) + (+10) = −5.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6–7',
        tempo: 60,
        q: 'A igualdade <strong>(−5) + (+8) = (+8) + (−5)</strong> ilustra qual propriedade da adição?',
        alts: [
          'Elemento neutro',
          'Comutativa',
          'Distributiva',
          'Elemento oposto'
        ],
        correta: 1,
        res: 'A propriedade comutativa garante que trocar a ordem das parcelas não altera a soma.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 30,
        q: 'No conjunto dos números inteiros, calcular a subtração <strong>a − b</strong> equivale a:',
        alts: [
          'Multiplicar a pelo oposto de b.',
          'Somar b com o oposto de a.',
          'Somar a com o oposto de b: a + (−b).',
          'Somar os módulos de a e b.'
        ],
        correta: 2,
        res: 'Regra fundamental da subtração em ℤ: subtrair um número é o mesmo que somar o seu oposto.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 30,
        q: 'Qual é o resultado de <strong>(+8) − (+13)</strong>?',
        alts: ['−5', '+5', '+21', '−21'],
        correta: 0,
        res: 'Transformando em adição do oposto: (+8) + (−13) = −5.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 30,
        q: 'Ao eliminar os parênteses da expressão <strong>−(−9)</strong>, obtemos:',
        alts: ['−9', '+9', '0', '−18'],
        correta: 1,
        res: 'O sinal de menos fora dos parênteses pede o oposto de −9, que é +9.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 30,
        q: 'Calcule o valor de <strong>(+6) − (−4)</strong>.',
        alts: ['+2', '−2', '−10', '+10'],
        correta: 3,
        res: 'Subtrair −4 é somar seu oposto (+4): (+6) + (+4) = +10.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 30,
        q: 'Qual é a <strong>amplitude térmica</strong> (diferença <em>Máxima − Mínima</em>) registrada abaixo?',
        svg: SVG_M89_AMPLITUDE,
        alts: ['10 °C', '4 °C', '−4 °C', '−10 °C'],
        correta: 0,
        res: 'A diferença entre +7 e −3 é (+7) − (−3) = 7 + 3 = 10 °C.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 30,
        q: 'Ao eliminar os parênteses da expressão <strong>−(+15)</strong>, obtemos:',
        alts: ['+15', '0', '−15', '−30'],
        correta: 2,
        res: 'O sinal negativo diante de (+15) indica o oposto de +15, resultando em −15.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 60,
        q: 'Qual é a <strong>distância vertical</strong> entre o pico da montanha e o submarino?',
        svg: SVG_M89_ALT_PROF,
        alts: ['35 m', '205 m', '195 m', '−205 m'],
        correta: 1,
        res: 'A diferença vertical é (+120) − (−85) = 120 + 85 = 205 m.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 60,
        q: 'A <strong>subtração</strong> de números inteiros é uma operação <strong>comutativa</strong> (ou seja, a − b = b − a sempre)?',
        alts: [
          'Sim, vale para todos os inteiros.',
          'Sim, mas apenas quando a e b são negativos.',
          'Não, apenas para números positivos.',
          'Não, pois inverter a ordem muda o sinal do resultado quando a ≠ b.'
        ],
        correta: 3,
        res: 'Por exemplo, 5 − 2 = +3, mas 2 − 5 = −3; portanto a subtração não é comutativa.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 60,
        q: 'Elimine os parênteses e resolva: <strong>(−10) − (−4) − (+6)</strong>.',
        alts: ['−12', '0', '−20', '+12'],
        correta: 0,
        res: 'Sem parênteses: −10 + 4 − 6 = (−16) + 4 = −12.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 60,
        q: 'Quando subtraímos um número <strong>negativo</strong> de qualquer inteiro <strong>x</strong>, o resultado fica:',
        alts: [
          'Menor que x.',
          'Igual a x.',
          'Maior que x.',
          'Sempre negativo.'
        ],
        correta: 2,
        res: 'Subtrair um negativo equivale a somar seu oposto positivo, o que sempre aumenta o valor de x.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 90,
        q: 'Em uma cidade serrana, a temperatura passou de <strong>+2 °C</strong> ao entardecer para <strong>−9 °C</strong> na madrugada. Qual foi a <strong>variação</strong> (<em>final − inicial</em>)?',
        alts: ['+11 °C', '−7 °C', '+7 °C', '−11 °C'],
        correta: 3,
        res: 'Calculando final − inicial: (−9) − (+2) = −9 − 2 = −11 °C (uma queda de 11 °C).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9',
        tempo: 90,
        q: 'Se dois números inteiros <strong>a</strong> e <strong>b</strong> satisfazem <strong>a − b = +5</strong>, quanto vale <strong>b − a</strong>?',
        alts: ['+5', '−5', '0', 'Não é possível saber.'],
        correta: 1,
        res: 'Trocar minuendo e subtraendo produz sempre o oposto da diferença: se a − b = +5, então b − a = −5.'
      }
    ]
  };

  // =========================================================================
  // 5. MÓDULO 10 (CONT) — Multiplicação de números inteiros (revisa Mód. 8–9)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l01-mod-10'] = {
    titulo: 'Multiplicação de números inteiros',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulo 10',
    moduloAnterior: 'Módulos 8 e 9',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 8 e 9',
      titulo: 'O Essencial: Subtração de Números Inteiros',
      mapaSvg:
        '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa mental dos Módulos 8 e 9: Subtração de números inteiros">' +
          '<rect x="0" y="0" width="860" height="278" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>' +
          '<g fill="none" stroke-width="3" stroke-linecap="round">' +
            '<path d="M 355 126 C 285 110, 268 72, 238 66" stroke="#2563EB"/>' +
            '<path d="M 355 152 C 285 168, 268 205, 238 212" stroke="#7C3AED"/>' +
            '<path d="M 505 126 C 575 110, 592 72, 622 66" stroke="#059669"/>' +
            '<path d="M 505 152 C 575 168, 592 205, 622 212" stroke="#D97706"/>' +
          '</g>' +
          '<rect x="330" y="96" width="200" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
          '<text x="430" y="131" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">Subtração em ℤ</text>' +
          '<text x="430" y="157" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="700" fill="#DBEAFE">a − b = a + (−b)</text>' +
          // Ramo 1
          '<rect x="26" y="24" width="212" height="84" rx="12" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>' +
          '<text x="132" y="49" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#1D4ED8">1. SOMAR O OPOSTO</text>' +
          '<text x="132" y="72" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="600" fill="#1E293B">Subtrair vira soma do oposto</text>' +
          '<text x="132" y="92" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1E40AF">(+6) − (−4) = (+6) + (+4)</text>' +
          // Ramo 2
          '<rect x="26" y="168" width="212" height="86" rx="12" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="2"/>' +
          '<text x="132" y="192" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#6D28D9">2. VARIAÇÃO / AMPLITUDE</text>' +
          '<text x="132" y="214" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#1E293B">Variação = Final − Inicial</text>' +
          '<text x="132" y="234" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#5B21B6">Queda ⇒ resultado negativo</text>' +
          // Ramo 3
          '<rect x="622" y="24" width="212" height="84" rx="12" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>' +
          '<text x="728" y="49" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#047857">3. PARÊNTESES</text>' +
          '<text x="728" y="72" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="600" fill="#1E293B">“−” na frente troca o sinal:</text>' +
          '<text x="728" y="92" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#065F46">−(+a) = −a  •  −(−a) = +a</text>' +
          // Ramo 4
          '<rect x="622" y="168" width="212" height="86" rx="12" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>' +
          '<text x="728" y="192" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#B45309">4. NÃO É COMUTATIVA</text>' +
          '<text x="728" y="214" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#1E293B">A ordem altera o sinal:</text>' +
          '<text x="728" y="234" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#92400E">b − a é o oposto de a − b</text>' +
          WM_MAPA +
        '</svg>',
      pontos: [
        '<strong>Subtrair é somar o oposto</strong>: troque o sinal de subtração por adição e inverta o sinal do segundo número.',
        'Sinal <strong>“−” antes dos parênteses</strong> troca o sinal de dentro: <code>−(−a) = +a</code> e <code>−(+a) = −a</code>.',
        'A subtração <strong>não é comutativa</strong>: inverter a ordem gera o oposto da diferença.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9',
        tempo: 30,
        q: 'Qual adição é equivalente à subtração <strong>(+7) − (−5)</strong>?',
        alts: [
          '(+7) + (−5)',
          '(+7) + (+5)',
          '(−7) + (+5)',
          '(−7) + (−5)'
        ],
        correta: 1,
        res: 'Para subtrair −5, somamos o oposto de −5, que é +5: (+7) + (+5).'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9',
        tempo: 30,
        q: 'Calcule o resultado de <strong>(−4) − (−10)</strong>.',
        alts: ['−14', '+14', '−6', '+6'],
        correta: 3,
        res: 'Reescrevendo como soma do oposto: (−4) + (+10) = +6.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9',
        tempo: 30,
        q: 'Seguindo a regra do cartão abaixo, qual número corresponde a <strong>−(−18)</strong>?',
        svg: SVG_M10_PARENTESES,
        alts: ['+18', '−18', '0', '−36'],
        correta: 0,
        res: 'O oposto de um número negativo é positivo: −(−18) = +18.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9',
        tempo: 30,
        q: 'Ao calcular a variação de temperatura com a fórmula <em>final − inicial</em>, uma <strong>queda</strong> térmica produz um resultado:',
        alts: ['Sempre positivo.', 'Sempre zero.', 'Negativo.', 'Maior que a temperatura inicial.'],
        correta: 2,
        res: 'Quando a temperatura final é menor que a inicial, a diferença final − inicial é negativa.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9',
        tempo: 30,
        q: 'Qual é o valor de <strong>(+3) − (+11)</strong>?',
        alts: ['+8', '−8', '+14', '−14'],
        correta: 1,
        res: 'Fazendo (+3) + (−11), subtraímos os módulos (11 − 3 = 8) e mantemos o sinal negativo: −8.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9',
        tempo: 60,
        q: 'Qual subtração calcula corretamente a <strong>amplitude térmica</strong> indicada na figura?',
        svg: SVG_M10_AMP_TERM,
        alts: [
          '(−5) − (−4) = −1 °C',
          '(+4) − (+5) = −1 °C',
          '(+4) + (−5) = −1 °C',
          '(+4) − (−5) = 9 °C'
        ],
        correta: 3,
        res: 'A amplitude é a máxima menos a mínima: (+4) − (−5) = 4 + 5 = 9 °C.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9',
        tempo: 60,
        q: 'Elimine os parênteses e calcule: <strong>(+9) − (+14) − (−8)</strong>.',
        alts: ['+3', '−3', '−13', '+15'],
        correta: 0,
        res: 'Eliminando parênteses: 9 − 14 + 8 = 17 − 14 = +3.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9',
        tempo: 60,
        q: 'Qual é o valor de <strong>(−3) − (−3)</strong>?',
        alts: ['−6', '+6', '0', '−3'],
        correta: 2,
        res: 'Todo número subtraído dele mesmo resulta em zero: (−3) + (+3) = 0.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 30,
        q: 'Complete o quadro da regra de sinais na multiplicação: o produto <strong>(−) · (−)</strong> tem sinal:',
        svg: SVG_M10_REGRA_SINAIS,
        alts: ['Positivo (+)', 'Negativo (−)', 'Nulo (0)', 'Depende do maior número'],
        correta: 0,
        res: 'Na multiplicação de dois inteiros com sinais iguais, o resultado é sempre positivo.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 30,
        q: 'Qual é o produto de <strong>(−6) · (+7)</strong>?',
        alts: ['+42', '−13', '−42', '+13'],
        correta: 2,
        res: 'Sinais diferentes geram produto negativo, e 6 · 7 = 42; portanto −42.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 30,
        q: 'Multiplicando qualquer número inteiro <strong>a</strong> (positivo ou negativo) por <strong>0</strong>, o resultado é sempre:',
        alts: ['O próprio a', '0 (zero)', 'O oposto de a', '−1'],
        correta: 1,
        res: 'O zero é o fator anulador da multiplicação: a · 0 = 0 · a = 0.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 30,
        q: 'Calcule o valor de <strong>(−8) · (−5)</strong>.',
        alts: ['−40', '−13', '+13', '+40'],
        correta: 3,
        res: 'Sinais iguais (ambos negativos) produzem sinal positivo, e 8 · 5 = 40 → +40.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 30,
        q: 'Qual é o efeito de multiplicar um número inteiro por <strong>−1</strong>?',
        alts: [
          'Mantém o número exatamente igual.',
          'Zera o número.',
          'Produz o seu oposto (simétrico).',
          'Dobra o valor absoluto do número.'
        ],
        correta: 2,
        res: 'Como (−1) · a = −a, multiplicar por −1 inverte o sinal e preserva o módulo.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 30,
        q: 'Qual número é o <strong>elemento neutro</strong> da multiplicação em ℤ?',
        alts: ['+1', '−1', '0', '+2'],
        correta: 0,
        res: 'Multiplicar por +1 mantém qualquer número inteiro inalterado: a · (+1) = a.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 60,
        q: 'Um produto possui <strong>5 fatores negativos</strong> e <strong>2 fatores positivos</strong> (todos diferentes de zero). O sinal do resultado será:',
        alts: [
          'Positivo, pois há mais de dois fatores.',
          'Positivo, pois há 2 fatores positivos.',
          'Zero, pois mistura sinais.',
          'Negativo, pois a quantidade de fatores negativos (5) é ímpar.'
        ],
        correta: 3,
        res: 'Cada par de fatores negativos dá (+); como 5 é ímpar, sobra um sinal (−) e o produto é negativo.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 60,
        q: 'Qual é o resultado da multiplicação com quatro fatores exibida no painel?',
        svg: SVG_M10_QUATRO_FATORES,
        alts: ['+24', '−24', '−12', '+12'],
        correta: 1,
        res: 'São 3 fatores negativos (ímpar → sinal −) e 2 · 3 · 1 · 4 = 24; logo −24.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 60,
        q: 'Uma tarifa bancária mensal de <strong>−R$ 35</strong> é descontada durante <strong>4 meses</strong> seguidos. Qual multiplicação representa o impacto total?',
        alts: [
          '(+4) · (−35) = −R$ 140',
          '(−4) · (−35) = +R$ 140',
          '(+4) · (+35) = +R$ 140',
          '(+4) · (−35) = −R$ 120'
        ],
        correta: 0,
        res: 'Quatro descontos iguais de R$ 35 correspondem a (+4) · (−35) = −R$ 140.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 60,
        q: 'Aplicando corretamente a <strong>propriedade distributiva</strong> em <strong>(−3) · [(+5) + (−2)]</strong>, obtemos:',
        alts: [
          '(−3)·(+5) + (−2) = −17',
          '−15 − 6 = −21',
          '(−3)·(+5) + (−3)·(−2) = −15 + 6 = −9',
          '+15 − 6 = +9'
        ],
        correta: 2,
        res: 'O fator (−3) multiplica cada parcela dentro dos colchetes: −15 + 6 = −9.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 90,
        q: 'Para dois inteiros <strong>a</strong> e <strong>b</strong>, sabe-se que <strong>a · b &gt; 0</strong> e <strong>a + b &lt; 0</strong>. O que é verdade sobre os sinais de <strong>a</strong> e <strong>b</strong>?',
        alts: [
          'Ambos são positivos.',
          'Ambos são negativos.',
          'Um é positivo e o outro é negativo.',
          'Um deles é zero.'
        ],
        correta: 1,
        res: 'Produto positivo indica sinais iguais; como a soma é negativa, os dois precisam ser negativos.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10',
        tempo: 90,
        q: 'Calcule o produto: <strong>(−2) · (−3) · (+4) · (−1) · (−5)</strong>.',
        alts: ['−120', '−60', '+60', '+120'],
        correta: 3,
        res: 'Há 4 fatores negativos (quantidade par → sinal +) e 2 · 3 · 4 · 1 · 5 = 120 → +120.'
      }
    ]
  };
})();
