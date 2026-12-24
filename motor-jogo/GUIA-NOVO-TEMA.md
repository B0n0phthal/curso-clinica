# Como criar um jogo-curso de outro tema com este motor

O motor (jogo de regiões, fases, chefes, XP, moedas, revisão espaçada, lições, Patrulha, offline) não muda.
O que muda fica em poucos arquivos. O tema de exemplo que já vem aqui é o "Gestor" (gestão financeira da clínica); use-o como modelo.

## O que trocar (nesta ordem)
1. `src/tema.js` — nome, mascote, chave de progresso, regiões, chefes (nome, falas), resumo "Método rápido", textos de ajuste.
2. `src/treino.js` — **conteúdo dos minijogos e guarda-roupa** (verdadeiro/falso, pares, cestos, duelos calculados, peças). Trocar junto com o tema, senão sobram textos do tema antigo.
3. `src/course_w1.js` … `course_wN.js` — uma região por arquivo = o banco de perguntas (formato abaixo). A região rN usa `MODS.wN`.
3. `src/lessons.js` — 3 quadros de lição por fase (`'rN:pM'`). Formato abaixo.
4. `icones/icon-lino-180.png` e `icon-lino-512.png` — ícone do app (mantenha os nomes).
5. `src/sw.js` — a linha `const PFX = '...'` deve ser igual a `TEMA.cache`.
6. `src/course_optfix.js` e `src/course_num.js` — OPT_FIX troca as alternativas de perguntas pelo id; pode esvaziar (`const OPT_FIX = {};`). `course_num.js` só aceita respostas numéricas em formatos variados; deixe como está.

Regra de ouro: em CADA jogo novo, mude `TEMA.ls`, `TEMA.app` e `TEMA.cache` (e o `PFX` do sw.js). Se dois jogos usarem o mesmo valor no mesmo endereço, eles misturam progresso e cache.

## tema.js: o que cada campo faz
- `TEMA`: `nome`, `subtitulo`, `mascote`, `app`, `ls`, `cache`, `semanas` (lista `['w1',…]`), `titulo` (título do herói), `sobre` (texto da aba Perfil), `intro` (1ª fala do mascote, aceita HTML).
- `TEMA.falas` (ROTEIRO): falas do mascote no mapa — `cura`, `meta(dias)`, `revisoes(n)`, `chefeAcordou(regiao, chefe)`, `faltam(resp, dias)`, `novaRegiao(regiao, fase)`, `proxima(regiao)`, `fim`, `fimCurto`, `padrao`, `acertoCritico` (lista de títulos) e `tresEstrelas`. Aceitam HTML.
- `TEMA.nevoa` (MAPA): título e texto das regiões futuras ("terras em névoa") no fim do mapa.
- `TEMA.metodo`: título e subtítulo da ficha "Método rápido" (os passos ficam em `METHOD`).
- `TEMA.termos`: vocabulário do mapa. Ex.: `{ regiao:'Capítulo', fase:'Lançamento', chefe:'Auditor' }`.
- `TEMA.cores`: cores do app, claro e escuro. Só as chaves informadas mudam (`bg`, `surface`, `ink`, `water` = cor principal, `water-deep`, `gold`, `boss`…). Formato `#RRGGBB`.
- `TEMA.mapa`: COMO O MAPA É CONSTRUÍDO.
  - `layout`: `'zigzag'` (trilha em S), `'reta'` (coluna), `'serpente'` (esquerda-direita) ou `'grade'` (2 colunas).
  - `nos`: formato dos botões de fase: `'circulo'`, `'quadrado'` ou `'folha'`. `trilha:true` liga as fases com linha pontilhada. `iconeFase`: ícone das fases (star, eye, funnel, layers, tag, cycle, cal, gauge, map, user).
  - `regioes`: cor e cenário de cada região, ex.: `{ r1:{ cor:'#2F6EA5', cena:'ondas' } }`. Cenários prontos em `cenas`: ondas, montanhas, pontos, grade, folhas. Para criar outro, adicione uma função em `cenas` que recebe a cor e devolve um SVG 320×130.
- Para conferir se sobrou algo do tema antigo: `python3 testes/sobras.py palavra1 palavra2 --sem-conteudo` (mostra arquivo e linha).
- `REGIONS`: `{ id:'r1', art:'o', name, attr, ic, boss, lesson, phases:PH('f1','f2','f3','f4') }`. `ic` é um ícone da lista `IC` em game.js (eye, funnel, layers, tag, cycle, cal, gauge…). `art` é o desenho do chefe (`'o'` ou `'a'`).
- `BOSS_NAME`, `BOSS_BODY` (SVG de cada chefe, 120×120) e `TAUNT` (falas `start`, `hit`, `attack`).
- `METHOD`: a ficha rápida, um passo por região (`t`, `rule`, `fx`).
- `FIXES`, `TXT`, `HINT`: ajustes finos de texto e dicas, por id (`wN:id`). Pode deixar vazios.
- `lino()` e `avatar()`: desenho do mascote e do herói (SVG). Troque para o seu mascote.

## Formato das perguntas (course_wN.js)
Cada arquivo começa com `MODS.wN = (function(H){ … return { BANK, GUIDE, ILL, LEARN, TAGS }; })(H);`
- Múltipla escolha: `{ id, level:1..4, tags:[], type:'mc', q, opts:[certa, errada, errada, errada], why }`. A alternativa CERTA é sempre a primeira (`q.a = 0`); o jogo embaralha.
- Cálculo com sorteio: `{ id, level:3, type:'num', gen(){ … return { q, data:[[rótulo, valor]…], ans, unit, tol, why, g:[passos] }; } }`.
- `level` define a fase: 1 lembrar, 2 entender, 3 calcular, 4 decidir. Itens `type:'free'` e `rev` são ignorados pelo jogo.
- `GUIDE[id] = { ill, steps:[…] }`: o 1º passo vira a dica. Não deixe a dica entregar a resposta.
- Mínimo recomendado por região: 5 perguntas por nível e vários geradores no nível 3.

## Formato das lições (lessons.js)
`const LESSONS = { 'r1:p1':[ { t, fig:'<svg …>', cap, gaps:[{a:'frase com ___', w:'palavra'},…], note:'opcional' }, ×3 ], … }`
- 3 quadros por fase, 2 ou 3 lacunas por quadro, um único `___` por frase, até 110 palavras por fase.
- Ideia → variação ou erro típico → ponte para a conta.

## Gerar e testar
```
python3 build.py 2026-01-01          # gera dist/ (index.html, sw.js, manifest, ícones)
cd dist && python3 -m http.server 8775   # abrir http://localhost:8775/
```
Testes automáticos (Playwright, Python) em `testes/` (leia `testes/LEIA-ME.md`).
Para publicar: copie o conteúdo de `dist/` para a pasta do site (ex.: GitHub Pages).

## Cuidados
- Valores de exemplo fictícios e marcados como tal; nunca invente fonte.
- O jogo não substitui revisão de especialista.
- Não copie texto nem figuras de livros; use só o método.

## Novidades do motor (missão, minijogos, guarda-roupa, cenas)

- **Motor:** `extra.js`, `extra_state.js`, `extra.css`, `fx.js`, `fx.css`. Não precisam de mudança por tema.
- **Cenas animadas prontas:** vale, pantano, torre, mercado, fortaleza, abismo, observatorio. Use o nome em `TEMA.mapa.regioes.rN.cena`. Elas têm desenhos do tema Gestor (ex.: etiquetas "R$" no mercado).
- **Mascote:** para piscar, mexer orelhas e chorar, `lino()` precisa das classes `m-<humor>`, `ear-l`, `ear-r`, `olhos`, `brilho`, `lagrima`, e terminar com `roupaSvg()`. As peças do guarda-roupa são posicionadas para o rosto do lince (viewBox 120×120).
- **Quando rodar o macaco (`testes/testG.py`):** só texto, cor ou ícone: não. Mapa ou layout: curta (1 semente, 400 passos). Regra, salvamento ou offline: completa (3 sementes × 700).

## Níveis médio e difícil
- `src/nivel_dados.js` é **conteúdo do tema**: troque junto com o `treino.js` (quadros "Avançado" por região, banco dos minijogos e duelos).
- `src/nivel.js` e `src/nivel.css` são do motor e não mudam com o tema (seletor de nível, lições avançadas, revisão por dificuldade).
- Teste: `python3 testes/testJ.py http://localhost:PORTA/index.html` (cita textos do tema "Gestor"; ajuste ao trocar).
