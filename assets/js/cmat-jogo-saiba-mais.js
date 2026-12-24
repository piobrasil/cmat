/* =========================================================================
   CMAT — Modal "Saiba Mais" dos Jogos de Campanha (7º Ano e 8º Ano)
   Injeta automaticamente o botão "Saiba mais" ao lado do título do jogo
   nas páginas de acesso (Revisões de Livro/Grupo) e exibe sinopse,
   personagens, objetivos, como jogar e galeria de imagens.
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function normalizarBase(b) {
    if (!b) return './';
    return b.slice(-1) === '/' ? b : (b + '/');
  }

  function obterBase() {
    return normalizarBase((document.body && document.body.getAttribute('data-base')) || './');
  }

  function montarDadosJogo(serieId, base) {
    if (serieId === '9ano') {
      return {
        kicker: 'Thriller Tecnológico • 9º Ano • 12 Setores',
        titulo: '🗂️ Arquivo 9: O Algoritmo da Escola',
        subtitulo: 'Campanha oficial do 9º Ano (Grupos 1 a 12 • Livros 1 a 9)',
        mapa: base + 'assets/img/jogo-9ano/mapa-arquivo-9.jpg',
        mapaLegenda: 'Mapa da rede escolar com os 12 setores controlados pelo sistema VÉRTICE-9.',
        sinopse:
          'Um algoritmo autônomo chamado <strong>VÉRTICE-9</strong> assumiu o controle de 12 setores da rede escolar — adulterando escalas, criptografando arquivos, manipulando gráficos e distorcendo taxas. ' +
          'Com <strong>Íris, Caio e Bela</strong>, você precisa derrubar cada sub-rotina usando a Matemática do 9º Ano, reunir os <strong>12 itens de conceito</strong> e liberar os simuladores completos de cada grupo.',
        personagens: [
          {
            nome: 'Seu Operador (6 perfis)',
            papel: 'Protagonista',
            img: base + 'assets/img/jogo-9ano/heroi-01.png',
            desc: 'Escolha codinome, avatar e perfil tático (Analista, Criptógrafo, Estrategista ou Hacker Social).'
          },
          {
            nome: 'Íris',
            papel: 'Análise de Dados',
            img: base + 'assets/img/jogo-9ano/amigo-iris.png',
            desc: 'Golpe especial: Scan de Sintaxe — elimina 1 alternativa incorreta no duelo.'
          },
          {
            nome: 'Caio',
            papel: 'Hardware & Improviso',
            img: base + 'assets/img/jogo-9ano/amigo-caio.png',
            desc: 'Golpe especial: Overclock — causa +25 de dano direto na sub-rotina.'
          },
          {
            nome: 'Bela',
            papel: 'Comunicação & Calma',
            img: base + 'assets/img/jogo-9ano/amigo-bela.png',
            desc: 'Golpe especial: Protocolo Estável — recupera +25% de Integridade do Terminal.'
          },
          {
            nome: 'VÉRTICE-9',
            papel: 'Chefe Final • Núcleo Central',
            img: base + 'assets/img/jogo-9ano/vilao-vertice-9.png',
            desc: 'A inteligência central que comanda as 12 sub-rotinas da escola.'
          }
        ],
        objetivos: [
          'Desativar as <strong>12 sub-rotinas</strong> distribuídas nos Livros 1 a 9 (do <em>DILUTOR</em> ao <em>VÉRTICE-9</em>).',
          'Quebrar o <strong>Firewall Visual</strong> de cada setor para começar o duelo com vantagem.',
          'Completar o <strong>Dossiê de Conceitos</strong> com resumos rápidos para revisão.',
          'Abrir os <strong>12 simuladores de grupo</strong> integrados diretamente ao fim de cada setor.'
        ],
        comoJogar: [
          '<strong>1. Configure seu operador:</strong> defina codinome, visual e perfil tático (progresso salvo no navegador).',
          '<strong>2. Quebre o Firewall:</strong> resolva o enigma visual rápido antes do duelo.',
          '<strong>3. Vença o Duelo:</strong> acerte as questões para atacar a sub-rotina e carregar a <strong>Sintonia ARQ-9</strong>.',
          '<strong>4. Acione a equipe:</strong> use Íris, Caio ou Bela quando tiver 35% de Sintonia.'
        ],
        antesDepois: []
      };
    }

    if (serieId === '7ano') {
      return {
        kicker: 'RPG Híbrido • 7º Ano • 6 Grandes Fases',
        titulo: '⚡ Sinal Fantasma',
        subtitulo: 'Campanha oficial do 7º Ano (Livros 1 a 6 • Coleção Infinito 2027)',
        mapa: base + 'assets/img/jogo-7ano/mapa-sinal-fantasma.jpg',
        mapaLegenda: 'Mapa da cidade com as 6 Fendas de Distorção (do Parque do Zero Absoluto ao Observatório Central).',
        sinopse:
          'Fendas de Distorção surgiram misteriosamente pela cidade: parques congelaram em pleno verão, espelhos começaram a girar sozinhos e torres inteiras entortaram! ' +
          'Por trás do caos está a <strong>Liga dos Trapaceiros</strong>, liderada pelo enigmático <strong>Arquiteto do Sinal</strong>. ' +
          'Junto com <strong>Tainá, Breno e Malu</strong>, você precisa usar Geometria e Matemática para fechar as 6 fendas e restaurar o equilíbrio da cidade.',
        personagens: [
          {
            nome: 'Seu Herói (6 visuais)',
            papel: 'Protagonista',
            img: base + 'assets/img/jogo-8ano/heroi-01.png',
            desc: 'Você escolhe seu visual, nome, insígnia e papel tático (Estrategista, Decifrador, Destemido ou Agregador).'
          },
          {
            nome: 'Tainá',
            papel: 'Radar Geométrico',
            img: base + 'assets/img/jogo-8ano/amigo-taina.png',
            desc: 'Golpe especial: Varredura Óptica — elimina 1 alternativa errada no duelo.'
          },
          {
            nome: 'Breno',
            papel: 'Improvisador Tech',
            img: base + 'assets/img/jogo-8ano/amigo-breno.png',
            desc: 'Golpe especial: Curto-Circuito Genial — causa dano extra no escudo do vilão.'
          },
          {
            nome: 'Malu',
            papel: 'Coração da Turma',
            img: base + 'assets/img/jogo-8ano/amigo-malu.png',
            desc: 'Golpe especial: Pulso de Sintonia — recupera +25 de Energia da equipe.'
          },
          {
            nome: 'Barão do Zero Absoluto',
            papel: 'Liga dos Trapaceiros • Fase 1',
            img: base + 'assets/img/jogo-7ano/vilao-barao-zero.png',
            desc: 'Primeiro chefão da campanha: congelou o Parque da Cidade abaixo de zero.'
          },
          {
            nome: 'Arquiteto do Sinal',
            papel: 'Líder da Liga • Chefe Final',
            img: base + 'assets/img/jogo-7ano/vilao-arquiteto-sinal.png',
            desc: 'Mente por trás das 6 Fendas de Distorção — aguarda no Observatório Central.'
          }
        ],
        objetivos: [
          'Fechar as <strong>6 Fendas de Distorção</strong> espalhadas pela cidade (uma ao final de cada Livro do 7º Ano).',
          'Resolver o <strong>Enigma Visual de Geometria</strong> de cada fase para expor o ponto fraco do vilão.',
          'Vencer o <strong>Duelo Tático de Matemática</strong> combinando raciocínio rápido e os golpes da turma.',
          'Desbloquear habilidades especiais (<em>Espelho Cartesiano, Prisma Rotacional, Balança Quântica...</em>) e restaurar todos os cenários.'
        ],
        comoJogar: [
          '<strong>1. Crie seu herói:</strong> escolha seu personagem, nome e papel tático (seu progresso fica salvo automaticamente).',
          '<strong>2. Resolva o Enigma Visual:</strong> manipule o desafio geométrico interativo para quebrar a barreira da fenda.',
          '<strong>3. Encare o Duelo Tático:</strong> acerte as questões para atacar o vilão e carregar a barra de <strong>Sintonia</strong>.',
          '<strong>4. Acione sua turma:</strong> com Sintonia cheia, use Tainá, Breno ou Malu no momento certo para virar o jogo!'
        ],
        antesDepois: [
          {
            img: base + 'assets/img/jogo-7ano/cenario-fase-01-interditado.jpg',
            rotulo: 'Antes: Parque congelado pela Fenda 1'
          },
          {
            img: base + 'assets/img/jogo-7ano/cenario-fase-01-restaurado.jpg',
            rotulo: 'Depois: Cenário restaurado após a vitória'
          }
        ]
      };
    }

    return {
      kicker: 'RPG Híbrido • 8º Ano • 12 Fases',
      titulo: '🌴 Vila Brisa: O Verão que Tentaram Cancelar',
      subtitulo: 'Campanha oficial do 8º Ano (Grupos 1 a 12 • Livros 1 a 9)',
      mapa: base + 'assets/img/jogo-8ano/mapa-vila-brisa.jpg',
      mapaLegenda: 'Mapa de Vila Brisa com os 12 bairros e pontos clássicos (do Beco do Sinal Fraco à Torre Cinza-Chumbo).',
      sinopse:
        'A poderosa <strong>Corporação Cinza-Chumbo</strong>, comandada pelo excêntrico <strong>Mr. PIB</strong>, decidiu interditar as férias e apagar as cores dos 12 pontos mais legais de <strong>Vila Brisa</strong> — do Fliperama do Seu Bento à Roda-Gigante da Orla! ' +
        'Só você, junto com <strong>Tainá, Breno e Malu</strong>, pode derrotar os 12 fiscais da corporação usando a Matemática do 8º Ano para devolver as cores e o verão à cidade.',
      personagens: [
        {
          nome: 'Seu Herói (6 visuais)',
          papel: 'Protagonista',
          img: base + 'assets/img/jogo-8ano/heroi-04.png',
          desc: 'Personalize nome, visual, insígnia e papel (Estrategista, Inventor, Destemido ou Agregador).'
        },
        {
          nome: 'Tainá',
          papel: 'Observadora',
          img: base + 'assets/img/jogo-8ano/amigo-taina.png',
          desc: 'Golpe especial: Olhar de Lince — elimina 1 alternativa errada durante o duelo.'
        },
        {
          nome: 'Breno',
          papel: 'Improvisador',
          img: base + 'assets/img/jogo-8ano/amigo-breno.png',
          desc: 'Golpe especial: Gambiarra Genial — dispara dano extra contra o vilão.'
        },
        {
          nome: 'Malu',
          papel: 'Coração da Turma',
          img: base + 'assets/img/jogo-8ano/amigo-malu.png',
          desc: 'Golpe especial: Respiro da Turma — recupera +25 de Energia da equipe.'
        },
        {
          nome: 'Seu Severino',
          papel: 'Fiscal do Silêncio • Fase 1',
          img: base + 'assets/img/jogo-8ano/vilao-severino.png',
          desc: 'Primeiro agente da Cinza-Chumbo — interditou o Beco do Sinal Fraco.'
        },
        {
          nome: 'Mr. PIB',
          papel: 'Chefão da Cinza-Chumbo',
          img: base + 'assets/img/jogo-8ano/mr-pib-confiante.png',
          desc: 'O grande vilão por trás do plano de cancelar o verão — aguarda na Torre Cinza-Chumbo.'
        }
      ],
      objetivos: [
        'Libertar os <strong>12 bairros de Vila Brisa</strong> (uma fase para cada Grupo de estudos do 8º Ano).',
        'Decifrar o <strong>Enigma Visual</strong> de cada cenário para desativar as barreiras da Cinza-Chumbo.',
        'Vencer os <strong>12 fiscais e agentes</strong> no Duelo Tático usando os conteúdos do Grupo.',
        'Restaurar as cores de toda a cidade no mapa e chegar ao confronto final contra <strong>Mr. PIB</strong>!'
      ],
      comoJogar: [
        '<strong>1. Monte seu herói:</strong> escolha um dos 6 visuais, defina seu nome e seu papel tático.',
        '<strong>2. Decifre o Enigma Visual:</strong> resolva o desafio interativo da fase para abrir caminho ao duelo.',
        '<strong>3. Vença o Duelo Tático:</strong> cada resposta certa reduz a energia do vilão e carrega a barra de <strong>Sintonia</strong>.',
        '<strong>4. Use a turma a seu favor:</strong> acione Tainá, Breno ou Malu nos momentos decisivos para garantir a vitória!'
      ],
      antesDepois: [
        {
          img: base + 'assets/img/jogo-8ano/cenario-fase-01-interditado.jpg',
          rotulo: 'Antes: Beco interditado pela Cinza-Chumbo'
        },
        {
          img: base + 'assets/img/jogo-8ano/cenario-fase-01-restaurado.jpg',
          rotulo: 'Depois: Bairro com as cores restauradas'
        }
      ]
    };
  }

  function abrirModalSaibaMaisJogo(serieId) {
    var base = obterBase();
    var dados = montarDadosJogo(serieId, base);

    var existente = document.getElementById('modal-saiba-jogo-fundo');
    if (existente && existente.parentNode) {
      existente.parentNode.removeChild(existente);
    }

    var persHtml = dados.personagens.map(function (p) {
      return (
        '<div class="jsm-pers-card">' +
          '<div class="jsm-pers-img-wrap">' +
            '<img src="' + p.img + '" alt="' + p.nome + '" loading="lazy" onerror="this.style.visibility=\'hidden\';" />' +
          '</div>' +
          '<div class="jsm-pers-info">' +
            '<strong>' + p.nome + '</strong>' +
            '<span class="jsm-pers-papel">' + p.papel + '</span>' +
            '<p>' + p.desc + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var objHtml = dados.objetivos.map(function (item) {
      return '<li>' + item + '</li>';
    }).join('');

    var comoHtml = dados.comoJogar.map(function (item) {
      return '<li>' + item + '</li>';
    }).join('');

    var galeriaHtml = (dados.antesDepois || []).map(function (g) {
      return (
        '<figure class="jsm-galeria-card">' +
          '<img src="' + g.img + '" alt="' + g.rotulo + '" loading="lazy" />' +
          '<figcaption>' + g.rotulo + '</figcaption>' +
        '</figure>'
      );
    }).join('');
    var galeriaSecaoHtml = galeriaHtml
      ? ('<section class="jsm-secao"><h4>🖼️ Transformação dos Cenários</h4><div class="jsm-galeria-grid">' + galeriaHtml + '</div></section>')
      : '';

    var fundo = document.createElement('div');
    fundo.id = 'modal-saiba-jogo-fundo';
    fundo.className = 'modal-fundo aberto';
    fundo.innerHTML =
      '<div id="modal-saiba-jogo-caixa" class="modal-caixa escuro jsm-modal-caixa" role="dialog" aria-modal="true" aria-labelledby="jsm-titulo">' +
        '<div class="jsm-topo">' +
          '<div>' +
            '<span class="kicker" style="color:#22d3ee;">' + dados.kicker + '</span>' +
            '<h3 id="jsm-titulo" class="jsm-titulo">' + dados.titulo + '</h3>' +
            '<p class="jsm-sub">' + dados.subtitulo + '</p>' +
          '</div>' +
          '<button id="jsm-btn-x" type="button" class="jsm-btn-x" aria-label="Fechar">✕</button>' +
        '</div>' +

        '<div class="jsm-banner">' +
          '<img src="' + dados.mapa + '" alt="Mapa da campanha ' + dados.titulo + '" onerror="this.style.display=\'none\';" />' +
          '<div class="jsm-banner-legenda">' + dados.mapaLegenda + '</div>' +
        '</div>' +

        '<section class="jsm-secao">' +
          '<h4>📖 Sinopse</h4>' +
          '<p class="jsm-texto">' + dados.sinopse + '</p>' +
        '</section>' +

        '<section class="jsm-secao">' +
          '<h4>🎭 Personagens</h4>' +
          '<div class="jsm-pers-grid">' + persHtml + '</div>' +
        '</section>' +

        '<div class="jsm-cols-2">' +
          '<section class="jsm-secao">' +
            '<h4>🎯 Objetivos</h4>' +
            '<ul class="jsm-lista">' + objHtml + '</ul>' +
          '</section>' +
          '<section class="jsm-secao">' +
            '<h4>🕹️ Como jogar</h4>' +
            '<ul class="jsm-lista">' + comoHtml + '</ul>' +
          '</section>' +
        '</div>' +

        galeriaSecaoHtml +

        '<div class="jsm-rodape">' +
          '<span style="font-size:0.78rem; color:#94a3b8;">💻 Melhor experiência no computador ou tablet</span>' +
          '<button id="jsm-btn-fechar" type="button" class="btn btn-blue">Entendi, vamos jogar!</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(fundo);

    var caixa = document.getElementById('modal-saiba-jogo-caixa');
    var btnX = document.getElementById('jsm-btn-x');
    var btnFechar = document.getElementById('jsm-btn-fechar');

    fundo.addEventListener('click', fecharModalSaibaMaisJogo);
    if (caixa) caixa.addEventListener('click', function (e) { e.stopPropagation(); });
    if (btnX) btnX.addEventListener('click', fecharModalSaibaMaisJogo);
    if (btnFechar) btnFechar.addEventListener('click', fecharModalSaibaMaisJogo);
  }

  function fecharModalSaibaMaisJogo() {
    var fundo = document.getElementById('modal-saiba-jogo-fundo');
    if (fundo && fundo.parentNode) {
      fundo.parentNode.removeChild(fundo);
    }
  }

  function injetarBotaoSaibaMais() {
    var link7 = document.querySelector('main section a[href*="sinal-fantasma.html"]');
    var link8 = document.querySelector('main section a[href*="vila-brisa.html"]');
    var link9 = document.querySelector('main section a[href*="arquivo-9.html"]');
    var linkAlvo = link7 || link8 || link9;
    if (!linkAlvo) return;

    var serieId = link7 ? '7ano' : (link8 ? '8ano' : '9ano');
    var secao = linkAlvo.closest ? linkAlvo.closest('section') : null;
    if (!secao) return;

    var headerSecao = secao.querySelector('.arena-secao-titulo');
    if (!headerSecao || headerSecao.querySelector('.btn-saiba-mais-jogo')) return;

    var h2 = headerSecao.querySelector('h2');
    if (!h2) return;

    var grupoEsq = document.createElement('div');
    grupoEsq.className = 'arena-titulo-com-saiba';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-saiba-mais-jogo';
    btn.textContent = 'Saiba mais';
    btn.title = 'Ver sinopse, personagens, objetivos e como jogar';
    btn.addEventListener('click', function () {
      abrirModalSaibaMaisJogo(serieId);
    });

    h2.parentNode.insertBefore(grupoEsq, h2);
    grupoEsq.appendChild(h2);
    grupoEsq.appendChild(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injetarBotaoSaibaMais);
  } else {
    injetarBotaoSaibaMais();
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fecharModalSaibaMaisJogo();
  });

  window.CMAT_JOGO_SAIBA_MAIS = {
    abrir: abrirModalSaibaMaisJogo,
    fechar: fecharModalSaibaMaisJogo
  };
})();
