import sys, json
from playwright.sync_api import sync_playwright
src='/home/claude/jogo-L/src/'
css=open(src+'game.css').read()+open(src+'course_fig.css').read()
js=open(src+'lessons.js').read()
html='<!doctype html><meta charset=utf-8><style>'+css+'''
body{padding:8px;max-width:1100px}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.c{background:var(--surface-2);border-radius:12px;padding:4px}.c b{font:700 12px sans-serif;display:block}svg{width:100%;height:auto;display:block;border:1px dashed #bbb}</style><body><div class=g id=g></div><script>'''+js+'''
const g=document.getElementById('g');Object.keys(LESSONS).forEach(k=>LESSONS[k].forEach((q,i)=>{const d=document.createElement('div');d.className='c';d.innerHTML='<b>'+k+'.'+(i+1)+' '+q.t+'</b>'+q.fig;g.appendChild(d)}));</script>'''
open('/tmp/sheet.html','w').write(html)
keys=sys.argv[1:] 
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1100,'height':800}); pg.goto('file:///tmp/sheet.html')
    probs=pg.evaluate('''()=>{const out=[];document.querySelectorAll('.c').forEach(c=>{const nm=c.querySelector('b').textContent;const svg=c.querySelector('svg');const vb=svg.viewBox.baseVal;const ts=[...svg.querySelectorAll('text')];const bbs=ts.map(t=>{const b=t.getBBox();return {t:t.textContent,x:b.x,y:b.y,w:b.width,h:b.height,fs:parseFloat(getComputedStyle(t).fontSize)}});
      bbs.forEach((b,i)=>{if(b.x<0||b.y<0||b.x+b.w>vb.width||b.y+b.h>vb.height)out.push(nm+' FORA: '+b.t+' ('+Math.round(b.x)+','+Math.round(b.y)+','+Math.round(b.x+b.w)+','+Math.round(b.y+b.h)+')');if(b.fs<11)out.push(nm+' FONTE '+b.fs+': '+b.t);
        for(let j=i+1;j<bbs.length;j++){const o=bbs[j];if(b.x<o.x+o.w-1&&o.x<b.x+b.w-1&&b.y<o.y+o.h-2&&o.y<b.y+b.h-2)out.push(nm+' SOBREPOE: "'+b.t+'" x "'+o.t+'"')}});});return out}''')
    print('\n'.join(probs) or 'sem problemas de texto')
    n=pg.evaluate('document.querySelectorAll(".c").length')
    # screenshots in chunks of 12
    cards=pg.query_selector_all('.c')
    for i in range(0,len(cards),15):
        grp=cards[i:i+15]
        box0=grp[0].bounding_box(); box1=grp[-1].bounding_box()
        pg.screenshot(path='/tmp/sheet_%02d.png'%(i//15),clip={'x':0,'y':box0['y']-4,'width':1100,'height':box1['y']+box1['height']-box0['y']+8},full_page=True)
    print(n,'figuras')
    b.close()
