import json, random, sys
from playwright.sync_api import sync_playwright
from tl import *
STEPS = int(sys.argv[1]) if len(sys.argv) > 1 else 600
import os
SEEDS = [int(x) for x in os.environ.get('SEEDS', '11,22,33').split(',')]
fails = []; tot = 0
KEYS = ['Enter', 'Space', 'ArrowRight', 'ArrowLeft', '1', '2', '3', '4', 'Tab', 'Escape']
def inv(pg, c, last, tag):
    p = []
    try:
        s = store(pg)
        if s is None: return ['sem estado']
        if not (isinstance(s['xp'], int) and s['xp'] >= 0 and isinstance(s['coins'], int) and s['coins'] >= 0): p.append('xp/moedas inválidos')
        if s['xp'] < last['xp']: p.append('XP diminuiu %s->%s' % (last['xp'], s['xp']))
        if s['coins'] < last['coins']: p.append('moedas diminuíram')
        for k, v in (s.get('les') or {}).items():
            if not (isinstance(v, int) and 0 <= v <= 999): p.append('les inválido ' + k)
            if v < (last['les'] or {}).get(k, 0): p.append('les diminuiu ' + k)
        x = s.get('extra') or {}
        for dd in (x.get('dia') or {}).values():
            if any(v['xp'] > 30 for v in dd.values()): p.append('teto de XP estourado')
        if pg.evaluate('typeof saldo==="function" && (saldo()<0 || (MG && MG.tick && document.querySelector("#play").hidden))'): p.append('saldo negativo ou cronômetro solto')
        last['xp'], last['coins'], last['les'] = s['xp'], s['coins'], s.get('les') or {}
        d = pg.evaluate("(()=>{const b=document.body.className;return {pl:b.includes('playing'),ls:b.includes('lessoning'),les:!document.querySelector('#lesson').hidden,play:!document.querySelector('#play').hidden,iw:innerWidth,sw:document.documentElement.scrollWidth,txt:document.body.innerText}})()")
        if d['pl'] and d['ls']: p.append('playing e lessoning juntos')
        if d['les'] and d['play']: p.append('lição e play visíveis juntos')
        if d['ls'] != d['les']: p.append('classe lessoning não bate com #lesson')
        if d['sw'] > d['iw'] + 1: p.append('rolagem lateral %s>%s' % (d['sw'], d['iw']))
        if BAD.search(d['txt']): p.append('texto suspeito')
    except Exception as e:
        p.append('exc ' + str(e)[:80])
    if c.errs: p.append('JS: ' + c.errs[0][:100]); c.errs.clear()
    return p
with sync_playwright() as pw:
  for dev in DEVICES:
    for seed in SEEDS:
        rnd = random.Random(seed); tag = '%s seed %d' % (dev.split()[0], seed)
        # estado misto: 2 chefes vencidos, fases liberadas -> lições e jogo ao alcance
        c = Ctx(pw, dev, FULL, state=mkstate(bosses=2, p123=True)); pg = c.pg
        last = {'xp': 0, 'coins': 0, 'les': {}}; offline = False; nopen = 0
        pg.evaluate('navigator.serviceWorker.ready.then(()=>1)'); pg.wait_for_timeout(500); pg.reload(); pg.wait_for_timeout(700)
        assert pg.evaluate('!!navigator.serviceWorker.controller'), 'SW não controla a página (pré-requisito do teste offline)'
        for i in range(STEPS):
            a = rnd.random()
            try:
                if a < 0.62:
                    els = pg.query_selector_all('button:not([disabled]), a[href], [data-act]')
                    els = [e for e in els if e.is_visible()]
                    els = [e for e in els if (e.get_attribute('data-act') or '') not in ('reset2', 'reset1', 'import', 'export', 'sound') and e.evaluate('e=>e.tagName')!='A']
                    if els: rnd.choice(els).click(timeout=1500, no_wait_after=True)
                elif a < 0.80: pg.keyboard.press(rnd.choice(KEYS))
                elif a < 0.86: pg.mouse.click(rnd.randint(0, 380), rnd.randint(0, 800))
                elif a < 0.90: pg.reload(); pg.wait_for_timeout(250)
                elif a < 0.93:
                    offline = not offline; c.ctx.set_offline(offline)
                elif a < 0.95: pg.evaluate("if(window.go){mgStart(MGIDS[%d])}" % rnd.randint(0,3))
                elif a < 0.97: pg.evaluate("openLesson('r%d',%d,'%s')" % (rnd.randint(1, 3), rnd.randint(1, 4), rnd.choice(['mapa', 'licoes', 'auto'])))
                else: pg.evaluate("window.scrollTo(0, Math.random()*document.body.scrollHeight)")
            except Exception as e:
                if 'not attached to the DOM' in str(e): continue   # a tela redesenhou entre escolher e clicar
                msg = str(e)
                if 'Timeout' not in msg and 'detached' not in msg and 'closed' not in msg and 'Execution context' not in msg and 'navigat' not in msg.lower(): fails.append('%s passo %d ação: %s' % (tag, i, msg[:100]))
            pg.wait_for_timeout(15)
            pr = inv(pg, c, last, tag); tot += 1
            if pr: fails.append('%s passo %d: %s' % (tag, i, '; '.join(pr)))
            if len(fails) > 25: break
        c.ctx.set_offline(False); c.close()
        print(tag, 'ok' if not [f for f in fails if f.startswith(tag)] else 'FALHAS', flush=True)
print('passos verificados', tot, 'falhas', len(fails))
print('\n'.join(fails[:25]))
sys.exit(1 if fails else 0)
