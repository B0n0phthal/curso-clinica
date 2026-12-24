"""Novidades: minijogos, recompensas, guarda-roupa, missão, mudo, região que se cura."""
import os, json
from playwright.sync_api import sync_playwright
URL = os.environ.get('JOGO_URL', 'http://localhost:8775/jogo/index.html'); SHOTS = os.environ.get('SHOTS', '/tmp/shotsH'); os.makedirs(SHOTS, exist_ok=True)
T = F = 0
def ok(c, m):
    global T, F; T += 1
    if not c: F += 1; print('FALHA', m)
with sync_playwright() as p:
    for dev in ['iPhone 13', 'iPad Pro 11 landscape']:
        cfg = dict(p.devices[dev]); cfg.pop('default_browser_type', None)
        b = p.chromium.launch(); c = b.new_context(**cfg, service_workers='block'); pg = c.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'favicon' not in m.text and 'Failed to load' not in m.text else None)
        pg.clock.install(); pg.goto(URL); tag = dev.split()[0]
        ev = pg.evaluate
        sc = lambda n: pg.screenshot(path=f'{SHOTS}/{tag}_{n}.png')
        wide = lambda n: ok(ev('document.documentElement.scrollWidth<=innerWidth+1'), tag + ' rolagem lateral ' + n)
        # bancos
        ok(ev('TREINO.vf.length>=40 && new Set(TREINO.vf.map(x=>x.t)).size===TREINO.vf.length'), 'vf')
        ok(ev('TREINO.pares.every(s=>s.length===5 && new Set(s.map(x=>x[0])).size===5 && new Set(s.map(x=>x[1])).size===5)'), 'pares')
        ok(ev('TREINO.itens.length>=30 && new Set(TREINO.itens.map(x=>x[0])).size===TREINO.itens.length && [0,1,2].every(c=>TREINO.itens.filter(x=>x[1]===c).length>=10)'), 'itens')
        bad = ev('(()=>{let bad=0;for(let t=0;t<TREINO.duelos.length;t++)for(let i=0;i<500;i++){const q=duelo(t),a=q.o[0].v,b=q.o[1].v;if(!isFinite(a)||!isFinite(b)||Math.abs(a-b)<0.0799*Math.max(Math.abs(a),Math.abs(b))||q.win!==((q.d.melhor==="menor"?a<b:a>b)?0:1))bad++;}return bad})()')
        ok(bad == 0, f'duelos ruins {bad}')
        pg.click('.mute'); ok(ev('st.settings.sound===false'), 'mudo'); pg.click('.mute'); ok(ev('st.settings.sound===true'), 'som volta')
        wide('mapa'); sc('mapa')
        # missão (jogador novo): lição -> 3 perguntas
        pg.click('[data-mg="missao"]'); ok(ev('!document.querySelector("#lesson").hidden'), 'missao abre licao')
        for _ in range(8):
            if pg.locator('[data-act="les-start"]').count(): break
            pg.click('[data-act="les-next"]')
        pg.click('[data-act="les-start"]'); ok(ev('S && S.mode==="missao" && S.list.length===3'), 'missao 3 perguntas')
        def responder():
            ev('(()=>{const it=S.list[S.i];if(it.q.type==="mc")selectOpt(it.order.indexOf(it.q.a));else{const a=document.querySelector("#ans");a.value=String(it.inst.ans).replace(".",",");a.dispatchEvent(new Event("input"))}check(false)})()')
            pg.click('#nextBtn')
        for _ in range(3): responder()
        ok(ev('st.coins===5 && st.extra.mis[dayKey()]===true'), 'bonus missao'); pg.click('[data-act="home"]')
        pg.click('[data-mg="missao"]'); ev('lessonLeave(true)');
        for _ in range(3): responder()
        ok(ev('st.coins===5'), 'bonus só 1x'); pg.click('[data-act="home"]')
        if tag == 'iPhone' or tag == 'iPad':
            pg.click('[data-tab="treino"]'); wide('treino'); sc('treino')
        before = ev('JSON.stringify([st.items,st.rxp,st.days,st.phases])')
        # relâmpago
        pg.click('[data-g="relampago"]')
        for i in range(8):
            v = ev('MG.list[MG.i].v'); pg.click(f'[data-mg="vf"][data-v="{v if i<6 else 1-v}"]'); 
            if i == 6: sc('relampago')
            pg.clock.run_for(700)
        wide('relampago'); pg.clock.run_for(50000)
        ok(ev('!!document.querySelector(".result.mg") && st.extra.mg.relampago.best===6'), 'relampago fim'); sc('relampago_fim')
        pg.click('.result [data-mg="sair"]')
        # pares
        pg.click('[data-g="pares"]'); sc('pares')
        pg.click('[data-mg="par"][data-s="L"][data-i="0"]'); pg.click('[data-mg="par"][data-s="R"][data-i="1"]')
        for i in range(5): pg.click(f'[data-mg="par"][data-s="L"][data-i="{i}"]'); pg.click(f'[data-mg="par"][data-s="R"][data-i="{i}"]')
        ok(ev('!!document.querySelector(".result.mg") && st.extra.mg.pares.stars===2'), 'pares fim'); wide('pares'); pg.click('.result [data-mg="sair"]')
        # classifique
        pg.click('[data-g="classifique"]'); sc('classifique')
        for i in range(10): v = ev('MG.list[MG.i][1]'); pg.click(f'[data-mg="cesto"][data-v="{v}"]'); pg.clock.run_for(700)
        ok(ev('!!document.querySelector(".result.mg") && st.extra.mg.classifique.stars===3'), 'classifique fim'); pg.click('.result [data-mg="sair"]')
        # qual vale mais, 6x para bater o teto
        for r in range(6):
            pg.click('[data-g="valemais"]')
            for i in range(8):
                if r == 0 and i == 0: sc('duelo'); wide('duelo')
                w = ev('MG.q.win'); pg.click(f'[data-mg="duelo"][data-v="{w}"]')
                if r == 0 and i == 0: sc('duelo_resp')
                pg.click('[data-mg="prox"]')
            pg.click('.result [data-mg="sair"]')
        ok(ev('st.extra.dia[dayKey()].valemais.xp===30'), 'teto xp')
        ok(before == ev('JSON.stringify([st.items,st.rxp,st.days,st.phases])'), 'minijogo nao mexe em revisao/meta')
        # moedas: 5 missao + 3x4 primeiras + estrelas (pares 2; classifique 2,3; valemais 2,3; relampago nenhuma com 6)
        ok(ev('st.coins') == 5 + 12 + 2 + 4 + 4, 'moedas %s' % ev('st.coins'))
        # sair no meio não dá nada
        x0 = ev('st.xp'); pg.click('[data-g="relampago"]'); pg.click('[data-mg="sair"]'); pg.clock.run_for(60000); ok(ev('st.xp') == x0 and ev('MG===null') and ev('document.querySelector("#play").hidden'), 'sair limpa')
        # guarda-roupa
        pg.click('[data-tab="heroi"]'); ev('st.coins=100;save();renderHud();renderHero()')
        pg.click('.peca[data-id="bone"]'); pg.click('.peca[data-id="oculos"]')
        ok(ev('saldo()===45 && st.coins===100 && st.extra.usa.cabeca==="bone"'), 'compra'); ok(pg.locator('.peca[data-id="coroa"]').is_disabled(), 'sem saldo'); ok(ev('document.querySelectorAll(".vitrine .roupa").length===2'), 'veste'); wide('heroi'); sc('guarda')
        ok(ev('(()=>{const a=sanitize(JSON.parse(JSON.stringify(st))),b=blank();b.coins=100;b.extra.tem=["gravata"];const m=merge(a,b);return m.extra.tem.length===3&&m.coins===100})()'), 'merge soma pecas')
        ok(ev('(()=>{const s=sanitize({extra:{tem:["coroa","x",1],usa:{cabeca:"bone"},mg:{pares:{stars:9}},dia:{hoje:{}},pago:{__proto__:1}}});return s.extra.tem.join()==="coroa"&&!s.extra.usa.cabeca&&s.extra.mg.pares.stars===3&&!Object.keys(s.extra.dia).length})()'), 'sanitize')
        ok(ev('(()=>{const o=JSON.parse(JSON.stringify(st));delete o.extra;return sanitize(o).extra.tem.length===0})()'), 'estado antigo')
        pg.reload(); ok(ev('st.extra.tem.length===2'), 'persiste')
        # região que se cura + chefe
        ev('REGIONS[0].phases.forEach(p=>st.phases["r1:p"+p.n]={stars:3,plays:1});st.boss={};save();go("mapa")'); pg.wait_for_function('!!document.querySelector("#v-mapa .fxscene")')
        ok(ev('document.querySelector("#v-mapa .fxscene").style.getPropertyValue("--cura")==="0.80"'), 'cura 0.8')
        ev('startBoss("r1")'); ev('check(true)'); pg.clock.run_for(100); ok(ev('document.querySelector("#bossWrap").classList.contains("bate")'), 'chefe ataca'); sc('chefe')
        ok(not errs, tag + ' erros ' + str(errs[:3])); b.close()
print('TOTAL', T, 'falhas', F)
