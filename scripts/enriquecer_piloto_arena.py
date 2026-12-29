#!/usr/bin/env python3
"""
CMAT 2027 — Enriquecimento Pedagógico do Piloto (Etapa 2)
Capítulos: 7º L01 Cap. 1 • 8º L01 Cap. 1 • 9º L01 Cap. 1 (115 questões)
Preenche: modulo, ramo (ID real do Mapa Mental), nivel, tempo (30/60/90 s) e res (1–2 linhas).
Atualiza tanto CMAT_2027/dados/arena/k-{7,8,9}ano-l01.{json,js} quanto
../k1-privado-apps-script/k1-banco-completo.json + k1-importar-sheets.tsv.

Prof. Pedro Ivo Brasil
"""

from __future__ import annotations

import json
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
APP_ROOT = SCRIPT_DIR.parent
WORKSPACE_ROOT = APP_ROOT.parent
ARENA_DIR = APP_ROOT / 'dados' / 'arena'
K1_DIR = WORKSPACE_ROOT / 'k1-privado-apps-script'

# (modulo, ramo, nivel, tempo, res)
ENRICH: dict[str, dict[str, tuple[str, str, str, int, str]]] = {
    # =========================================================================
    # 7º ANO • L01 • CAP. 1 — Números inteiros
    # Módulos: mod-01-02 (Conjunto Z / cotidiano) | mod-03-04 (Opostos / módulo) | mod-05 (Comparação / ant./suc.)
    # Ramos (mapa-7ano-cap-01.js): conjunto-z | cotidiano | comparacao | reta-numerica | opostos | modulo
    # =========================================================================
    '7ano-l01-cap-01': {
        # K1 (10q)
        '7ano-l01-cap-01-k1-q01': ('mod-01-02', 'cotidiano', 'facil', 30, 'Abaixo do nível do mar (referência 0) indica número negativo: −15.'),
        '7ano-l01-cap-01-k1-q02': ('mod-01-02', 'conjunto-z', 'facil', 30, 'O zero é o ponto de equilíbrio na reta numérica: não é positivo nem negativo.'),
        '7ano-l01-cap-01-k1-q03': ('mod-05', 'reta-numerica', 'facil', 30, 'Entre inteiros negativos, o mais próximo do zero fica mais à direita: −2 > −7 > −9 > −15.'),
        '7ano-l01-cap-01-k1-q04': ('mod-05', 'comparacao', 'facil', 30, 'O antecessor é sempre 1 unidade à esquerda (subtrair 1): −7 − 1 = −8.'),
        '7ano-l01-cap-01-k1-q05': ('mod-03-04', 'modulo', 'facil', 30, 'Valor absoluto é a distância até o zero, sempre não negativo: |+30| = 30.'),
        '7ano-l01-cap-01-k1-q06': ('mod-05', 'comparacao', 'facil', 30, 'O sucessor é sempre 1 unidade à direita (somar 1): −5 + 1 = −4.'),
        '7ano-l01-cap-01-k1-q07': ('mod-03-04', 'opostos', 'facil', 30, 'Números opostos têm mesma distância ao zero e sinais contrários: oposto de +18 é −18.'),
        '7ano-l01-cap-01-k1-q08': ('mod-05', 'comparacao', 'media', 45, 'Subtraindo 1 unidade (indo para a esquerda na reta): −37 − 1 = −38.'),
        '7ano-l01-cap-01-k1-q09': ('mod-03-04', 'opostos', 'facil', 30, 'O oposto de um número negativo é positivo com o mesmo módulo: +24.'),
        '7ano-l01-cap-01-k1-q10': ('mod-05', 'reta-numerica', 'facil', 30, 'Todo número positivo está à direita de qualquer negativo: +4 > −17.'),
        # K2 (25q)
        '7ano-l01-cap-01-k2-q01': ('mod-05', 'comparacao', 'facil', 30, 'Antecessor é 1 unidade à esquerda: −39 − 1 = −40 (cuidado para não marcar −38!).'),
        '7ano-l01-cap-01-k2-q02': ('mod-05', 'reta-numerica', 'facil', 30, 'Na reta numérica, +3 está à direita de −3, portanto +3 é maior.'),
        '7ano-l01-cap-01-k2-q03': ('mod-03-04', 'modulo', 'facil', 30, 'A distância de −32 até o zero é 32 unidades: |−32| = 32.'),
        '7ano-l01-cap-01-k2-q04': ('mod-03-04', 'opostos', 'facil', 30, 'O simétrico mantém a distância ao zero e troca o sinal: oposto de −34 é +34.'),
        '7ano-l01-cap-01-k2-q05': ('mod-05', 'comparacao', 'facil', 30, 'Antecessor = número − 1. Logo, −29 − 1 = −30.'),
        '7ano-l01-cap-01-k2-q06': ('mod-05', 'comparacao', 'facil', 30, 'Sucessor = número + 1. Logo, −10 + 1 = −9.'),
        '7ano-l01-cap-01-k2-q07': ('mod-03-04', 'modulo', 'media', 45, 'Primeiro calculamos cada módulo: |−8| = 8 e |−4| = 4. Depois somamos: 8 + 4 = 12.'),
        '7ano-l01-cap-01-k2-q08': ('mod-03-04', 'modulo', 'facil', 30, 'O valor absoluto elimina o sinal negativo: |−27| = 27.'),
        '7ano-l01-cap-01-k2-q09': ('mod-03-04', 'modulo', 'media', 45, '|−14| + |−8| = 14 + 8 = 22 (valor absoluto é sempre ≥ 0).'),
        '7ano-l01-cap-01-k2-q10': ('mod-05', 'comparacao', 'facil', 30, 'Entre negativos, o menor módulo é o maior número: −9 está mais à direita que −17.'),
        '7ano-l01-cap-01-k2-q11': ('mod-05', 'comparacao', 'facil', 30, 'Sucessor de −37 é uma unidade à direita: −37 + 1 = −36.'),
        '7ano-l01-cap-01-k2-q12': ('mod-03-04', 'modulo', 'media', 45, 'Calculando os módulos antes de somar: |−8| + |−15| = 8 + 15 = 23.'),
        '7ano-l01-cap-01-k2-q13': ('mod-05', 'comparacao', 'facil', 30, 'Antecessor de −12 é uma unidade à esquerda: −12 − 1 = −13.'),
        '7ano-l01-cap-01-k2-q14': ('mod-03-04', 'modulo', 'media', 45, '|−16| + |−15| = 16 + 15 = 31.'),
        '7ano-l01-cap-01-k2-q15': ('mod-03-04', 'modulo', 'media', 45, '|−19| + |−12| = 19 + 12 = 31.'),
        '7ano-l01-cap-01-k2-q16': ('mod-05', 'comparacao', 'facil', 30, 'Na reta, −4 está à direita de −8; portanto −4 > −8.'),
        '7ano-l01-cap-01-k2-q17': ('mod-05', 'comparacao', 'facil', 30, '−5 está mais próximo do zero (mais à direita) que −18, logo −5 é maior.'),
        '7ano-l01-cap-01-k2-q18': ('mod-03-04', 'modulo', 'media', 45, '|−19| + |−8| = 19 + 8 = 27.'),
        '7ano-l01-cap-01-k2-q19': ('mod-03-04', 'modulo', 'media', 45, '|−12| + |−15| = 12 + 15 = 27.'),
        '7ano-l01-cap-01-k2-q20': ('mod-03-04', 'modulo', 'media', 45, '|−13| + |−7| = 13 + 7 = 20.'),
        '7ano-l01-cap-01-k2-q21': ('mod-03-04', 'modulo', 'facil', 30, 'O módulo de −23 é a distância até a origem: 23.'),
        '7ano-l01-cap-01-k2-q22': ('mod-05', 'comparacao', 'facil', 30, 'Antecessor de −8: −8 − 1 = −9.'),
        '7ano-l01-cap-01-k2-q23': ('mod-03-04', 'opostos', 'facil', 30, 'O oposto de +14 tem mesmo módulo e sinal contrário: −14.'),
        '7ano-l01-cap-01-k2-q24': ('mod-05', 'comparacao', 'facil', 30, 'Antecessor de −21: −21 − 1 = −22.'),
        '7ano-l01-cap-01-k2-q25': ('mod-05', 'comparacao', 'facil', 30, '−9 está à direita de −18 na reta numérica, portanto −9 > −18.'),
    },

    # =========================================================================
    # 8º ANO • L01 • CAP. 1 — Elementos da Geometria
    # Módulo único: mod-01-02 (diagnóstico granular pelos 4 ramos do Mapa!)
    # Ramos (mapa-8ano-l01-cap-01.js): ramo-1 (Entes Primitivos) | ramo-2 (Retas no Plano) | ramo-3 (Mediatriz) | ramo-4 (Bissetriz)
    # =========================================================================
    '8ano-l01-cap-01': {
        # K1 (10q)
        '8ano-l01-cap-01-k1-q01': ('mod-01-02', 'ramo-1', 'facil', 30, 'Pontos são representados por letras maiúsculas (A, B, P); retas por minúsculas e planos por gregas.'),
        '8ano-l01-cap-01-k1-q02': ('mod-01-02', 'ramo-3', 'facil', 30, 'A mediatriz passa pelo ponto médio M, dividindo AB ao meio: AM = 14,6 ÷ 2 = 7,3 cm.'),
        '8ano-l01-cap-01-k1-q03': ('mod-01-02', 'ramo-2', 'facil', 30, 'Retas no mesmo plano com interseção vazia (nenhum ponto comum) são paralelas distintas.'),
        '8ano-l01-cap-01-k1-q04': ('mod-01-02', 'ramo-4', 'facil', 30, 'A bissetriz divide o ângulo em duas partes congruentes: 74° ÷ 2 = 37°.'),
        '8ano-l01-cap-01-k1-q05': ('mod-01-02', 'ramo-3', 'facil', 30, 'Definição exata de mediatriz: reta perpendicular a AB que passa pelo ponto médio M.'),
        '8ano-l01-cap-01-k1-q06': ('mod-01-02', 'ramo-4', 'dificil', 60, 'Como OP é bissetriz, 2x + 10° = 3x − 5°. Resolvendo: 10° + 5° = x ⇒ x = 15°.'),
        '8ano-l01-cap-01-k1-q07': ('mod-01-02', 'ramo-2', 'facil', 30, 'Retas concorrentes que se cruzam formando ângulos de 90° são chamadas de perpendiculares (⊥).'),
        '8ano-l01-cap-01-k1-q08': ('mod-01-02', 'ramo-4', 'media', 45, 'Ângulo reto = 90°. Primeira bissetriz: 90° ÷ 2 = 45°. Segunda bissetriz: 45° ÷ 2 = 22,5°.'),
        '8ano-l01-cap-01-k1-q09': ('mod-01-02', 'ramo-3', 'media', 45, 'Para que os arcos centrados em A e B se cruzem em dois pontos, a abertura deve ser maior que AB/2.'),
        '8ano-l01-cap-01-k1-q10': ('mod-01-02', 'ramo-2', 'media', 45, 'Se r // s no mesmo plano e t é perpendicular a r (90°), então t também forma 90° com s (t ⊥ s).'),
        # K2 (25q)
        '8ano-l01-cap-01-k2-q01': ('mod-01-02', 'ramo-1', 'facil', 30, 'Postulado da determinação da reta: por dois pontos distintos passa exatamente uma única reta.'),
        '8ano-l01-cap-01-k2-q02': ('mod-01-02', 'ramo-1', 'facil', 30, 'Ponto médio divide o segmento ao meio: PQ = 2 × PM = 2 × 8,5 = 17 cm.'),
        '8ano-l01-cap-01-k2-q03': ('mod-01-02', 'ramo-1', 'facil', 30, 'A semirreta tem ponto de origem definido e prolonga-se infinitamente em um único sentido.'),
        '8ano-l01-cap-01-k2-q04': ('mod-01-02', 'ramo-4', 'facil', 30, 'Bissetriz divide o ângulo ao meio: 126° ÷ 2 = 63°.'),
        '8ano-l01-cap-01-k2-q05': ('mod-01-02', 'ramo-3', 'facil', 30, 'Propriedade fundamental da mediatriz: todos os seus pontos são equidistantes das extremidades (PA = PB).'),
        '8ano-l01-cap-01-k2-q06': ('mod-01-02', 'ramo-1', 'media', 45, 'AM = AB ÷ 2 = 24 ÷ 2 = 12 cm. Como N é ponto médio de AM, AN = 12 ÷ 2 = 6 cm.'),
        '8ano-l01-cap-01-k2-q07': ('mod-01-02', 'ramo-2', 'facil', 30, 'Quando duas retas coplanares têm todos os pontos em comum (são a mesma reta), são coincidentes.'),
        '8ano-l01-cap-01-k2-q08': ('mod-01-02', 'ramo-4', 'dificil', 90, 'Igualando: 3x − 12° = x + 28° ⇒ 2x = 40° ⇒ x = 20°. Cada parte vale 48°, então AÔB = 2 × 48° = 96°!'),
        '8ano-l01-cap-01-k2-q09': ('mod-01-02', 'ramo-1', 'facil', 30, 'Convenção usual: planos usam letras gregas minúsculas (α, β, γ).'),
        '8ano-l01-cap-01-k2-q10': ('mod-01-02', 'ramo-2', 'media', 45, 'Ângulos suplementares adjacentes somam 180°: 180° − 35° = 145°.'),
        '8ano-l01-cap-01-k2-q11': ('mod-01-02', 'ramo-2', 'facil', 30, 'Retas situadas no mesmo plano são denominadas coplanares.'),
        '8ano-l01-cap-01-k2-q12': ('mod-01-02', 'ramo-3', 'facil', 30, 'Todo ponto P da mediatriz de AB satisfaz PA = PB. Logo, PB = 11,4 cm.'),
        '8ano-l01-cap-01-k2-q13': ('mod-01-02', 'ramo-1', 'facil', 30, 'Segmento de reta AB é limitado por duas extremidades (pontos A e B).'),
        '8ano-l01-cap-01-k2-q14': ('mod-01-02', 'ramo-4', 'facil', 30, '180° ÷ 2 = 90°, ou seja, dois ângulos retos.'),
        '8ano-l01-cap-01-k2-q15': ('mod-01-02', 'ramo-1', 'facil', 30, 'Com A, B e C alinhados nessa ordem, AC = AB + BC ⇒ BC = 19 − 7 = 12 cm.'),
        '8ano-l01-cap-01-k2-q16': ('mod-01-02', 'ramo-3', 'facil', 30, 'O compasso serve para traçar arcos/circunferências e transportar medidas com precisão.'),
        '8ano-l01-cap-01-k2-q17': ('mod-01-02', 'ramo-2', 'facil', 30, 'Transitividade do paralelismo no plano: se r // s e s // t, então r // t.'),
        '8ano-l01-cap-01-k2-q18': ('mod-01-02', 'ramo-4', 'media', 45, 'A bissetriz divide 55° em duas metades exatas: 55° ÷ 2 = 27,5°.'),
        '8ano-l01-cap-01-k2-q19': ('mod-01-02', 'ramo-1', 'facil', 30, 'Por um único ponto passam infinitas retas (um feixe de retas).'),
        '8ano-l01-cap-01-k2-q20': ('mod-01-02', 'ramo-1', 'media', 60, 'Como AM = MB: 4x − 3 = 2x + 7 ⇒ 2x = 10 ⇒ x = 5.'),
        '8ano-l01-cap-01-k2-q21': ('mod-01-02', 'ramo-1', 'facil', 30, 'O segmento inteiro é o dobro da metade: AB = 2 × 17 = 34 cm.'),
        '8ano-l01-cap-01-k2-q22': ('mod-01-02', 'ramo-2', 'facil', 30, 'Retas concorrentes cruzam-se em exatamente um único ponto.'),
        '8ano-l01-cap-01-k2-q23': ('mod-01-02', 'ramo-2', 'media', 45, 'No mesmo plano, duas retas distintas perpendiculares à mesma reta B são paralelas entre si (A // C).'),
        '8ano-l01-cap-01-k2-q24': ('mod-01-02', 'ramo-4', 'facil', 30, 'A bissetriz é a semirreta que parte do vértice e divide o ângulo em duas partes congruentes.'),
        '8ano-l01-cap-01-k2-q25': ('mod-01-02', 'ramo-3', 'media', 45, 'Como PA = PB = 9 cm (equidistante de A e B), P pertence à mediatriz de AB.'),
    },

    # =========================================================================
    # 9º ANO • L01 • CAP. 1 — Razão e proporção
    # Módulos: mod-01-02 | mod-03-04 | mod-05-07 | mod-08-10 | mod-11-18
    # Ramos (mapa-9ano-l01-cap-01.js): ramo-1 (Razão) | ramo-2 (Proporção) | ramo-3 (Regra de três) | ramo-4 (Porcentagem) | ramo-5 (Variações e Gráficos)
    # =========================================================================
    '9ano-l01-cap-01': {
        # K1 (10q)
        '9ano-l01-cap-01-k1-q01': ('mod-01-02', 'ramo-1', 'facil', 30, 'Simplificamos 12/18 dividindo numerador e denominador por 6: 12/18 = 2/3.'),
        '9ano-l01-cap-01-k1-q02': ('mod-01-02', 'ramo-1', 'facil', 30, 'Na razão a/b, a (numerador) é o antecedente e b (denominador) é o consequente: 7 e 11.'),
        '9ano-l01-cap-01-k1-q03': ('mod-03-04', 'ramo-2', 'facil', 45, 'Multiplicando cruzado: 3 · 12 = 36 e 4 · 9 = 36. Logo 3/4 = 9/12 é uma proporção verdadeira.'),
        '9ano-l01-cap-01-k1-q04': ('mod-03-04', 'ramo-2', 'media', 45, 'Produto dos meios = produto dos extremos: 9x = 6 · 15 = 90 ⇒ x = 10.'),
        '9ano-l01-cap-01-k1-q05': ('mod-05-07', 'ramo-3', 'facil', 45, 'Grandezas diretas: 1 caderno custa 36 ÷ 4 = R$ 9,00; logo 7 cadernos custam 7 × 9 = R$ 63,00.'),
        '9ano-l01-cap-01-k1-q06': ('mod-05-07', 'ramo-3', 'media', 60, 'Grandezas inversas (menos operários ⇒ mais dias): 6 · 8 = 4 · d ⇒ d = 48 ÷ 4 = 12 dias.'),
        '9ano-l01-cap-01-k1-q07': ('mod-08-10', 'ramo-4', 'facil', 30, '15% de 200 = 0,15 × 200 = 30 (ou 10% = 20 e 5% = 10; 20 + 10 = 30).'),
        '9ano-l01-cap-01-k1-q08': ('mod-08-10', 'ramo-4', 'facil', 45, 'Razão centesimal: 45/300 = 15/100 = 15%.'),
        '9ano-l01-cap-01-k1-q09': ('mod-11-18', 'ramo-5', 'facil', 30, 'Em y = k·x, quando x = 0 temos y = 0: o gráfico é sempre uma reta que passa pela origem (0, 0).'),
        '9ano-l01-cap-01-k1-q10': ('mod-11-18', 'ramo-5', 'facil', 30, 'Na proporção inversa (y = k/x), o produto x·y é constante: se x dobra, y cai pela metade.'),
        # K2 (15q)
        '9ano-l01-cap-01-k2-q01': ('mod-01-02', 'ramo-1', 'media', 60, 'Peças boas = 1 000 − 120 = 880. Razão defeituosas/boas = 120/880 = 12/88 = 3/22.'),
        '9ano-l01-cap-01-k2-q02': ('mod-03-04', 'ramo-2', 'facil', 45, 'Simplificando 14/35 = 2/5. Logo x/5 = 2/5 ⇒ x = 2.'),
        '9ano-l01-cap-01-k2-q03': ('mod-03-04', 'ramo-2', 'facil', 45, 'Pela propriedade fundamental: 20 · 18 = 360 e 15 · 24 = 360. Como são iguais, formam proporção!'),
        '9ano-l01-cap-01-k2-q04': ('mod-05-07', 'ramo-3', 'media', 60, 'Agora são 4 amigos (inversamente proporcional): 3 · 12 = 4 · d ⇒ d = 36 ÷ 4 = 9 dias.'),
        '9ano-l01-cap-01-k2-q05': ('mod-05-07', 'ramo-3', 'media', 60, 't = 400/250 = 1,6 h. Como 0,6 × 60 min = 36 min, a viagem dura 1 h e 36 min.'),
        '9ano-l01-cap-01-k2-q06': ('mod-08-10', 'ramo-4', 'media', 60, '0,14 × 650 = 91 (dica: 10% = 65 e 4% = 26; 65 + 26 = R$ 91,00).'),
        '9ano-l01-cap-01-k2-q07': ('mod-08-10', 'ramo-4', 'media', 60, '117 ÷ 780 = 0,15 = 15% (note que 78 + 39 = 117, ou seja, 10% + 5%).'),
        '9ano-l01-cap-01-k2-q08': ('mod-11-18', 'ramo-5', 'media', 60, 'Δy/Δx = (120 000 − 48 000) / (5 − 2) = 72 000 / 3 = 24 000 peças por máquina.'),
        '9ano-l01-cap-01-k2-q09': ('mod-11-18', 'ramo-5', 'facil', 45, 'Substituindo x = 6: y = 0,5 · 6 + 0,5 = 3 + 0,5 = 3,5.'),
        '9ano-l01-cap-01-k2-q10': ('mod-11-18', 'ramo-5', 'facil', 45, 'O corte no eixo y ocorre quando x = 0: y = 0,5 · 0 + 0,5 = 0,5 ⇒ ponto (0; 0,5).'),
        '9ano-l01-cap-01-k2-q11': ('mod-11-18', 'ramo-5', 'media', 45, 'Para x = 6: y = 0,1 · 6² = 0,1 · 36 = 3,6.'),
        '9ano-l01-cap-01-k2-q12': ('mod-11-18', 'ramo-5', 'media', 45, 'Em y = 3x², trocar x por 2x dá 3(2x)² = 3 · 4x² = 4 · (3x²): y multiplica por 2² = 4.'),
        '9ano-l01-cap-01-k2-q13': ('mod-11-18', 'ramo-5', 'media', 60, 'Para x = 4: y = 0,1 · 4³ = 0,1 · 64 = 6,4.'),
        '9ano-l01-cap-01-k2-q14': ('mod-11-18', 'ramo-5', 'media', 60, 'Como 1/0,1 = 10, temos t = 0,5 · 10 = 5.'),
        '9ano-l01-cap-01-k2-q15': ('mod-11-18', 'ramo-5', 'dificil', 60, 'O expoente −2 afeta os parênteses inteiros: (3x)⁻² = 1/(3x)² = 1/(9x²).'),
        # K3 (20q)
        '9ano-l01-cap-01-k3-q01': ('mod-01-02', 'ramo-1', 'facil', 45, '80/L = 5/2 ⇒ 5L = 160 ⇒ L = 32 mm.'),
        '9ano-l01-cap-01-k3-q02': ('mod-03-04', 'ramo-2', 'media', 60, '58/T = 2/23 ⇒ 2T = 58 · 23 ⇒ T = 29 · 23 = 667 peças.'),
        '9ano-l01-cap-01-k3-q03': ('mod-03-04', 'ramo-2', 'dificil', 90, '11(100 + 2x) = 6(200 + 2x) ⇒ 1100 + 22x = 1200 + 12x ⇒ 10x = 100 ⇒ x = 10 cm.'),
        '9ano-l01-cap-01-k3-q04': ('mod-03-04', 'ramo-2', 'dificil', 90, 'Multiplicando cruzado: 7(x − 1) = 6x ⇒ 7x − 7 = 6x ⇒ x = 7.'),
        '9ano-l01-cap-01-k3-q05': ('mod-05-07', 'ramo-3', 'media', 60, 'Produto constante: 5 · 100 = 8 · P ⇒ P = 500 ÷ 8 = R$ 62,50.'),
        '9ano-l01-cap-01-k3-q06': ('mod-08-10', 'ramo-4', 'media', 60, '1% = 8,52 e 0,5% = 4,26. Somando: 8,52 + 4,26 = R$ 12,78.'),
        '9ano-l01-cap-01-k3-q07': ('mod-08-10', 'ramo-4', 'dificil', 60, 'Fator multiplicativo: 1,20 × 0,80 = 0,96 = 96%. Ou seja, fica 4% mais barato que o inicial!'),
        '9ano-l01-cap-01-k3-q08': ('mod-08-10', 'ramo-4', 'media', 60, 'Fator composto: 1,10 × 1,10 = 1,21 = 121%. Equivale a um aumento único de 21% (não 20%!).'),
        '9ano-l01-cap-01-k3-q09': ('mod-08-10', 'ramo-4', 'dificil', 60, 'Após 20% de desconto sobram 80%: 0,80 · P = 240 ⇒ P = 240 ÷ 0,80 = R$ 300,00.'),
        '9ano-l01-cap-01-k3-q10': ('mod-08-10', 'ramo-4', 'media', 60, 'Aumento de R$ 500 sobre o valor inicial de R$ 2 000: 500/2000 = 1/4 = 25%.'),
        '9ano-l01-cap-01-k3-q11': ('mod-11-18', 'ramo-5', 'dificil', 90, 'Metade (600 L): x = 600/20 = 30 min. Cheia (1 200 L): y = 1200/20 = 60 min. Soma: 30 + 60 = 90 min.'),
        '9ano-l01-cap-01-k3-q12': ('mod-11-18', 'ramo-5', 'media', 60, 'Taxa de variação: Δm/ΔV = (60 − 30)/(8 − 4) = 30/4 = 7,5 g/cm³.'),
        '9ano-l01-cap-01-k3-q13': ('mod-11-18', 'ramo-5', 'media', 60, 'y = 550 + 0,03 · 20 000 = 550 + 600 = R$ 1 150,00.'),
        '9ano-l01-cap-01-k3-q14': ('mod-11-18', 'ramo-5', 'media', 60, 'Como 5/1 ≠ 20/2 ≠ 45/3, não há proporção direta; na verdade d = 5t² (variação com o quadrado).'),
        '9ano-l01-cap-01-k3-q15': ('mod-11-18', 'ramo-5', 'media', 45, 'A área varia com o quadrado do lado: k² = 4² = 16 vezes.'),
        '9ano-l01-cap-01-k3-q16': ('mod-11-18', 'ramo-5', 'media', 45, 'O volume varia com o cubo da medida linear: k³ = 3³ = 27 vezes.'),
        '9ano-l01-cap-01-k3-q17': ('mod-05-07', 'ramo-3', 'media', 60, 'Grandezas inversas: 2 · 12 = 8 · t ⇒ t = 24 ÷ 8 = 3 horas.'),
        '9ano-l01-cap-01-k3-q18': ('mod-11-18', 'ramo-5', 'dificil', 60, 'Inverso do quadrado: dobrando a distância (2d), obtemos 1/(2d)² = 1/4 da intensidade original.'),
        '9ano-l01-cap-01-k3-q19': ('mod-11-18', 'ramo-5', 'dificil', 60, 'Com d = 5 vezes maior: 1/5² = 1/25 da intensidade a 1 m.'),
        '9ano-l01-cap-01-k3-q20': ('mod-05-07', 'ramo-3', 'dificil', 90, 'Ida: 180/90 = 2 h. Volta: 180/60 = 3 h. Diferença: 3 h − 2 h = 1 hora a mais.'),
    },
}


def salvar_livro(serie: str, livro_key: str, dados_livro: dict) -> None:
    payload = json.dumps(dados_livro, ensure_ascii=False, indent=2)
    (ARENA_DIR / f'k-{livro_key}.json').write_text(payload + '\n', encoding='utf-8')
    js_content = (
        '/* CMAT — Arena CMAT (K2/K3 públicos — modo Treino e Sala com senha) */\n'
        '/* Gerado por scripts/extrair_kahoots_arena.py • NÃO contém K1! */\n'
        'window.CMAT_ARENA_K = window.CMAT_ARENA_K || {};\n'
        f'Object.assign(window.CMAT_ARENA_K, {payload});\n'
    )
    (ARENA_DIR / f'k-{livro_key}.js').write_text(js_content, encoding='utf-8')


def main() -> int:
    total_enriq = 0
    for chave_cap, mapa_q in ENRICH.items():
        serie = chave_cap.split('-')[0]
        livro_key = f'{serie}-l01'
        p_json = ARENA_DIR / f'k-{livro_key}.json'
        dados_livro = json.loads(p_json.read_text(encoding='utf-8'))
        cap_obj = dados_livro[chave_cap]
        for fk, fv in cap_obj['fases'].items():
            for q in fv['questoes']:
                if q['id'] not in mapa_q:
                    raise KeyError(f'Faltando enriquecimento para {q["id"]}')
                mod, ramo, nivel, tempo, res = mapa_q[q['id']]
                q.update({'modulo': mod, 'ramo': ramo, 'nivel': nivel, 'tempo': tempo, 'res': res})
                total_enriq += 1
        cap_obj['enriquecido'] = True
        salvar_livro(serie, livro_key, dados_livro)

    # Atualizar K1 privado
    k1_path = K1_DIR / 'k1-banco-completo.json'
    k1_all = json.loads(k1_path.read_text(encoding='utf-8'))
    for chave_cap, mapa_q in ENRICH.items():
        cap_k1 = k1_all[chave_cap]
        for q in cap_k1['questoes']:
            if q['id'] not in mapa_q:
                raise KeyError(f'Faltando enriquecimento K1 para {q["id"]}')
            mod, ramo, nivel, tempo, res = mapa_q[q['id']]
            q.update({'modulo': mod, 'ramo': ramo, 'nivel': nivel, 'tempo': tempo, 'res': res})
            total_enriq += 1
        cap_k1['enriquecido'] = True
    k1_path.write_text(json.dumps(k1_all, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

    # Regerar TSV K1
    colunas = [
        'chave_cap', 'serie', 'livro', 'cap', 'componente', 'titulo',
        'q_id', 'ordem', 'nivel', 'tempo', 'modulo', 'ramo',
        'pergunta', 'alt_a', 'alt_b', 'alt_c', 'alt_d', 'correta_idx', 'res',
    ]
    linhas = ['\t'.join(colunas)]
    for ck, co in k1_all.items():
        for q in co['questoes']:
            def limpa(s: object) -> str:
                return str(s if s is not None else '').replace('\t', ' ').replace('\r', ' ').replace('\n', ' ')
            vals = [
                ck, co['serie'], co['livro'], co['cap'], co['componente'], co['titulo'],
                q['id'], q['ordem'], q['nivel'], q['tempo'], q['modulo'], q['ramo'],
                q['q'], q['alts'][0], q['alts'][1], q['alts'][2], q['alts'][3],
                q['correta'], q['res'],
            ]
            linhas.append('\t'.join(limpa(v) for v in vals))
    (K1_DIR / 'k1-importar-sheets.tsv').write_text('\n'.join(linhas) + '\n', encoding='utf-8')

    print(f'OK — {total_enriq} questões piloto enriquecidas com modulo, ramo, nivel, tempo e res!')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
