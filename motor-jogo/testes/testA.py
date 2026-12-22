import json, re, xml.etree.ElementTree as ET
L=json.load(open('/tmp/lessons.json',encoding='utf-8'))
errs=[]; stats={'max_words':0,'max_cap':0,'max_note':0,'maxw':0}
want={f'r{r}:p{p}' for r in range(1,8) for p in range(1,5)}
if set(L)!=want: errs.append('chaves: faltam %s sobram %s'%(want-set(L),set(L)-want))
words=lambda s:len(s.split())
rows=[]
for k in sorted(L):
    qs=L[k]
    if len(qs)!=3: errs.append(k+': %d quadros'%len(qs))
    tot=0; ttl=[]
    for i,q in enumerate(qs):
        n=k+'.'+str(i+1)
        ttl.append(q['t'])
        if words(q['t'])>5: errs.append(n+' título >5 palavras')
        if len(q['cap'])>130: errs.append(n+' cap %d chars'%len(q['cap']))
        stats['max_cap']=max(stats['max_cap'],len(q['cap']))
        if q.get('note') and len(q['note'])>140: errs.append(n+' nota %d'%len(q['note']))
        stats['max_note']=max(stats['max_note'],len(q.get('note','')))
        if not (2<=len(q['gaps'])<=3): errs.append(n+' lacunas=%d'%len(q['gaps']))
        tot+=words(q['cap'])+words(q.get('note',''))
        for g in q['gaps']:
            if g['a'].count('___')!=1: errs.append(n+' ___ x%d: %s'%(g['a'].count('___'),g['a']))
            if not g['w'].strip() or len(g['w'].split())>2: errs.append(n+' w inválido: %r'%g['w'])
            stats['maxw']=max(stats['maxw'],len(g['w'].split()))
            tot+=words(g['a'])
        for fld in (q['t'],q['cap'],q.get('note',''),q['fig']):
            if re.search(r'undefined|null|\[object|NaN',fld): errs.append(n+' texto suspeito')
        try:
            r=ET.fromstring(q['fig'])
            if r.tag!='{http://www.w3.org/2000/svg}svg': errs.append(n+' raiz svg?')
            if r.get('viewBox')!='0 0 320 150': errs.append(n+' viewBox')
            if not r.get('aria-label'): errs.append(n+' sem aria-label')
            if re.search(r'[\U0001F300-\U0001FAFF\u2600-\u27BF]',q['fig']): errs.append(n+' emoji no svg')
        except Exception as e: errs.append(n+' SVG mal formado: %s'%e)
    stats['max_words']=max(stats['max_words'],tot)
    rows.append((k,tot,ttl))
    if tot>110: errs.append(k+': %d palavras (>110)'%tot)
figs=[q['fig'] for k in L for q in L[k]]
if len(set(figs))!=len(figs): errs.append('figuras repetidas')
print('fases',len(L),'quadros',sum(len(v) for v in L.values()),'figuras distintas',len(set(figs)))
print(stats)
for k,t,ttl in rows: print(k,t,' | '.join(ttl))
print('\n'.join(errs) or 'A (dados): sem erros')
