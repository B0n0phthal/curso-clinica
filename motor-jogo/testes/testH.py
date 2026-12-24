import json, shutil, sys, time
from playwright.sync_api import sync_playwright
from tl import *
BASE = 'http://localhost:8776/jogo/'
res = []; fails = []
def ck(name, cond, extra=''):
    res.append((name, bool(cond)))
    if not cond: fails.append(name + ' ' + str(extra))
def install_new():
    shutil.copytree('/home/claude/jogo-L/out/full', '/tmp/siteH/jogo', dirs_exist_ok=True, copy_function=shutil.copyfile)
    shutil.copytree('/home/claude/jogo-L/out/lite', '/tmp/siteH/jogo/a', dirs_exist_ok=True, copy_function=shutil.copyfile)
def install_old():
    shutil.copytree('/tmp/old_out/full', '/tmp/siteH/jogo', dirs_exist_ok=True, copy_function=shutil.copyfile)
    shutil.copytree('/tmp/old_out/lite', '/tmp/siteH/jogo/a', dirs_exist_ok=True, copy_function=shutil.copyfile)
def wait_ctl(pg):
    pg.evaluate("navigator.serviceWorker.ready.then(()=>1)"); pg.wait_for_timeout(500)
    pg.reload(); pg.wait_for_timeout(700)
    return pg.evaluate("!!navigator.serviceWorker.controller")
def caches(pg): return pg.evaluate("caches.keys()")
with sync_playwright() as pw:
  for lite in (False, True):
    nm = 'leve' if lite else 'completo'; url = BASE + ('a/' if lite else ''); pref = 'gestor-parteA-' if lite else 'jogo-gestor-'
    oldv = ('l1a' if lite else 'l1') + '-2026-12-21'; newv = ('tra2' if lite else 'tr2') + '-2026-12-23'; tabs = 4 if lite else 5
    install_old()
    b = pw.chromium.launch(); ctx = b.new_context(**pw.devices['iPhone 13']); errs = []
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(url); pg.wait_for_timeout(800)
    ck(nm + ': versão antiga instalada com SW controlando', wait_ctl(pg))
    ck(nm + ': cache antigo ' + pref + oldv, (pref + oldv) in caches(pg), caches(pg))
    ck(nm + ': versão antiga (4 abas)', pg.locator('nav.tabs button').count() == 4)
    # progresso "b-anterior"
    old = mkstate(bosses=1, p123=True, xp=777, coins=55); old.pop('les')
    pg.evaluate("localStorage.setItem('%s', %s)" % (KEY, json.dumps(json.dumps(old)))); pg.reload(); pg.wait_for_timeout(500)
    # publica a nova versão e pede atualização
    install_new()
    pg.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())")
    t0 = time.time(); ok = False
    while time.time() - t0 < 10:
        ks = caches(pg)
        if (pref + newv) in ks and (pref + oldv) not in ks: ok = True; break
        pg.wait_for_timeout(300)
    ck(nm + ': SW novo instalou e apagou o cache antigo', ok, caches(pg))
    if not lite: ck(nm + ': banner "Versão nova pronta" apareceu', pg.locator('#updBar').count() == 1)
    pg.reload(); pg.wait_for_timeout(800)
    ck(nm + ': após atualizar, abas novas e LESSONS', pg.locator('nav.tabs button').count() == tabs and pg.evaluate("typeof LESSONS==='object'&&Object.keys(LESSONS).length===28"))
    s = store(pg)
    ck(nm + ': progresso preservado (xp 777, moedas 55, fases, chefe r1)', s['xp'] == 777 and s['coins'] == 55 and s['boss']['r1']['won'] and len(s['phases']) >= 4 and s.get('les', {}) == {}, (s['xp'], s['coins']))
    # offline
    ctx.set_offline(True); pg.reload(); pg.wait_for_timeout(900)
    ck(nm + ': offline: recarrega do cache', pg.locator('nav.tabs button').count() == tabs and 'Gestor' in pg.title())
    print('DBG', nm, pg.title(), pg.locator('nav.tabs button').count(), pg.evaluate('typeof openLesson'), caches(pg), pg.evaluate('document.body.innerText.slice(0,80)'))
    pg.evaluate("openLesson('r1',1,'mapa')"); pg.wait_for_timeout(100)
    ck(nm + ': offline: lição abre e mostra figura', pg.evaluate("!document.querySelector('#lesson').hidden") and pg.locator('#lesson .lfig svg').count() == 1)
    pg.click('[data-act=les-skip]'); pg.click('nav.tabs button[data-tab=licoes]')
    ck(nm + ': offline: biblioteca mostra a lição vista', pg.locator('#v-licoes .lrow:not(.off)').count() == 1)
    ck(nm + ': offline: progresso mantido', store(pg)['xp'] == 777 and store(pg)['les'].get('r1:p1') == 1)
    if not lite:
        pg.evaluate("go('treino')"); pg.click('[data-g="pares"]')
        ck(nm + ': offline: minijogo abre', pg.locator('.par').count() == 10)
    ctx.set_offline(False)
    ck(nm + ': sem erros JS', not errs, errs[:3])
    b.close()
print('\n'.join('%s %s' % ('OK ' if ok else 'FALHOU', n) for n, ok in res))
print('TOTAL', len(res), 'falhas', len(fails))
if fails: print('\n'.join(fails)); sys.exit(1)
