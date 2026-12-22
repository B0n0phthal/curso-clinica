import json, sys
from playwright.sync_api import sync_playwright
from tl import *
res = []; fails = []
def ck(name, cond, extra=''):
    res.append((name, bool(cond)))
    if not cond: fails.append(name + ' ' + str(extra))
def vis(pg, sel): return pg.evaluate("(()=>{const e=document.querySelector(%s);return !!e&&!e.hidden&&e.offsetParent!==null})()" % json.dumps(sel))
def steps(pg): return pg.evaluate("[...document.querySelectorAll('#v-licoes .mstep')].map(e=>({off:e.classList.contains('off'),n:e.querySelector('.mnum').textContent.trim(),t:e.innerText}))")
with sync_playwright() as pw:
  for dev in DEVICES:
    tag = dev.split()[0]
    # abas
    c = Ctx(pw, dev, FULL, state=mkstate()); pg = c.pg
    tabs = pg.evaluate("[...document.querySelectorAll('nav.tabs button')].map(b=>[b.dataset.tab,b.innerText.trim()])")
    ck(tag + ' 4 abas, 4ª = licoes/Lições', len(tabs) == 4 and tabs[3] == ['licoes', 'Lições'], tabs)
    tb = pg.locator('nav.tabs button').nth(3).bounding_box(); ck(tag + ' aba ≥44px', tb['height'] >= 44 and tb['width'] >= 44, tb)
    pg.click('nav.tabs button[data-tab=licoes]')
    ck(tag + ' #v-licoes visível, aria-current', vis(pg, '#v-licoes') and pg.get_attribute('nav.tabs button[data-tab=licoes]', 'aria-current') == 'page' and not vis(pg, '#v-mapa'))
    ck(tag + ' 7 regiões listadas', pg.locator('#v-licoes .lreg').count() == 7)
    ck(tag + ' nenhuma vista: 28 linhas cinza "ainda não vista", todas desabilitadas', pg.locator('.lrow.off').count() == 28 and pg.locator('.lrow.off:not([disabled])').count() == 0 and pg.locator('#v-licoes .lrow:not(.off)').count() == 0)
    s = steps(pg); ck(tag + ' método rápido com 0 chefes: 7 passos "?" cinza', len(s) == 7 and all(x['off'] and x['n'] == '?' for x in s) and 'Vença o chefe do Vale dos Equipamentos' in s[0]['t'] and 'Vença o chefe da Torre da Margem' in s[2]['t'], s)
    screen_ok(pg, tag + ' biblioteca vazia', fails)
    # vistas: injetar
    pg.evaluate("st.les={'r1:p1':2,'r1:p2':1,'r3:p1':1}; save(); renderLicoes();")
    ck(tag + ' 3 vistas, 25 não vistas', pg.locator('#v-licoes .lrow:not(.off)').count() == 3 and pg.locator('.lrow.off').count() == 25)
    ck(tag + ' contador por região "2/4 vistas" na região 1', '2/4 vistas' in pg.inner_text('#v-licoes .lreg[data-r=r1]'))
    pg.click('#v-licoes .lreg[data-r=r1] .lrow:not(.off) >> nth=0')
    ck(tag + ' linha vista abre a mesma tela de lição', vis(pg, '#lesson') and 'quadro 1 de 3' in pg.inner_text('#lesson').lower())
    pg.click('[data-act=les-skip]'); ck(tag + ' Pular volta à biblioteca (origem)', vis(pg, '#v-licoes') and not vis(pg, '#lesson'))
    ck(tag + ' vezes vista incrementou (3)', store(pg)['les']['r1:p1'] == 3, store(pg)['les'])
    # método rápido com 3 chefes (r3 aberta, r4 liberada)
    for nb, expect in ((3, 3), (7, 7)):
        st = mkstate(bosses=nb); 
        pg.evaluate("localStorage.setItem('%s', %s)" % (KEY, json.dumps(json.dumps(st))))
        pg.reload(); pg.wait_for_timeout(300); pg.click('nav.tabs button[data-tab=licoes]')
        s = steps(pg)
        ck(tag + ' método rápido com %d chefes: %d passos abertos, resto "?"' % (nb, expect), len(s) == 7 and sum(1 for x in s if not x['off']) == expect and all((not x['off']) == (i < expect) for i, x in enumerate(s)), [(x['n'], x['off']) for x in s])
        if nb == 3: ck(tag + ' passo 4 bloqueado cita Mercado dos Preços', 'Vença o chefe do Mercado dos Preços' in s[3]['t'], s[3]['t'])
        if nb == 7: ck(tag + ' 7 fórmulas visíveis', pg.locator('#v-licoes .mfx').count() == 7)
        screen_ok(pg, tag + ' biblioteca %d chefes' % nb, fails)
    c.close()
    # versão leve: só r1
    c = Ctx(pw, dev, LITE, state=mkstate(bosses=3)); pg = c.pg
    tabs = pg.evaluate("[...document.querySelectorAll('nav.tabs button')].map(b=>b.dataset.tab)")
    ck(tag + ' leve: 4 abas', tabs == ['mapa', 'heroi', 'perfil', 'licoes'], tabs)
    pg.click('nav.tabs button[data-tab=licoes]')
    ck(tag + ' leve: só a região 1 na biblioteca', pg.locator('#v-licoes .lreg').count() == 1 and pg.get_attribute('#v-licoes .lreg', 'data-r') == 'r1')
    s = steps(pg); ck(tag + ' leve: só o passo 1 (chefe 1 vencido) aparece', len(s) == 1 and not s[0]['off'], s)
    ck(tag + ' leve: aviso "outros passos no jogo completo" + link ../', 'Os outros passos estão no jogo completo' in pg.inner_text('#v-licoes') and pg.locator('#v-licoes a[href="../"]').count() == 1)
    ck(tag + ' leve: HUD "versão leve + lições"', 'versão leve + lições' in pg.inner_text('.hud'))
    ck(tag + ' leve: openLesson de r2 recusado', pg.evaluate("openLesson('r2',1,'mapa')") is False)
    ck(tag + ' leve: lição r1 funciona', pg.evaluate("openLesson('r1',1,'mapa')") is True and vis(pg, '#lesson'))
    pg.click('[data-act=les-skip]')
    # leve: sem mapa de r2+ com botão Lição
    pg.click('nav.tabs button[data-tab=mapa]'); ck(tag + ' leve: mapa só tem botões Lição de r1', pg.evaluate("[...document.querySelectorAll('.lesbtn')].every(b=>b.dataset.r==='r1')"))
    ck(tag + ' leve: sem erros', not c.errs, c.errs)
    c.close()
    # completo: HUD e perfil
    c = Ctx(pw, dev, FULL, state=mkstate()); pg = c.pg
    ck(tag + ' completo: HUD "Parte B + lições"', 'Parte B + lições' in pg.inner_text('.hud'))
    pg.click('nav.tabs button[data-tab=perfil]'); ck(tag + ' perfil: "Parte B + lições"', 'Parte B + lições' in pg.inner_text('#v-perfil'))
    screen_ok(pg, tag + ' perfil', fails)
    ck(tag + ' completo: sem erros', not c.errs, c.errs)
    c.close()
print('\n'.join('%s %s' % ('OK ' if ok else 'FALHOU', n) for n, ok in res))
print('TOTAL', len(res), 'falhas', len(fails))
if fails: print('\n'.join(fails)); sys.exit(1)
