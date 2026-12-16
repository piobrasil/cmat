# Guia de Arte Oficial — Vila Brisa: O Verão que Tentaram Cancelar (8º Ano)

**Status:** TRAVADO COMO MOLDE-OURO (Aprovado na Fase 1 / Grupo 1)  
**Autor:** Prof. Pedro Ivo Brasil • CMAT — Central de Matemática (2027)

Este documento define o padrão visual, técnico e narrativo obrigatório para todas as **12 Fases (Grupos 1 a 12)** da campanha do 8º Ano em `CMAT_2027/8ano/vila-brisa.html`.

---

## 1. Direção de Arte Unificada (Style Lock)

Todo asset novo (cenários, vilões de fase, personagens extras, expressões e objetos) deve seguir **rigorosamente** a mesma estética aprovada na Fase 1:

> **Prompt-base de estilo (obrigatório):**  
> *"Modern stylized cinematic animation film art, blending the expressive warmth, painterly lighting, and coastal Brazilian charm of Studio Ghibli with the crisp graphic brushwork, dynamic silhouettes, rich shading, and vivid sunlit rim lighting of Spider-Verse (Sony Pictures Animation). High-detail digital painting, expressive eyes, cohesive color grading, zero text, zero letters, zero numbers, zero watermarks."*

### Referências cruzadas obrigatórias na geração
Ao gerar novos personagens, sempre referenciar diretamente pelo menos 2 sprites aprovados em `CMAT_2027/assets/img/jogo-8ano/`:
- **Personagens jovens / aliados:** `amigo-taina.png`, `amigo-breno.png`, `amigo-malu.png`
- **Vilões de fase (Corporação Cinza-Chumbo):** `vilao-severino.png`, `mr-pib-confiante.png`
- **Cenários (Interditado & Restaurado):** `cenario-fase-01-interditado.jpg`, `cenario-fase-01-restaurado.jpg`

---

## 2. Especificações Técnicas dos Assets (100% Offline)

Todos os arquivos ficam em `CMAT_2027/assets/img/jogo-8ano/`:

| Tipo de Asset | Padrão de Nome | Formato & Dimensão | Regras de Produção |
| :--- | :--- | :--- | :--- |
| **Mapa Vivo** | `mapa-vila-brisa.jpg` | JPG 16:9 (`1600×900`, qualidade 86) | Ilustração única contendo os 12 marcos calibrados; restauração por região feita via máscara radial SVG no motor. |
| **Cenário Interditado** | `cenario-fase-XX-interditado.jpg` | JPG 16:9 (`1600×900`, qualidade 86) | Mesmo local sob névoa/tons cinza-chumbo da Corporação, com elementos narrativos da fase, sem personagens nem texto. |
| **Cenário Restaurado** | `cenario-fase-XX-restaurado.jpg` | JPG 16:9 (`1600×900`, qualidade 86) | **Editado a partir do cenário interditado** (mesmo ângulo e arquitetura), com cores vivas, iluminação dourada e bloqueios removidos. |
| **Sprites de Personagens** | `vilao-<nome>.png`, `amigo-<nome>.png`, `heroi-01..06.png`, `mr-pib-*.png` | PNG transparente (`640×854`, 3:4 meio-corpo) | Gerar em fundo branco puro (`#FFFFFF`, sem sombra no chão) e recortar via **Apple Vision** (`VNGenerateForegroundInstanceMaskRequest`) para transparência limpa sem halo. |

---

## 3. Elenco-Base Já Aprovado (Fase 1 / Grupo 1)

- **Protagonistas (6 opções):** `heroi-01.png` (Explorador Urbano), `heroi-02.png` (Mente Brilhante), `heroi-03.png` (Skatista da Orla), `heroi-04.png` (Capitã da Turma), `heroi-05.png` (Gênio dos Códigos), `heroi-06.png` (Artista de Brisa).
- **Turma:** `amigo-taina.png` (Observadora), `amigo-breno.png` (Improvisador), `amigo-malu.png` (Coração da Turma).
- **Antagonista Principal:** `mr-pib-confiante.png` (mantendo referência facial do Prof. Pedro Ivo Brasil integrada à direção de arte cinematográfica).
- **Vilão da Fase 1:** `vilao-severino.png` (Seu Severino — Fiscal do Silêncio).

---

## 4. Mapa Vivo — Coordenadas Calibradas dos 12 Marcos

Coordenadas `(x%, y%)` e raio de restauração travados em `CMAT_2027/assets/js/jogo-8ano-dados.js`:

1. **Fase 1 (Grupo 1):** Beco do Sinal Fraco — `(12%, 61%)` • *Concluída (Molde-Ouro)*
2. **Fase 2 (Grupo 2):** QG da Praça Central — `(31%, 61%)`
3. **Fase 3 (Grupo 3):** Torre do Relógio — `(39%, 38%)`
4. **Fase 4 (Grupo 4):** Praça dos Azulejos — `(50%, 50%)`
5. **Fase 5 (Grupo 5):** Fliperama do Seu Bento — `(52%, 23%)`
6. **Fase 6 (Grupo 6):** Pista de Skate da Orla — `(74%, 66%)`
7. **Fase 7 (Grupo 7):** Ponte do Cruzamento — `(69%, 44%)`
8. **Fase 8 (Grupo 8):** Casa dos Espelhos — `(23%, 14%)`
9. **Fase 9 (Grupo 9):** Palco dos Boatos — `(45%, 71%)`
10. **Fase 10 (Grupo 10):** Feira do Píer — `(38%, 85%)`
11. **Fase 11 (Grupo 11):** Roda-Gigante da Orla — `(92%, 37%)`
12. **Fase 12 (Grupo 12):** Torre Cinza-Chumbo — `(79%, 15%)`

---

## 5. Checklist Obrigatório para Cada Nova Fase (Grupos 2 a 12)

Ao implementar o Grupo `N`:
1. Gerar `cenario-fase-NN-interditado.jpg` fiel ao bairro e à história do Grupo `N`.
2. Editar a partir dele o `cenario-fase-NN-restaurado.jpg` (mesmo enquadramento, cores e vida restauradas).
3. Gerar o sprite do vilão da fase (`vilao-<nome>.png`) referenciando `vilao-severino.png` e recortar em PNG transparente (`640×854`).
4. Implementar o **Enigma Visual interativo** conectado aos módulos do Grupo `N` (em `jogo-8ano-enigmas.js`) + **5 desafios de Duelo Tático** (em `jogo-8ano-dados.js`).
5. Marcar `jogavel: true` na região correspondente em `REGIOES`, preservando a marca d'água discreta `Prof. Pedro Ivo Brasil`, operação 100% offline e PT-BR.
6. No card do jogo na página de revisão do capítulo final do Grupo `N`, incluir o aviso em amarelo: *"Jogue no computador ou no tablet para obter a melhor experiência!"*.
