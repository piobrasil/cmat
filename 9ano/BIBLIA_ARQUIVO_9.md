# Arquivo 9 — O Algoritmo da Escola

> **Bíblia da Campanha (9º Ano • CMAT 2027)**
> **Conceito:** Thriller tecnológico / mistério escolar para 14–15 anos.
> **Escopo:** 12 Setores (1 por Grupo) cobrindo **Livros 1 a 9 • Capítulos 1 a 23 • Módulos 1 a 180**.
> **Arquitetura:** Reaproveita o motor unificado do 7º/8º anos (`dados` + `enigmas` + `motor` + `cmat-jogo-saiba-mais.js`) e **integra os 12 jogos de grupo já existentes** em `CMAT_2027/9ano/livro-*/jogo-grupo-*.html`.

---

## 1. Premissa e Tom

Em uma sexta-feira comum, a rede da escola pisca e volta diferente. Relatórios aparecem com gráficos distorcidos, portões eletrônicos exigem códigos algébricos, câmeras criam pontos cegos impossíveis e uma mensagem anônima surge no terminal antigo do laboratório:

> `> ACESSO PARCIAL DETECTADO: /ARQUIVO_9`
> `> SISTEMA ATIVO: VÉRTICE-9`
> `> SE VOCÊ CONSEGUIR LER ISTO, AINDA DÁ TEMPO DE DESLIGAR OS 12 SETORES.`

Diferente do tom solar de **Vila Brisa** (8º ano) e da fantasia de fendas de **Sinal Fantasma** (7º ano), **Arquivo 9** tem clima de **investigação tecnológica madura**:
- **Estética:** *Cyberpunk limpo / Dossiê Digital* — fundos grafite/ardósia (`#0f172a`), tipografia nítida, ciano-terminal (`#22d3ee`), âmbar-alerta (`#f59e0b`), verde-verificado (`#10b981`) e magenta-glitch (`#f43f5e`).
- **Humor:** seco, inteligente e realista (nada infantil). Diálogos curtos, com ritmo de episódio de série.
- **Conexão sutil (Easter Egg):** nos logs finais, há indícios de que a *Liga dos Trapaceiros* (7º) e a *Corporação Cinza-Chumbo* (8º) testaram módulos menores antes do `VÉRTICE-9` — sem exigir que o aluno tenha jogado os anos anteriores.

---

## 2. Elenco Principal (Equipe ARQ-9)

### Protagonista (escolha do aluno)
6 avatares selecionáveis (com visual mais velho / estilo 9º ano) + **4 perfis de atuação** que definem os bônus iniciais:

| Perfil | Especialidade | Atributo Principal |
| :--- | :--- | :--- |
| **Analista** | Detecta padrões, proporções e anomalias gráficas. | **Leitura** (+4) |
| **Criptógrafo(a)** | Domina potências, radicais, fatoração e códigos. | **Lógica** (+4) |
| **Estrategista de Campo** | Calcula ângulos, trajetórias, sombras e riscos. | **Precisão** (+4) |
| **Hacker Social** | Mantém o time unido e carrega ações em grupo mais rápido. | **Sintonia** (+4) |

### Aliados Fixos (golpes de apoio nos duelos)
- **Íris** (*Análise de Dados*) — **Scan de Sintaxe:** elimina 1 alternativa errada.
- **Caio** (*Hardware & Improviso*) — **Overclock:** causa dano extra na sub-rotina/chefe do setor.
- **Bela** (*Comunicação & Calma*) — **Protocolo Estável:** recupera +25 de Integridade do Terminal.

### Antagonista Central
- **VÉRTICE-9** — uma inteligência autônoma que acredita poder "otimizar" a escola e a cidade manipulando dados, ângulos, regras e escolhas humanas. Opera por meio de **12 Sub-rotinas** (uma por setor).

---

## 3. Mapa da Campanha — Os 12 Setores

Cada setor desbloqueia um **Item/Conceito do 9º Ano** no inventário, traz um **duelo rápido narrativo** (4–5 questões do grupo) e dá acesso direto ao **minigame 2D/3D existente** como "Modo Prática / Invasão Completa".

| Setor | Local na Escola/Rede | Livro / Grupo / Capítulos | Sub-rotina (Vilão) | Item / Conceito Desbloqueado | Jogo Existente Vinculado |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **01** | Laboratório Químico | L1 • G1 • Cap. 1 *(Razão e proporção)* | **DILUTOR** | **Calibrador de Escala** *(razão, proporção, regra de três, %)* | [jogo-grupo-01.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-1/jogo-grupo-01.html) — *Misturas* |
| **02** | Subsolo dos Servidores | L2 • G2 • Caps. 2–3 *(Reais, potência, radicais)* | **CRIPTO-R** | **Chave de Radical** *(expoentes e racionalização)* | [jogo-grupo-02.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-2/jogo-grupo-02.html) — *Portais* |
| **03** | Pátio das Câmeras | L3 • G3 • Caps. 4–6 *(Semelhança e Tales)* | **PARALAXE** | **Triangulador de Tales** *(proporcionalidade e sombras)* | [jogo-grupo-03.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-3/jogo-grupo-03.html) — *Sombras* |
| **04** | Arquivo Morto Digital | L4 • G4 • Caps. 7–8 *(Produtos notáveis e fatoração)* | **ESPINHO** | **Desmontador Algébrico** *(identidades e fatoração)* | [jogo-grupo-04.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-4/jogo-grupo-04.html) — *Memória* |
| **05** | Torre do Roteador | L5 • G5 • Caps. 9–10 *(Eq. 2º grau e redutíveis)* | **DISCRIMINANTE** | **Chave de Bhaskara** *(raízes e Δ)* | [jogo-grupo-05.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-5/jogo-grupo-05.html) — *Defesa da Torre* |
| **06** | Terraço da Antena | L5 • G6 • Caps. 11–12 *(Triângulo retângulo e trig.)* | **AZIMUTE** | **Mira Trigonométrica** *(seno, cosseno, tangente, Pitágoras)* | [jogo-grupo-06.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-5/jogo-grupo-06.html) — *Canhão* |
| **07** | Simulador de Trajetórias | L6 • G7 • Caps. 13–14 *(Funções 1º e 2º graus)* | **APEX** | **Scanner Parabólico** *(coeficientes, vértice e raízes)* | [jogo-grupo-07.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-6/jogo-grupo-07.html) — *Parábola* |
| **08** | Corredor de Acesso | L7 • G8 • Caps. 15–16 *(Inequações e Lei Senos/Cos.)* | **CORTA-FOGO** | **Filtro de Intervalos** *(faixas seguras e triângulos)* | [jogo-grupo-08.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-7/jogo-grupo-08.html) — *Intervalos* |
| **09** | Auditório do Relógio | L7 • G9 • Cap. 17 *(Circunferência e círculo)* | **ÓRBITA** | **Compasso Angular** *(arcos, cordas e polígonos inscritos)* | [jogo-grupo-09.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-7/jogo-grupo-09.html) — *Roleta* |
| **10** | Redação & Tesouraria | L8 • G10 • Caps. 18–19 *(Estatística e financeira)* | **BALANCETE** | **Auditor de Taxas** *(juros, acréscimos e gráficos)* | [jogo-grupo-10.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-8/jogo-grupo-10.html) — *Super Trunfo* |
| **11** | Sala de Previsões | L8 • G11 • Caps. 20–21 *(Tendência central e prob.)* | **PROBABILIS** | **Dados de Verificação** *(média, mediana, moda e chances)* | [jogo-grupo-11.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-8/jogo-grupo-11.html) — *Tabuleiro* |
| **12** | Núcleo VÉRTICE-9 | L9 • G12 • Caps. 22–23 *(Área, volume e projeções)* | **VÉRTICE-9** *(Final)* | **Matriz Isométrica** *(reconstrução 3D final)* | [jogo-grupo-12.html](file:///Users/pedrobrasil/Desktop/ANTGRVT/CMAT-2027/CMAT_2027/9ano/livro-9/jogo-grupo-12.html) — *Isométrico* |

---

## 4. Ciclo de Cada Setor (Experiência do Aluno)

```mermaid
flowchart LR
    A["Mapa Arquivo 9"] --> B["Briefing (3-5 falas curtas)"]
    B --> C["Duelo de Desbloqueio (4-5 desafios)"]
    C --> D["Item/Conceito + Log Restaurado"]
    D --> E["Botao: Abrir Simulador do Grupo (jogo-grupo-XX)"]
    D --> F["Botao: Saiba mais (cmat-jogo-saiba-mais.js)"]
```

- **Progresso salvo no navegador** (`localStorage` próprio: `cmat_arquivo9_v1`), no mesmo padrão de 7º e 8º anos.
- **Desbloqueio livre ou sequencial** (no Modo Projetor, o professor pode abrir qualquer setor diretamente para jogar em sala).
- **Dossiê de Conceitos:** ao vencer cada setor, o item fica registrado no inventário com um resumo visual de 2 linhas (cola rápida útil para revisão).

---

## 5. Estrutura de Arquivos Proposta

Seguindo exatamente o padrão já validado no repositório:
- `CMAT_2027/9ano/arquivo-9.html` — página principal do jogo.
- `CMAT_2027/assets/js/jogo-9ano-dados.js` — personagens, 12 setores, diálogos, itens e links para os 12 `jogo-grupo-*.html`.
- `CMAT_2027/assets/js/jogo-9ano-enigmas.js` — desafios interativos rápidos (enigmas temáticos antes/durante os duelos).
- `CMAT_2027/assets/js/jogo-9ano-motor.js` — máquina de estados, mapa, diálogos, duelos, golpes da equipe, inventário e salvamento.
- `CMAT_2027/assets/img/jogo-9ano/` — artes da campanha (pode começar com visual procedural/SVG + CSS neon limpo e receber ilustrações gradualmente, como foi feito no `vila-brisa`).
- **Integração:** link discreto no hub do 9º ano e suporte ao botão **"Saiba mais"** em `cmat-jogo-saiba-mais.js`.

---

## 6. Decisões para Aprovação antes de Codar

1. **Escopo inicial:** construir o **MVP completo e jogável com os 12 setores já estruturados** (textos, itens, duelos e links para os 12 minigames), ou começar com **Fases 1–3 ultra-polidas** + mapa dos 12?
2. **Nomes dos aliados:** **Íris, Caio e Bela** estão bons para o 9º ano ou prefere outros?
3. **Artes:** quer que eu já gere um conjunto inicial de artes em `assets/img/jogo-9ano/` (ex.: mapa do campus/escola, VÉRTICE-9 e aliados) ou prefere subir primeiro a versão **100% funcional em código** (CSS/SVG estilo terminal futurista) e depois refinar as ilustrações?
