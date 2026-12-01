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
    if (c > 0) fix = fix.replace(/\.?0+$/, '');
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
      badgeTxt.textContent = 'DESAFIO ATIVO — ORIENTE A 2ª FLECHA ANTES DE CALCULAR';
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
    byId('svg-rt-r2c1').textContent = (tipoAtivo === 'direta') ? 'x' : fmtBr(c, 1);
    byId('svg-rt-r2c2').textContent = (tipoAtivo === 'direta') ? fmtBr(c, 1) : 'x';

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
    byId('svg-rt-r2c1').textContent = String(d.r2c1);
    byId('svg-rt-r2c2').textContent = String(d.r2c2);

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
    byId('painel-rt-explorar').style.display = (modoAtual === 'explorar') ? 'block' : 'none';
    byId('painel-rt-desafio').style.display = (modoAtual === 'desafio') ? 'block' : 'none';
    if (modoAtual === 'explorar') {
      renderizarExplorar();
    } else {
      if (!desafioAtual) sortearDesafio();
      else renderizarDesafio();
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
})();
