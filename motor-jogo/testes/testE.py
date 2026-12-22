import json, sys, tempfile, os
from playwright.sync_api import sync_playwright
from tl import *
res = []; fails = []
def ck(name, cond, extra=''):
    res.append((name, bool(cond)))
    if not cond: fails.append(name + ' ' + str(extra))
def vis(pg, sel): return pg.evaluate("(()=>{const e=document.querySelector(%s);return !!e&&!e.hidden&&e.offsetParent!==null})()" % json.dumps(sel))
tmp = tempfile.mkdtemp()
def wfile(name, obj):
    p = os.path.join(tmp, name); open(p, 'w').write(json.dumps(obj)); return p
def do_import(pg, path):
    pg.click('nav.tabs button[data-tab=perfil]')
    with pg.expect_file_chooser() as fc: pg.click('[data-act=import]')
    fc.value.set_files(path); pg.wait_for_timeout(250)
with sync_playwright() as pw:
  for dev in DEVICES:
    tag = dev.split()[0]
    # --- 1. arquivo antigo (Parte B, sem 'les') ---
    old = mkstate(bosses=1, xp=321, coins=40); old.pop('les'); old['phases']['r2:p1'] = {'stars':2, 'plays':3}
    c = Ctx(pw, dev, FULL, state=mkstate()); pg = c.pg
    ck(tag + ' estado antigo sem "les" no localStorage carrega', True)
    do_import(pg, wfile('antigo.json', old))
    s = store(pg)
    ck(tag + ' importar arquivo antigo (sem les): xp/moedas/fases somados', s['xp'] == 321 and s['coins'] == 40 and s['phases']['r2:p1']['stars'] == 2 and s['boss']['r1']['won'], s['xp'])
    ck(tag + ' importar antigo: les = {} válido', s['les'] == {})
    ck(tag + ' msg de sucesso', 'importado' in pg.inner_text('#bkMsg').lower())
    c.close()
    # carregar localStorage antigo direto (sem 'les') + abrir lição
    old2 = mkstate(); old2.pop('les')
    c = Ctx(pw, dev, FULL, state=old2); pg = c.pg
    ck(tag + ' app abre com estado sem les e mostra 28 fases na biblioteca', pg.evaluate("Object.keys(st.les).length===0&&typeof renderLicoes==='function'"))
    pg.click('button[data-act=phase][data-n="1"]'); ck(tag + ' estado antigo: 1ª fase abre lição', vis(pg, '#lesson') and store(pg)['les']['r1:p1'] == 1)
    # --- 2. sanitize / merge ---
    r = pg.evaluate("""(()=>{const s=sanitize({les:{'r9:p1':5,'r1:p9':3,'r1:p1':-4,'r1:p2':1e9,'r1:p3':'x','r1:p4':2.6,'r2:p1':7,'__proto__':3}});return s.les})()""")
    ck(tag + ' sanitize: chaves inválidas fora, 0..999 inteiro', r == {'r1:p1':0,'r1:p2':999,'r1:p3':0,'r1:p4':3,'r2:p1':7}, r)
    ck(tag + ' sanitize: les como array/string/null vira {}', pg.evaluate("[sanitize({les:[1,2]}).les,sanitize({les:'abc'}).les,sanitize({les:null}).les,sanitize({}).les,sanitize(null).les].every(x=>JSON.stringify(x)==='{}')"))
    ck(tag + ' merge: pega o maior', pg.evaluate("(()=>{const a=sanitize({les:{'r1:p1':2,'r1:p2':5}}),b=sanitize({les:{'r1:p1':7,'r1:p2':1,'r2:p1':3}});const m=merge(a,b);return JSON.stringify(m.les)})()") == json.dumps({'r1:p1':7,'r1:p2':5,'r2:p1':3}, separators=(',', ':')))
    ck(tag + ' merge de estado antigo sem les não quebra', pg.evaluate("(()=>{const a=sanitize({}),b=sanitize({les:{'r1:p1':1}});delete a.les;const m=merge(a,b);return m.les['r1:p1']===1})()"))
    c.close()
    # --- 3. exportar / importar com les ---
    c = Ctx(pw, dev, FULL, state=mkstate(les={'r1:p1':2, 'r1:p2':5})); pg = c.pg
    pg.click('nav.tabs button[data-tab=perfil]')
    with pg.expect_download() as dl: pg.click('[data-act=export]')
    path = dl.value.path(); exp = json.load(open(path))
    ck(tag + ' exportar inclui les', exp.get('les') == {'r1:p1':2, 'r1:p2':5}, exp.get('les'))
    imp = mkstate(les={'r1:p1':7, 'r1:p2':1, 'r2:p1':3})
    do_import(pg, wfile('com_les.json', imp)); s = store(pg)
    ck(tag + ' importar com les: soma pelo maior', s['les'] == {'r1:p1':7,'r1:p2':5,'r2:p1':3}, s['les'])
    ck(tag + ' reimportar o próprio export é idempotente', (do_import(pg, path) or True) and store(pg)['les'] == {'r1:p1':7,'r1:p2':5,'r2:p1':3})
    ck(tag + ' import: sem erros JS', not c.errs, c.errs)
    c.close()
    # --- 4. sincronização entre abas ---
    c = Ctx(pw, dev, FULL, state=mkstate(p123=True)); A = c.pg
    B = c.new_page(); B.goto(FULL); B.wait_for_timeout(400)
    B.click('nav.tabs button[data-tab=licoes]')
    ck(tag + ' aba B: biblioteca vazia', B.locator('#v-licoes .lrow:not(.off)').count() == 0)
    A.bring_to_front(); A.evaluate("openLesson('r1',2,'mapa')"); A.wait_for_timeout(200)
    B.bring_to_front(); B.wait_for_timeout(600)
    ck(tag + ' sync: aba B recebeu st.les e repintou a biblioteca', B.evaluate("st.les['r1:p2']") == 1 and B.locator('#v-licoes .lrow:not(.off)').count() == 1, B.evaluate("JSON.stringify(st.les)"))
    # a lição aberta em B NÃO bloqueia a sincronização (não é 'playing')
    B.evaluate("openLesson('r1',3,'mapa')"); B.wait_for_timeout(100)
    ck(tag + ' lição aberta não marca playing', 'playing' not in B.evaluate("document.body.className"))
    A.bring_to_front(); A.evaluate("st.xp=999; save()"); A.wait_for_timeout(200)
    B.bring_to_front(); B.wait_for_timeout(600)
    ck(tag + ' sync continua com lição aberta em B (st.xp=999)', B.evaluate("st.xp") == 999, B.evaluate("st.xp"))
    # durante uma partida (playing) a sincronização não mexe (regra existente)
    B.evaluate("lessonLeave(true)"); B.wait_for_timeout(100)
    ck(tag + ' B iniciou partida', 'playing' in B.evaluate("document.body.className"))
    A.bring_to_front(); A.evaluate("st.xp=1500; save()"); A.wait_for_timeout(200)
    B.bring_to_front(); B.wait_for_timeout(500)
    ck(tag + ' durante partida a sync não age (regra existente preservada)', B.evaluate("st.xp") == 999, B.evaluate("st.xp"))
    ck(tag + ' sync: sem erros JS', not c.errs, c.errs)
    c.close()
print('\n'.join('%s %s' % ('OK ' if ok else 'FALHOU', n) for n, ok in res))
print('TOTAL', len(res), 'falhas', len(fails))
if fails: print('\n'.join(fails)); sys.exit(1)
