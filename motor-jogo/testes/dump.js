const X=require('/home/claude/agente/testes-L/load.js');
const out=[];
const strip=s=>String(s).replace(/<[^>]+>/g,'');
for(const w of process.argv.slice(2)){
 const M=X.MODS[w];
 M.BANK.forEach(q=>{
  if(q.rev||q.type==='free')return;
  const id=w+':'+q.id; const g=M.GUIDE[q.id]||{};
  let o='### '+id+' L'+q.level+' '+q.type+(q.gen?' GEN':'')+(g.ill?' [ill:'+g.ill+']':'');
  if(q.type==='mc'){
    const opts=(X.OPT_FIX[id]||q.opts);
    o+='\nQ: '+q.q+'\n'+opts.map((x,i)=>(i===q.a?' * ':'   ')+x).join('\n')+'\nWHY: '+q.why;
    if(X.OPT_FIX[id])o+='\n(OPT_FIX applied)';
  } else {
    for(let k=0;k<2;k++){const x=q.gen();o+='\nQ: '+x.q+(x.data&&x.data.length?'\nDATA: '+x.data.map(d=>d[0]+'='+d[1]).join(' | '):'')+'\nANS: '+x.ans+' '+x.unit+'\nSTEPS: '+(x.steps||[]).join(' ; ')+'\nWHY: '+x.why+(x.hint?'\nHINT: '+x.hint:'');}
  }
  if(g.steps)o+='\nGUIDE.steps: '+g.steps.join(' ; ');
  Object.keys(g).filter(k=>!['steps','ill'].includes(k)).forEach(k=>{o+='\nGUIDE.'+k+': '+JSON.stringify(g[k]).slice(0,200)});
  out.push(strip(o));
 });
}
console.log(out.join('\n\n'));
