from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(**p.devices['iPhone 13']); pg=ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('http://localhost:8773/index.html'); pg.wait_for_timeout(500)
    print(pg.evaluate("document.title"), errs)
    pg.click('button[data-act=phase][data-n="1"]'); pg.wait_for_timeout(300)
    print('lesson visible:', pg.evaluate("!document.querySelector('#lesson').hidden"), pg.evaluate("document.body.className"))
    pg.screenshot(path='/tmp/s1.png')
    pg.click('.gapbtn >> nth=0'); pg.screenshot(path='/tmp/s2.png')
    print(errs)
    b.close()
