# Motor de jogo-curso (reaproveitável)

Código-base do "Gestor: a jornada", separado em **motor** (não muda) e **tema** (muda).
Gera um único `index.html` que funciona offline no iPhone e no iPad.

- **Motor:** `src/game.js`, `game.css`, `page.js`, `sw.js`, `body.html`, `calc.*`, `course_utils.js`, `course_fig.css`, `course_num.js`, `fonts.html`, `build.py`.
- **Tema (exemplo = Gestor):** `src/tema.js`, `src/course_w1..w7.js`, `src/lessons.js`, `src/course_optfix.js`, `icones/`.
- **Guia:** `GUIA-NOVO-TEMA.md`. **Prompt para abrir um projeto novo:** `PROMPT-NOVO-TEMA.md`. **Testes:** `testes/`.

```
python3 build.py 2026-01-01   # gera dist/
```

Não publique `dist/` na mesma origem de outro jogo que use o mesmo prefixo de cache (`TEMA.cache`/`PFX`): o service worker de um apagaria o cache do outro. Mude o prefixo em cada jogo.

Conteúdo de exemplo com valores fictícios; feito com IA e sem revisão de especialista.
