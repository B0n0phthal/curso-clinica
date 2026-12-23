import json, re, time
from playwright.sync_api import sync_playwright
import os
FULL = os.environ.get('JOGO_URL', 'http://localhost:8775/jogo/index.html')
LITE = 'http://localhost:8775/jogo/a/index.html'
KEY = os.environ.get('JOGO_LS', 'jogo-gestor-v1')
DEVICES = ['iPhone 13', 'iPad Pro 11 landscape']
BAD = re.compile(r'NaN|undefined|\[object|Infinity|\bnull\b')

def mkstate(bosses=0, p123=False, allp=False, les=None, xp=0, coins=0):
    """estado injetado: 'bosses' chefes vencidos (r1..rN); p123 = fases 1-3 de todas as regiões com estrela"""
    st = {'v':1,'app':'jogo-gestor','xp':xp,'coins':coins,'rxp':{},'items':{},'phases':{},'boss':{},'heal':{},'days':{},'les':les or {},'settings':{'sound':False},'created':1700000000000,'updatedAt':1700000000001}
    for i in range(bosses): st['boss']['r%d' % (i+1)] = {'won':True,'tries':1,'needHeal':False,'best':3}
    for r in range(1, 8):
        for p in range(1, 5):
            if allp or (p123 and p < 4) or (r <= bosses): st['phases']['r%d:p%d' % (r,p)] = {'stars':1,'plays':1}
    return st

class Ctx:
    def __init__(self, pw, device, url=FULL, state=None, **kw):
        self.b = pw.chromium.launch()
        d = dict(pw.devices[device]); d.update(kw)
        self.ctx = self.b.new_context(**d)
        self.errs = []
        self.url = url
        if state is not None:
            self.ctx.add_init_script("if(!localStorage.getItem('%s')) localStorage.setItem('%s', %s);" % (KEY, KEY, json.dumps(json.dumps(state))))
        self.pg = self.new_page()
        self.pg.goto(url); self.pg.wait_for_timeout(400)
    def new_page(self):
        pg = self.ctx.new_page()
        pg.on('pageerror', lambda e: self.errs.append('pageerror: ' + str(e)))
        pg.on('console', lambda m: self.errs.append('console.error: ' + m.text) if m.type == 'error' else None)
        return pg
    def close(self): self.b.close()

def store(pg):
    return json.loads(pg.evaluate("localStorage.getItem('%s')" % KEY) or 'null')

_EXTRA_VAZIO = {'tem': [], 'usa': {}, 'mg': {}, 'dia': {}, 'pago': {}, 'mis': {}}
def _fill(s):
    return dict({'extra': _EXTRA_VAZIO}, **s)
def core(s):
    """estado sem os campos que a lição pode tocar (les e updatedAt)"""
    s = dict(s or {}); s.pop('les', None); s.pop('updatedAt', None)
    s.setdefault('extra', {'tem': [], 'usa': {}, 'mg': {}, 'dia': {}, 'pago': {}, 'mis': {}}); return s

def overflow(pg):
    return pg.evaluate("(()=>{const d=document.documentElement;return {sw:d.scrollWidth,bw:document.body.scrollWidth,iw:innerWidth}})()")

def screen_ok(pg, label, problems):
    r = pg.evaluate("(()=>({sw:document.documentElement.scrollWidth,bw:document.body.scrollWidth,iw:innerWidth,txt:document.body.innerText}))()")
    if r['sw'] > r['iw'] + 1 or r['bw'] > r['iw'] + 1: problems.append('%s: rolagem lateral sw=%s bw=%s iw=%s' % (label, r['sw'], r['bw'], r['iw']))
    m = BAD.search(r['txt'])
    if m: problems.append('%s: texto suspeito "%s"' % (label, m.group(0)))
