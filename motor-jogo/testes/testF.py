import json, sys, os
from playwright.sync_api import sync_playwright
from tl import *
SH = '/home/claude/agente/shots-L/'
res = []; fails = []
def ck(name, cond, extra=''):
    res.append((name, bool(cond)))
    if not cond: fails.append(name + ' ' + str(extra))
def vis(pg, sel): return pg.evaluate("(()=>{const e=document.querySelector(%s);return !!e&&!e.hidden&&e.offsetParent!==null})()" % json.dumps(sel))
SHOT = {('r1',1,0):'quadro_r1p1q1', ('r2',3,2):'quadro_r2p3q3', ('r3',2,1):'quadro_r3p2q2', ('r4',4,0):'quadro_r4p4q1', ('r5',3,1):'quadro_r5p3q2', ('r7',1,1):'quadro_r7p1q2'}
FONT_JS = """(()=>{const sv=document.querySelector('#lesson .lfig svg');if(!sv)return null;const sc=sv.getBoundingClientRect().width/320;let mn=99;sv.querySelectorAll('text').forEach(t=>{mn=Math.min(mn,parseFloat(getComputedStyle(t).fontSize)*sc)});
 const b=sv.getBoundingClientRect();return {scale:sc,minpx:mn,figw:b.width}})()"""
with sync_playwright() as pw:
  for dev in DEVICES:
    tag = dev.split()[0]; probs = []
    c = Ctx(pw, dev, FULL, state=mkstate(bosses=6, p123=True)); pg = c.pg
    minpx = 99; nframes = 0; started = 0
    for r in range(1, 8):
        rid = 'r%d' % r
        for n in range(1, 5):
            pg.evaluate("go('mapa')")
            exp = pg.locator('[data-act=expand][data-r=%s]' % rid)
            if exp.count(): exp.click()
            node = pg.locator('button[data-act=phase][data-r=%s][data-n="%d"]' % (rid, n))
            node.scroll_into_view_if_needed(); node.click()
            ok_open = vis(pg, '#lesson') and not vis(pg, '#play')
            ck('%s %s:p%d lição automática abre' % (tag, rid, n), ok_open)
            if not ok_open: continue
            for q in range(3):
                nframes += 1
                screen_ok(pg, '%s %s:p%d q%d' % (tag, rid, n, q + 1), probs)
                f = pg.evaluate(FONT_JS); minpx = min(minpx, f['minpx'])
                if f['minpx'] < 11: probs.append('%s %s:p%d q%d fonte efetiva %.1fpx' % (tag, rid, n, q + 1, f['minpx']))
                # cobertura das lacunas cabe na largura?
                bad = pg.evaluate("[...document.querySelectorAll('#lesson .gapbtn')].some(b=>b.getBoundingClientRect().right>innerWidth)")
                if bad: probs.append('%s %s:p%d q%d lacuna fora da tela' % (tag, rid, n, q + 1))
                key = (rid, n, q)
                if key in SHOT:
                    pg.locator('.gapbtn').first.click()
                    pg.screenshot(path=SH + '%s_%s_a_topo.png' % (tag.lower(), SHOT[key])); pg.evaluate('window.scrollTo(0, document.body.scrollHeight)'); pg.wait_for_timeout(80); pg.screenshot(path=SH + '%s_%s_b_fim.png' % (tag.lower(), SHOT[key])); pg.evaluate('window.scrollTo(0,0)')
                    pg.click('[data-act=les-cover]')
                if q < 2: pg.click('[data-act=les-next]')
            pg.click('[data-act=les-start]'); pg.wait_for_timeout(60)
            good = pg.evaluate("S&&S.mode==='phase'&&S.r==='%s'&&S.n===%d" % (rid, n)) and vis(pg, '#play')
            ck('%s %s:p%d Começar a fase abre a fase certa' % (tag, rid, n), good)
            if good: started += 1
            screen_ok(pg, '%s %s:p%d play' % (tag, rid, n), probs)
            pg.click('[data-act=quit]'); pg.click('[data-act=leave]')
    ck('%s 28 fases percorridas (84 quadros)' % tag, nframes == 84 and started == 28, (nframes, started))
    ck('%s sem rolagem lateral / texto suspeito / fonte<11px' % tag, not probs, probs[:6])
    # biblioteca + método com 7 chefes
    pg.evaluate("st.boss.r7={won:true,tries:1,needHeal:false,best:3}; save()")
    pg.click('nav.tabs button[data-tab=licoes]'); pg.wait_for_timeout(150)
    ck('%s biblioteca: 28 vistas' % tag, pg.locator('#v-licoes .lrow:not(.off)').count() == 28)
    screen_ok(pg, tag + ' biblioteca', probs)
    pg.screenshot(path=SH + '%s_biblioteca_metodo.png' % tag.lower())
    pg.evaluate("document.querySelector('#v-licoes .lreg[data-r=r3]').scrollIntoView()"); pg.screenshot(path=SH + '%s_biblioteca_regioes.png' % tag.lower())
    # biblioteca parcial (cinza)
    pg.evaluate("st.les={'r1:p1':2,'r1:p2':1,'r3:p1':1}; st.boss.r2.won=false; st.boss.r3.won=false; st.boss.r4.won=false; st.boss.r5.won=false; st.boss.r6.won=false; st.boss.r7.won=false; renderLicoes()")
    pg.screenshot(path=SH + '%s_biblioteca_parcial.png' % tag.lower())
    ck('%s sem erros JS' % tag, not c.errs, c.errs[:3])
    ck('%s sem problemas de tela no percurso' % tag, not probs, probs[:5])
    print(tag, 'quadros', nframes, 'menor fonte efetiva %.2fpx' % minpx)
    # mapa com botões Lição
    pg.evaluate("st.boss={}; st.phases={'r1:p1':{stars:1,plays:1},'r1:p2':{stars:2,plays:1}}; st.les={'r1:p1':1}; save(); go('mapa')")
    pg.screenshot(path=SH + '%s_mapa_botao_licao.png' % tag.lower(), full_page=False)
    c.close()
print('\n'.join('%s %s' % ('OK ' if ok else 'FALHOU', n) for n, ok in res if not ok) or 'todas OK')
print('TOTAL', len(res), 'falhas', len(fails))
if fails: print('\n'.join(fails)); sys.exit(1)
