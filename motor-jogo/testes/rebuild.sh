#!/bin/sh
# reconstrói src -> out (full/lite) e publica no site de teste local /tmp/site/jogo (full) e /tmp/site/jogo/a (lite)
cd /home/claude/agente/L-parts && ./mk.sh >/dev/null && cd /home/claude/jogo-L && python3 build.py >/dev/null && rm -rf out && python3 /home/claude/agente/build_ab_L.py src out l1-2026-12-21 l1a-2026-12-21 >/dev/null && mkdir -p /tmp/site/jogo/a && cp out/full/* /tmp/site/jogo/ && cp out/lite/* /tmp/site/jogo/a/ && echo rebuilt
