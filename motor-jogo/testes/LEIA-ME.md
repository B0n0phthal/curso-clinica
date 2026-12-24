# Testes (Playwright, Python)
Servir o jogo em http://localhost:8775/jogo/index.html (ou defina JOGO_URL e JOGO_LS = a chave TEMA.ls).
- testA.py: integridade das lições (28 fases × 3 quadros; no seu tema, ajuste o número de regiões em REGIONS).
- testC.py: telas de lição. testE.py: estado e sincronização. testF.py: percurso de todas as fases. testG.py: macaco (SEEDS=1,2,3 python3 testG.py 800).
- Alguns testes citam textos e ids do tema "Gestor" (ex.: regiões r1..r7); ao trocar de tema, ajuste esses pontos ou use só testF e testG.

- `testI.py`: novidades (minijogos, guarda-roupa, missão, cenas, chefes).
- `testJ.py`: níveis médio e difícil (uso: python3 testJ.py URL).
