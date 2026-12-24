import os, sys
from playwright.sync_api import sync_playwright
ok=bad=0
def c(n,v,x=''):
    global ok,bad
    if v: ok+=1
    else: bad+=1; print('FALHA',n,x)
U=sys.argv[1]; lite='/a/' in U
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':375,'height':740}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    pg.goto(U); pg.wait_for_timeout(600)
    E=pg.evaluate
    noscroll=lambda n:c('sem rolagem lateral '+n,E('document.documentElement.scrollWidth<=innerWidth+1'))
    # dados
    r=E("""(()=>{const o=[];for(const n of ['m','d']){const D=NIVEIS[n];
      o.push([n,D.vf.length,D.vf.filter(x=>x.v).length,D.pares.every(s=>s.length===5&&new Set(s.map(a=>a[1])).size===5&&new Set(s.map(a=>a[0])).size===5),
      [0,1,2].map(k=>D.itens.filter(i=>i[1]===k).length),D.cestos.length,D.porqueCesto.length]);
      }
      let bad=0;const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));for(const n of ['m','d'])for(const d of NIVEIS[n].duelos)for(let i=0;i<500;i++){const A=d.gera(R),B=d.gera(R);if(!isFinite(A.v)||!isFinite(B.v)||A.txt.some(t=>/NaN|undefined/.test(t))||/NaN|undefined/.test(A.conta))bad++;}
      return {o,bad,av:Object.keys(AVANCADO).length,q:Object.values(AVANCADO).flatMap(x=>[...x.m,...x.d]).map(q=>[(q[1].match(/\\[\\[/g)||[]).length])}})()""")
    c('dados',r['bad']==0 and r['av']==7 and len(r['q'])==28 and all(x[0]>=1 for x in r['q']),r)
    for o in r['o']: c('banco '+o[0],o[1]>=12 and 3<=o[2]<=9 and o[3] and min(o[4])>=4 and o[5]==3 and o[6]==3,o)
    # treino por nivel
    if not lite:
        for nv in 'mdf':
            E("go('treino')"); pg.wait_for_timeout(150)
            pg.click(f'[data-nv=nivel][data-v={nv}]'); c('nivel marcado',pg.get_attribute(f'[data-v={nv}]','aria-pressed')=='true'); noscroll('treino')
            exp={'m':(60,'Só o lucro',6,'Valor presente'),'d':(75,'NCG sobe',6,''),'f':(45,'Fixo',6,'')}[nv]
            for g in ['relampago','pares','classifique','valemais']:
                E(f"mgStart('{g}')"); pg.wait_for_timeout(150)
                t=pg.inner_text('body')
                if g=='relampago': c('tempo '+nv, E('MG.left')<=exp[0]*1000 and E('MG.left')>exp[0]*1000-2000, E('MG.left'))
                if g=='classifique': c('cestos '+nv, exp[1] in t)
                if g=='valemais': c('duelos '+nv, E('TREINO.duelos.length')>=6 and 'undefined' not in t and 'NaN' not in t)
                noscroll(g+nv); E('mgStop()')
        pg.reload(); pg.wait_for_timeout(500); c('nivel salvo',E('nivel')=='f')
    else: c('lite sem treino',E("!document.querySelector('[data-go=treino]')"))
    # revisao por dificuldade
    r=E("""(()=>{const q=ALL[0],q2=ALL[1],D=864e5,s=startOfDay(),dias=id=>Math.round((st.items[id].due-s)/D);const o=[];
      st.items={};grade(q,'crit');o.push([st.items[q.id].b,dias(q.id)]);
      st.items[q.id].due=Date.now()-1;grade(q,'crit');o.push([st.items[q.id].b,dias(q.id)]);
      grade(q2,'miss');grade(q2,'crit');o.push([st.items[q2.id].b,dias(q2.id)]);
      st.items[q2.id].due=Date.now()-1;grade(q2,'crit');o.push([st.items[q2.id].b,dias(q2.id),dificil(st.items[q2.id])]);
      grade(q2,'crit');o.push([st.items[q2.id].b,dias(q2.id)]);
      return o})()""")
    c('dias normais',r[0]==[1,1] and r[1]==[2,3],r)
    c('dificil volta na metade',r[2]==[1,1] and r[3]==[2,2,True] and r[4]==[2,2],r)
    E("st.items[ALL[1].id].w=3; go('mapa')"); pg.wait_for_timeout(200); c('aviso no mapa','volta mais cedo' in pg.inner_text('#v-mapa'))
    E("startPatrol()"); c('patrulha abre',E('S&&S.mode==="patrol"&&S.list.length===2'))
    pg.reload(); pg.wait_for_timeout(500)
    # avancado
    E("st.phases={};st.les={};st.items={};save();go('licoes')"); pg.wait_for_timeout(200)
    c('travado sem progresso',pg.is_disabled('.avlista [data-r=r1][data-n=m]'))
    E("st.phases['r1:p1']={stars:1};go('licoes')"); pg.wait_for_timeout(200)
    c('destravado r1',pg.is_enabled('.avlista [data-r=r1][data-n=m]'))
    c('regioes',pg.locator('.avreg').count()==(1 if lite else 7))
    before=E('JSON.stringify([st.xp,st.coins,st.items])')
    E("for(const r of REGIONS) st.phases[r.id+':p1']={stars:1}; go('licoes')")
    for rid in (['r1'] if lite else [f'r{i}' for i in range(1,8)]):
        for n in 'md':
            pg.click(f'.avlista [data-r={rid}][data-n={n}]')
            for i in range(2):
                noscroll(rid+n); c('conta escondida',pg.is_hidden('.avconta'))
                for k in range(pg.locator('.nvgap').count()): pg.locator('.nvgap').nth(k).click()
                t=pg.inner_text('.avq'); c('revela '+rid+n,pg.is_visible('.avconta') and '?' not in [x.strip() for x in pg.locator('.nvgap').all_inner_texts()] and 'undefined' not in t)
                pg.click('[data-nv=prox]')
    c('sem xp/moedas',before==E('JSON.stringify([st.xp,st.coins,st.items])'))
    c('sem erro js',not errs,errs[:3])
    b.close()
print(U,ok,'ok',bad,'falhas')
