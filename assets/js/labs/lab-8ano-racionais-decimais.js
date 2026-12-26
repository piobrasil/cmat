/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Raio-X da Fração (Decimal Exato vs Dízima)
   Livro 1 • Grupo 1 • Capítulo 2 • Módulo 3 (Introdução aos números racionais)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  function mdc(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = b; b = a % b; a = t; }
    return a || 1;
  }

  function analisarFracao(n, d) {
    var g = mdc(n, d);
    var p = n / g;
    var q = d / g;

    // Decomposição de q
    var temp = q;
    var c2 = 0, c5 = 0;
    while (temp % 2 === 0) { temp /= 2; c2++; }
    while (temp % 5 === 0) { temp /= 5; c5++; }

    var tipo = '';
    if (temp === 1) {
      tipo = (q === 1) ? 'Número Inteiro (Decimal Exato)' : 'Decimal Exato';
    } else if (c2 === 0 && c5 === 0) {
      tipo = 'Dízima Periódica Simples';
    } else {
      tipo = 'Dízima Periódica Composta';
    }

    // Divisão longa exata para achar anteperíodo e período
    var inteiro = Math.floor(p / q);
    var resto = p % q;
    var vistos = {};
    var digitos = [];
    var inicioPeriodo = -1;

    while (resto !== 0 && digitos.length < 30) {
      if (vistos[resto] !== undefined) {
        inicioPeriodo = vistos[resto];
        break;
      }
      vistos[resto] = digitos.length;
      resto *= 10;
      digitos.push(Math.floor(resto / q));
      resto = resto % q;
    }

    var decimalHtml = String(inteiro);
    var anteperiodo = '';
    var periodo = '';
    if (digitos.length > 0) {
      if (inicioPeriodo === -1) {
        decimalHtml += ',' + digitos.join('');
      } else {
        anteperiodo = digitos.slice(0, inicioPeriodo).join('');
        periodo = digitos.slice(inicioPeriodo).join('');
        decimalHtml += ',' + anteperiodo + '<span style="text-decoration:overline; color:#7c3aed; font-weight:800;">' + periodo + '</span>';
      }
    }

    // Fatores primos de q
    var fatores = [];
    var t2 = q;
    for (var f = 2; f * f <= t2; f++) {
      var cnt = 0;
      while (t2 % f === 0) { t2 /= f; cnt++; }
      if (cnt > 0) fatores.push(cnt > 1 ? (f + '<sup>' + cnt + '</sup>') : String(f));
    }
    if (t2 > 1) fatores.push(String(t2));
    if (!fatores.length) fatores.push('1');

    return {
      p: p, q: q, g: g, tipo: tipo,
      decimalHtml: decimalHtml,
      anteperiodo: anteperiodo, periodo: periodo,
      fatoresHtml: fatores.join(' · ')
    };
  }

  var BANCO = {
    nivel1: [
      {
        enunciado: 'A fração <strong>3/4</strong> corresponde a qual representação decimal?',
        opcoes: ['0,75 (decimal exato)', '0,34 (decimal exato)', '0,7575... (dízima simples)', '1,333... (dízima simples)'],
        correta: 0,
        explicacao: '3 ÷ 4 = 0,75, um decimal exato pois o denominador 4 = 2² só tem fator 2.'
      },
      {
        enunciado: 'Qual é o período da dízima periódica <strong>2,737373...</strong>?',
        opcoes: ['73', '2', '7', '273'],
        correta: 0,
        explicacao: 'O bloco de algarismos que se repete infinitamente após a vírgula é 73.'
      },
      {
        enunciado: 'A fração irredutível <strong>1/3</strong> gera:',
        opcoes: ['Uma dízima periódica simples (0,333...)', 'Um decimal exato (0,3)', 'Uma dízima periódica composta', 'Um número inteiro'],
        correta: 0,
        explicacao: '1 ÷ 3 = 0,333... — o período 3 começa logo após a vírgula (dízima simples).'
      },
      {
        enunciado: 'Na dízima periódica composta <strong>0,41555...</strong>, qual é o anteperíodo (parte não periódica)?',
        opcoes: ['41', '5', '15', '0'],
        correta: 0,
        explicacao: 'Entre a vírgula e o período 5 aparecem os algarismos 41.'
      },
      {
        enunciado: 'A fração <strong>5/8</strong> corresponde a qual número decimal exato?',
        opcoes: ['0,58', '0,625', '0,65', '0,75'],
        correta: 1,
        explicacao: '5 ÷ 8 = 0,625 (o denominador 8 = 2³ contém apenas o fator primo 2).'
      }
    ],
    nivel2: [
      {
        enunciado: 'Sem efetuar a divisão, qual destas frações irredutíveis gera um <strong>decimal exato</strong>?',
        opcoes: ['7/20', '5/12', '4/15', '2/7'],
        correta: 0,
        explicacao: '20 = 2² · 5 possui apenas os fatores primos 2 e 5, garantindo decimal exato (0,35).'
      },
      {
        enunciado: 'A fração irredutível <strong>5/6</strong> gera uma dízima periódica:',
        opcoes: ['Composta (0,8333...)', 'Simples (0,8383...)', 'Decimal exato (0,83)', 'Inteira'],
        correta: 0,
        explicacao: 'Como 6 = 2 · 3 mistura fator 2 com fator 3, a dízima é composta: 0,8333...'
      },
      {
        enunciado: 'Qual fração abaixo gera uma <strong>dízima periódica simples</strong>?',
        opcoes: ['4/9', '1/6', '3/8', '7/30'],
        correta: 0,
        explicacao: 'O denominador 9 = 3² não possui fatores 2 nem 5, gerando dízima simples (0,444...).'
      },
      {
        enunciado: 'Todo número decimal exato e toda dízima periódica pertencem ao conjunto:',
        opcoes: ['Dos números racionais (ℚ)', 'Apenas dos inteiros (ℤ)', 'Dos números irracionais', 'Apenas dos naturais (ℕ)'],
        correta: 0,
        explicacao: 'Todo decimal exato ou dízima periódica pode ser escrito como fração a/b (b ≠ 0), pertencendo a ℚ.'
      },
      {
        enunciado: 'Qual é a fração geratriz irredutível da dízima periódica simples <strong>0,666...</strong>?',
        opcoes: ['2/3', '6/10', '3/5', '1/6'],
        correta: 0,
        explicacao: 'A geratriz é 6/9; simplificando por 3, obtemos 2/3.'
      }
    ],
    nivel3: [
      {
        enunciado: 'A fração <strong>9/12</strong> (atenção: simplifique antes!) gera:',
        opcoes: ['Um decimal exato (0,75)', 'Uma dízima composta', 'Uma dízima simples', 'Um número irracional'],
        correta: 0,
        explicacao: 'Simplificando por 3, temos 9/12 = 3/4. Como 4 = 2², é decimal exato (0,75).'
      },
      {
        enunciado: 'Se uma fração irredutível tem denominador <strong>150 = 2 · 3 · 5²</strong>, sua forma decimal será:',
        opcoes: ['Dízima periódica composta', 'Decimal exato', 'Dízima periódica simples', 'Número inteiro'],
        correta: 0,
        explicacao: 'Por conter fatores 2 e 5 junto com outro fator primo (3), produz dízima periódica composta.'
      },
      {
        enunciado: 'Sem fazer a divisão, a fração <strong>14/35</strong> (atenção: simplifique antes!) gera:',
        opcoes: ['Dízima periódica simples', 'Dízima periódica composta', 'Decimal exato (0,4)', 'Número irracional'],
        correta: 2,
        explicacao: 'Simplificando por 7, temos 14/35 = 2/5. Como o denominador é 5, trata-se de um decimal exato (0,4).'
      },
      {
        enunciado: 'Qual é a fração geratriz irredutível da dízima periódica composta <strong>0,1666...</strong>?',
        opcoes: ['1/6', '1/9', '16/99', '15/99'],
        correta: 0,
        explicacao: 'Pela regra da geratriz: (16 − 1)/90 = 15/90; simplificando por 15, obtemos 1/6.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-racionais');
    if (!svg) return;
    iniciado = true;

    var rngNum = document.getElementById('rng-rac-num');
    var rngDen = document.getElementById('rng-rac-den');
    var valNum = document.getElementById('val-rac-num');
    var valDen = document.getElementById('val-rac-den');
    var elIrr = document.getElementById('rac-irredutivel');
    var elDec = document.getElementById('rac-decimal');
    var elTipo = document.getElementById('rac-tipo');
    var elFat = document.getElementById('rac-fatores');
    var camada = document.getElementById('camada-rac-dinamica');

    function atualizar() {
      var n = parseInt(rngNum.value, 10);
      var d = parseInt(rngDen.value, 10);
      valNum.textContent = String(n);
      valDen.textContent = String(d);

      var info = analisarFracao(n, d);
      elIrr.innerHTML = '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>' +
        (info.g > 1 ? (' = <span class="frac"><span class="num">' + info.p + '</span><span class="den">' + info.q + '</span></span>') : ' (já irredutível)');
      elDec.innerHTML = info.decimalHtml;
      elTipo.textContent = info.tipo;
      elFat.innerHTML = 'Denominador irredutível <strong>' + info.q + '</strong> = ' + info.fatoresHtml;

      var cor = info.tipo.indexOf('Exato') !== -1 ? '#16a34a' : (info.tipo.indexOf('Simples') !== -1 ? '#2563eb' : '#7c3aed');
      var bgCor = info.tipo.indexOf('Exato') !== -1 ? '#f0fdf4' : (info.tipo.indexOf('Simples') !== -1 ? '#eff6ff' : '#f5f3ff');

      var h = '';
      // Card visual no SVG
      h += '<rect x="28" y="24" width="384" height="252" rx="14" fill="' + bgCor + '" stroke="' + cor + '" stroke-width="2"/>';
      h += '<text x="220" y="56" text-anchor="middle" font-size="13" font-weight="800" fill="' + cor + '">' + info.tipo.toUpperCase() + '</text>';

      // Fração irredutível grande
      h += '<text x="115" y="128" text-anchor="middle" font-size="30" font-weight="800" fill="#0f172a">' + info.p + '</text>';
      h += '<line x1="78" y1="140" x2="152" y2="140" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>';
      h += '<text x="115" y="174" text-anchor="middle" font-size="30" font-weight="800" fill="#0f172a">' + info.q + '</text>';

      // Seta
      h += '<text x="184" y="148" text-anchor="middle" font-size="24" font-weight="800" fill="#64748b">=</text>';

      // Decimal
      var decTexto = (n / d).toFixed(6).replace('.', ',');
      if (info.periodo) {
        decTexto = Math.floor(info.p / info.q) + ',' + info.anteperiodo + '(' + info.periodo + ')...';
      } else {
        decTexto = String(info.p / info.q).replace('.', ',');
      }
      h += '<text x="305" y="149" text-anchor="middle" font-size="24" font-weight="800" fill="' + cor + '">' + decTexto + '</text>';

      // Diagnóstico dos fatores
      var msgRegra = info.tipo.indexOf('Exato') !== -1
        ? 'Apenas fatores 2 e/ou 5 no denominador → Decimal Exato'
        : (info.tipo.indexOf('Simples') !== -1
          ? 'Sem fatores 2 nem 5 no denominador → Dízima Simples'
          : 'Mistura 2 ou 5 com outros primos → Dízima Composta');
      h += '<rect x="48" y="210" width="344" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>';
      h += '<text x="220" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + msgRegra + '</text>';

      camada.innerHTML = h;
    }

    rngNum.addEventListener('input', atualizar);
    rngDen.addEventListener('input', atualizar);

    document.querySelectorAll('.btn-atalho-rac').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngNum.value = btn.getAttribute('data-n');
        rngDen.value = btn.getAttribute('data-d');
        atualizar();
      });
    });

    var btnsModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pExp.style.display = (modo === 'explorar') ? 'block' : 'none';
        pDes.style.display = (modo === 'desafio') ? 'block' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'lab-desafio-box',
            top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l01-mod-03',
            titulo: 'Desafio: Números Racionais',
            banco: BANCO
          });
        }
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  document.addEventListener('cmat:tabchange', function (ev) {
    if (ev.detail && ev.detail.aba === 'lab') iniciar();
  });
})();
