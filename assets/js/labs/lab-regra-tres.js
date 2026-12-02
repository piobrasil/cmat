/* =========================================================================
   CMAT — Laboratório Interativo: Regra de Três + Desafio Oriente as Flechas
   Livro 1 • Grupo 1 • Módulos 5, 6 e 7
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modoAtual = 'explorar';
  var tipoAtivo = 'direta';
  var desafioAtual = null;
  var flechaEscolhida = null; // 'direta' | 'inversa' | null
  var desafioRevelado = false;
  var desafioQuizMontado = false;

  var BANCO_REGRA_TRES = {
    nivel1: [
      {
        enunciado: 'Uma padaria usa <strong>3 kg</strong> de farinha para produzir <strong>60 pães</strong>. Quantos pães produzirá com <strong>5 kg</strong> de farinha?',
        opcoes: ['100 pães', '90 pães', '120 pães', '80 pães'],
        correta: 0,
        explicacao: 'Grandezas diretamente proporcionais: 3/5 = 60/x ⇒ x = (60 × 5) ÷ 3 = 100 pães.'
      },
      {
        enunciado: 'Para percorrer um trajeto fixo, a <strong>velocidade média</strong> e o <strong>tempo de viagem</strong> são grandezas:',
        opcoes: ['Inversamente proporcionais', 'Diretamente proporcionais', 'Sempre iguais', 'Não relacionadas'],
        correta: 0,
        explicacao: 'Para a mesma distância, quanto maior a velocidade, menor o tempo gasto (flechas em sentidos opostos).'
      },
      {
        enunciado: 'Se <strong>4 cadernos</strong> custam <strong>R$ 56,00</strong>, quanto custarão <strong>7 cadernos</strong> iguais?',
        opcoes: ['R$ 98,00', 'R$ 84,00', 'R$ 112,00', 'R$ 91,00'],
        correta: 0,
        explicacao: 'Cada caderno custa 56 ÷ 4 = R$ 14,00. Logo, 7 × 14 = R$ 98,00.'
      },
      {
        enunciado: 'Duas torneiras iguais enchem uma caixa d’água em <strong>6 horas</strong>. Em quantas horas <strong>4 torneiras</strong> idênticas encherão a mesma caixa?',
        opcoes: ['3 horas', '12 horas', '4 horas', '2 horas'],
        correta: 0,
        explicacao: 'Grandezas inversamente proporcionais: dobrando o número de torneiras, o tempo cai pela metade (6 ÷ 2 = 3 h).'
      },
      {
        enunciado: 'Uma impressora imprime <strong>30 páginas</strong> em <strong>2 minutos</strong>. Quantas páginas imprimirá em <strong>9 minutos</strong> no mesmo ritmo?',
        opcoes: ['135 páginas', '120 páginas', '150 páginas', '90 páginas'],
        correta: 0,
        explicacao: 'Diretamente proporcionais: 15 páginas/min × 9 min = 135 páginas.'
      },
      {
        enunciado: 'Se <strong>3 operários</strong> fazem um muro em <strong>10 dias</strong>, em quantos dias <strong>6 operários</strong> no mesmo ritmo farão o mesmo muro?',
        opcoes: ['5 dias', '20 dias', '6 dias', '4 dias'],
        correta: 0,
        explicacao: 'Inversamente proporcionais: 3 × 10 = 6 × x ⇒ x = 5 dias.'
      },
      {
        enunciado: 'Um carro percorre <strong>120 km</strong> com <strong>10 litros</strong> de combustível. Quantos litros gastará para percorrer <strong>300 km</strong>?',
        opcoes: ['25 litros', '20 litros', '30 litros', '18 litros'],
        correta: 0,
        explicacao: 'Diretamente proporcionais: 120/300 = 10/x ⇒ x = 3 000 ÷ 120 = 25 L.'
      },
      {
        enunciado: 'Ao comparar <strong>número de pessoas</strong> e <strong>tempo que dura um estoque fixo de alimentos</strong> (mesmo consumo por pessoa), essas grandezas são:',
        opcoes: ['Inversamente proporcionais', 'Diretamente proporcionais', 'Constantes', 'Lineares crescentes'],
        correta: 0,
        explicacao: 'Com mais pessoas consumindo o mesmo estoque, os alimentos duram menos tempo.'
      },
      {
        enunciado: 'Uma máquina fabrica <strong>80 peças</strong> em <strong>4 horas</strong>. Quantas peças fabrica em <strong>7 horas</strong>?',
        opcoes: ['140 peças', '120 peças', '160 peças', '110 peças'],
        correta: 0,
        explicacao: '20 peças por hora × 7 horas = 140 peças.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Uma equipe de <strong>6 operários</strong> conclui uma tarefa em <strong>12 dias</strong>. Em quantos dias <strong>9 operários</strong> no mesmo ritmo concluirão a mesma tarefa?',
        opcoes: ['8 dias', '18 dias', '9 dias', '6 dias'],
        correta: 0,
        explicacao: 'Inversamente proporcionais: 6 × 12 = 9 × x ⇒ 9x = 72 ⇒ x = 8 dias.'
      },
      {
        enunciado: 'A <strong>80 km/h</strong>, um ônibus faz uma viagem em <strong>6 horas</strong>. Se a velocidade passar para <strong>100 km/h</strong>, qual será o tempo de viagem?',
        opcoes: ['4,8 horas', '7,5 horas', '5,0 horas', '4,5 horas'],
        correta: 0,
        explicacao: 'Inversamente proporcionais: 80 × 6 = 100 × x ⇒ x = 480 ÷ 100 = 4,8 h (4 h 48 min).'
      },
      {
        enunciado: 'Para pintar uma parede de <strong>36 m<sup>2</sup></strong>, um pintor gasta <strong>4,5 litros</strong> de tinta. Quantos litros gastará em uma parede de <strong>60 m<sup>2</sup></strong>?',
        opcoes: ['7,5 litros', '6,0 litros', '8,0 litros', '9,0 litros'],
        correta: 0,
        explicacao: 'Diretamente proporcionais: 36/60 = 4,5/x ⇒ x = (60 × 4,5) ÷ 36 = 7,5 L.'
      },
      {
        enunciado: 'Cinco bombas idênticas esvaziam uma piscina em <strong>12 horas</strong>. Se uma bomba quebrar (restando 4), em quantas horas a piscina será esvaziada?',
        opcoes: ['15 horas', '9,6 horas', '14 horas', '16 horas'],
        correta: 0,
        explicacao: 'Inversamente proporcionais: 5 × 12 = 4 × x ⇒ x = 60 ÷ 4 = 15 horas.'
      },
      {
        enunciado: 'Uma esteira percorre <strong>14 m</strong> em <strong>5 segundos</strong>. Mantendo a velocidade constante, quantos metros percorrerá em <strong>18 segundos</strong>?',
        opcoes: ['50,4 m', '48,0 m', '54,0 m', '45,2 m'],
        correta: 0,
        explicacao: 'Diretamente proporcionais: x = (14 × 18) ÷ 5 = 252 ÷ 5 = 50,4 m.'
      },
      {
        enunciado: 'Um criador tem ração para alimentar <strong>15 cavalos</strong> durante <strong>24 dias</strong>. Se comprar mais <strong>3 cavalos</strong> (total 18), quantos dias durará a mesma ração?',
        opcoes: ['20 dias', '28,8 dias', '18 dias', '21 dias'],
        correta: 0,
        explicacao: 'Inversamente proporcionais: 15 × 24 = 18 × x ⇒ x = 360 ÷ 18 = 20 dias.'
      },
      {
        enunciado: 'Em uma gráfica, <strong>3 máquinas</strong> produzem um lote em <strong>8 horas</strong>. Quantas máquinas iguais são necessárias para produzir o mesmo lote em <strong>6 horas</strong>?',
        opcoes: ['4 máquinas', '2 máquinas', '5 máquinas', '6 máquinas'],
        correta: 0,
        explicacao: 'Inversamente proporcionais: 3 × 8 = x × 6 ⇒ x = 24 ÷ 6 = 4 máquinas.'
      },
      {
        enunciado: 'Um relógio atrasa <strong>12 segundos</strong> a cada <strong>4 horas</strong>. Quantos segundos atrasará em um dia inteiro (<strong>24 horas</strong>)?',
        opcoes: ['72 segundos', '48 segundos', '60 segundos', '96 segundos'],
        correta: 0,
        explicacao: 'Diretamente proporcionais: 24 ÷ 4 = 6 períodos; 6 × 12 = 72 segundos.'
      },
      {
        enunciado: 'Um trem a <strong>60 km/h</strong> percorre certo trajeto em <strong>5 horas</strong>. A <strong>40 km/h</strong>, quanto tempo levará no mesmo trajeto?',
        opcoes: ['7,5 horas', '3,3 horas', '7,0 horas', '8,0 horas'],
        correta: 0,
        explicacao: 'Inversamente proporcionais: 60 × 5 = 40 × x ⇒ x = 300 ÷ 40 = 7,5 horas.'
      }
    ],
    nivel3: [
      {
        enunciado: '<strong>Regra de três composta:</strong> 4 máquinas trabalhando 6 h/dia produzem <strong>240 peças</strong>. Quantas peças produzirão <strong>6 máquinas</strong> trabalhando <strong>5 h/dia</strong>?',
        opcoes: ['300 peças', '360 peças', '280 peças', '432 peças'],
        correta: 0,
        explicacao: 'Peças são diretamente proporcionais a máquinas e horas/dia: 240/x = (4/6) · (6/5) = 24/30 = 4/5 ⇒ x = 300 peças.'
      },
      {
        enunciado: '<strong>Regra de três composta:</strong> 6 operários, trabalhando 8 h/dia, concluem uma obra em <strong>10 dias</strong>. Em quantos dias <strong>8 operários</strong> trabalhando <strong>6 h/dia</strong> concluirão a mesma obra?',
        opcoes: ['10 dias', '8 dias', '12 dias', '15 dias'],
        correta: 0,
        explicacao: 'Total de horas-homem = 6 × 8 × 10 = 480. No novo cenário: 8 × 6 × x = 480 ⇒ 48x = 480 ⇒ x = 10 dias.'
      },
      {
        enunciado: '<strong>Regra de três composta:</strong> 3 impressoras imprimem <strong>900 páginas</strong> em <strong>2 horas</strong>. Em quantas horas <strong>5 impressoras</strong> imprimirão <strong>3 000 páginas</strong>?',
        opcoes: ['4 horas', '3 horas', '5 horas', '6 horas'],
        correta: 0,
        explicacao: 'Cada impressora faz 150 pág/h. 5 impressoras fazem 750 pág/h. Tempo = 3 000 ÷ 750 = 4 horas.'
      },
      {
        enunciado: 'Um grupo de <strong>12 operários</strong> faz uma obra em <strong>15 dias</strong>. Após <strong>5 dias</strong> de trabalho, 2 operários saem. Em quantos dias os <strong>10 restantes</strong> terminarão o que falta?',
        opcoes: ['12 dias', '10 dias', '14 dias', '15 dias'],
        correta: 0,
        explicacao: 'Faltavam 10 dias para 12 operários (120 dias-operário). Com 10 operários: 120 ÷ 10 = 12 dias.'
      },
      {
        enunciado: '<strong>Regra de três composta:</strong> 5 costureiras fazem <strong>20 uniformes</strong> em <strong>4 dias</strong>. Quantas costureiras farão <strong>48 uniformes</strong> em <strong>6 dias</strong>?',
        opcoes: ['8 costureiras', '6 costureiras', '10 costureiras', '9 costureiras'],
        correta: 0,
        explicacao: 'Cada costureira faz 1 uniforme/dia (20 ÷ (5×4)). Para 48 uniformes em 6 dias, precisam-se 48 ÷ 6 = 8 costureiras.'
      },
      {
        enunciado: '<strong>Regra de três composta:</strong> 2 caminhões transportam <strong>16 toneladas</strong> em <strong>4 viagens</strong> cada. Quantas viagens cada caminhão fará se forem <strong>4 caminhões</strong> para <strong>24 toneladas</strong>?',
        opcoes: ['3 viagens', '6 viagens', '4 viagens', '2 viagens'],
        correta: 0,
        explicacao: 'Cada viagem de 1 caminhão leva 16 ÷ (2×4) = 2 t. 4 caminhões levam 8 t por rodada ⇒ 24 ÷ 8 = 3 viagens.'
      },
      {
        enunciado: 'Um carro a <strong>75 km/h</strong> percorre uma distância em <strong>4 horas</strong>. Qual deve ser a velocidade para percorrer a mesma distância em <strong>3 horas e 20 minutos</strong>?',
        opcoes: ['90 km/h', '85 km/h', '95 km/h', '100 km/h'],
        correta: 0,
        explicacao: 'Distância = 75 × 4 = 300 km. Tempo = 3 h 20 min = 10/3 h. Velocidade = 300 ÷ (10/3) = 90 km/h.'
      },
      {
        enunciado: '<strong>Regra de três composta:</strong> 8 lâmpadas ligadas 5 h/dia consomem <strong>40 kWh</strong> em 10 dias. Quanto consomem <strong>6 lâmpadas</strong> ligadas <strong>4 h/dia</strong> em <strong>15 dias</strong>?',
        opcoes: ['36 kWh', '32 kWh', '45 kWh', '48 kWh'],
        correta: 0,
        explicacao: '8×5×10 = 400 lâmpada-horas → 40 kWh (0,1 kWh cada). 6×4×15 = 360 lâmpada-horas → 36 kWh.'
      },
      {
        enunciado: '<strong>Regra de três composta:</strong> 5 digitadores digitam <strong>150 páginas</strong> trabalhando <strong>3 horas</strong>. Quantas páginas <strong>4 digitadores</strong> digitarão em <strong>5 horas</strong>?',
        opcoes: ['200 páginas', '180 páginas', '240 páginas', '160 páginas'],
        correta: 0,
        explicacao: 'Cada digitador faz 150 ÷ (5×3) = 10 pág/h. Logo, 4 × 5 × 10 = 200 páginas.'
      }
    ]
  };

  var cenarios = {
    direta: {
      rotulo: 'Grandezas Diretamente Proporcionais',
      g1Nome: 'Distância', g1Un: 'm',
      g2Nome: 'Tempo', g2Un: 's',
      v1: 8, v2: 5, v3: 9,
      min1: 2, max1: 40, step1: 1,
      min2: 1, max2: 20, step2: 1,
      min3: 1, max3: 25, step3: 1,
      desc: 'Na esteira com velocidade constante, aumentar o tempo aumenta proporcionalmente a distância percorrida. As flechas apontam no mesmo sentido.'
    },
    inversa: {
      rotulo: 'Grandezas Inversamente Proporcionais',
      g1Nome: 'Velocidade', g1Un: 'km/h',
      g2Nome: 'Tempo', g2Un: 'h',
      v1: 60, v2: 5, v3: 40,
      min1: 20, max1: 120, step1: 5,
      min2: 1, max2: 12, step2: 1,
      min3: 20, max3: 120, step3: 5,
      desc: 'Para o mesmo trajeto de trem, reduzir a velocidade aumenta o tempo de viagem. As flechas apontam em sentidos contrários e uma das razões deve ser invertida.'
    }
  };

  var BANCO_DESAFIOS = [
    {
      tipo: 'inversa',
      enunciado: 'Uma equipe de 6 operários conclui uma obra em 12 dias. Mantendo o mesmo ritmo, em quantos dias 9 operários concluirão a mesma obra?',
      col1: 'Operários', col2: 'Tempo (dias)',
      r1c1: 6, r1c2: 12, r2c1: 9, r2c2: 'x',
      x: 8, unX: 'dias',
      explicacao: 'Mais operários reduzem o tempo de obra → grandezas inversamente proporcionais.'
    },
    {
      tipo: 'direta',
      enunciado: 'Um carro percorre 180 km consumindo 15 litros de combustível. Nas mesmas condições, quantos quilômetros percorrerá com 25 litros?',
      col1: 'Distância (km)', col2: 'Combustível (L)',
      r1c1: 180, r1c2: 15, r2c1: 'x', r2c2: 25,
      x: 300, unX: 'km',
      explicacao: 'Mais combustível permite percorrer maior distância → grandezas diretamente proporcionais.'
    },
    {
      tipo: 'inversa',
      enunciado: 'Três torneiras idênticas enchem um reservatório em 8 horas. Se forem abertas 4 torneiras iguais, em quantas horas o reservatório ficará cheio?',
      col1: 'Torneiras', col2: 'Tempo (h)',
      r1c1: 3, r1c2: 8, r2c1: 4, r2c2: 'x',
      x: 6, unX: 'h',
      explicacao: 'Mais torneiras abertas enchem o tanque em menos tempo → grandezas inversamente proporcionais.'
    },
    {
      tipo: 'direta',
      enunciado: 'Uma impressora imprime 45 páginas em 3 minutos. Mantendo a mesma velocidade, quantas páginas imprimirá em 7 minutos?',
      col1: 'Páginas', col2: 'Tempo (min)',
      r1c1: 45, r1c2: 3, r2c1: 'x', r2c2: 7,
      x: 105, unX: 'páginas',
      explicacao: 'Mais tempo de impressão produz mais páginas → grandezas diretamente proporcionais.'
    },
    {
      tipo: 'inversa',
      enunciado: 'A 80 km/h, um ônibus faz um trajeto em 6 horas. Se a velocidade média passar para 100 km/h, em quantas horas fará o mesmo trajeto?',
      col1: 'Velocidade (km/h)', col2: 'Tempo (h)',
      r1c1: 80, r1c2: 6, r2c1: 100, r2c2: 'x',
      x: 4.8, unX: 'h',
      explicacao: 'Maior velocidade diminui o tempo de viagem → grandezas inversamente proporcionais.'
    },
    {
      tipo: 'direta',
      enunciado: 'Para fazer 240 pães, uma padaria utiliza 12 kg de farinha. Quantos quilogramas de farinha são necessários para fazer 400 pães?',
      col1: 'Pães', col2: 'Farinha (kg)',
      r1c1: 240, r1c2: 12, r2c1: 400, r2c2: 'x',
      x: 20, unX: 'kg',
      explicacao: 'Mais pães exigem proporcionalmente mais farinha → grandezas diretamente proporcionais.'
    }
  ];

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtBr(n, casas) {
    if (window.CMAT && window.CMAT.fmtBr) return window.CMAT.fmtBr(n, casas);
    if (!isFinite(n)) return '—';
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) fix = fix.replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1');
    return fix.replace('.', ',');
  }

  function desenharFlechas(dir) {
    var setaEsq = byId('svg-seta-esq');
    var setaDir = byId('svg-seta-dir');
    var badge = byId('svg-rt-badge');
    var badgeTxt = byId('svg-rt-badge-txt');

    setaEsq.setAttribute('d', 'M56 88 L56 176 M48 166 L56 176 L64 166');
    setaEsq.setAttribute('stroke', '#2563eb');

    if (dir === 'direta') {
      setaDir.setAttribute('d', 'M384 88 L384 176 M376 166 L384 176 L392 166');
      setaDir.setAttribute('stroke', '#2563eb');
      badge.setAttribute('fill', '#eff6ff');
      badge.setAttribute('stroke', '#bfdbfe');
      badgeTxt.setAttribute('fill', '#1d4ed8');
      badgeTxt.textContent = 'MESMO SENTIDO → DIRETAMENTE PROPORCIONAIS';
    } else if (dir === 'inversa') {
      setaDir.setAttribute('d', 'M384 176 L384 88 M376 98 L384 88 L392 98');
      setaDir.setAttribute('stroke', '#dc2626');
      badge.setAttribute('fill', '#fef2f2');
      badge.setAttribute('stroke', '#fecaca');
      badgeTxt.setAttribute('fill', '#dc2626');
      badgeTxt.textContent = 'SENTIDOS CONTRÁRIOS → INVERTER UMA RAZÃO';
    } else {
      setaDir.setAttribute('d', 'M384 102 L384 162');
      setaDir.setAttribute('stroke', '#94a3b8');
      badge.setAttribute('fill', '#f8fafc');
      badge.setAttribute('stroke', '#cbd5e1');
      badgeTxt.setAttribute('fill', '#475569');
      badgeTxt.textContent = 'DESAFIO: ORIENTE A 2ª FLECHA ANTES DE CALCULAR';
    }
  }

  function estilizarCelulaTabela(el, val) {
    if (!el) return;
    el.textContent = String(val);
    if (String(val) === 'x') {
      el.setAttribute('font-family', 'Georgia, serif');
      el.setAttribute('font-style', 'italic');
      el.setAttribute('font-size', '17');
      el.setAttribute('font-weight', '700');
      el.setAttribute('fill', '#2563eb');
    } else {
      el.setAttribute('font-family', 'ui-monospace, Menlo, monospace');
      el.setAttribute('font-style', 'normal');
      el.setAttribute('font-size', '16');
      el.setAttribute('font-weight', '800');
      el.setAttribute('fill', '#0f172a');
    }
  }

  function renderizarExplorar() {
    var cfg = cenarios[tipoAtivo];
    var a = parseFloat(byId('rng-rt-1').value);
    var b = parseFloat(byId('rng-rt-2').value);
    var c = parseFloat(byId('rng-rt-3').value);
    var x = (tipoAtivo === 'direta') ? (a * c) / b : (a * b) / c;

    byId('val-rt-1').textContent = fmtBr(a, 1) + ' ' + cfg.g1Un;
    byId('val-rt-2').textContent = fmtBr(b, 1) + ' ' + cfg.g2Un;
    byId('val-rt-3').textContent = fmtBr(c, 1) + ' ' + (tipoAtivo === 'direta' ? cfg.g2Un : cfg.g1Un);

    byId('svg-rt-col1').textContent = cfg.g1Nome + ' (' + cfg.g1Un + ')';
    byId('svg-rt-col2').textContent = cfg.g2Nome + ' (' + cfg.g2Un + ')';
    byId('svg-rt-r1c1').textContent = fmtBr(a, 1);
    byId('svg-rt-r1c2').textContent = fmtBr(b, 1);
    estilizarCelulaTabela(byId('svg-rt-r2c1'), (tipoAtivo === 'direta') ? 'x' : fmtBr(c, 1));
    estilizarCelulaTabela(byId('svg-rt-r2c2'), (tipoAtivo === 'direta') ? fmtBr(c, 1) : 'x');

    desenharFlechas(tipoAtivo);

    var elPasso = byId('rt-equacao-box');
    if (tipoAtivo === 'direta') {
      elPasso.innerHTML =
        '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:var(--blue); margin-bottom:0.35rem;">Proporção Direta (mantém a ordem das razões)</div>' +
        '<div class="m-expr m-expr-md">' +
          '<span class="frac"><span class="num">' + fmtBr(a, 1) + '</span><span class="den m-var">x</span></span>' +
          '<span>=</span>' +
          '<span class="frac"><span class="num">' + fmtBr(b, 1) + '</span><span class="den">' + fmtBr(c, 1) + '</span></span>' +
          '<span style="margin:0 0.35rem;">⇒</span>' +
          '<strong style="color:var(--green);"><span class="m-var">x</span> = ' + fmtBr(x, 2) + ' ' + cfg.g1Un + '</strong>' +
        '</div>';
    } else {
      elPasso.innerHTML =
        '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:var(--red); margin-bottom:0.35rem;">Proporção Inversa (inverte a 2ª razão antes de multiplicar)</div>' +
        '<div class="m-expr m-expr-md">' +
          '<span class="frac"><span class="num">' + fmtBr(a, 1) + '</span><span class="den">' + fmtBr(c, 1) + '</span></span>' +
          '<span>=</span>' +
          '<span class="frac" style="color:var(--red);"><span class="num m-var">x</span><span class="den">' + fmtBr(b, 1) + '</span></span>' +
          '<span style="margin:0 0.35rem;">⇒</span>' +
          '<strong style="color:var(--green);"><span class="m-var">x</span> = ' + fmtBr(x, 2) + ' ' + cfg.g2Un + '</strong>' +
        '</div>';
    }
    byId('rt-desc-cenario').textContent = cfg.desc;
  }

  function sortearDesafio() {
    var prox = desafioAtual;
    while (prox === desafioAtual) {
      prox = BANCO_DESAFIOS[Math.floor(Math.random() * BANCO_DESAFIOS.length)];
    }
    desafioAtual = prox;
    flechaEscolhida = null;
    desafioRevelado = false;
    byId('inp-rt-x').value = '';
    byId('rt-desafio-fb').textContent = '';
    document.querySelectorAll('.btn-rt-flecha').forEach(function (b) { b.classList.remove('ativo'); });
    renderizarDesafio();
  }

  function renderizarDesafio() {
    if (!desafioAtual) sortearDesafio();
    var d = desafioAtual;

    byId('rt-desafio-enunciado').textContent = d.enunciado;
    byId('svg-rt-col1').textContent = d.col1;
    byId('svg-rt-col2').textContent = d.col2;
    byId('svg-rt-r1c1').textContent = String(d.r1c1);
    byId('svg-rt-r1c2').textContent = String(d.r1c2);
    estilizarCelulaTabela(byId('svg-rt-r2c1'), d.r2c1);
    estilizarCelulaTabela(byId('svg-rt-r2c2'), d.r2c2);

    desenharFlechas(desafioRevelado ? d.tipo : flechaEscolhida);

    if (!desafioRevelado) {
      byId('rt-desc-cenario').textContent = 'Analise a situação-problema: ao aumentar a 1ª grandeza, a 2ª aumenta (direta) ou diminui (inversa)?';
      byId('rt-equacao-box').innerHTML = '<div style="font-size:0.84rem; color:var(--text-sec);">A equação resolvida aparecerá aqui após você conferir ou revelar a resolução.</div>';
    } else {
      byId('rt-desc-cenario').textContent = d.explicacao;
      var num1 = d.r1c1, den1 = d.r2c1;
      var num2 = (d.tipo === 'direta') ? d.r1c2 : d.r2c2;
      var den2 = (d.tipo === 'direta') ? d.r2c2 : d.r1c2;
      byId('rt-equacao-box').innerHTML =
        '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:' + (d.tipo === 'direta' ? 'var(--blue)' : 'var(--red)') + '; margin-bottom:0.35rem;">' +
          (d.tipo === 'direta' ? 'Proporção Direta' : 'Proporção Inversa (2ª razão invertida)') +
        '</div>' +
        '<div class="m-expr m-expr-md">' +
          '<span class="frac"><span class="num">' + num1 + '</span><span class="den">' + den1 + '</span></span>' +
          '<span>=</span>' +
          '<span class="frac"><span class="num">' + num2 + '</span><span class="den">' + den2 + '</span></span>' +
          '<span style="margin:0 0.35rem;">⇒</span>' +
          '<strong style="color:var(--green);"><span class="m-var">x</span> = ' + fmtBr(d.x, 2) + ' ' + d.unX + '</strong>' +
        '</div>';
    }
  }

  function conferirDesafio() {
    if (!desafioAtual) return;
    var fb = byId('rt-desafio-fb');
    if (!flechaEscolhida) {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Primeiro selecione o sentido da 2ª flecha (Direta ou Inversa).';
      return;
    }
    var bruto = byId('inp-rt-x').value.trim().replace(',', '.');
    var val = Number(bruto);
    if (!bruto || !isFinite(val)) {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Digite um valor numérico para x.';
      return;
    }

    var acertouFlecha = (flechaEscolhida === desafioAtual.tipo);
    var acertouX = (Math.abs(val - desafioAtual.x) < 0.02);

    if (acertouFlecha && acertouX) {
      desafioRevelado = true;
      fb.style.color = 'var(--green)';
      fb.textContent = 'Excelente! Você orientou corretamente as flechas e encontrou x = ' + fmtBr(desafioAtual.x, 2) + ' ' + desafioAtual.unX + '.';
      renderizarDesafio();
    } else if (!acertouFlecha) {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Atenção às flechas! Releia o problema: essas grandezas variam no mesmo sentido ou em sentidos opostos?';
    } else {
      fb.style.color = 'var(--purple)';
      fb.textContent = 'As flechas estão corretas (' + (desafioAtual.tipo === 'direta' ? 'Direta' : 'Inversa') + '), mas revise a conta para encontrar x!';
    }
  }

  function selecionarTipo(tipo) {
    tipoAtivo = tipo;
    var cfg = cenarios[tipo];
    document.querySelectorAll('.btn-tipo-rt').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-tipo') === tipo);
    });
    var r1 = byId('rng-rt-1'), r2 = byId('rng-rt-2'), r3 = byId('rng-rt-3');
    byId('lbl-rt-1').textContent = (tipo === 'direta') ? 'Distância inicial (m)' : 'Velocidade inicial (km/h)';
    byId('lbl-rt-2').textContent = (tipo === 'direta') ? 'Tempo inicial (s)' : 'Tempo inicial (h)';
    byId('lbl-rt-3').textContent = (tipo === 'direta') ? 'Novo tempo (s)' : 'Nova velocidade (km/h)';
    r1.min = cfg.min1; r1.max = cfg.max1; r1.step = cfg.step1; r1.value = cfg.v1;
    r2.min = cfg.min2; r2.max = cfg.max2; r2.step = cfg.step2; r2.value = cfg.v2;
    r3.min = cfg.min3; r3.max = cfg.max3; r3.step = cfg.step3; r3.value = cfg.v3;
    renderizarExplorar();
  }

  function atualizarModo() {
    var pExp = byId('painel-rt-explorar');
    var pFle = byId('painel-rt-flechas');
    var pTel = byId('painel-rt-telemetria');
    var pDes = byId('painel-rt-desafio');
    if (pExp) pExp.style.display = (modoAtual === 'explorar') ? 'block' : 'none';
    if (pFle) pFle.style.display = (modoAtual === 'flechas') ? 'block' : 'none';
    if (pTel) pTel.style.display = (modoAtual === 'desafio') ? 'none' : 'block';
    if (pDes) pDes.style.display = (modoAtual === 'desafio') ? 'block' : 'none';
    if (modoAtual === 'explorar') {
      renderizarExplorar();
    } else if (modoAtual === 'flechas') {
      if (!desafioAtual) sortearDesafio();
      else renderizarDesafio();
    } else if (modoAtual === 'desafio' && !desafioQuizMontado && window.CMAT_DESAFIO) {
      desafioQuizMontado = true;
      window.CMAT_DESAFIO.montar({
        containerId: 'rt-desafio-box',
        top5ContainerId: 'rt-top5-box',
        idAtividade: 'lab-mod-05-07-regra-tres',
        titulo: 'Desafio: Regra de Três Simples e Composta',
        tituloTop5: 'Desafio de Regra de Três (Mód. 5–7)',
        banco: BANCO_REGRA_TRES,
        tema: 'claro'
      });
    }
  }

  function iniciarLabRegraTres() {
    if (!byId('rng-rt-1')) return;

    document.querySelectorAll('.btn-rt-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoAtual = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-rt-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        atualizarModo();
      });
    });

    document.querySelectorAll('.btn-tipo-rt').forEach(function (btn) {
      btn.addEventListener('click', function () { selecionarTipo(btn.getAttribute('data-tipo')); });
    });

    ['rng-rt-1', 'rng-rt-2', 'rng-rt-3'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', renderizarExplorar);
    });

    byId('btn-redefinir-rt').addEventListener('click', function () { selecionarTipo(tipoAtivo); });

    document.querySelectorAll('.btn-rt-flecha').forEach(function (btn) {
      btn.addEventListener('click', function () {
        flechaEscolhida = btn.getAttribute('data-dir');
        document.querySelectorAll('.btn-rt-flecha').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        renderizarDesafio();
      });
    });

    byId('btn-rt-sortear').addEventListener('click', sortearDesafio);
    byId('btn-rt-conferir').addEventListener('click', conferirDesafio);
    byId('inp-rt-x').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); conferirDesafio(); }
    });
    byId('btn-rt-revelar').addEventListener('click', function () {
      if (!desafioAtual) return;
      desafioRevelado = true;
      byId('rt-desafio-fb').style.color = 'var(--blue)';
      byId('rt-desafio-fb').textContent = 'Resolução revelada: grandezas ' + (desafioAtual.tipo === 'direta' ? 'diretamente' : 'inversamente') + ' proporcionais, x = ' + fmtBr(desafioAtual.x, 2) + ' ' + desafioAtual.unX + '.';
      renderizarDesafio();
    });

    selecionarTipo('direta');
  }

  document.addEventListener('DOMContentLoaded', iniciarLabRegraTres);

  window.CMAT_LAB_REGRA_TRES = {
    BANCO_REGRA_TRES: BANCO_REGRA_TRES
  };
})();
