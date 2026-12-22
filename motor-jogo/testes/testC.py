import json, sys
from playwright.sync_api import sync_playwright
from tl import *
res = []; fails = []
def ck(name, cond, extra=''):
    res.append((name, bool(cond))); 
    if not cond: fails.append(name + ' ' + str(extra))
def vis(pg, sel): return pg.evaluate("(()=>{const e=document.querySelector(%s);return !!e&&!e.hidden&&e.offsetParent!==null})()" % json.dumps(sel))
with sync_playwright() as pw:
  for dev in DEVICES:
    tag = dev.split()[0]
    # ---------- C1: estado novo, fase 1 abre lição automática ----------
    c = Ctx(pw, dev, FULL, state=mkstate()); pg = c.pg
    before = store(pg)
    ck(tag + ' mapa: 1ª fase sem botão Lição? (fase 1 está aberta, tem)', pg.locator('.lesbtn').count() == 1, pg.locator('.lesbtn').count())
    ck(tag + ' fases bloqueadas sem botão Lição (3 nós bloqueados, 1 botão)', pg.locator('button.node.locked[data-act=phase]').count() >= 3)
    pg.click('button[data-act=phase][data-n="1"]')
    ck(tag + ' 1ª vez: lição automática', vis(pg, '#lesson') and not vis(pg, '#play'))
    ck(tag + ' lição não marca body.playing', 'playing' not in pg.evaluate('document.body.className'))
    ck(tag + ' cabeçalho Quadro 1 de 3', 'quadro 1 de 3' in pg.inner_text('#lesson').lower())
    ck(tag + ' Pular lição visível', vis(pg, '[data-act=les-skip]'))
    sk = pg.locator('[data-act=les-skip]').bounding_box(); ck(tag + ' Pular ≥44px', sk['height'] >= 44, sk)
    ck(tag + ' barra progresso aria', pg.get_attribute('#lesson .lprog', 'aria-valuenow') == '1')
    n_gaps = pg.locator('.gapbtn').count(); ck(tag + ' 2-3 lacunas', n_gaps in (2, 3), n_gaps)
    g0 = pg.locator('.gapbtn').nth(0)
    ck(tag + ' lacuna começa coberta', g0.get_attribute('aria-pressed') == 'false')
    gb = g0.bounding_box(); ck(tag + ' lacuna alvo ≥44px', gb['height'] >= 44, gb)
    g0.click(); ck(tag + ' toque descobre', g0.get_attribute('aria-pressed') == 'true' and 'aplicado' in (g0.get_attribute('aria-label') or ''))
    g0.click(); ck(tag + ' 2º toque cobre', g0.get_attribute('aria-pressed') == 'false')
    g0.focus(); pg.keyboard.press('Enter'); ck(tag + ' Enter descobre', g0.get_attribute('aria-pressed') == 'true')
    pg.keyboard.press('Space'); ck(tag + ' Espaço cobre', g0.get_attribute('aria-pressed') == 'false')
    pg.keyboard.press('Space')
    g1 = pg.locator('.gapbtn').nth(1); g1.click()
    ck(tag + ' duas descobertas', pg.locator('.gapbtn[aria-pressed=true]').count() == 2)
    pg.click('[data-act=les-cover]'); ck(tag + ' Cobrir tudo', pg.locator('.gapbtn[aria-pressed=true]').count() == 0)
    ck(tag + ' Anterior desabilitado no quadro 1', pg.locator('[data-act=les-prev]').is_disabled())
    pg.click('[data-act=les-next]'); ck(tag + ' Próximo → quadro 2', 'quadro 2 de 3' in pg.inner_text('#lesson').lower())
    ck(tag + ' lacunas recobertas ao mudar de quadro', pg.locator('.gapbtn[aria-pressed=true]').count() == 0)
    ck(tag + ' nota do Lino no quadro 2 (r1:p1 q2)', pg.locator('.lnote').count() == 1 and pg.locator('.lnote svg.lino').count() == 1)
    pg.click('[data-act=les-prev]'); ck(tag + ' Anterior → quadro 1', 'quadro 1 de 3' in pg.inner_text('#lesson').lower())
    pg.keyboard.press('ArrowRight'); ck(tag + ' seta direita avança', 'quadro 2 de 3' in pg.inner_text('#lesson').lower())
    pg.keyboard.press('ArrowLeft'); pg.keyboard.press('ArrowRight'); pg.keyboard.press('ArrowRight')
    ck(tag + ' último quadro tem Começar a fase', 'quadro 3 de 3' in pg.inner_text('#lesson').lower() and pg.locator('[data-act=les-start]').inner_text().strip() == 'Começar a fase')
    mid = store(pg)
    ck(tag + ' les[r1:p1]=1 salvo ao abrir', mid['les'].get('r1:p1') == 1, mid['les'])
    ck(tag + ' XP/moedas/itens/fases/dias intactos durante a lição', core(before) == core(mid), '')
    pg.click('[data-act=les-start]'); pg.wait_for_timeout(100)
    ck(tag + ' Começar a fase abre a fase certa', vis(pg, '#play') and not vis(pg, '#lesson') and pg.evaluate("S&&S.mode==='phase'&&S.r==='r1'&&S.n===1") and 'fase 1' in pg.inner_text('#play').lower())
    ck(tag + ' play = body.playing', 'playing' in pg.evaluate('document.body.className') and 'lessoning' not in pg.evaluate('document.body.className'))
    after = store(pg); ck(tag + ' nada além de les mudou ao iniciar a fase', core(before) == core(after))
    # sair da fase e reabrir: direto, sem lição
    pg.click('[data-act=quit]'); pg.click('[data-act=leave]')
    ck(tag + ' voltou ao mapa', vis(pg, '#v-mapa'))
    pg.click('button[data-act=phase][data-n="1"]'); pg.wait_for_timeout(100)
    ck(tag + ' 2ª vez: fase abre direto', vis(pg, '#play') and not vis(pg, '#lesson'))
    pg.click('[data-act=quit]'); pg.click('[data-act=leave]')
    # botão Lição do cartão
    lb = pg.locator('.lesbtn').first; bb = lb.bounding_box(); ck(tag + ' botão Lição ≥44px', bb['height'] >= 44 and bb['width'] >= 44, bb)
    lb.click(); ck(tag + ' botão Lição abre a lição', vis(pg, '#lesson'))
    ck(tag + ' contador de vistas=2', store(pg)['les']['r1:p1'] == 2, store(pg)['les'])
    pg.click('[data-act=les-skip]'); ck(tag + ' Pular (revisão) volta ao mapa, não inicia fase', vis(pg, '#v-mapa') and not vis(pg, '#play') and not vis(pg, '#lesson'))
    # Pular na 1ª vez de outra fase: precisa liberar fase 2 -> injeta via estado
    pg.evaluate("st.phases['r1:p1']={stars:1,plays:1}; save(); renderMap();")
    pg.click('button[data-act=phase][data-n="2"]'); ck(tag + ' fase 2 (1ª vez) abre lição automática', vis(pg, '#lesson'))
    pg.click('[data-act=les-skip]'); pg.wait_for_timeout(100)
    ck(tag + ' Pular na lição automática leva à fase 2', vis(pg, '#play') and pg.evaluate("S.n===2"))
    ck(tag + ' contagem les r1:p2 = 1 mesmo pulando', store(pg)['les'].get('r1:p2') == 1)
    pg.click('[data-act=quit]'); pg.click('[data-act=leave]')
    ck(tag + ' sem erros JS', not c.errs, c.errs)
    # ---------- C2: invariantes de estado após ver TODAS as lições (via UI/JS) ----------
    c.close()
    c = Ctx(pw, dev, FULL, state=mkstate(bosses=6, p123=True)); pg = c.pg
    b0 = store(pg)
    for r in range(1, 8):
        for n in range(1, 5):
            pg.evaluate("openLesson('r%d', %d, 'mapa')" % (r, n))
            for k in range(2): pg.click('[data-act=les-next]')
            pg.locator('.gapbtn').first.click(); pg.click('[data-act=les-cover]')
            pg.click('[data-act=les-skip]')
    b1 = store(pg)
    ck(tag + ' 28 lições vistas, só st.les mudou (xp/moedas/itens/revisão/meta/fases/chefes/dias)', core(b0) == core(b1) and len(b1['les']) == 28 and all(v == 1 for v in b1['les'].values()), (len(b1['les'])))
    c.close()
    # fase bloqueada de verdade
    c = Ctx(pw, dev, FULL, state=mkstate()); pg = c.pg
    ck(tag + ' openLesson de fase bloqueada recusa', pg.evaluate("openLesson('r2',1,'mapa')") is False and pg.evaluate("openLesson('r1',3,'mapa')") is False and not vis(pg, '#lesson'))
    ck(tag + ' startPhase de fase bloqueada não abre lição', pg.evaluate("(startPhase('r1',3),document.querySelector('#lesson').hidden)"))
    c.close()
print('\n'.join('%s %s' % ('OK ' if ok else 'FALHOU', n) for n, ok in res))
print('TOTAL', len(res), 'falhas', len(fails))
if fails: print('\n'.join(fails)); sys.exit(1)
